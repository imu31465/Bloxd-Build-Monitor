# Changed — Bundle Modifications Report (Part 001 / 080)

- **Updated at**: `2026-12-16T01:15 JST`
- **Part**: `1 / 80` (**340** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [Part 002 →](part-002.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/140.css` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/css/140.css` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d6323e88db607c620147c485272e2de8ac8bbe9eb605d7ac4fee97763797669)

#### 1. `bundles/preprod.bloxd.io/chunks/css/140.css` (Changed code · before: `L10867` → after: `L100-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d6323e88db607c620147c485272e2de8ac8bbe9eb605d7ac4fee97763797669R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d6323e88db607c620147c485272e2de8ac8bbe9eb605d7ac4fee97763797669) · [After (L100-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/140.css#L100-L106) · [Before (L10867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/140.css#L10867)

```diff
- .LobbyLeaderboardPage {
+ .StudioLayout {
+   align-items: stretch;
+   animation-duration: .3s;
+   animation-fill-mode: backwards;
+   animation-iteration-count: 1;
+   animation-name: fadeIn;
+   background: #1d2540;
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/140.css` (Changed code · before: `L10870-L10885` → after: `L109-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d6323e88db607c620147c485272e2de8ac8bbe9eb605d7ac4fee97763797669R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d6323e88db607c620147c485272e2de8ac8bbe9eb605d7ac4fee97763797669) · [After (L109-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/140.css#L109-L116) · [Before (L10870-L10885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/140.css#L10870-L10885)

```diff
-   flex: 1 1;
-   flex-direction: column;
-   min-height: 0;
-   overflow-y: auto;
-   padding: 2rem
- }
- 
- @media(max-height:500px), (max-width:700px), (orientation:portrait) {
-   .LobbyLeaderboardPage {
-     padding: 1rem
-   }
- }
- 
- .LobbyLeaderboardPage {
-   align-self: center;
-   width: min(100%, 48rem)
+   flex-direction: row;
+   height: 100vh;
+   height: 100dvh;
+   isolation: isolate;
+   position: relative;
+   width: 100vw;
+   width: 100dvw;
+   z-index: 1
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/140.css` (Changed code · before: `L10888-L10891` → after: `L119-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d6323e88db607c620147c485272e2de8ac8bbe9eb605d7ac4fee97763797669R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d6323e88db607c620147c485272e2de8ac8bbe9eb605d7ac4fee97763797669) · [After (L119-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/140.css#L119-L125) · [Before (L10888-L10891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/140.css#L10888-L10891)

```diff
- @media(max-height:500px) {
-   .LobbyLeaderboardPage {
-     width: min(100%, 70rem)
-   }
+ .StudioLayout .StudioLayoutRight {
+   background: #222c4d;
+   display: flex;
+   flex: 1 0;
+   flex-direction: column;
+   min-width: 0;
+   padding-left: var(--notchLeft)
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/140.css` (Changed code · before: `L10894-L10918` → after: `L128-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d6323e88db607c620147c485272e2de8ac8bbe9eb605d7ac4fee97763797669R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d6323e88db607c620147c485272e2de8ac8bbe9eb605d7ac4fee97763797669) · [After (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/140.css#L128-L129) · [Before (L10894-L10918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/140.css#L10894-L10918)

```diff
- .LobbyLeaderboard {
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
-   background-color: #2e3a66;
- ... (9 more removed lines; see GitHub link above)
+ .StudioLayout .StudioLayoutRight .StudioTop {
+   box-sizing: border-box;
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/140.css` (Changed code · before: `L10920-L10922` → after: `L131-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d6323e88db607c620147c485272e2de8ac8bbe9eb605d7ac4fee97763797669R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d6323e88db607c620147c485272e2de8ac8bbe9eb605d7ac4fee97763797669) · [After (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/140.css#L131-L133) · [Before (L10920-L10922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/140.css#L10920-L10922)

```diff
-   flex: none;
-   font-size: 1.25rem;
-   overflow-x: auto;
+   flex-direction: column;
+   gap: 1rem;
+   padding: 1rem;
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/140.css` (Changed code · before: `L10926-L10972` → after: `L137-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d6323e88db607c620147c485272e2de8ac8bbe9eb605d7ac4fee97763797669R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d6323e88db607c620147c485272e2de8ac8bbe9eb605d7ac4fee97763797669) · [After (L137-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/140.css#L137-L143) · [Before (L10926-L10972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/140.css#L10926-L10972)

```diff
- .LobbyLeaderboard::-webkit-scrollbar {
-   height: 1.5vmin;
-   max-height: 12px
- }
- 
- .LobbyLeaderboard table {
-   flex: none;
-   min-width: 100%;
-   width: max-content
- }
- 
- .LobbyLeaderboard table thead th {
-   background-color: #394980;
-   color: #ffce5b;
-   font-size: 1rem;
-   font-weight: 700;
- ... (31 more removed lines; see GitHub link above)
+ .StudioLayout .StudioLayoutRight .StudioTop .StudioNav {
+   grid-gap: 2rem;
+   align-items: center;
+   display: grid;
+   font-size: 1.6rem;
+   gap: 2rem;
+   grid-template-columns: 1fr auto 1fr
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/140.css` (Changed code · before: `L10975-L10978` → after: `L146-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d6323e88db607c620147c485272e2de8ac8bbe9eb605d7ac4fee97763797669R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d6323e88db607c620147c485272e2de8ac8bbe9eb605d7ac4fee97763797669) · [After (L146-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/140.css#L146-L148) · [Before (L10975-L10978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/140.css#L10975-L10978)

```diff
- @media(hover:hover) {
-   .LobbyLeaderboard table tbody tr:not(.LobbyLeaderboardOwnRow):hover {
-     background-color: rgba(57, 73, 128, .6)
-   }
+ .StudioLayout .StudioLayoutRight .StudioTop .StudioNav .BackButton {
+   justify-self: start;
+   white-space: nowrap
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/140.css` (Changed code · before: `L10981-L10982` → after: `L151-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d6323e88db607c620147c485272e2de8ac8bbe9eb605d7ac4fee97763797669R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d6323e88db607c620147c485272e2de8ac8bbe9eb605d7ac4fee97763797669) · [After (L151-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/140.css#L151-L154) · [Before (L10981-L10982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/140.css#L10981-L10982)

```diff
- .LobbyLeaderboard table tbody tr:not(.LobbyLeaderboardOwnRow).pad-focused {
-   background-color: rgba(57, 73, 128, .6)
+ .StudioLayout .StudioLayoutRight .StudioTop .StudioNav .StudioNavTabs {
+   display: flex;
+   gap: 1rem;
+   min-width: 0
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/140.css` (Changed code · before: `L10985-L10988` → after: `L157-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d6323e88db607c620147c485272e2de8ac8bbe9eb605d7ac4fee97763797669R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d6323e88db607c620147c485272e2de8ac8bbe9eb605d7ac4fee97763797669) · [After (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/140.css#L157-L158) · [Before (L10985-L10988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/140.css#L10985-L10988)

```diff
- @media(hover:none) {
-   .LobbyLeaderboard table tbody tr:not(.LobbyLeaderboardOwnRow):active {
-     background-color: rgba(57, 73, 128, .6)
-   }
+ .StudioLayout .StudioLayoutRight .StudioTop .StudioNav .StudioNavTabs .SecondaryButton {
+   white-space: nowrap
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/140.css` (Changed code · before: `L10991-L10999` → after: `L161-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d6323e88db607c620147c485272e2de8ac8bbe9eb605d7ac4fee97763797669R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d6323e88db607c620147c485272e2de8ac8bbe9eb605d7ac4fee97763797669) · [After (L161-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/140.css#L161-L165) · [Before (L10991-L10999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/140.css#L10991-L10999)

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
+ .StudioLayout .StudioLayoutRight .StudioBottom {
+   display: flex;
+   flex: 1 0;
+   min-height: 0;
+   width: 100%
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/140.css` (Changed code · before: `L11002-L11005` → after: `L168-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d6323e88db607c620147c485272e2de8ac8bbe9eb605d7ac4fee97763797669R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d6323e88db607c620147c485272e2de8ac8bbe9eb605d7ac4fee97763797669) · [After (L168-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/140.css#L168-L172) · [Before (L11002-L11005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/140.css#L11002-L11005)

```diff
- .LobbyLeaderboard table tbody tr td {
-   font-size: 1.4rem;
-   padding: .3rem 1rem;
-   position: relative
+ .StudioLayout .StudioLayoutRight .StudioBottom .StudioContent {
+   flex: 1 0;
+   overflow: auto;
+   padding: 2rem 2rem 0;
+   scrollbar-gutter: stable
```

#### 12. `bundles/preprod.bloxd.io/chunks/css/140.css` (Changed code · before: `L11008` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d6323e88db607c620147c485272e2de8ac8bbe9eb605d7ac4fee97763797669R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d6323e88db607c620147c485272e2de8ac8bbe9eb605d7ac4fee97763797669) · [After (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/140.css#L175) · [Before (L11008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/140.css#L11008)

```diff
- .LobbyLeaderboard table tbody tr td .PlayerPfpAndName {
+ .StudioLayout .StudioLayoutRight .StudioBottom .StudioCentredMessage {
```

#### 13. `bundles/preprod.bloxd.io/chunks/css/140.css` (Changed code · before: `L11011-L11030` → after: `L178-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d6323e88db607c620147c485272e2de8ac8bbe9eb605d7ac4fee97763797669R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d6323e88db607c620147c485272e2de8ac8bbe9eb605d7ac4fee97763797669) · [After (L178-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/140.css#L178-L181) · [Before (L11011-L11030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/140.css#L11011-L11030)

```diff
-   gap: .5em
- }
- 
- .LobbyLeaderboard table tbody tr td.LobbyLeaderboardNameColumn .LobbyLeaderboardValueText {
-   margin: 0;
-   text-align: left
- }
- 
- .LobbyLeaderboard table tbody tr td+td {
-   border-left: .1rem solid hsla(0, 0%, 96%, .1)
- }
- 
- .LobbyLeaderboard table tbody tr td.LobbyLeaderboardValueHighlighted .LobbyLeaderboardValueText {
-   color: #ffce5b
- }
- 
- ... (4 more removed lines; see GitHub link above)
+   flex-direction: column;
+   font-size: 1.5rem;
+   gap: 1rem;
+   justify-content: center;
```

#### 14. `bundles/preprod.bloxd.io/chunks/css/140.css` (Changed code · before: `L11032-L11041` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d6323e88db607c620147c485272e2de8ac8bbe9eb605d7ac4fee97763797669R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d6323e88db607c620147c485272e2de8ac8bbe9eb605d7ac4fee97763797669) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/140.css#L183) · [Before (L11032-L11041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/140.css#L11032-L11041)

```diff
-   z-index: 2
- }
- 
- .LobbyLeaderboard table tbody tr td .LobbyLeaderboardValueBg {
-   height: 100%;
-   left: 0;
-   position: absolute;
-   top: 0;
-   width: 100%;
-   z-index: 1
+   width: 100%
```

#### 15. `bundles/preprod.bloxd.io/chunks/css/140.css` (Changed code · before: `L11044-L11046` → after: `L186-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d6323e88db607c620147c485272e2de8ac8bbe9eb605d7ac4fee97763797669R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7d6323e88db607c620147c485272e2de8ac8bbe9eb605d7ac4fee97763797669) · [After (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/140.css#L186-L187) · [Before (L11044-L11046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/140.css#L11044-L11046)

```diff
- .Table {
-   border-collapse: collapse;
-   width: 100%
+ .StudioLayout:has(.StudioLayoutLeft) .StudioLayoutRight {
+   padding-left: 0
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/141.css` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/css/141.css` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fae68a483cb91c8407c74c82d46f07f39ece56899ffdddc64a767c9fd71ee0a6)

#### 1. `bundles/preprod.bloxd.io/chunks/css/141.css` (Changed code · before: `L1` → after: `L1-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fae68a483cb91c8407c74c82d46f07f39ece56899ffdddc64a767c9fd71ee0a6R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fae68a483cb91c8407c74c82d46f07f39ece56899ffdddc64a767c9fd71ee0a6) · [After (L1-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/141.css#L1-L89) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/141.css#L1)

```diff
- .LegacyLobbyLeaderboardContainer {
+ .StudioPage {
+   display: flex;
+   flex-direction: column;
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
+   gap: 1rem;
+   justify-content: space-between
+ }
+ ... (73 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/141.css` (Changed code · before: `L3-L5` → after: `L91-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fae68a483cb91c8407c74c82d46f07f39ece56899ffdddc64a767c9fd71ee0a6R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fae68a483cb91c8407c74c82d46f07f39ece56899ffdddc64a767c9fd71ee0a6) · [After (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/141.css#L91-L92) · [Before (L3-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/141.css#L3-L5)

```diff
-   flex: 1 0 1rem;
-   overflow: auto;
-   padding-top: 1.5rem;
+   overflow-y: auto;
+   padding: .5rem;
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/141.css` (Changed code · before: `L9-L76` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fae68a483cb91c8407c74c82d46f07f39ece56899ffdddc64a767c9fd71ee0a6R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fae68a483cb91c8407c74c82d46f07f39ece56899ffdddc64a767c9fd71ee0a6) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/141.css#L96) · [Before (L9-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/141.css#L9-L76)

```diff
- .LegacyLobbyLeaderboardContainer .LegacyLobbyLeaderboard::-webkit-scrollbar,
- .LegacyLobbyLeaderboardContainer::-webkit-scrollbar {
-   height: 1.5vmin;
-   max-height: 12px
- }
- 
- .LegacyLobbyLeaderboardContainer .LegacyLobbyLeaderboard {
-   display: flex;
-   font-size: 1.25rem;
-   width: 100%
- }
- 
- .LobbyManage .LegacyLobbyLeaderboardContainer .LegacyLobbyLeaderboard {
-   overflow-x: auto
- }
- 
- ... (52 more removed lines; see GitHub link above)
+ .SchematicImageContainer {
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/141.css` (Changed code · before: `L79-L100` → after: `L99-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fae68a483cb91c8407c74c82d46f07f39ece56899ffdddc64a767c9fd71ee0a6R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fae68a483cb91c8407c74c82d46f07f39ece56899ffdddc64a767c9fd71ee0a6) · [After (L99-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/141.css#L99-L115) · [Before (L79-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/141.css#L79-L100)

```diff
-   gap: .5em;
-   justify-content: center
- }
- 
- .LegacyLobbyLeaderboardContainer .LegacyLobbyLeaderboard table tbody tr td:nth-of-type(2n) .LobbyLeaderboardValueBg {
-   background-color: rgba(57, 73, 128, .64)
- }
- 
- .LegacyLobbyLeaderboardContainer .LegacyLobbyLeaderboard table tbody tr td.LobbyLeaderboardValueHighlighted .LobbyLeaderboardValueText {
-   color: #ffce5b
- }
- 
- .LegacyLobbyLeaderboardContainer .LegacyLobbyLeaderboard table tbody tr td .LobbyLeaderboardValueText {
-   margin: 0 auto;
-   max-width: 24em;
-   position: relative;
- ... (6 more removed lines; see GitHub link above)
+   font-size: 2rem;
+   height: 100%;
+   justify-content: center;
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
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/141.css` (Changed code · before: `L105-L106` → after: `L120-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fae68a483cb91c8407c74c82d46f07f39ece56899ffdddc64a767c9fd71ee0a6R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fae68a483cb91c8407c74c82d46f07f39ece56899ffdddc64a767c9fd71ee0a6) · [After (L120-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/141.css#L120-L138) · [Before (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/141.css#L105-L106)

```diff
-   width: 100%;
-   z-index: 1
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
+ 
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/141.css` (Changed code · before: `L208-L212` → after: `L240-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fae68a483cb91c8407c74c82d46f07f39ece56899ffdddc64a767c9fd71ee0a6R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fae68a483cb91c8407c74c82d46f07f39ece56899ffdddc64a767c9fd71ee0a6) · [After (L240-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/141.css#L240-L293) · [Before (L208-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/141.css#L208-L212)

```diff
- .FloatingActions {
-   align-items: stretch;
-   display: flex;
-   flex-direction: column;
-   height: auto;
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
+ ... (38 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/141.css` (Changed code · before: `L214-L255` → after: `L295-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fae68a483cb91c8407c74c82d46f07f39ece56899ffdddc64a767c9fd71ee0a6R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fae68a483cb91c8407c74c82d46f07f39ece56899ffdddc64a767c9fd71ee0a6) · [After (L295-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/141.css#L295-L300) · [Before (L214-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/141.css#L214-L255)

```diff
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
-   transition: background-color .1s, color .1s;
-   width: auto
- }
- 
- @media(hover:hover) {
-   .FloatingActions .FloatingAction:hover {
- ... (26 more removed lines; see GitHub link above)
+   position: relative
+ }
+ 
+ .StudioTable .StudioTableGameCell .StudioTableThumbnail .StudioTableThumbnailImage {
+   height: 100%;
+   object-fit: cover;
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/142.css` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/css/142.css` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619c)

#### 1. `bundles/preprod.bloxd.io/chunks/css/142.css` (Changed code · before: `L1-L2` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619cR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619c) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/142.css#L1) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/142.css#L1-L2)

```diff
- .SchematicPage {
-   box-sizing: border-box;
+ .StudioPage {
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/142.css` (Changed code · before: `L5-L23` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619c) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/142.css#L4-L13) · [Before (L5-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/142.css#L5-L23)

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

#### 3. `bundles/preprod.bloxd.io/chunks/css/142.css` (Changed code · before: `L25-L59` → after: `L15-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619cR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619c) · [After (L15-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/142.css#L15-L29) · [Before (L25-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/142.css#L25-L59)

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

#### 4. `bundles/preprod.bloxd.io/chunks/css/142.css` (Changed code · before: `L62-L72` → after: `L32-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619cR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619c) · [After (L32-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/142.css#L32-L62) · [Before (L62-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/142.css#L62-L72)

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

#### 5. `bundles/preprod.bloxd.io/chunks/css/142.css` (Changed code · before: `L74-L138` → after: `L64-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619cR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619c) · [After (L64-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/142.css#L64-L76) · [Before (L74-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/142.css#L74-L138)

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
- ... (49 more removed lines; see GitHub link above)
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

#### 6. `bundles/preprod.bloxd.io/chunks/css/142.css` (Changed code · before: `L140-L360` → after: `L78-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619cR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619c) · [After (L78-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/142.css#L78-L82) · [Before (L140-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/142.css#L140-L360)

```diff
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
- }
- 
- ... (205 more removed lines; see GitHub link above)
+   font-weight: 800;
+   white-space: nowrap
+ }
+ 
+ .StudioLeaderboard .StudioLeaderboardPosition .StudioLeaderboardPositionItem {
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/142.css` (Changed code · before: `L362` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619cR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619c) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/142.css#L84) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/142.css#L362)

```diff
-   height: 100%;
+   height: 1.5rem;
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/142.css` (Changed code · before: `L367` → after: `L89-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619cR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619c) · [After (L89-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/142.css#L89-L142) · [Before (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/142.css#L367)

```diff
-   object-fit: contain;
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
+ ... (38 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/142.css` (Changed code · before: `L371-L459` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619cR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619c) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/142.css#L146) · [Before (L371-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/142.css#L371-L459)

```diff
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
-   color: #f6f6f6;
-   font-size: 1.2rem;
-   font-weight: 700;
-   overflow-x: hidden;
-   text-overflow: ellipsis;
-   white-space: nowrap
- ... (73 more removed lines; see GitHub link above)
+ .SchematicImageContainer {
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/142.css` (Changed code · before: `L461-L745` → after: `L148-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619cR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619c) · [After (L148-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/142.css#L148-L149) · [Before (L461-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/142.css#L461-L745)

```diff
-   border-bottom: 1px solid #1d2540;
-   display: flex;
-   gap: .65rem;
-   padding: .85rem 1rem .7rem
- }
- 
- .SchematicPage .ManageCardIcon {
-   align-items: center;
-   background-color: #3c4b68;
-   color: #ffb914;
-   display: flex;
-   flex-shrink: 0;
-   font-size: 1.6rem;
-   justify-content: center
- }
- 
- ... (269 more removed lines; see GitHub link above)
+   display: flex;
+   font-size: 2rem;
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/142.css` (Changed code · before: `L751-L755` → after: `L170-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619cR170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619c) · [After (L170-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/142.css#L170-L334) · [Before (L751-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/142.css#L751-L755)

```diff
-   width: 100%;
-   z-index: 10
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderInner .ThumbnailUploadSuccessOverlay .ThumbnailUploadSuccessIcon {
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
+ 
+ ... (149 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/css/142.css` (Changed code · before: `L757-L823` → after: `L336-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619cR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619c) · [After (L336-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/142.css#L336-L341) · [Before (L757-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/142.css#L757-L823)

```diff
-   animation-delay: .2s;
-   background-color: rgba(179, 130, 14, .2);
-   color: #ffb914;
-   display: flex;
-   font-size: 8rem;
-   height: 10rem;
-   justify-content: center;
-   position: relative;
-   width: 10rem
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderInner .ThumbnailUploadSuccessOverlay .ThumbnailUploadSuccessIcon .Confetti {
-   font-size: 4rem
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderInner .ThumbnailUploadSuccessOverlay .ThumbnailUploadSuccessIcon .Confetti .ConfettiParticle {
- ... (51 more removed lines; see GitHub link above)
+   display: flex;
+   gap: .75rem
+ }
+ 
+ .StudioTable .StudioTableGameCell .StudioTableThumbnail {
+   aspect-ratio: 3/2;
```

#### 13. `bundles/preprod.bloxd.io/chunks/css/142.css` (Changed code · before: `L825-L954` → after: `L343-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619cR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619c) · [After (L343-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/142.css#L343-L348) · [Before (L825-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/142.css#L825-L954)

```diff
-   font-size: 2rem
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderBody {
-   display: flex;
-   gap: 1.5rem
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderBody .ThumbnailUploaderLeft {
-   box-sizing: border-box;
-   flex: 1 1;
-   min-width: 0;
-   padding: 1rem
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderBody .ThumbnailUploaderLeft .SchematicPopupSubtitle {
- ... (114 more removed lines; see GitHub link above)
+   height: 3rem;
+   overflow: hidden;
+   position: relative
+ }
+ 
+ .StudioTable .StudioTableGameCell .StudioTableThumbnail .StudioTableThumbnailImage {
```

#### 14. `bundles/preprod.bloxd.io/chunks/css/142.css` (Changed code · before: `L960-L1022` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619cR354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619c) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/142.css#L354) · [Before (L960-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/142.css#L960-L1022)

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
-   border-color: #e94646
- }
- ... (47 more removed lines; see GitHub link above)
+ .StudioTable .StudioTableGameCell .StudioTableGameName {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/143.css` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/css/143.css` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d4e3276d3620c5525da6d80d7e756e9a865a48119d61527a751e513ddb0157e3)

#### 1. `bundles/preprod.bloxd.io/chunks/css/143.css` (Changed code · before: `L432-L434` → after: `L259-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d4e3276d3620c5525da6d80d7e756e9a865a48119d61527a751e513ddb0157e3R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d4e3276d3620c5525da6d80d7e756e9a865a48119d61527a751e513ddb0157e3) · [After (L259-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/143.css#L259-L358) · [Before (L432-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/143.css#L432-L434)

```diff
- .PluginsGrid {
-   grid-gap: .5rem;
-   align-items: stretch;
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
+ ... (84 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/143.css` (Changed code · before: `L436-L442` → after: `L360-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d4e3276d3620c5525da6d80d7e756e9a865a48119d61527a751e513ddb0157e3R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d4e3276d3620c5525da6d80d7e756e9a865a48119d61527a751e513ddb0157e3) · [After (L360-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/143.css#L360-L367) · [Before (L436-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/143.css#L436-L442)

```diff
-   gap: .5rem;
-   grid-template-columns: repeat(2, 1fr)
- }
- 
- .PluginCard {
-   --boxBackground: rgba(46, 58, 102, .5);
-   align-items: center;
+   gap: 10px;
+   grid-template-columns: repeat(3, 1fr)
+ }
+ 
+ .TexturePackList .TexturePack {
+   --boxEdgeWidth: 2px;
+   aspect-ratio: 3/2;
+   box-sizing: border-box;
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/143.css` (Changed code · before: `L444` → after: `L369-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d4e3276d3620c5525da6d80d7e756e9a865a48119d61527a751e513ddb0157e3R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d4e3276d3620c5525da6d80d7e756e9a865a48119d61527a751e513ddb0157e3) · [After (L369-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/143.css#L369-L503) · [Before (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/143.css#L444)

```diff
-   display: flex;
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
+ ... (119 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/143.css` (Changed code · before: `L446-L536` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d4e3276d3620c5525da6d80d7e756e9a865a48119d61527a751e513ddb0157e3R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d4e3276d3620c5525da6d80d7e756e9a865a48119d61527a751e513ddb0157e3) · [After (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/143.css#L505) · [Before (L446-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/143.css#L446-L536)

```diff
-   min-width: 0;
-   padding: .6rem .75rem;
-   transition: scale .15s, background-color .15s, border-color .15s
- }
- 
- @media(hover:hover) {
-   .PluginCard:hover {
-     scale: 1.03
-   }
- }
- 
- .PluginCard.pad-focused {
-   scale: 1.03
- }
- 
- @media(hover:none) {
- ... (75 more removed lines; see GitHub link above)
+   justify-content: center
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/144.css` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/css/144.css` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005)

#### 1. `bundles/preprod.bloxd.io/chunks/css/144.css` (Changed code · before: `L1` → after: `L1-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005) · [After (L1-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/144.css#L1-L17) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/144.css#L1)

```diff
- .BloxdForm .SectionTitle {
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

#### 2. `bundles/preprod.bloxd.io/chunks/css/144.css` (Changed code · before: `L4` → after: `L20-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005) · [After (L20-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/144.css#L20-L28) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/144.css#L4)

```diff
-   padding-bottom: .5rem;
+   margin: 2rem
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup {
+   display: flex;
+   gap: .5rem;
+   max-height: 75vh;
+   max-width: 55rem;
+   min-width: 40rem;
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/144.css` (Changed code · before: `L8-L28` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/144.css#L32) · [Before (L8-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/144.css#L8-L28)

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
- }
- 
- .BloxdForm .SectionBody.SectionBodyHasWarning {
-   --boxEdgeColour: #ffb914;
-   border-bottom-left-radius: 0;
-   border-bottom-right-radius: 0
- }
- ... (5 more removed lines; see GitHub link above)
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicPopupBody {
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/144.css` (Changed code · before: `L34` → after: `L66-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005) · [After (L66-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/144.css#L66-L80) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/144.css#L34)

```diff
-   pointer-events: none;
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
+   left: 0;
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/144.css` (Changed code · before: `L38-L58` → after: `L83-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005) · [After (L83-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/144.css#L83-L476) · [Before (L38-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/144.css#L38-L58)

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
- ... (5 more removed lines; see GitHub link above)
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
+ 
+ ... (378 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/144.css` (Changed code · before: `L60-L63` → after: `L478-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005) · [After (L478-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/144.css#L478-L507) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/144.css#L60-L63)

```diff
-   font-size: 3rem
- }
- 
- .BloxdForm .SectionBodyWarning {
+   font-size: 1rem;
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
+ ... (14 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/144.css` (Changed code · before: `L68` → after: `L513-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005) · [After (L513-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/144.css#L513-L516) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/144.css#L68)

```diff
-   font-size: 1rem;
+   font-size: .75rem;
+   font-weight: 700;
+   margin-left: -5px;
+   margin-right: -5px;
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/144.css` (Changed code · before: `L73-L251` → after: `L521-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005R521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005) · [After (L521-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/144.css#L521-L522) · [Before (L73-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/144.css#L73-L251)

```diff
- .LabeledInput {
-   align-items: stretch;
-   display: flex;
-   min-height: 3rem;
-   transition: filter .2s
- }
- 
- .LabeledInput.DisabledLabelInput {
-   filter: brightness(.6);
-   pointer-events: none
- }
- 
- .LabeledInput.DisabledLabelInput .rc-checkbox-disabled {
-   filter: none
- }
- 
- ... (163 more removed lines; see GitHub link above)
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SaveSchematicWindow .SaveSchematicButtons {
+   align-items: center;
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/144.css` (Changed code · before: `L257-L836` → after: `L538-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005) · [After (L538-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/144.css#L538-L544) · [Before (L257-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/144.css#L257-L836)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbySuccessOverlay .CreateCustomLobbySuccessButtons .NewButton {
-   font-size: 3rem
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .PopupHeader {
-   margin-bottom: 1.5rem
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyBody {
-   flex: 0 1 auto;
-   min-height: 0;
-   overflow-x: hidden;
-   overflow-y: auto;
-   scroll-padding-block: 1.5rem 2rem;
-   scrollbar-color: #3c4b68 #1d2540;
-   scrollbar-width: thin
- ... (564 more removed lines; see GitHub link above)
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SaveSchematicWindow .SaveSchematicButtons .NewButton .ButtonBody {
+   padding: .8rem
+ }
+ 
+ .GameUpdatePrompt .PopupHeader {
+   text-wrap: balance
+ }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/147.css` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/css/147.css` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a)

#### 1. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L1` → after: `L1-L10627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L1-L10627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/147.css#L1-L10627) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/147.css#L1)

```diff
- .ShaderPackPublishPage {
+ .BottomScreenMessage {
+   font-size: 2rem;
+   font-weight: 600;
+   position: relative
+ }
+ 
+ .BottomScreenMessage.Error {
+   color: #ff9d87
+ }
+ 
+ .BottomScreenMessage.Success {
+   color: #87ff9d
+ }
+ 
+ .BottomScreenMessage.Warning {
+   color: #ffff87
+ ... (10611 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L4-L8` → after: `L10630-L10631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR10630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L10630-L10631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/147.css#L10630-L10631) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/147.css#L4-L8)

```diff
-   gap: .5rem;
-   margin: 0 auto;
-   max-width: 50rem;
-   padding-bottom: 1rem;
-   width: 100%
+   gap: 8px;
+   margin-bottom: 10px
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L11-L12` → after: `L10634-L10642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR10634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L10634-L10642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/147.css#L10634-L10642) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/147.css#L11-L12)

```diff
- .ShaderPackPublishPage .ShaderPackPublishBack {
-   align-items: center;
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingLabel {
+   color: #adadad;
+   font-size: 11px;
+   font-weight: 700;
+   letter-spacing: .05em;
+   text-transform: uppercase
+ }
+ 
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets {
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L14` → after: `L10644-L10645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR10644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L10644-L10645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/147.css#L10644-L10645) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/147.css#L14)

```diff
-   padding: .6rem .75rem
+   flex-wrap: wrap;
+   gap: 4px
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L17-L20` → after: `L10648-L10655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR10648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L10648-L10655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/147.css#L10648-L10655) · [Before (L17-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/147.css#L17-L20)

```diff
- .ShaderPackPublishPage .ShaderPackPublishBack .BackButton {
-   font-size: 1.5rem;
-   padding-left: .3rem;
-   position: relative
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets .ReplayKeyframePopoverPreset {
+   background: rgba(40, 51, 90, .85);
+   border: 1px solid #3c4b68;
+   color: #d2d2d2;
+   cursor: pointer;
+   font-size: 11px;
+   height: 26px;
+   padding: 0 8px
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L23-L27` → after: `L10658-L10661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR10658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L10658-L10661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/147.css#L10658-L10661) · [Before (L23-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/147.css#L23-L27)

```diff
- @media(pointer:coarse) {
-   .ShaderPackPublishPage .ShaderPackPublishBack .BackButton:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
-     position: absolute
+ @media(hover:hover) {
+   .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets .ReplayKeyframePopoverPreset:hover {
+     border-color: #ffce5b;
+     color: #f6f6f6
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L31-L32` → after: `L10665-L10667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR10665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L10665-L10667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/147.css#L10665-L10667) · [Before (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/147.css#L31-L32)

```diff
- .ShaderPackPublishPage .ShaderPackPublishBack {
-   padding-left: 0
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets .ReplayKeyframePopoverPreset.pad-focused {
+   border-color: #ffce5b;
+   color: #f6f6f6
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L35-L37` → after: `L10670-L10680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR10670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L10670-L10680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/147.css#L10670-L10680) · [Before (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/147.css#L35-L37)

```diff
- .ShaderPackPublishPage .ShaderPackPublishTitle {
-   font-size: 1.8rem;
-   margin: 0
+ @media(hover:none) {
+   .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets .ReplayKeyframePopoverPreset:active {
+     border-color: #ffce5b;
+     color: #f6f6f6
+   }
+ }
+ 
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets .ReplayKeyframePopoverPreset.Active {
+   background: rgba(255, 185, 20, .15);
+   border-color: #ffb914;
+   color: #ffce5b
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L40` → after: `L10683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR10683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L10683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/147.css#L10683) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/147.css#L40)

```diff
- .ShaderPackPublishForm {
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverActions {
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L42-L43` → after: `L10685-L10687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR10685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L10685-L10687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/147.css#L10685-L10687) · [Before (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/147.css#L42-L43)

```diff
-   flex-direction: column;
-   gap: .75rem
+   flex-wrap: wrap;
+   gap: 6px;
+   justify-content: flex-end
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L46-L49` → after: `L10690-L10691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR10690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L10690-L10691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/147.css#L10690-L10691) · [Before (L46-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/147.css#L46-L49)

```diff
- .ShaderPackPublishForm .ShaderPackPublishIntro {
-   color: #d2d2d2;
-   font-size: 1.1rem;
-   margin: 0
+ .ReplayViewerPopover.ReplayTimelineSelectionPopover {
+   padding: 8px
```

#### 12. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L52-L54` → after: `L10694-L10698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR10694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L10694-L10698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/147.css#L10694-L10698) · [Before (L52-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/147.css#L52-L54)

```diff
- .ShaderPackPublishForm .ShaderPackPublishLink {
-   color: #ffb914;
-   text-decoration: underline
+ .ReplayViewerPopover.ReplayTimelineSelectionPopover .ReplayTimelineSelectionPopoverActions {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   gap: 6px
```

#### 13. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L57-L58` → after: `L10701-L10719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR10701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L10701-L10719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/147.css#L10701-L10719) · [Before (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/147.css#L57-L58)

```diff
- .ShaderPackPublishForm .ShaderPackPublishSummary {
-   background-color: rgba(57, 73, 128, .4);
+ .ReplayViewerPopover.ReplayTimelineSelectionPopover .ReplayTimelineSelectionPopoverActions .ReplayViewerActionButton.Quiet {
+   opacity: .75
+ }
+ 
+ .ReplayViewerPopover.ReplayUiVisibilityPopover {
+   width: min(360px, 100vw - 24px)
+ }
+ 
+ .ReplayViewerPopover.ReplayUiVisibilityPopover .ReplayUiVisibilityPopoverHeader {
+   margin-bottom: 10px
+ }
+ 
+ .ReplayViewerPopover.ReplayUiVisibilityPopover .ReplayUiVisibilityPopoverTitle {
+   color: #ffce5b;
+   font-size: 14px;
+   font-weight: 700
+ ... (3 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L61-L62` → after: `L10722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR10722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L10722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/147.css#L10722) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/147.css#L61-L62)

```diff
-   gap: .5rem;
-   padding: .75rem
+   gap: 8px
```

#### 15. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L65-L68` → after: `L10725-L10747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR10725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L10725-L10747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/147.css#L10725-L10747) · [Before (L65-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/147.css#L65-L68)

```diff
- .ShaderPackPublishForm .ShaderPackPublishSummary .ShaderPackPublishPackName {
-   font-size: 1.3rem;
-   font-weight: 700;
-   overflow-wrap: anywhere
+ .ReplayViewerPopover.ReplayUiVisibilityPopover .ReplayUiVisibilityPopoverCheck {
+   align-items: center;
+   color: #f6f6f6;
+   cursor: pointer;
+   display: flex;
+   font-size: 13px;
+   gap: 8px
+ }
+ 
+ .CubicBezierEasingEditor {
+   align-items: center;
+   display: flex;
+   flex-direction: column;
+   gap: 8px
+ }
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L71` → after: `L10750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR10750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L10750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/147.css#L10750) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/147.css#L71)

```diff
- .ShaderPackPublishForm .ShaderPackPublishSummary .ShaderPackPublishPackSize {
+ .CubicBezierEasingEditor .CubicBezierEasingEditorReadout {
```

#### 17. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L73` → after: `L10752-L10764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR10752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L10752-L10764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/147.css#L10752-L10764) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/147.css#L73)

```diff
-   font-size: 1rem
+   font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
+   font-size: 11px;
+   text-align: center;
+   word-break: break-all
+ }
+ 
+ .ReplayTimelineMoments {
+   --replay-moment-size: 14px;
+   --replay-moment-spacing: var(--replay-moment-size);
+   --replay-moment-bottom: 1px;
+   inset: 0;
+   pointer-events: none;
+   position: absolute
```

#### 18. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L76` → after: `L10767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR10767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L10767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/147.css#L10767) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/147.css#L76)

```diff
- .ShaderPackPublishForm .ShaderPackPublishNote {
+ .ReplayTimelineMoment {
```

#### 19. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L78` → after: `L10769-L10771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR10769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L10769-L10771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/147.css#L10769-L10771) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/147.css#L78)

```diff
-   color: #82b3f5;
+   border: 1px solid #1d2540;
+   bottom: var(--replay-moment-bottom);
+   cursor: pointer;
```

#### 20. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L80-L82` → after: `L10773-L10784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR10773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L10773-L10784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/147.css#L10773-L10784) · [Before (L80-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/147.css#L80-L82)

```diff
-   font-size: 1.05rem;
-   gap: .5rem;
-   overflow-wrap: anywhere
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
+   width: var(--replay-moment-size);
+   z-index: 3
```

#### 21. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L85-L86` → after: `L10787-L10796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR10787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L10787-L10796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/147.css#L10787-L10796) · [Before (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/147.css#L85-L86)

```diff
- .ShaderPackPublishForm .ShaderPackPublishNote.Ready {
-   color: #1dd06d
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

#### 22. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L89-L90` → after: `L10799-L10801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR10799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L10799-L10801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/147.css#L10799-L10801) · [Before (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/147.css#L89-L90)

```diff
- .ShaderPackPublishForm .ShaderPackPublishNote.Warning {
-   color: #ffd572
+ .ReplayTimelineMoment[data-tone=good] {
+   background: #1dd06d;
+   color: #1d2540
```

#### 23. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L93-L94` → after: `L10804-L10902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR10804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L10804-L10902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/147.css#L10804-L10902) · [Before (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/147.css#L93-L94)

```diff
- .ShaderPackPublishForm .ShaderPackPublishNote.Error {
-   color: #f39898
+ .ReplayTimelineMoment[data-tone=bad] {
+   background: #e94646;
+   color: #fff
+ }
+ 
+ .ReplayTimelineMoment[data-tone=neutral] {
+   background: #d2d2d2;
+   color: #1d2540
+ }
+ 
+ @media(hover:hover) {
+   .ReplayTimelineMoment:hover {
+     outline: 2px solid #f6f6f6;
+     z-index: 6
+   }
+ }
+ ... (83 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L97` → after: `L10905-L10906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR10905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L10905-L10906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/147.css#L10905-L10906) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/147.css#L97)

```diff
- .ShaderPackPublishForm .ShaderPackPublishField {
+ .ReplayFreecamTouchControls .ReplayFreecamVerticalButtons {
+   bottom: 50vh;
```

#### 25. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L100-L101` → after: `L10909-L10913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR10909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L10909-L10913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/147.css#L10909-L10913) · [Before (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/147.css#L100-L101)

```diff
-   font-size: 1.1rem;
-   gap: .3rem
+   gap: calc(var(--touch-unit)*.75);
+   pointer-events: none;
+   position: absolute;
+   right: calc(var(--touch-unit)*1.25);
+   transform: translateY(50%)
```

#### 26. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L104-L107` → after: `L10916-L10930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR10916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L10916-L10930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/147.css#L10916-L10930) · [Before (L104-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/147.css#L104-L107)

```diff
- .ShaderPackPublishForm .ShaderPackPublishField .ShaderPackPublishInput {
-   font-size: 1.1rem;
-   padding: .4rem .5rem;
-   text-align: left
+ .ReplayFreecamTouchControls .ReplayFreecamVerticalButton {
+   align-items: center;
+   background-color: rgba(29, 37, 64, .6);
+   border: none;
+   display: flex;
+   height: calc(var(--touch-unit)*3.5);
+   justify-content: center;
+   padding: 0;
+   pointer-events: auto;
+   position: relative;
+   text-shadow: -1px -1px 0 #000, -1px 0 0 #000, -1px 1px 0 #000, 0 -1px 0 #000, 0 0 0 #000, 0 1px 0 #000, 1px -1px 0 #000, 1px 0 0 #000, 1px 1px 0 #000;
+   touch-action: none;
+   -webkit-user-select: none;
+   user-select: none;
+   width: calc(var(--touch-unit)*3.5)
```

#### 27. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L110-L112` → after: `L10933-L10935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR10933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L10933-L10935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/147.css#L10933-L10935) · [Before (L110-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/147.css#L110-L112)

```diff
- .ShaderPackPublishForm .ShaderPackPublishField .ShaderPackPublishDescription {
-   min-height: 5rem;
-   resize: vertical
+ .ReplayFreecamTouchControls .ReplayFreecamVerticalButton .svg-inline--fa,
+ .ReplayFreecamTouchControls .ReplayFreecamVerticalButton.svg-inline--fa {
+   paint-order: stroke fill
```

#### 28. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L115-L117` → after: `L10938-L10955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR10938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L10938-L10955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/147.css#L10938-L10955) · [Before (L115-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/147.css#L115-L117)

```diff
- .ShaderPackPublishForm .ShaderPackPublishField .ShaderPackPublishHint {
-   color: #ffd572;
-   font-size: .95rem
+ .ReplayFreecamTouchControls .ReplayFreecamVerticalButton .svg-inline--fa path:only-of-type,
+ .ReplayFreecamTouchControls .ReplayFreecamVerticalButton.svg-inline--fa path:only-of-type {
+   stroke: #000;
+   vector-effect: non-scaling-stroke;
+   stroke-width: 2px;
+   stroke-linejoin: round
+ }
+ 
+ @media(pointer:coarse) {
+   .ReplayFreecamTouchControls .ReplayFreecamVerticalButton:before {
+     content: "";
+     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     position: absolute
+   }
+ }
+ 
+ ... (2 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L120-L121` → after: `L10958-L10959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR10958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L10958-L10959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/147.css#L10958-L10959) · [Before (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/147.css#L120-L121)

```diff
- .ShaderPackPublishForm .ShaderPackPublishButton {
-   align-self: flex-start
+ .TouchKeysRound .ReplayFreecamTouchControls .ReplayFreecamVerticalButton {
+   border-radius: 50%
```

#### 30. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L124` → after: `L10962-L10977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR10962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L10962-L10977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/147.css#L10962-L10977) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/147.css#L124)

```diff
- .ShaderPackDiagnostics {
+ .ReplayFreecamTouchControls .ReplayFreecamVerticalIcon {
+   color: #fff;
+   font-size: calc(var(--touch-unit)*2);
+   pointer-events: none
+ }
+ 
+ .SpectatorViewCatcher {
+   inset: 0;
+   pointer-events: auto;
+   position: absolute;
+   touch-action: none;
+   z-index: 0
+ }
+ 
+ .SpectatorBannerLayer {
+   align-items: center;
```

#### 31. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L127` → after: `L10980-L11041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR10980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L10980-L11041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/147.css#L10980-L11041) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/147.css#L127)

```diff
-   font-size: 1rem;
+   inset: 0;
+   pointer-events: none;
+   position: absolute;
+   z-index: 6
+ }
+ 
+ .SpectatorRibbon {
+   background: linear-gradient(90deg, transparent, rgba(23, 29, 51, .6) 15%, rgba(23, 29, 51, .6) 85%, transparent);
+   margin-top: calc(var(--InGameHeaderRowsHeight, 2.5rem) + .25rem);
+   padding: .4rem 2.5rem
+ }
+ 
+ .SpectatorRibbon .SpectatorRibbonTitle {
+   align-items: center;
+   color: #ffb914;
+   display: flex;
+ ... (46 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L129-L131` → after: `L11043-L11053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR11043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L11043-L11053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/147.css#L11043-L11053) · [Before (L129-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/147.css#L129-L131)

```diff
-   list-style: none;
-   margin: 0;
-   overflow-wrap: anywhere;
+   justify-content: center;
+   min-height: max(34px, 2.2rem);
+   white-space: nowrap
+ }
+ 
+ .SpectatorControlsBar .SpectatorButtonKey {
+   font-size: .75rem;
+   margin-bottom: 0
+ }
+ 
+ .SpectatorControlsBar .SpectatorIconButton .ButtonBody {
```

#### 33. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L135-L138` → after: `L11057-L11059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR11057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L11057-L11059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/147.css#L11057-L11059) · [Before (L135-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/147.css#L135-L138)

```diff
- .ShaderPackDiagnostics .ShaderPackDiagnosticLocation {
-   color: #ffb914;
-   font-family: monospace;
-   margin-right: .5rem
+ .SpectatorControlsBar .SpectatorIconButton .SpectatorButtonInner {
+   min-height: max(30px, 1.9rem);
+   width: max(30px, 1.9rem)
```

#### 34. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L141-L143` → after: `L11062-L11067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR11062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L11062-L11067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/147.css#L11062-L11067) · [Before (L141-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/147.css#L141-L143)

```diff
- .ShaderPackDiagnostics .ShaderPackDiagnosticVariants {
-   color: #adadad;
-   margin-left: .5rem
+ .SpectatorControlsBar .SpectatorPlayAgain {
+   font-size: max(15px, 1.15rem)
+ }
+ 
+ .SpectatorControlsBar .SpectatorPlayAgain .SpectatorButtonInner {
+   min-height: max(40px, 2.6rem)
```

#### 35. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L245-L248` → after: `L11169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR11169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L11169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/147.css#L11169) · [Before (L245-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/147.css#L245-L248)

```diff
- .ShaderPackDropZone {
-   align-items: center;
-   border: 1px solid #ffb914;
-   box-sizing: border-box;
+ .LobbyLeaderboardPage {
```

#### 36. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L251-L254` → after: `L11173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR11173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L11173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/147.css#L11173) · [Before (L251-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/147.css#L251-L254)

```diff
-   gap: 1rem;
-   justify-content: center;
-   min-height: 12rem;
-   padding: 2rem 1rem
+   min-height: 0
```

#### 37. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L257-L261` → after: `L11176-L11187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR11176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L11176-L11187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/147.css#L11176-L11187) · [Before (L257-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/147.css#L257-L261)

```diff
- .ShaderPackDropZone .ShaderPackDropZoneIcon {
-   font-size: 3rem;
-   opacity: .4;
-   text-shadow: 0 0 0 #000;
-   transition: opacity .3s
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

#### 38. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L264-L267` → after: `L11190-L11192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR11190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L11190-L11192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/147.css#L11190-L11192) · [Before (L264-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/147.css#L264-L267)

```diff
- .ShaderPackDropZone .ShaderPackDropZoneInstructions {
-   color: #d2d2d2;
-   font-size: 1.2rem;
-   text-align: center
+ .LobbyLeaderboardPage .LobbyLeaderboard table {
+   border-collapse: separate;
+   border-spacing: 0
```

#### 39. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L270-L271` → after: `L11195-L11198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR11195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L11195-L11198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/147.css#L11195-L11198) · [Before (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/147.css#L270-L271)

```diff
- .ShaderPackDropZone.ActiveDrag .ShaderPackDropZoneIcon {
-   opacity: 1
+ .LobbyLeaderboardPage .LobbyLeaderboard thead th {
+   position: sticky;
+   top: 0;
+   z-index: 3
```

#### 40. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L274-L276` → after: `L11201-L11207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR11201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L11201-L11207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/147.css#L11201-L11207) · [Before (L274-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/147.css#L274-L276)

```diff
- .ShaderPackDropZone.Disabled {
-   opacity: .5;
-   pointer-events: none
+ .LobbyLeaderboard {
+   background-color: #2e3a66;
+   display: flex;
+   flex: none;
+   font-size: 1.25rem;
+   overflow-x: auto;
+   width: 100%
```

#### 41. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L279` → after: `L11210-L11320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR11210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L11210-L11320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/147.css#L11210-L11320) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/147.css#L279)

```diff
- .PackPickButtons {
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
+   --boxArt: none;
+   --boxArtOrigin: padding-box;
+   --boxArtPosition: 0 0;
+   --boxArtSize: auto;
+   --boxArtRepeat: repeat;
+   background-image: linear-gradient(var(--boxStripColour), var(--boxStripColour)), linear-gradient(var(--boxEdgeColour), var(--boxEdgeColour)), linear-gradient(var(--boxEdgeColour), var(--boxEdgeColour)), linear-gradient(var(--boxEdgeColour), var(--boxEdgeColour)), linear-gradien … [truncated]
+ ... (95 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L281-L283` → after: `L11322-L11361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR11322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L11322-L11361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/147.css#L11322-L11361) · [Before (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/147.css#L281-L283)

```diff
-   flex-wrap: wrap;
-   gap: .75rem;
-   justify-content: center
+   gap: .5em
+ }
+ 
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
+ ... (24 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/169.css` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/css/169.css` (84 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb)

#### 1. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L1)

```diff
- .ShaderPackBrowse {
+ .GameInformation {
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L4-L20` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L4-L6) · [Before (L4-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L4-L20)

```diff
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
-   display: flex;
-   flex-direction: column;
-   gap: .5rem;
- ... (1 more removed lines; see GitHub link above)
+   flex-grow: 1;
+   isolation: isolate;
+   z-index: 1
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L23-L28` → after: `L9-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L9-L15) · [Before (L23-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L23-L28)

```diff
- .ShaderPackBrowse .ShaderPackBrowseHeader .ShaderPackBrowseHeaderRow {
-   align-items: center;
-   display: flex;
-   flex-wrap: wrap;
-   font-size: 1.2rem;
-   gap: .5rem
+ .GameInformation.GameInformationFadeIn {
+   animation-duration: .3s;
+   animation-duration: .2s;
+   animation-fill-mode: backwards;
+   animation-iteration-count: 1;
+   animation-name: fadeIn;
+   isolation: isolate
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L31-L33` → after: `L18-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L18-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L18-L23) · [Before (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L31-L33)

```diff
- .ShaderPackBrowse .ShaderPackBrowseHeader .ShaderPackBrowseTabs {
-   display: flex;
-   gap: .5rem
+ .GameInformation.GameInformationReleaseCountdown .CustomLobbyListInner,
+ .GameInformation.GameInformationReleaseCountdown .GameInformationBottom .LobbyCollectionHeader,
+ .GameInformation.GameInformationReleaseCountdown .GameInformationTopBackgroundImage,
+ .GameInformation.GameInformationReleaseCountdown .GameInformationTopLeftBody {
+   filter: grayscale(100%) brightness(80%) !important;
+   pointer-events: none
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L36-L41` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L26) · [Before (L36-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L36-L41)

```diff
- .ShaderPackBrowse .ShaderPackBrowseHeader .ShaderPackBrowseTabs .ShaderPackBrowseSort .BloxdDropdownControl {
-   align-items: center;
-   background-color: transparent;
-   background-image: none;
-   border: max(min(4px, .15em), 2px) solid #d2d2d2;
-   box-shadow: none;
+ .GameInformation .GameInformationDescription {
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L43-L58` → after: `L28-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L28-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L28-L32) · [Before (L43-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L43-L58)

```diff
-   cursor: pointer;
-   display: flex;
-   font-weight: inherit;
-   gap: .3em;
-   justify-content: center;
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
+   font-size: 1.5rem;
+   font-weight: 600;
+   margin: 0;
+   max-width: 50rem;
+   text-align: center
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L61-L62` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L35-L36) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L61-L62)

```diff
- .ShaderPackBrowse .ShaderPackBrowseHeader .ShaderPackBrowseTabs .ShaderPackBrowseSort .BloxdDropdownControl.pad-focused {
-   border-color: #b3820e
+ .GameInformation .GameInformationDescriptionBelow {
+   display: none
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L65-L67` → after: `L39-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L39-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L39-L41) · [Before (L65-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L65-L67)

```diff
- @media(hover:none) {
-   .ShaderPackBrowse .ShaderPackBrowseHeader .ShaderPackBrowseTabs .ShaderPackBrowseSort .BloxdDropdownControl:active {
-     border-color: #b3820e
+ @media(orientation:portrait)and (max-width:600px) {
+   .GameInformation .GameInformationTop:has(.GameEventPanel) .GameInformationTopLeft .GameInformationDescription {
+     display: none
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L71-L72` → after: `L44-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L44-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L44-L52) · [Before (L71-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L71-L72)

```diff
- .ShaderPackBrowse .ShaderPackBrowseHeader .ShaderPackBrowseTabs .ShaderPackBrowseSort .Dropdown-arrow-wrapper {
-   display: flex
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

#### 10. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L75-L78` → after: `L55-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L55-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L55-L63) · [Before (L75-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L75-L78)

```diff
- .ShaderPackBrowse .ShaderPackBrowseHeader .ShaderPackBrowseTabs .ShaderPackBrowseSort .BloxdDropdownArrow {
-   border-color: currentColor transparent transparent;
-   position: static;
-   transform: none
+ .GameInformation .GameInformationInner {
+   align-items: flex-start;
+   box-sizing: border-box;
+   display: flex;
+   flex-direction: column;
+   flex-grow: 1;
+   left: 0;
+   top: 0;
+   width: 100%
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L81-L82` → after: `L66-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L66-L67) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L81-L82)

```diff
- .ShaderPackBrowse .ShaderPackBrowseHeader .ShaderPackBrowseTabs .ShaderPackBrowseSort .is-open .BloxdDropdownArrow {
-   border-color: transparent transparent currentColor
+ .GameInformation .GameInformationInner:has(>.GameInformationBottom) .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody:after {
+   min-height: 0
```

#### 12. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L85-L86` → after: `L70-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L70-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L70-L78) · [Before (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L85-L86)

```diff
- .ShaderPackBrowse .ShaderPackBrowseHeader .ShaderPackBrowseTabs .ShaderPackBrowseSort .Dropdown-placeholder {
-   width: auto
+ .GameInformation .GameInformationInner .LobbyCollection {
+   box-sizing: border-box;
+   display: flex;
+   flex-direction: column;
+   font-size: 1.2rem;
+   gap: .5rem;
+   opacity: 1;
+   transition: opacity .1s;
+   width: 100%
```

#### 13. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L89-L91` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L81-L82) · [Before (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L89-L91)

```diff
- .ShaderPackBrowse .ShaderPackBrowseHeader .ShaderPackBrowseTabs .ShaderPackBrowseSort.Active .BloxdDropdownControl {
-   border-color: #ffb914;
-   color: #ffb914
+ .GameInformation .GameInformationInner .LobbyCollection.LobbyCollectionHidden {
+   opacity: 0
```

#### 14. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L94-L98` → after: `L85-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L85-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L85-L87) · [Before (L94-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L94-L98)

```diff
- .ShaderPackBrowse .ShaderPackBrowseHeader .ShaderPackBrowseDivider {
-   background-color: #a4a4a4;
-   height: 2rem;
-   margin: 0 .5rem;
-   width: .2rem
+ .GameInformation .GameInformationInner .LobbyCollection.RecentLobbyCollection {
+   align-items: center;
+   flex-direction: row
```

#### 15. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L101-L102` → after: `L90-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L90-L91) · [Before (L101-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L101-L102)

```diff
- .ShaderPackBrowse .ShaderPackBrowseHeader .ShaderPackBrowseSearch {
-   align-items: stretch;
+ .GameInformation .GameInformationInner .LobbyCollection .LobbyCollectionHeader {
+   align-items: center;
```

#### 16. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L104-L105` → after: `L93-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L93-L94) · [Before (L104-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L104-L105)

```diff
-   height: 2.6rem;
-   min-width: 0
+   flex-wrap: wrap;
+   gap: .75rem
```

#### 17. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L108-L110` → after: `L97-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L97-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L97-L102) · [Before (L108-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L108-L110)

```diff
- .ShaderPackBrowse .ShaderPackBrowseHeader .ShaderPackBrowseSearch:has(.ShaderPackBrowseSearchInput:focus) .ShaderPackBrowseSearchIcon {
-   --inputSlabEdge: #ffb914;
-   border-color: #ffb914
+ @media(pointer:coarse) {
+   .GameInformation .GameInformationInner .LobbyCollection .LobbyCollectionHeader .SecondaryButton {
+     box-sizing: border-box;
+     min-height: 44px;
+     min-width: 44px
+   }
```

#### 18. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L113` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L105) · [Before (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L113)

```diff
- .ShaderPackBrowse .ShaderPackBrowseHeader .ShaderPackBrowseSearch .ShaderPackBrowseSearchIcon {
+ .GameInformation .GameInformationInner .LobbyCollection .LobbyCollectionHeader .LobbyCollectionTitle {
```

#### 19. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L126-L138` → after: `L109-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L109-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L109-L114) · [Before (L126-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L126-L138)

```diff
-   font-size: 1.2rem;
-   justify-content: center;
-   padding-bottom: calc(.25em + .2rem);
-   padding-inline: .6rem .2rem
- }
- 
- .ShaderPackBrowse .ShaderPackBrowseHeader .ShaderPackBrowseSearch .ShaderPackBrowseSearchIcon:focus {
-   --inputSlabEdge: #ffb914;
-   box-shadow: inset -.2rem 0 0 0 #ffb914, inset 0 -.2rem 0 0 #ffb914, inset 0 calc(-.25em + -.2rem) 0 0 #1d2540
- }
- 
- .ShaderPackBrowse .ShaderPackBrowseHeader .ShaderPackBrowseSearch .ShaderPackBrowseSearchIcon {
-   border-right-width: 0
+   font-size: 1.5rem;
+   gap: .5rem;
+   line-height: 1em;
+   margin: 0;
+   padding-right: .5rem;
+   text-align: left
```

#### 20. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L141-L142` → after: `L117-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L117-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L117-L119) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L141-L142)

```diff
- .ShaderPackBrowse .ShaderPackBrowseHeader .ShaderPackBrowseSearch .ShaderPackBrowseSearchIcon svg {
-   font-size: 1.4rem
+ .GameInformation .GameInformationInner .LobbyCollection .LobbyCollectionHeader .LobbyCollectionTitle .LobbyCollectionTitleText {
+   padding: .2rem .4rem;
+   position: relative
```

#### 21. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L145-L151` → after: `L122-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L122-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L122-L128) · [Before (L145-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L145-L151)

```diff
- .ShaderPackBrowse .ShaderPackBrowseHeader .ShaderPackBrowseSearch .ShaderPackBrowseSearchInput {
-   border-radius: 0;
-   font-size: 1.2rem;
-   min-width: 0;
-   padding-inline: .3rem;
-   padding-top: 0;
-   text-align: left
+ .GameInformation .GameInformationInner .LobbyCollection .LobbyCollectionHeader .LobbyCollectionTitle .LobbyCollectionTitleText .LobbyCollectionTitleTextBackground {
+   height: 100%;
+   left: 0;
+   position: absolute;
+   top: 0;
+   width: 100%;
+   z-index: -1
```

#### 22. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L154-L161` → after: `L131-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L131-L133) · [Before (L154-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L154-L161)

```diff
- .ShaderPackBrowse .ShaderPackBrowseHeader .ShaderPackBrowseSearch .ShaderPackBrowseSearchInput:has(+.NewButton) {
-   background-image: linear-gradient(hsla(0, 0%, 96%, .12), hsla(0, 0%, 96%, .12)), linear-gradient(hsla(0, 0%, 96%, .12), hsla(0, 0%, 96%, .12)), linear-gradient(hsla(0, 0%, 96%, .12), hsla(0, 0%, 96%, .12)), linear-gradient(hsla(0, 0%, 96%, .12), hsla(0, 0%, 96%, .12));
-   background-position: left 0 top 0, left 0 bottom calc(.25em + .2rem), left 0 top .15rem, right 0 top .15rem;
-   background-repeat: no-repeat;
-   background-size: 100% .15rem, 100% .15rem, 0 calc(100% - .25em - .5rem), 0 calc(100% - .25em - .5rem);
-   border-width: .2rem .2rem 0;
-   box-shadow: inset 0 -.2rem 0 0 var(--inputSlabEdge, #101010), inset 0 calc(-.25em + -.2rem) 0 0 #1d2540;
-   padding-bottom: calc(.25em + .2rem)
+ .GameInformation .GameInformationInner .LobbyCollection .LobbyCollectionHeader.SandboxWorldsLobbyCollectionHeader {
+   --fa-primary-color: #463bd9;
+   --fa-secondary-color: #ffb914
```

#### 23. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L164-L166` → after: `L136-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L136-L138) · [Before (L164-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L164-L166)

```diff
- .ShaderPackBrowse .ShaderPackBrowseHeader .ShaderPackBrowseSearch .ShaderPackBrowseSearchInput:has(+.NewButton):focus {
-   --inputSlabEdge: #ffb914;
-   box-shadow: inset -.2rem 0 0 0 #ffb914, inset 0 -.2rem 0 0 #ffb914, inset 0 calc(-.25em + -.2rem) 0 0 #1d2540
+ .GameInformation .GameInformationInner .LobbyCollection .LobbyCollectionHeader.SandboxWorldsLobbyCollectionHeader .LobbyCollectionTitleText .LobbyCollectionTitleTextBackground {
+   background-image: linear-gradient(20deg, #463bd9 20%, #ffb914);
+   opacity: .8
```

#### 24. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L169-L171` → after: `L141-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L141-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L141-L143) · [Before (L169-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L169-L171)

```diff
- .ShaderPackBrowse .ShaderPackBrowseHeader .ShaderPackBrowseSearch .ShaderPackBrowseSearchInput:has(+.NewButton) {
-   border-left-width: 0;
-   border-right-width: 0
+ .GameInformation .GameInformationInner .LobbyCollection .CustomLobbyList {
+   height: 12rem;
+   width: 100%
```

#### 25. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L174` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L146) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L174)

```diff
- .ShaderPackBrowse .ShaderPackBrowseHeader .ShaderPackBrowseSearch .NewButton {
+ .GameInformation .GameInformationInner .LobbyCollection .CustomLobbyList .CustomLobbyListInner {
```

#### 26. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L179-L180` → after: `L149-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L149-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L149-L154) · [Before (L179-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L179-L180)

```diff
-   font-size: 1.2rem;
-   justify-content: center
+   flex-wrap: wrap;
+   gap: 1rem;
+   justify-content: flex-start;
+   min-width: 0;
+   padding-bottom: calc(250px + 2rem);
+   width: 100%
```

#### 27. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L183-L184` → after: `L157-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L157-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L157-L161) · [Before (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L183-L184)

```diff
- .ShaderPackBrowse .ShaderPackBrowseHeader .ShaderPackBrowseSearch .NewButton .ButtonBody {
-   padding: 0 .4rem
+ .GameInformation .GameInformationInner .LobbyCollection .CustomLobbyList .CustomLobbyListInner:has(+.GameInformationPageContentAnchor .GamePageContent) {
+   align-content: flex-start;
+   box-sizing: border-box;
+   min-height: 100%;
+   padding-bottom: 1rem
```

#### 28. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L187-L188` → after: `L164-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L164-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L164-L170) · [Before (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L187-L188)

```diff
- .ShaderPackBrowse .ShaderPackBrowseHeader .ShaderPackBrowseFilterToggle.Open {
-   color: #ffb914
+ .GameInformation .GameInformationInner .LobbyCollection .CustomLobbyList .CustomLobbyListInner .CustomLobbyLoader {
+   align-items: flex-start;
+   align-self: stretch;
+   display: flex;
+   font-size: 2.5rem;
+   justify-content: flex-start;
+   padding: 0 1rem
```

#### 29. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L191-L192` → after: `L173-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L173-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L173-L175) · [Before (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L191-L192)

```diff
- .ShaderPackBrowse .ShaderPackBrowseHeader .ShaderPackBrowseSpace {
-   flex-grow: 1
+ .GameInformation .GameInformationInner .LobbyCollection .CustomLobbyList .CustomLobbyListInner .CreateCustomLobby .svg-inline--fa {
+   color: #ffb914;
+   font-size: 2.2rem
```

#### 30. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L195-L206` → after: `L178-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L178-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L178-L183) · [Before (L195-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L195-L206)

```diff
- .ShaderPackBrowse .ShaderPackBrowseHeader .ShaderPackBrowseFeatures {
-   grid-gap: .4rem;
-   display: grid;
-   gap: .4rem;
-   grid-auto-columns: 1fr;
-   grid-auto-flow: column;
-   margin: -4px;
-   max-width: calc(100% + 8px);
-   overflow-x: auto;
-   padding: 4px;
-   width: -moz-fit-content;
-   width: fit-content
+ .GameInformation .GameInformationInner .GameInformationTop {
+   align-items: stretch;
+   display: flex;
+   flex-grow: 1;
+   justify-content: flex-start;
+   width: 100%
```

#### 31. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L209-L210` → after: `L186-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L186-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L186-L189) · [Before (L209-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L209-L210)

```diff
- .ShaderPackBrowse .ShaderPackBrowseHeader .ShaderPackBrowseFeatures .ShaderPackBrowseFeature {
-   font-size: 1.2rem
+ @media(orientation:portrait) {
+   .GameInformation .GameInformationInner .GameInformationTop {
+     flex-wrap: wrap
+   }
```

#### 32. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L213-L217` → after: `L192-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L192-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L192-L194) · [Before (L213-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L213-L217)

```diff
- .ShaderPackBrowse .ShaderPackBrowseHeader .ShaderPackBrowseFeatures .ShaderPackBrowseFeature .ShaderPackBrowseFeatureLabel {
-   display: inline-grid;
-   font-size: .8333333333em;
-   text-align: center;
-   vertical-align: top
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopBackgroundContainer .GameInformationTopBackgroundColor,
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopBackgroundContainer .GameInformationTopBackgroundImage {
+   pointer-events: none
```

#### 33. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L220-L221` → after: `L197-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L197-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L197-L220) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L220-L221)

```diff
- .ShaderPackBrowse .ShaderPackBrowseHeader .ShaderPackBrowseFeatures .ShaderPackBrowseFeature .ShaderPackBrowseFeatureLabel>span {
-   grid-area: 1/1
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopBackgroundContainer .GameInformationTopBackgroundColor {
+   background-color: #1d2540;
+   height: 100%;
+   left: 0;
+   position: absolute;
+   top: 0;
+   width: 100%;
+   z-index: 1
+ }
+ 
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopBackgroundContainer .GameInformationTopBackgroundImage {
+   --progressiveImagePosition: 50% 30%;
+   background-position: var(--progressiveImagePosition);
+   background-size: cover;
+   filter: brightness(.4) blur(.25em);
+   height: 95vh;
+ ... (8 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L224-L225` → after: `L223-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L223-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L223-L226) · [Before (L224-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L224-L225)

```diff
- .ShaderPackBrowse .ShaderPackBrowseHeader .ShaderPackBrowseFeatures .ShaderPackBrowseFeature .ShaderPackBrowseFeatureLabel .ShaderPackBrowseFeatureReserve {
-   visibility: hidden
+ @media(prefers-reduced-motion:reduce) {
+   .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopBackgroundContainer .GameInformationTopBackgroundImage {
+     transition: none
+   }
```

#### 35. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L228-L230` → after: `L229-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L229-L230) · [Before (L228-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L228-L230)

```diff
- .ShaderPackBrowse .ShaderPackBrowseHeader .ShaderPackBrowseFeatures .ShaderPackBrowseFeature.Without {
-   color: #ee6f6f;
-   text-decoration: line-through
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopBackgroundContainer .GameInformationTopBackgroundImage .ProgressiveImagePlaceholder {
+   background-color: #1d2540
```

#### 36. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L233` → after: `L233-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L233-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L233-L235) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L233)

```diff
- .ShaderPackBrowse .ShaderPackBrowseScenes {
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft {
+   align-items: flex-start;
+   box-sizing: border-box;
```

#### 37. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L235` → after: `L237-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L237-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L237-L245) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L235)

```diff
-   flex-direction: column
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

#### 38. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L238-L240` → after: `L248-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L248-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L248-L255) · [Before (L238-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L238-L240)

```diff
- .ShaderPackBrowse .ShaderPackBrowseScenes .ShaderPackViewPicker {
-   margin: 0 auto;
-   max-width: 100%
+ @media(orientation:portrait) {
+   .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft {
+     height: auto
+   }
+ 
+   .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft:has(~.GameEventPanel) .GameInformationTopLeftBody:after {
+     min-height: 0
+   }
```

#### 39. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L243` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L258) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L243)

```diff
- .ShaderPackBrowse .ShaderPackBrowseResults {
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody {
```

#### 40. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L247-L248` → after: `L262-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L262-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L262-L264) · [Before (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L247-L248)

```diff
-   margin-top: .5rem;
-   transition: opacity .15s;
+   flex-grow: 1;
+   gap: 2rem;
+   justify-content: flex-start;
```

#### 41. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L252` → after: `L268-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L268-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L268-L278) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L252)

```diff
- .ShaderPackBrowse .ShaderPackBrowseResults .ShaderPackBrowseMessage {
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody:after,
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody:before {
+   content: "";
+   flex: 1 0
+ }
+ 
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody:after {
+   min-height: max(0px, var(--home-page-ad-clearance, 0px) - 3rem)
+ }
+ 
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader {
```

#### 42. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L257-L260` → after: `L282-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L282-L283) · [Before (L257-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L257-L260)

```diff
-   font-size: 1.2rem;
-   gap: 1rem;
-   padding-top: 4rem;
-   text-align: center
+   gap: .75rem;
+   position: relative
```

#### 43. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L263-L264` → after: `L286-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L286-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L286-L292) · [Before (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L263-L264)

```diff
- .ShaderPackBrowse .ShaderPackBrowseResults .ShaderPackBrowseMessage .LogoLoaderOuter {
-   font-size: 3rem
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationHeaderTagList {
+   align-items: stretch;
+   display: flex;
+   flex-wrap: wrap;
+   font-size: .9rem;
+   gap: .5rem;
+   justify-content: center
```

#### 44. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L267-L271` → after: `L295-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L295-L296) · [Before (L267-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L267-L271)

```diff
- .ShaderPackBrowse .ShaderPackBrowseResults .ShaderPackBrowseGrid {
-   display: grid;
-   grid-template-columns: repeat(auto-fill, minmax(min(16rem, 100%), 1fr));
-   max-width: 90rem;
-   width: 100%
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationHeaderTagList.GameInformationHeaderTagListPending {
+   visibility: hidden
```

#### 45. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L274-L276` → after: `L299-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L299-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L299-L306) · [Before (L274-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L274-L276)

```diff
- .ShaderPackBrowse .ShaderPackBrowseResults.Loading {
-   opacity: .6;
-   pointer-events: none
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationHeaderTagList .GameInformationHeaderTag {
+   align-items: center;
+   box-sizing: border-box;
+   display: flex;
+   font-weight: 800;
+   height: 2.2rem;
+   justify-content: center;
+   padding: 0 .5rem
```

#### 46. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L279-L280` → after: `L309-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L309-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L309-L312) · [Before (L279-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L279-L280)

```diff
- .ShaderPackBrowse .ShaderPackBrowsePagination {
-   margin-top: 1rem
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationHeaderTagList .GameInformationHeaderTag.newMap,
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationHeaderTagList .GameInformationHeaderTag.newMaps,
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationHeaderTagList .GameInformationHeaderTag.updated {
+   --boxArt: linear-gradient(125deg, #14924c, #1dd06d)
```

#### 47. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L283-L286` → after: `L315-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L315-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L315-L317) · [Before (L283-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L283-L286)

```diff
- .ShaderPackCard {
-   box-sizing: border-box;
-   min-width: 0;
-   padding: .35rem
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationHeaderTagList .GameInformationHeaderTag.limitedTimeGame,
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationHeaderTagList .GameInformationHeaderTag.new {
+   --boxArt: linear-gradient(125deg, #d02c2c, #e94646)
```

#### 48. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L289-L292` → after: `L320-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L320-L321) · [Before (L289-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L289-L292)

```diff
- .ShaderPackCard .ShaderPackCardTile {
-   aspect-ratio: 3/2;
-   overflow: hidden;
-   position: relative
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationHeaderTagList .GameInformationHeaderTag.ranked {
+   --boxArt: linear-gradient(125deg, #9b39d5, #a54dd9)
```

#### 49. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L295-L300` → after: `L324-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L324-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L324-L326) · [Before (L295-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L295-L300)

```diff
- .ShaderPackCard .ShaderPackCardLink {
-   color: inherit;
-   display: block;
-   height: 100%;
-   text-decoration: none;
-   width: 100%
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationHeaderTagList .GameInformationHeaderTag.popular {
+   --boxArt: linear-gradient(125deg, #ffb914, #ffce5b);
+   color: #000
```

#### 50. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L303-L307` → after: `L329-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L329-L330) · [Before (L303-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L303-L307)

```diff
- .ShaderPackCard .ShaderPackCardLink .ShaderPackCardImage {
-   display: block;
-   height: 100%;
-   object-fit: cover;
-   width: 100%
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationHeaderTagList .GameInformationHeaderTag.playerCrafted {
+   --boxArt: linear-gradient(125deg, #463bd9, #6b62e1)
```

#### 51. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L310-L315` → after: `L333-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L333-L334) · [Before (L310-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L310-L315)

```diff
- .ShaderPackCard .ShaderPackCardLink .ShaderPackCardImage.ShaderPackCardImagePending {
-   align-items: center;
-   color: #949494;
-   display: flex;
-   font-size: 2.5rem;
-   justify-content: center
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationHeaderTagList .GameInformationHeaderTag.event {
+   --boxArt: linear-gradient(125deg, #cc7522, #ff922b)
```

#### 52. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L318-L325` → after: `L337-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L337-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L337-L338) · [Before (L318-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L318-L325)

```diff
- .ShaderPackCard .ShaderPackCardLink .ShaderPackCardText {
-   align-items: flex-start;
-   bottom: 0;
-   display: flex;
-   flex-direction: column;
-   left: 0;
-   max-width: 100%;
-   position: absolute
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationHeaderTagList .GameInformationHeaderTag.CustomGameCategory {
+   --boxArt: linear-gradient(125deg, #c26e92, #f38ab6)
```

#### 53. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L328-L332` → after: `L341-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L341-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L341-L342) · [Before (L328-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L328-L332)

```diff
- .ShaderPackCard .ShaderPackCardLink .ShaderPackCardText .ShaderPackCardName,
- .ShaderPackCard .ShaderPackCardLink .ShaderPackCardText .ShaderPackCardNotice {
-   -webkit-backdrop-filter: blur(.1rem);
-   backdrop-filter: blur(.1rem);
-   background-color: rgba(57, 73, 128, .5);
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationHeaderTagList .CustomGameChip {
+   align-items: center;
```

#### 54. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L334-L336` → after: `L344-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L344-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L344-L350) · [Before (L334-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L334-L336)

```diff
-   font-size: 1rem;
-   max-width: 100%;
-   padding: .1rem .5rem
+   display: flex;
+   font-weight: 800;
+   gap: .5rem;
+   height: 2.2rem;
+   justify-content: center;
+   padding: 0 .5rem;
+   position: relative
```

#### 55. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L339-L343` → after: `L353-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L353-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L353-L354) · [Before (L339-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L339-L343)

```diff
- .ShaderPackCard .ShaderPackCardLink .ShaderPackCardText .ShaderPackCardName {
-   color: #fff;
-   overflow-x: hidden;
-   text-overflow: ellipsis;
-   white-space: nowrap
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationHeaderTagList .CustomGameChip.CustomGameChipOwner {
+   padding-right: 0
```

#### 56. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L346-L356` → after: `L357-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L357-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L357-L358) · [Before (L346-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L346-L356)

```diff
- .ShaderPackCard .ShaderPackCardLink .ShaderPackCardText .ShaderPackCardNotice {
-   -webkit-line-clamp: 2;
-   -webkit-box-orient: vertical;
-   color: #82b3f5;
-   display: -webkit-box;
-   font-size: .9rem;
-   overflow-x: hidden;
-   overflow-y: hidden;
-   text-overflow: ellipsis;
-   white-space: nowrap;
-   white-space: normal
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationHeaderTagList .CustomGameChip.CustomGameChipOwner .ProfilePreview {
+   font-size: .75rem
```

#### 57. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L359-L360` → after: `L361-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L361-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L361-L362) · [Before (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L359-L360)

```diff
- .ShaderPackCard .ShaderPackCardLink .ShaderPackCardText .ShaderPackCardNotice.Warning {
-   color: #ffd572
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationHeaderTagList .CustomGameChip.CustomGameChipOwner .CustomGameChipOwnerPlaceholder {
+   width: 7rem
```

#### 58. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L363-L366` → after: `L365-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L365-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L365-L372) · [Before (L363-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L363-L366)

```diff
- .ShaderPackCard .ShaderPackCardStats {
-   display: flex;
-   gap: .4rem;
-   pointer-events: none;
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationHeaderTagList .CustomGameChip.CustomGameChipPending {
+   visibility: hidden
+ }
+ 
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationHeaderTagList .CustomGameChip .CustomGameChipLabel {
+   color: #d2d2d2;
+   font-weight: 600;
+   left: 0;
```

#### 59. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L368-L369` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L374) · [Before (L368-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L368-L369)

```diff
-   right: 0;
-   top: 0
+   transform: translateY(-100%)
```

#### 60. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L372-L373` → after: `L377-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L377-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L377-L378) · [Before (L372-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L372-L373)

```diff
- .ShaderPackCard .ShaderPackCardStats .LikeButton {
-   pointer-events: auto
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationHeaderTagList .CustomGameChip .ButtonBody {
+   padding: 0 .1rem
```

#### 61. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L376-L377` → after: `L381-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L381-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L381-L386) · [Before (L376-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L376-L377)

```diff
- .ShaderPackCard .ShaderPackCardStats .LikeButton,
- .ShaderPackCard .ShaderPackCardStats .ShaderPackCardUses {
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationHeaderTagList .CustomGameChip.GameChipUpdateCountdown {
+   --boxEdgeWidth: 2px;
+   align-items: stretch;
+   border-image: linear-gradient(125deg, #14924c, #1dd06d) 1;
+   border-image-width: 0 var(--boxEdgeWidth) var(--boxEdgeWidth);
+   border-top-width: 0;
```

#### 62. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L380` → after: `L396-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L396-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L396-L397) · [Before (L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L380)

```diff
-   height: 1.7rem
+   padding: 0 .5rem;
+   text-align: center
```

#### 63. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L383` → after: `L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L400) · [Before (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L383)

```diff
- .ShaderPackCard .ShaderPackCardStats .ShaderPackCardUses {
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationHeaderTagList .CustomGameChip.GameChipUpdateCountdown .GameChipUpdateCountdownBottom {
```

#### 64. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L385-L386` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L402) · [Before (L385-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L385-L386)

```diff
-   background-color: rgba(29, 37, 64, .4);
-   color: #d2d2d2;
+   background-color: rgba(29, 37, 64, .5);
```

#### 65. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L388-L389` → after: `L404-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L404-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L404-L408) · [Before (L388-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L388-L389)

```diff
-   gap: .3rem;
-   padding: 0 .4rem
+   flex-grow: 1;
+   font-size: 1.2rem;
+   font-weight: 700;
+   justify-content: center;
+   padding: 0 1rem
```

#### 66. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L392-L394` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L411) · [Before (L392-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L392-L394)

```diff
- .ShaderPackPreviewsNotice {
-   --diagonal: 29.3577535428deg;
-   container-type: size;
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationTitle {
```

#### 67. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L397` → after: `L415-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L415-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L415-L416) · [Before (L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L397)

```diff
-   inset: 0;
+   flex-direction: column;
+   flex-wrap: wrap;
```

#### 68. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L399-L401` → after: `L418-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L418-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L418-L419) · [Before (L399-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L399-L401)

```diff
-   overflow: hidden;
-   pointer-events: none;
-   position: absolute
+   min-height: 5rem;
+   row-gap: 1.5rem
```

#### 69. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L404-L405` → after: `L422-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L422-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L422-L426) · [Before (L404-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L404-L405)

```diff
- .ShaderPackCardTile .ShaderPackPreviewsNotice {
-   --diagonal: 33.690067526deg
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationTitle .GameInformationTitleAndChips {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   gap: 1.5rem
```

#### 70. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L408-L420` → after: `L429-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L429-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L429-L433) · [Before (L408-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L408-L420)

```diff
- .ShaderPackPreviewsNotice>span {
-   background-color: rgba(40, 51, 90, .85);
-   color: #fff;
-   flex: none;
-   font-size: 4.5cqw;
-   font-weight: 700;
-   opacity: .5;
-   padding: .2em .6em;
-   text-align: center;
-   text-transform: uppercase;
-   transform: rotate(var(--diagonal));
-   white-space: nowrap;
-   width: 150cqw
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationTitle .GameInformationTitleAndChips .GameInformationTitleText {
+   font-size: 4rem;
+   line-height: 4rem;
+   margin: 0;
+   text-align: center
```

#### 71. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L423-L426` → after: `L436-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L436-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L436-L438) · [Before (L423-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L423-L426)

```diff
- @keyframes rainbowShimmer {
-   0% {
-     transform: translateX(0)
-   }
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationTitle .GameInformationTitleAndChips .GameInformationTitleText .GameInformationTitleVariation {
+   color: #ffce5b
+ }
```

#### 72. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L428-L430` → after: `L440-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L440-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L440-L445) · [Before (L428-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L428-L430)

```diff
-   to {
-     transform: translateX(88.88889%)
-   }
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationTitle .GameInformationVariationList {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   gap: .75rem;
+   justify-content: center
```

#### 73. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L433-L436` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L448-L449) · [Before (L433-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L433-L436)

```diff
- @keyframes rainbowShimmerPosition {
-   to {
-     background-position: -200% 0
-   }
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationTitle .GameInformationVariationList.GameInformationVariationListBig .GameInformationVariation {
+   height: 6rem
```

#### 74. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L439` → after: `L452-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L452-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L452-L470) · [Before (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L439)

```diff
- @keyframes fadeIn {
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
+ }
+ 
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationTitle .GameInformationVariationList .GameInformationVariation .ProgressiveImagePlaceholder {
+   background-position: 50% 40%;
+   background-size: 150%
+ ... (3 more added lines; see GitHub link above)
```

#### 75. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L441` → after: `L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L472) · [Before (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L441)

```diff
-     opacity: 0
+     transform: translateX(-33.3333333333%)
```

#### 76. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L445` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L476) · [Before (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L445)

```diff
-     opacity: 1
+     transform: none
```

#### 77. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L449-L450` → after: `L480-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L480-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L480-L780) · [Before (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L449-L450)

```diff
- @keyframes fadeInScaleUp {
-   0% {
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationTitle .GameInformationVariationList .GameInformationVariation .ProgressiveImagePlaceholder:after {
+   animation-name: loadingShimmer150;
+   width: 150%
+ }
+ 
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationTitle .GameInformationVariationList .GameInformationVariation {
+   --boxArt: var(--variation-art, none);
+   --boxArtOrigin: padding-box;
+   --boxArtPosition: 50% 40%;
+   --boxArtSize: 150%;
+   --boxArtRepeat: repeat;
+   --boxEdgeWidth: 2px
+ }
+ 
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationTitle .GameInformationVariationList .GameInformationVariation .GameInformationVariationCCU {
+   align-items: center;
+ ... (285 more added lines; see GitHub link above)
```

#### 78. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L522` → after: `L852-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L852-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L852-L875) · [Before (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L522)

```diff
- .ShaderPackViewPicker {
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
+ }
+ 
+ ... (8 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L524-L526` → after: `L877-L884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L877-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L877-L884) · [Before (L524-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L524-L526)

```diff
-   gap: .4rem;
-   min-width: 0;
-   overflow-x: auto
+   flex-direction: column;
+   gap: 1rem;
+   left: 0;
+   padding: 1rem 1.25rem;
+   position: absolute;
+   right: 0;
+   text-align: left;
+   top: 0
```

#### 80. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L529-L539` → after: `L887-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L887-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L887-L894) · [Before (L529-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L529-L539)

```diff
- .ShaderPackViewPicker .ShaderPackViewOption {
-   aspect-ratio: 16/9;
-   background-color: #394980;
-   border: .15rem solid transparent;
-   color: inherit;
-   cursor: pointer;
-   flex-shrink: 0;
-   font: inherit;
-   padding: 0;
-   position: relative;
-   width: 7rem
+ .GameEventPanel .GameEventPanelCard:after {
+   content: "";
+   height: calc(var(--home-page-ad-clearance, 0px) + 3rem);
+   left: 0;
+   pointer-events: none;
+   position: absolute;
+   top: 100%;
+   width: 1px
```

#### 81. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L542-L546` → after: `L897-L900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L897-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L897-L900) · [Before (L542-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L542-L546)

```diff
- .ShaderPackViewPicker .ShaderPackViewOption img {
-   display: block;
-   height: 100%;
-   object-fit: cover;
-   width: 100%
+ @media(orientation:portrait) {
+   .GameEventPanel .GameEventPanelCard {
+     position: relative
+   }
```

#### 82. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L549` → after: `L903-L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L903-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L903-L910) · [Before (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L549)

```diff
- .ShaderPackViewPicker .ShaderPackViewOption span {
+ .GameEventPanel .GameEventPanelCard .GameEventPanelInfo {
+   display: flex;
+   flex-direction: column;
+   gap: .6rem;
+   min-width: 0
+ }
+ 
+ .GameEventPanel .GameEventPanelCard .GameEventPanelInfo .GameEventPanelStatus {
```

#### 83. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L552-L555` → after: `L913-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L913-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L913-L925) · [Before (L552-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L552-L555)

```diff
-   font-size: 1rem;
-   inset: 0;
-   justify-content: center;
-   position: absolute
+   flex-wrap: wrap;
+   font-size: .9rem;
+   font-weight: 800;
+   gap: .75rem
+ }
+ 
+ .GameEventPanel .GameEventPanelCard .GameEventPanelInfo .GameEventPanelStatus .GameEventPanelLive {
+   align-items: center;
+   background: linear-gradient(125deg, #cc7522, #ff922b);
+   display: flex;
+   gap: .4rem;
+   padding: .2rem .6rem;
+   text-transform: uppercase
```

#### 84. `bundles/preprod.bloxd.io/chunks/css/169.css` (Changed code · before: `L558-L559` → after: `L928-L1601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bbR928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18f99f331c4009a6c7903a7117eb062672fcb43ed457027fb96c9b5ae910b8bb) · [After (L928-L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/169.css#L928-L1601) · [Before (L558-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/169.css#L558-L559)

```diff
- .ShaderPackViewPicker .ShaderPackViewOption.Selected {
-   border-color: #ffb914
+ .GameEventPanel .GameEventPanelCard .GameEventPanelInfo .GameEventPanelStatus .GameEventPanelLive .GameEventPanelLiveDot {
+   animation: GameBadgeLivePulse 1.6s ease-in-out infinite;
+   background-color: #fff;
+   height: .45rem;
+   width: .45rem
+ }
+ 
+ .GameEventPanel .GameEventPanelCard .GameEventPanelInfo .GameEventPanelStatus .GameEventPanelEndsIn {
+   align-items: center;
+   color: #d2d2d2;
+   display: flex;
+   gap: .5rem
+ }
+ 
+ .GameEventPanel .GameEventPanelCard .GameEventPanelInfo .GameEventPanelTitle {
+   font-size: 1.4rem;
+ ... (658 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/256.css` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/css/256.css` (90 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5)

#### 1. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L1-L2` → after: `L1-L1236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L1-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L1-L1236) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L1-L2)

```diff
- .GameBackgroundScreen.GiftOpeningScreen {
-   z-index: 17
+ .EverythingMenuContainer {
+   align-items: center;
+   display: flex;
+   height: 100vh;
+   height: 100dvh;
+   justify-content: space-between;
+   position: fixed;
+   width: 100vw;
+   z-index: 16
+ }
+ 
+ .EverythingMenuContainer.EverythingMenuOverLoadingScreen {
+   z-index: 19
+ }
+ 
+ .EverythingMenuContainer {
+ ... (1220 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L5-L9` → after: `L1239-L1247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R1239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L1239-L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L1239-L1247) · [Before (L5-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L5-L9)

```diff
- .GiftOpening {
-   color: #fff;
-   inset: 0;
-   overflow: hidden;
-   position: fixed
+ .SeasonPassScreen .SeasonPassScreenLoaded {
+   background-color: #1d2540;
+   display: flex;
+   flex: 1 1;
+   flex-direction: column;
+   min-height: 0;
+   overflow-y: auto;
+   padding-bottom: var(--notchBottom, 0);
+   width: 100%
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L12-L16` → after: `L1250-L1251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R1250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L1250-L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L1250-L1251) · [Before (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L12-L16)

```diff
- .GiftOpening .GiftOpeningBackdrop {
-   animation: fadeIn .3s ease-out;
-   background: radial-gradient(circle at 50% 58%, color-mix(in srgb, var(--gift-tier) 28%, #0d1030) 0, #070818 55%, #020208 100%);
-   inset: 0;
-   position: absolute
+ .SeasonPassScreen .SeasonPassScreenLoaded>* {
+   flex-shrink: 0
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L19-L31` → after: `L1254-L1255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L1254-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L1254-L1255) · [Before (L19-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L19-L31)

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
+ .SeasonPassScreen .SeasonPassScreenLoaded>.SeasonGifting {
+   flex-grow: 1
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L34-L38` → after: `L1258-L1259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L1258-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L1258-L1259) · [Before (L34-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L34-L38)

```diff
- .GiftOpening.GiftOpeningPhase_card .GiftOpeningRays,
- .GiftOpening.GiftOpeningPhase_done .GiftOpeningRays,
- .GiftOpening.GiftOpeningPhase_reveal .GiftOpeningRays {
-   animation: giftOpeningRaysTurn 5s cubic-bezier(.2, .6, .3, 1) both;
-   opacity: 1
+ .SeasonPassScreen .SeasonPassScreenLoaded.SeasonPassScreenPlaceholder .SeasonPassHyperUpsell {
+   visibility: hidden
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L41-L44` → after: `L1262-L1263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R1262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L1262-L1263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L1262-L1263) · [Before (L41-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L41-L44)

```diff
- .GiftOpening.GiftOpeningPhase_card .GiftOpeningRays:after,
- .GiftOpening.GiftOpeningPhase_done .GiftOpeningRays:after,
- .GiftOpening.GiftOpeningPhase_reveal .GiftOpeningRays:after {
-   animation: giftOpeningRaysTurnBack 5s cubic-bezier(.2, .6, .3, 1) both
+ .SeasonPassScreen .SeasonPassScreenLoaded>.SeasonPassScreenNotice {
+   margin: 2rem auto
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L47-L50` → after: `L1266-L1267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R1266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L1266-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L1266-L1267) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L47-L50)

```diff
- .GiftOpening.GiftOpeningPhase_card.GiftOpeningTier1 .GiftOpeningRays,
- .GiftOpening.GiftOpeningPhase_done.GiftOpeningTier1 .GiftOpeningRays,
- .GiftOpening.GiftOpeningPhase_reveal.GiftOpeningTier1 .GiftOpeningRays {
-   opacity: .5
+ .SeasonPassScreen .SeasonPassScreenLoaded.SeasonPassScreenLoadedGifting {
+   background-color: transparent
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L53-L57` → after: `L1270-L1271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R1270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L1270-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L1270-L1271) · [Before (L53-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L53-L57)

```diff
- .GiftOpening.GiftOpeningTier3 .GiftOpeningRays:after {
-   background: repeating-conic-gradient(from 15deg, rgba(255, 240, 200, .22) 0deg 3deg, transparent 3deg 22deg);
-   content: "";
-   inset: 0;
-   position: absolute
+ .SeasonPassScreen .SeasonPassScreenActions {
+   display: none
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L60-L67` → after: `L1274-L1551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R1274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L1274-L1551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L1274-L1551) · [Before (L60-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L60-L67)

```diff
- .GiftOpening .GiftOpeningStage {
-   height: min(80vmin, 31rem);
-   left: 50%;
-   pointer-events: none;
-   position: absolute;
-   top: 52%;
-   transform: translate(-50%, -50%);
-   width: min(62vmin, 24rem)
+ @media(max-width:700px) {
+   .SeasonPassScreen .SeasonPassScreenActions {
+     background-color: #2e3a66;
+     border-top: 1px solid #101010;
+     display: flex;
+     flex-wrap: wrap;
+     gap: .6rem;
+     padding: .6rem 1rem
+   }
+ 
+   .SeasonPassScreen .SeasonPassScreenActions:empty {
+     display: none
+   }
+ 
+   .SeasonPassScreen .SeasonPassScreenActions>* {
+     flex: 1 1;
+ ... (262 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L70` → after: `L1554-L1563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R1554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L1554-L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L1554-L1563) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L70)

```diff
- .GiftOpening .GiftOpeningCharacter {
+ .SeasonPassHeader .SeasonPassHeaderBar .SeasonPassHeaderBarFill {
+   background-color: #ffb914;
+   box-shadow: inset 0 .2rem 0 #ffce5b;
+   height: 100%
+ }
+ 
+ .SeasonPassHeader .SeasonPassHeaderBar .SeasonPassHeaderBarText {
+   align-items: center;
+   display: flex;
+   font-size: .95rem;
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L72` → after: `L1565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R1565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L1565) · [Before (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L72)

```diff
-   opacity: 0;
+   justify-content: center;
```

#### 12. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L74` → after: `L1567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R1567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L1567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L1567) · [Before (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L74)

```diff
-   transform-origin: 50% 85%
+   white-space: nowrap
```

#### 13. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L77-L81` → after: `L1570-L1782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R1570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L1570-L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L1570-L1782) · [Before (L77-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L77-L81)

```diff
- .GiftOpening .GiftOpeningCharacter .CharCustomisationPreview,
- .GiftOpening .GiftOpeningCharacter .CharCustomisationPreviewCanvas {
-   height: 100%;
-   outline: none;
-   width: 100%
+ .SeasonPassHeader .SeasonPassHeaderFootnotes {
+   display: flex;
+   flex-wrap: wrap;
+   font-size: .8rem;
+   font-weight: 800;
+   gap: .25rem 1rem;
+   justify-content: center
+ }
+ 
+ .SeasonPassHeader .SeasonPassHeaderFootnotes:empty {
+   display: none
+ }
+ 
+ .SeasonPassHeader .SeasonPassHeaderBoost {
+   color: #1dd06d;
+   font-weight: 800
+ ... (197 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L84` → after: `L1785-L1786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R1785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L1785-L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L1785-L1786) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L84)

```diff
- .GiftOpening .GiftOpeningCharacter .GiftOpeningHead {
+ .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelHyper:before {
+   animation: SeasonPassHyperBurst 72s linear infinite;
```

#### 15. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L86` → after: `L1788-L1790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R1788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L1788-L1790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L1788-L1790) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L86)

```diff
-   font-size: calc(min(62vmin, 24rem)*.45/1.5);
+   background: repeating-conic-gradient(rgba(130, 179, 245, .35) 0 7deg, transparent 7deg 18deg);
+   content: "";
+   height: max(170%, var(--seasonPassBurstMinSize));
```

#### 16. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L90-L91` → after: `L1797-L1881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R1797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L1797-L1881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L1797-L1881) · [Before (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L90-L91)

```diff
-   transform: translate(-50%, -50%);
-   width: 45%
+   transform: translate(-50%, -50%)
+ }
+ 
+ @media(prefers-reduced-motion:reduce) {
+   .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelHyper:before {
+     animation: none
+   }
+ }
+ 
+ .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelHyper[data-off-screen]:before,
+ html[data-app-covered] .WholeAppWrapper .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelHyper:before {
+   animation-play-state: paused
+ }
+ 
+ .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelHyper.SeasonPassTrackLabelWithUpsell:before {
+   top: 40%
+ ... (69 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L94-L95` → after: `L1884-L1895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R1884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L1884-L1895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L1884-L1895) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L94-L95)

```diff
- .GiftOpening:not(.GiftOpeningDrawn) .GiftOpeningCharacter .CharCustomisationPreview {
-   visibility: hidden
+ .SeasonPassTrack .SeasonPassTrackSlot.SeasonPassTrackSlot-free,
+ .SeasonPassTrack .SeasonPassTrackSlot.SeasonPassTrackSlot-hyper {
+   flex: 1 1;
+   min-height: 0
+ }
+ 
+ .SeasonPassTrack .SeasonPassTrackSlot.SeasonPassTrackSlot-hyper {
+   padding: 1.25rem .8rem .9rem
+ }
+ 
+ .SeasonPassTrack .SeasonPassTrackSlot.SeasonPassTrackSlot-free {
+   padding: .9rem .8rem 1.25rem
```

#### 18. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L98` → after: `L1898-L1899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R1898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L1898-L1899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L1898-L1899) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L98)

```diff
- .GiftOpening .GiftOpeningBadge {
+ .SeasonPassTrack .SeasonPassTrackRoad {
+   --seasonPassRoadBadgeHalf: 1.375rem;
```

#### 19. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L103-L104` → after: `L1902-L1903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R1902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L1902-L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L1902-L1903) · [Before (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L103-L104)

```diff
-   font-size: 1.6rem;
-   height: 3.2rem;
+   flex-shrink: 0;
+   height: var(--seasonPassRoadHeight);
```

#### 20. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L106-L109` → after: `L1905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R1905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L1905) · [Before (L106-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L106-L109)

```diff
-   position: absolute;
-   right: 8%;
-   top: 12%;
-   width: 3.2rem
+   position: relative
```

#### 21. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L112-L115` → after: `L1908-L1914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R1908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L1908-L1914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L1908-L1914) · [Before (L112-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L112-L115)

```diff
- .GiftOpening .GiftOpeningBadge img,
- .GiftOpening .GiftOpeningBadge svg {
-   height: 2rem;
-   width: 2rem
+ .SeasonPassTrack .SeasonPassTrackRoad .SeasonPassTrackRoadHalf {
+   background-color: #171d33;
+   height: .5rem;
+   margin-top: -.25rem;
+   position: absolute;
+   top: 50%;
+   width: 50%
```

#### 22. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L118-L123` → after: `L1917-L1918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R1917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L1917-L1918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L1917-L1918) · [Before (L118-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L118-L123)

```diff
- .GiftOpening .GiftOpeningBox {
-   bottom: 2%;
-   font-size: min(20vmin, 8rem);
-   left: 50%;
-   position: absolute;
-   transform: translateX(-50%)
+ .SeasonPassTrack .SeasonPassTrackRoad .SeasonPassTrackRoadHalf.SeasonPassTrackRoadFilled {
+   background-color: #ffb914
```

#### 23. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L126-L127` → after: `L1921-L1922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R1921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L1921-L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L1921-L1922) · [Before (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L126-L127)

```diff
- .GiftOpening .GiftOpeningBox.GiftOpeningBoxIdle .GiftBoxBody {
-   animation: giftOpeningBob 1.2s ease-in-out infinite
+ .SeasonPassTrack .SeasonPassTrackRoad .SeasonPassTrackRoadLeft {
+   left: 0
```

#### 24. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L130-L131` → after: `L1925-L1926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R1925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L1925-L1926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L1925-L1926) · [Before (L130-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L130-L131)

```diff
- .GiftOpening .GiftOpeningBox.GiftOpeningBoxIdle .GiftBoxSeam {
-   animation: giftOpeningSeamBreathe 1.25s ease-in-out infinite
+ .SeasonPassTrack .SeasonPassTrackRoad .SeasonPassTrackRoadRight {
+   right: 0
```

#### 25. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L134-L141` → after: `L1929-L1933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R1929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L1929-L1933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L1929-L1933) · [Before (L134-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L134-L141)

```diff
- .GiftOpening .GiftOpeningBeam {
-   background: linear-gradient(to top, #fff, var(--gift-tier) 25%, transparent);
-   bottom: calc(2% + min(20vmin, 8rem)*.8);
-   filter: blur(.4rem);
-   height: 120%;
-   left: 50%;
-   mix-blend-mode: screen;
-   opacity: 0;
+ .SeasonPassTrack .SeasonPassTrackRoad .SeasonPassTrackRoadProgress {
+   --seasonPassRoadProgress: calc(var(--seasonPassRoadFill)*(100% - var(--seasonPassRoadBadgeHalf)));
+   background-color: #ffb914;
+   bottom: 0;
+   left: 0;
```

#### 26. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L143-L145` → after: `L1935-L1936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R1935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L1935-L1936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L1935-L1936) · [Before (L143-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L143-L145)

```diff
-   transform: translateX(-50%) scaleY(0);
-   transform-origin: 50% 100%;
-   width: calc(min(20vmin, 8rem)*.9)
+   top: 0;
+   width: var(--seasonPassRoadProgress)
```

#### 27. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L148-L159` → after: `L1939-L1940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R1939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L1939-L1940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L1939-L1940) · [Before (L148-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L148-L159)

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
+ .SeasonPassTrack .SeasonPassTrackRoad .SeasonPassTrackRoadRight .SeasonPassTrackRoadProgress {
+   --seasonPassRoadProgress: calc(var(--seasonPassRoadBadgeHalf) + var(--seasonPassRoadFill)*(100% - var(--seasonPassRoadBadgeHalf)))
```

#### 28. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L162-L168` → after: `L1943-L1944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R1943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L1943-L1944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L1943-L1944) · [Before (L162-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L162-L168)

```diff
- .GiftOpening .GiftOpeningFx {
-   height: 100%;
-   inset: 0;
-   pointer-events: none;
-   position: absolute;
-   visibility: hidden;
-   width: 100%
+ .SeasonPassTrack .SeasonPassTrackRoad .SeasonPassTierNode {
+   z-index: 3
```

#### 29. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L171-L176` → after: `L1947-L1950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R1947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L1947-L1950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L1947-L1950) · [Before (L171-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L171-L176)

```diff
- .GiftOpening .GiftOpeningFlash {
-   background: #fff;
-   inset: 0;
-   opacity: 0;
-   pointer-events: none;
-   position: absolute
+ @media(max-height:760px) {
+   .SeasonPassTrack .SeasonPassTrackLabel .SeasonPassHyperUpsell .SeasonPassHyperUpsellText {
+     display: none
+   }
```

#### 30. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L179-L184` → after: `L1953-L1958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R1953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L1953-L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L1953-L1958) · [Before (L179-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L179-L184)

```diff
- .GiftOpening .GiftOpeningTap {
-   background: transparent;
-   border: none;
-   cursor: pointer;
-   inset: 0;
-   position: absolute
+ @media(max-height:380px) {
+ 
+   .SeasonPassTrack .SeasonPassTrackLabel .SeasonPassHyperUpsell .SeasonPassHyperUpsellButtonTierGift,
+   .SeasonPassTrack .SeasonPassTrackLabel .SeasonPassHyperUpsell .SeasonPassHyperUpsellGifts {
+     display: none
+   }
```

#### 31. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L187` → after: `L1961-L1964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R1961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L1961-L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L1961-L1964) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L187)

```diff
- @media(max-height:520px)and (min-aspect-ratio:4/3) {
+ @media(max-height:500px) {
+   .SeasonPassTrack {
+     --seasonPassColumnWidth: 8rem
+   }
```

#### 32. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L189-L191` → after: `L1966-L1967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R1966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L1966-L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L1966-L1967) · [Before (L189-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L189-L191)

```diff
-   .GiftOpening .GiftOpeningRays,
-   .GiftOpening .GiftOpeningStage {
-     left: 34%
+   .SeasonPassTrack .SeasonPassTrackLabels {
+     width: 10rem
```

#### 33. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L194-L195` → after: `L1970-L1973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R1970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L1970-L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L1970-L1973) · [Before (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L194-L195)

```diff
-   .GiftOpening .GiftOpeningBackdrop {
-     background: radial-gradient(circle at 34% 58%, color-mix(in srgb, var(--gift-tier) 28%, #0d1030) 0, #070818 55%, #020208 100%)
+   .SeasonPassTrack {
+     --seasonPassRoadHeight: 2.75rem;
+     --seasonPassRailMinHeight: 7rem;
+     --seasonPassBurstMinSize: 15rem
```

#### 34. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L199` → after: `L1976-L1979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R1976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L1976-L1979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L1976-L1979) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L199)

```diff
- @media(max-aspect-ratio:3/4) {
+   .SeasonPassTrack .SeasonPassTrackLabel {
+     gap: .4rem;
+     padding: .5rem .75rem
+   }
```

#### 35. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L201-L203` → after: `L1981-L1982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R1981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L1981-L1982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L1981-L1982) · [Before (L201-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L201-L203)

```diff
-   .GiftOpening .GiftOpeningRays,
-   .GiftOpening .GiftOpeningStage {
-     top: 44%
+   .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelHyper {
+     gap: 1.4rem
```

#### 36. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L207` → after: `L1985-L1987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R1985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L1985-L1987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L1985-L1987) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L207)

```diff
- @media(prefers-reduced-motion:reduce) {
+   .SeasonPassTrack .SeasonPassTrackLabel .SeasonPassTicket {
+     font-size: .6rem
+   }
```

#### 37. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L209-L213` → after: `L1989-L1993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R1989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L1989-L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L1989-L1993) · [Before (L209-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L209-L213)

```diff
-   .GiftOpening .GiftOpeningBox .GiftBoxBody,
-   .GiftOpening .GiftOpeningBox .GiftBoxSeam,
-   .GiftOpening .GiftOpeningRays,
-   .GiftOpening .GiftOpeningRays:after {
-     animation: none !important
+   .SeasonPassTrack .SeasonPassTrackLabel .SeasonPassHyperUpsell .SeasonPassHyperUpsellButtonTierGift,
+   .SeasonPassTrack .SeasonPassTrackLabel .SeasonPassHyperUpsell .SeasonPassHyperUpsellGiftTextFull,
+   .SeasonPassTrack .SeasonPassTrackLabel .SeasonPassHyperUpsell .SeasonPassHyperUpsellText,
+   .SeasonPassTrack .SeasonPassTrackLabel .SeasonPassHyperUpsell .SeasonPassHyperUpsellTierGift {
+     display: none
```

#### 38. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L217-L219` → after: `L1996-L2026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R1996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L1996-L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L1996-L2026) · [Before (L217-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L217-L219)

```diff
- @keyframes giftOpeningBob {
-   50% {
-     transform: translateY(-3px)
+   .SeasonPassTrack .SeasonPassTrackLabel .SeasonPassHyperUpsell .SeasonPassHyperUpsellGiftTextShort {
+     display: inline
+   }
+ 
+   .SeasonPassTrack .SeasonPassTrackLabel .SeasonPassHyperUpsellButton .ButtonBody {
+     white-space: normal
+   }
+ 
+   .SeasonPassTrack .SeasonPassTrackSlot.SeasonPassTrackSlot-hyper {
+     padding: .75rem .55rem .6rem
+   }
+ 
+   .SeasonPassTrack .SeasonPassTrackSlot.SeasonPassTrackSlot-free {
+     padding: .6rem .55rem 1.2rem
+   }
+ 
+ ... (15 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L223-L225` → after: `L2030-L2036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2030-L2036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2030-L2036) · [Before (L223-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L223-L225)

```diff
- @keyframes giftOpeningSeamBreathe {
-   50% {
-     opacity: .18
+ @media(max-width:700px) {
+   .SeasonPassTrack {
+     --seasonPassColumnWidth: 7.5rem
+   }
+ 
+   .SeasonPassTrack .SeasonPassTrackLabels {
+     display: none
```

#### 40. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L229-L231` → after: `L2040-L2207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2040-L2207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2040-L2207) · [Before (L229-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L229-L231)

```diff
- @keyframes giftOpeningRaysTurn {
-   to {
-     rotate: 50deg
+ @media(max-width:700px)and (orientation:portrait) {
+   .SeasonPassTrack {
+     --seasonPassRoadHeight: 3.5rem;
+     --seasonPassBurstMinSize: calc(100vw - 2rem);
+     flex-direction: column
+   }
+ 
+   .SeasonPassTrack .SeasonPassTrackLabels {
+     background: linear-gradient(to right, var(--seasonPassHyperRail) 50%, var(--seasonPassFreeRail) 50%);
+     border-bottom: 1px solid #101010;
+     border-right: none;
+     display: grid;
+     grid-template-areas: "hyper . free";
+     grid-template-columns: minmax(0, 1fr) var(--seasonPassRoadHeight) minmax(0, 1fr);
+     width: auto
+   }
+ ... (152 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L235` → after: `L2211-L2215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2211-L2215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2211-L2215) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L235)

```diff
- @keyframes giftOpeningRaysTurnBack {
+ @keyframes SeasonPassHyperBurst {
+   0% {
+     transform: translate(-50%, -50%)
+   }
+ 
```

#### 42. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L237` → after: `L2217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2217) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L237)

```diff
-     rotate: -100deg
+     transform: translate(-50%, -50%) rotate(1turn)
```

#### 43. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L340-L348` → after: `L2320-L2321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2320-L2321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2320-L2321) · [Before (L340-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L340-L348)

```diff
- .GiftOpening .GiftOpeningTitle {
-   animation: giftOpeningSlideIn .35s ease-out both;
-   font-size: 1.5rem;
-   left: 50%;
-   position: absolute;
-   text-align: center;
-   top: max(6vh, 2.5rem);
-   transform: translateX(-50%);
-   width: min(90vw, 30rem)
+ .SeasonPassTrack {
+   --seasonPassFinalColumnWidth: calc(var(--seasonPassColumnWidth)*1.35 + 1.5rem)
```

#### 44. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L351-L353` → after: `L2324-L2325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2324-L2325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2324-L2325) · [Before (L351-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L351-L353)

```diff
- .GiftOpening .GiftOpeningTitle .GiftOpeningIntroMessage {
-   font-size: 1.2rem;
-   margin-top: .5rem
+ .SeasonPassTrack .SeasonPassTrackScroller {
+   scroll-padding-right: var(--seasonPassFinalColumnWidth)
```

#### 45. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L356-L362` → after: `L2328-L2332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2328-L2332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2328-L2332) · [Before (L356-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L356-L362)

```diff
- .GiftOpening .GiftOpeningHint {
-   animation: fadeIn .3s ease-out both, giftOpeningPulse 1.25s ease-in-out .3s infinite;
-   bottom: max(10vh, 4rem);
-   font-size: 1.3rem;
-   left: 50%;
-   position: absolute;
-   transform: translateX(-50%)
+ @media(max-width:700px)and (orientation:portrait) {
+   .SeasonPassTrack .SeasonPassTrackScroller {
+     scroll-padding-bottom: 11rem;
+     scroll-padding-right: 0
+   }
```

#### 46. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L365-L368` → after: `L2335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2335) · [Before (L365-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L365-L368)

```diff
- .GiftOpening .GiftOpeningCard {
-   bottom: max(15vh, 6.5rem);
-   left: 50%;
-   opacity: 0;
+ .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal {
```

#### 47. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L370-L383` → after: `L2337-L2340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2337-L2340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2337-L2340) · [Before (L370-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L370-L383)

```diff
-   position: absolute;
-   text-align: center;
-   transform: translate(-50%, 1.5rem);
-   transition: opacity .3s ease-out, transform .3s ease-out;
-   width: min(90vw, 26rem)
- }
- 
- .GiftOpening .GiftOpeningCard.GiftOpeningCardShown {
-   opacity: 1;
-   transform: translate(-50%)
- }
- 
- .GiftOpening .GiftOpeningCard .GiftOpeningItem {
-   font-size: 1.7rem
+   position: sticky;
+   right: 0;
+   width: var(--seasonPassFinalColumnWidth);
+   z-index: 4
```

#### 48. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L386-L388` → after: `L2343-L2345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2343-L2345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2343-L2345) · [Before (L386-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L386-L388)

```diff
- .GiftOpening .GiftOpeningCard .GiftOpeningCardMessage {
-   font-size: 1.2rem;
-   margin-top: .4rem
+ .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassRewardTile,
+ .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTierNode {
+   pointer-events: auto
```

#### 49. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L391-L394` → after: `L2348-L2356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2348-L2356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2348-L2356) · [Before (L391-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L391-L394)

```diff
- .GiftOpening .GiftOpeningCard .GiftOpeningFrom {
-   color: #d2d2d2;
-   font-size: 1.1rem;
-   margin-top: .3rem
+ .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal:before {
+   background: linear-gradient(var(--seasonPassHyperRail) 50%, var(--seasonPassFreeRail) 50%);
+   content: "";
+   inset: 0;
+   -webkit-mask: linear-gradient(90deg, transparent, #000 1.5rem);
+   mask: linear-gradient(90deg, transparent, #000 1.5rem);
+   pointer-events: none;
+   position: absolute;
+   z-index: -1
```

#### 50. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L397-L403` → after: `L2359-L2363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2359-L2363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2359-L2363) · [Before (L397-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L397-L403)

```diff
- .GiftOpening .GiftOpeningSkip {
-   font-size: 1.1rem;
-   min-height: 44px;
-   min-width: 44px;
-   position: absolute;
-   right: max(2vw, .75rem);
-   top: calc(max(2vh, .75rem) + var(--boxOffset, 0px))
+ .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTrackSlot {
+   isolation: isolate;
+   padding-left: 1.5rem;
+   padding-right: 1.5rem;
+   position: relative
```

#### 51. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L406-L413` → after: `L2366-L2369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2366-L2369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2366-L2369) · [Before (L406-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L406-L413)

```diff
- .GiftOpening .GiftOpeningButtons {
-   grid-gap: 1rem;
-   animation: giftOpeningSlideIn .3s ease-out both;
-   bottom: max(5vh, 1.5rem);
-   display: grid;
-   gap: 1rem;
-   grid-auto-columns: minmax(9rem, 1fr);
-   grid-auto-flow: column;
+ .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTrackSlot:before {
+   aspect-ratio: 1;
+   background: repeating-conic-gradient(rgba(255, 206, 91, .3) 0 9deg, transparent 9deg 22deg);
+   content: "";
```

#### 52. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L415` → after: `L2371-L2373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2371-L2373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2371-L2373) · [Before (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L415)

```diff
-   max-width: calc(100vw - 2rem);
+   -webkit-mask: radial-gradient(circle closest-side, #000 25%, transparent);
+   mask: radial-gradient(circle closest-side, #000 25%, transparent);
+   pointer-events: none;
```

#### 53. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L417-L418` → after: `L2375-L2378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2375-L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2375-L2378) · [Before (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L417-L418)

```diff
-   transform: translateX(-50%);
-   width: max-content
+   top: 50%;
+   transform: translate(-50%, -50%);
+   width: 110%;
+   z-index: -1
```

#### 54. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L421-L422` → after: `L2381-L2383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2381-L2383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2381-L2383) · [Before (L421-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L421-L422)

```diff
- .GiftOpening .GiftOpeningButtons .GiftOpeningButton {
-   font-size: 1.4rem
+ .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassRewardTile.SeasonPassRewardTile-large {
+   --tileFrame: inset 0 0.4rem 0 hsla(0, 0%, 96%, .1);
+   --boxEdgeColour: #ffce5b
```

#### 55. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L425-L441` → after: `L2386-L2388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2386-L2388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2386-L2388) · [Before (L425-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L425-L441)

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
- ... (1 more removed lines; see GitHub link above)
+ .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassRewardTile.SeasonPassRewardTile-large:not(.SeasonPassRewardTile-claimable, .SeasonPassRewardTile-needsHyper) {
+   --tileRing: 0 0 0 3px #ffb914, 0 0 0 5px #101010, 0 0 2rem 0.5rem rgba(255, 185, 20, .4)
+ }
```

#### 56. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L443-L447` → after: `L2390-L2396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2390-L2396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2390-L2396) · [Before (L443-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L443-L447)

```diff
-   .GiftOpening .GiftOpeningCard {
-     bottom: auto;
-     top: 30%;
-     width: min(44vw, 24rem)
-   }
+ .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassRewardTile.SeasonPassRewardTile-large.SeasonPassRewardTile-locked {
+   --boxArt: linear-gradient(165deg, #3c4b68, #171d33);
+   --boxArtOrigin: padding-box;
+   --boxArtPosition: 0 0;
+   --boxArtSize: auto;
+   --boxArtRepeat: repeat
+ }
```

#### 57. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L449-L451` → after: `L2398-L2399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2398-L2399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2398-L2399) · [Before (L449-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L449-L451)

```diff
-   .GiftOpening .GiftOpeningButtons {
-     bottom: 14%
-   }
+ .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassRewardTile.SeasonPassRewardTile-large.SeasonPassRewardTile-locked .SeasonPassRewardTileName {
+   color: #fff
```

#### 58. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L454-L457` → after: `L2402-L2407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2402-L2407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2402-L2407) · [Before (L454-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L454-L457)

```diff
- @media(prefers-reduced-motion:reduce) {
-   .GiftOpening .GiftOpeningHint {
-     animation: none
-   }
+ .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassRewardTile.SeasonPassRewardTile-large.SeasonPassRewardTile-hyper {
+   --boxArt: linear-gradient(165deg, #6b62e1, #312998 55%, #171d33);
+   --boxArtOrigin: padding-box;
+   --boxArtPosition: 0 0;
+   --boxArtSize: auto;
+   --boxArtRepeat: repeat
```

#### 59. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L460-L464` → after: `L2410-L2412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2410-L2412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2410-L2412) · [Before (L460-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L460-L464)

```diff
- @keyframes giftOpeningSlideIn {
-   0% {
-     opacity: 0;
-     translate: 0 .75rem
-   }
+ .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassRewardTile.SeasonPassRewardTile-large .SeasonPassRewardIcon {
+   background: radial-gradient(circle closest-side, #b3820e, transparent);
+   font-size: 4rem
```

#### 60. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L467-L470` → after: `L2415-L2416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2415-L2416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2415-L2416) · [Before (L467-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L467-L470)

```diff
- @keyframes giftOpeningPulse {
-   50% {
-     opacity: .55
-   }
+ .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassRewardTile.SeasonPassRewardTile-large .SeasonPassRewardIcon>* {
+   filter: none
```

#### 61. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L473-L478` → after: `L2419-L2420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2419-L2420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2419-L2420) · [Before (L473-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L473-L478)

```diff
- .GiftBox {
-   --gift-paper: #e63946;
-   --gift-ribbon: #ffd166;
-   height: 1.7em;
-   position: relative;
-   width: 1.7em
+ .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTrackRoadRight {
+   display: none
```

#### 62. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L481-L490` → after: `L2423-L2424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2423-L2424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2423-L2424) · [Before (L481-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L481-L490)

```diff
- .GiftBox .GiftBoxPlinth {
-   background: radial-gradient(closest-side, color-mix(in srgb, var(--gift-tier) 75%, #fff), color-mix(in srgb, var(--gift-tier) 35%, transparent) 60%, transparent);
-   border-radius: 50%;
-   bottom: .05em;
-   height: .42em;
-   left: 50%;
-   opacity: .85;
-   position: absolute;
-   transform: translateX(-50%);
-   width: 1.9em
+ .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTrackRoad {
+   --seasonPassRoadBadgeHalf: 1.7rem
```

#### 63. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L493-L500` → after: `L2427-L2431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2427-L2431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2427-L2431) · [Before (L493-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L493-L500)

```diff
- .GiftBox .GiftBoxBody {
-   align-items: center;
-   display: flex;
-   inset: 0;
-   justify-content: center;
-   perspective: 9em;
-   position: absolute;
-   transform-origin: 50% 85%
+ .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTierNode.SeasonPassTierNodeLarge {
+   --tier-node-size: 3.4rem;
+   --tier-node-font-size: 1.5rem;
+   --tier-node-ring: 0 0 0 3px #ffb914, 0 0 0 5px #101010;
+   box-shadow: var(--tier-node-ring)
```

#### 64. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L503-L508` → after: `L2434-L2435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2434-L2435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2434-L2435) · [Before (L503-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L503-L508)

```diff
- .GiftBox .GiftBoxCube {
-   height: 1em;
-   position: relative;
-   transform: rotateX(-22deg) rotateY(-38deg);
-   transform-style: preserve-3d;
-   width: 1em
+ .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTierNode.SeasonPassTierNodeLarge.SeasonPassTierNodeReached {
+   box-shadow: var(--tier-node-ring), inset 0 .2rem 0 #ffce5b, inset 0 -.25rem 0 #b3820e
```

#### 65. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L511-L513` → after: `L2438-L2449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2438-L2449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2438-L2449) · [Before (L511-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L511-L513)

```diff
- .GiftBox .GiftBoxFace {
-   backface-visibility: hidden;
-   background: var(--gift-paper);
+ .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTrackFinalRibbon {
+   align-self: stretch;
+   background-color: #ffb914;
+   border-bottom: 1px solid #101010;
+   box-shadow: inset 0 -.2rem 0 #b3820e;
+   box-sizing: border-box;
+   color: #171d33;
+   flex: none;
+   font-size: .75rem;
+   font-weight: 900;
+   letter-spacing: .08em;
+   order: -1;
```

#### 66. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L515` → after: `L2451-L2456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2451-L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2451-L2456) · [Before (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L515)

```diff
-   position: absolute
+   padding: .3rem 1.6rem;
+   pointer-events: none;
+   text-align: center;
+   text-overflow: ellipsis;
+   text-transform: uppercase;
+   white-space: nowrap
```

#### 67. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L518-L528` → after: `L2459-L2463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2459-L2463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2459-L2463) · [Before (L518-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L518-L528)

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
- }
+ @media(max-height:500px) {
+   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTrackSlot {
+     padding-left: 1.2rem;
+     padding-right: 1.2rem
+   }
```

#### 68. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L530-L536` → after: `L2465-L2467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2465-L2467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2465-L2467) · [Before (L530-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L530-L536)

```diff
- .GiftBox .GiftBoxFront,
- .GiftBox .GiftBoxSide {
-   height: .8em;
-   left: 0;
-   top: .2em;
-   width: 1em
- }
+   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassRewardTile.SeasonPassRewardTile-large .SeasonPassRewardIcon {
+     font-size: 2.5rem
+   }
```

#### 69. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L538-L540` → after: `L2469-L2471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2469-L2471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2469-L2471) · [Before (L538-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L538-L540)

```diff
- .GiftBox .GiftBoxFront {
-   transform: translateZ(.5em)
- }
+   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTrackRoad {
+     --seasonPassRoadBadgeHalf: 1.25rem
+   }
```

#### 70. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L542-L545` → after: `L2473-L2476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2473-L2476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2473-L2476) · [Before (L542-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L542-L545)

```diff
- .GiftBox .GiftBoxSide {
-   filter: brightness(.75);
-   transform: rotateY(90deg) translateZ(.5em)
- }
+   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTierNode.SeasonPassTierNodeLarge {
+     --tier-node-size: 2.5rem;
+     --tier-node-font-size: 1.1rem
+   }
```

#### 71. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L547-L551` → after: `L2478-L2483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2478-L2483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2478-L2483) · [Before (L547-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L547-L551)

```diff
- .GiftBox .GiftBoxLid {
-   inset: 0;
-   position: absolute;
-   transform: translateY(-.36em);
-   transform-style: preserve-3d
+   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTrackFinalRibbon {
+     font-size: .6rem;
+     letter-spacing: .04em;
+     padding-left: 1.1rem;
+     padding-right: 1.1rem
+   }
```

#### 72. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L554-L561` → after: `L2486-L2492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2486-L2492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2486-L2492) · [Before (L554-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L554-L561)

```diff
- .GiftBox .GiftBoxLidFront,
- .GiftBox .GiftBoxLidSide {
-   filter: brightness(1.05);
-   height: .26em;
-   left: -.05em;
-   top: .37em;
-   width: 1.1em
- }
+ @media(max-width:700px)and (orientation:portrait) {
+   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal {
+     bottom: 0;
+     height: 11rem;
+     right: auto;
+     width: auto
+   }
```

#### 73. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L563-L565` → after: `L2494-L2498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2494-L2498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2494-L2498) · [Before (L563-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L563-L565)

```diff
- .GiftBox .GiftBoxLidFront {
-   transform: translateZ(.55em)
- }
+   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal:before {
+     background: linear-gradient(to right, var(--seasonPassFreeRail) 50%, var(--seasonPassHyperRail) 50%);
+     -webkit-mask: linear-gradient(transparent, #000 1.5rem);
+     mask: linear-gradient(transparent, #000 1.5rem)
+   }
```

#### 74. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L567-L570` → after: `L2500-L2502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2500-L2502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2500-L2502) · [Before (L567-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L567-L570)

```diff
- .GiftBox .GiftBoxLidSide {
-   filter: brightness(.8);
-   transform: rotateY(90deg) translateZ(.55em)
- }
+   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTrackSlot:before {
+     width: 100%
+   }
```

#### 75. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L572-L579` → after: `L2504-L2506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2504-L2506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2504-L2506) · [Before (L572-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L572-L579)

```diff
- .GiftBox .GiftBoxLidTop {
-   filter: brightness(1.15);
-   height: 1.1em;
-   left: -.05em;
-   top: -.05em;
-   transform: rotateX(90deg) translateZ(.13em);
-   width: 1.1em
- }
+   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTrackSlot.SeasonPassTrackSlot-free {
+     padding: .5rem .25rem .9rem .75rem
+   }
```

#### 76. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L581-L590` → after: `L2508-L2510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2508-L2510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2508-L2510) · [Before (L581-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L581-L590)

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
- }
+   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTrackSlot.SeasonPassTrackSlot-hyper {
+     padding: .5rem .75rem .9rem .25rem
+   }
```

#### 77. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L592-L599` → after: `L2512-L2515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2512-L2515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2512-L2515) · [Before (L592-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L592-L599)

```diff
- .GiftBox .GiftBoxBow {
-   height: .4em;
-   left: 50%;
-   position: absolute;
-   top: 50%;
-   transform: translate(-50%, -50%) translateY(-.28em) rotateY(38deg);
-   width: .7em
- }
+   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassRewardTile.SeasonPassRewardTile-large {
+     align-content: flex-start;
+     flex-wrap: wrap
+   }
```

#### 78. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L601-L608` → after: `L2517-L2529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2517-L2529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2517-L2529) · [Before (L601-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L601-L608)

```diff
- .GiftBox .GiftBoxBow .GiftBoxBowLoop {
-   border: .07em solid var(--gift-ribbon);
-   border-radius: 50% 50% 45% 45%;
-   box-sizing: border-box;
-   height: .26em;
-   position: absolute;
-   top: .04em;
-   width: .34em
+   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassRewardTile.SeasonPassRewardTile-large .SeasonPassRewardIcon {
+     font-size: 2.5rem
+   }
+ 
+   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassRewardTile.SeasonPassRewardTile-large .SeasonPassRewardTileName {
+     flex: 1 1
+   }
+ 
+   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTrackFinalRibbon {
+     flex-basis: calc(100% + 1rem);
+     font-size: .65rem;
+     margin: -.5rem -.5rem 0
+   }
```

#### 79. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L611-L613` → after: `L2532-L2533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2532-L2533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2532-L2533) · [Before (L611-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L611-L613)

```diff
- .GiftBox .GiftBoxBow .GiftBoxBowLeft {
-   left: .02em;
-   transform: rotate(-22deg)
+ .SeasonPassTrack.SeasonPassTrackHyperLocked {
+   --seasonPassHyperRail: #1f447c
```

#### 80. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L616-L618` → after: `L2536-L2538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2536-L2538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2536-L2538) · [Before (L616-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L616-L618)

```diff
- .GiftBox .GiftBoxBow .GiftBoxBowRight {
-   right: .02em;
-   transform: rotate(22deg)
+ .SeasonPassTrack.SeasonPassTrackHyperLocked .SeasonPassTrackColumn.SeasonPassTrackColumnFinal:before,
+ .SeasonPassTrack.SeasonPassTrackHyperLocked .SeasonPassTrackScroller {
+   background: repeating-linear-gradient(-45deg, rgba(23, 29, 51, .35) 0 1.1rem, transparent 1.1rem 2.2rem) top/100% 50% no-repeat, linear-gradient(var(--seasonPassHyperRail) 50%, var(--seasonPassFreeRail) 50%)
```

#### 81. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L621-L629` → after: `L2541-L2542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2541-L2542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2541-L2542) · [Before (L621-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L621-L629)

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
+ .SeasonPassTrack.SeasonPassTrackHyperLocked .SeasonPassTrackLabelHyper {
+   background: radial-gradient(ellipse at center, #2973d6, transparent), var(--seasonPassHyperRail)
```

#### 82. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L632-L644` → after: `L2545-L2546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2545-L2546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2545-L2546) · [Before (L632-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L632-L644)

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
+ .SeasonPassTrack.SeasonPassTrackHyperLocked .SeasonPassTrackLabelHyper:before {
+   background: repeating-conic-gradient(rgba(130, 179, 245, .12) 0 7deg, transparent 7deg 18deg)
```

#### 83. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L647-L657` → after: `L2549-L2551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2549-L2551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2549-L2551) · [Before (L647-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L647-L657)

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
+ .SeasonPassTrack.SeasonPassTrackHyperLocked .SeasonPassTrackLabelHyper .SeasonPassTicketBody,
+ .SeasonPassTrack.SeasonPassTrackHyperLocked .SeasonPassTrackLabelHyper .SeasonPassTicketStub {
+   filter: saturate(.55) brightness(.8)
```

#### 84. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L660-L666` → after: `L2554-L2563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2554-L2563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2554-L2563) · [Before (L660-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L660-L666)

```diff
- .GiftBox .GiftBoxCracks {
-   fill: none;
-   stroke: rgba(20, 12, 6, .85);
-   stroke-width: 3;
-   height: 100%;
-   inset: 0;
-   opacity: 0;
+ .SeasonPassTrack.SeasonPassTrackHyperLocked .SeasonPassTicketLock {
+   align-items: center;
+   background-color: #ffb914;
+   border: 1px solid #101010;
+   box-shadow: inset 0 -.25em 0 #b3820e;
+   color: #171d33;
+   display: flex;
+   font-size: 1em;
+   height: 2.3em;
+   justify-content: center;
```

#### 85. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L668-L669` → after: `L2565-L2568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2565-L2568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2565-L2568) · [Before (L668-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L668-L669)

```diff
-   width: 100%;
-   z-index: 1
+   right: -.7em;
+   rotate: calc(var(--ticketTilt)*-1);
+   top: -.7em;
+   width: 2.3em
```

#### 86. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L672-L675` → after: `L2571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2571) · [Before (L672-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L672-L675)

```diff
- .GiftBoxWrap_classic {
-   --gift-paper: repeating-linear-gradient(45deg, #e63946 0 0.1em, #fff4f0 0.1em 0.2em);
-   --gift-ribbon: #ffd166
- }
+ @media(max-width:700px)and (orientation:portrait) {
```

#### 87. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L677-L679` → after: `L2573-L2576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2573-L2576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2573-L2576) · [Before (L677-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L677-L679)

```diff
- .GiftBoxWrap_blocks {
-   --gift-paper: radial-gradient(#6d4426 18%, transparent 20%) 0 0 /0.2em 0.2em, linear-gradient(#6abe30 0 24%, #8a5a33 24%);
-   --gift-ribbon: #7ff3f0
+   .SeasonPassTrack.SeasonPassTrackHyperLocked .SeasonPassTrackColumn.SeasonPassTrackColumnFinal:before,
+   .SeasonPassTrack.SeasonPassTrackHyperLocked .SeasonPassTrackScroller {
+     background: repeating-linear-gradient(-45deg, rgba(23, 29, 51, .35) 0 1.1rem, transparent 1.1rem 2.2rem) 100%/50% 100% no-repeat, linear-gradient(to right, var(--seasonPassFreeRail) 50%, var(--seasonPassHyperRail) 50%)
+   }
```

#### 88. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L682-L685` → after: `L2579-L2583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2579-L2583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2579-L2583) · [Before (L682-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L682-L685)

```diff
- .GiftBoxWrap_blocks .GiftBoxLidFront,
- .GiftBoxWrap_blocks .GiftBoxLidSide,
- .GiftBoxWrap_blocks .GiftBoxLidTop {
-   --gift-paper: radial-gradient(#4f9a20 20%, transparent 22%) 0 0 /0.18em 0.18em, #6abe30
+ .SeasonPassTrack .SeasonPassTrackRow .SeasonPassTrackUnlockAll {
+   align-items: center;
+   display: flex;
+   flex: none;
+   padding-left: 1rem
```

#### 89. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L688-L690` → after: `L2586-L2590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2586-L2590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2586-L2590) · [Before (L688-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L688-L690)

```diff
- .GiftBoxWrap_sweater {
-   --gift-paper: repeating-linear-gradient(90deg, transparent 0 0.06em, rgba(0, 0, 0, .08) 0.06em 0.07em), linear-gradient(#c1121f 0 30%, #fff 30% 36%, #2d6a4f 36% 64%, #fff 64% 70%, #c1121f 70%);
-   --gift-ribbon: #f8f9fa
+ .SeasonPassTrack .SeasonPassTrackRow .SeasonPassTrackUnlockAll .SeasonPassTrackUnlockAllLabel {
+   align-items: center;
+   display: flex;
+   gap: .4rem;
+   white-space: nowrap
```

#### 90. `bundles/preprod.bloxd.io/chunks/css/256.css` (Changed code · before: `L693-L695` → after: `L2593-L2597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5R2593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b90a35eedba616975b53ad4ddfebcfbbd6f20f6c3120b703f4a3a547d193bdb5) · [After (L2593-L2597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/256.css#L2593-L2597) · [Before (L693-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/256.css#L693-L695)

```diff
- .GiftBoxWrap_festive {
-   --gift-paper: radial-gradient(circle, #2fa155 20%, transparent 22%) 0 0 /0.2em 0.2em, #1f7a3a;
-   --gift-ribbon: #e63946
+ @media(max-width:700px)and (orientation:portrait) {
+   .SeasonPassTrack .SeasonPassTrackRow .SeasonPassTrackUnlockAll {
+     justify-content: center;
+     padding: 1rem 0 0
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/269.css` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/css/269.css` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ef810086565e1208154f2242442a2e48cf8410127532d75d0cd55eaf70b90e18)

#### 1. `bundles/preprod.bloxd.io/chunks/css/269.css` (Changed code · before: `L100-L145` → after: `L340-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ef810086565e1208154f2242442a2e48cf8410127532d75d0cd55eaf70b90e18R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ef810086565e1208154f2242442a2e48cf8410127532d75d0cd55eaf70b90e18) · [After (L340-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/269.css#L340-L410) · [Before (L100-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/269.css#L100-L145)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup {
-   display: flex;
-   flex-direction: column;
-   max-height: 90vh;
-   max-height: 90dvh;
-   overflow: hidden;
-   position: relative
- }
- 
- @media(orientation:portrait)and (max-width:600px) {
-   .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup {
-     box-sizing: border-box;
-     max-width: none;
-     width: calc(100vw - 2rem)
-   }
- }
- ... (30 more removed lines; see GitHub link above)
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
+ ... (55 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/269.css` (Changed code · before: `L147-L426` → after: `L412-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ef810086565e1208154f2242442a2e48cf8410127532d75d0cd55eaf70b90e18R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ef810086565e1208154f2242442a2e48cf8410127532d75d0cd55eaf70b90e18) · [After (L412-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/269.css#L412-L493) · [Before (L147-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/269.css#L147-L426)

```diff
-   min-height: 0;
-   overflow-x: hidden;
-   overflow-y: auto;
-   scrollbar-color: #3c4b68 #1d2540;
-   scrollbar-width: thin
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingBody::-webkit-scrollbar {
-   height: 6px;
-   width: 6px
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingBody::-webkit-scrollbar-track {
-   background-color: #1d2540
- }
- 
- ... (264 more removed lines; see GitHub link above)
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
+   font-size: 1.4rem
+ }
+ 
+ @media(max-height:520px)and (min-aspect-ratio:4/3) {
+ 
+   .GiftOpening .GiftOpeningButtons,
+ ... (66 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/269.css` (Changed code · before: `L429-L508` → after: `L496-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ef810086565e1208154f2242442a2e48cf8410127532d75d0cd55eaf70b90e18R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ef810086565e1208154f2242442a2e48cf8410127532d75d0cd55eaf70b90e18) · [After (L496-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/269.css#L496-L696) · [Before (L429-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/269.css#L429-L508)

```diff
-   flex: none;
-   font-size: 1.5rem;
-   gap: 1rem;
-   margin-top: 1rem;
-   text-align: left
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingSignIn .OnboardingSignInIcon {
-   color: #d2d2d2;
-   flex: none
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingSignIn .OnboardingSignInText {
-   display: flex;
-   flex: 1 1 auto;
-   flex-direction: column;
- ... (64 more removed lines; see GitHub link above)
+   inset: 0;
+   justify-content: center;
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
+ ... (185 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/282.css` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/css/282.css` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9fb4f0c0ffde0ee7358f6ac7554e6a61fb7055da2dfc431723f5115a98aafcfd)

#### 1. `bundles/preprod.bloxd.io/chunks/css/282.css` (Changed code · before: `L389-L393` → after: `L100-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9fb4f0c0ffde0ee7358f6ac7554e6a61fb7055da2dfc431723f5115a98aafcfdR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9fb4f0c0ffde0ee7358f6ac7554e6a61fb7055da2dfc431723f5115a98aafcfd) · [After (L100-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/282.css#L100-L117) · [Before (L389-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/282.css#L389-L393)

```diff
- .AchievementIcon {
-   --achievement-tile: #2e80ee;
-   --achievement-tile-light: #5698f1;
-   --achievement-tile-dark: #2973d6;
-   background-color: var(--achievement-tile-dark);
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup {
+   display: flex;
+   flex-direction: column;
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
+ ... (2 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/282.css` (Changed code · before: `L395-L402` → after: `L119-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9fb4f0c0ffde0ee7358f6ac7554e6a61fb7055da2dfc431723f5115a98aafcfdR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9fb4f0c0ffde0ee7358f6ac7554e6a61fb7055da2dfc431723f5115a98aafcfd) · [After (L119-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/282.css#L119-L233) · [Before (L395-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/282.css#L395-L402)

```diff
-   display: inline-flex;
-   flex-shrink: 0;
-   height: 2.5em;
-   position: relative;
-   width: 2.5em
- }
- 
- .AchievementIcon .AchievementIconFace {
+   max-height: 100%;
+   padding-bottom: .75rem
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding {
+   display: flex;
+   flex-direction: column;
+   max-width: 75vw;
+   min-height: 0;
+   width: 60rem
+ }
+ 
+ @media(orientation:portrait)and (max-width:600px) {
+   .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding {
+     max-width: none;
+     width: 100%
+ ... (99 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/282.css` (Changed code · before: `L404-L407` → after: `L235-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9fb4f0c0ffde0ee7358f6ac7554e6a61fb7055da2dfc431723f5115a98aafcfdR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9fb4f0c0ffde0ee7358f6ac7554e6a61fb7055da2dfc431723f5115a98aafcfd) · [After (L235-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/282.css#L235-L242) · [Before (L404-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/282.css#L404-L407)

```diff
-   background-color: var(--achievement-tile);
-   box-shadow: inset 0 0 0 .12em var(--achievement-tile-light);
-   display: flex;
-   inset: 0 0 .185em;
+   background: none;
+   background-color: #3c4b68;
+   border: .2rem solid transparent;
+   box-sizing: content-box;
+   color: inherit;
+   cursor: pointer;
+   display: flex;
+   font: inherit;
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/282.css` (Changed code · before: `L409-L441` → after: `L244-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9fb4f0c0ffde0ee7358f6ac7554e6a61fb7055da2dfc431723f5115a98aafcfdR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9fb4f0c0ffde0ee7358f6ac7554e6a61fb7055da2dfc431723f5115a98aafcfd) · [After (L244-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/282.css#L244-L329) · [Before (L409-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/282.css#L409-L441)

```diff
-   position: absolute
- }
- 
- .AchievementIcon .AchievementIconArt {
-   aspect-ratio: 1;
-   display: block;
-   height: auto;
-   overflow: visible;
-   width: 75%
- }
- 
- .AchievementIcon .AchievementIconSecretMark {
-   color: #f6f6f6;
-   font-size: 1.1em;
-   font-weight: 800;
-   line-height: 1;
- ... (17 more removed lines; see GitHub link above)
+   letter-spacing: inherit;
+   line-height: inherit;
+   margin: 0;
+   min-height: 44px;
+   padding: .5rem;
+   text-align: inherit;
+   text-shadow: inherit;
+   text-transform: inherit;
+   transition: transform .15s, border-color .15s, background-color .15s
+ }
+ 
+ @media(hover:hover) {
+   .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingPresets .OnboardingPreset:hover {
+     transform: scale(1.05)
+   }
+ }
+ ... (70 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/282.css` (Changed code · before: `L443-L445` → after: `L331-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9fb4f0c0ffde0ee7358f6ac7554e6a61fb7055da2dfc431723f5115a98aafcfdR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9fb4f0c0ffde0ee7358f6ac7554e6a61fb7055da2dfc431723f5115a98aafcfd) · [After (L331-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/282.css#L331-L363) · [Before (L443-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/282.css#L443-L445)

```diff
-   background-color: #2e3a66;
-   border: 1px solid #101010;
-   bottom: -.5em;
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
+   flex: none;
+   font-size: 6rem
+ ... (17 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/282.css` (Changed code · before: `L447-L504` → after: `L365-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9fb4f0c0ffde0ee7358f6ac7554e6a61fb7055da2dfc431723f5115a98aafcfdR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9fb4f0c0ffde0ee7358f6ac7554e6a61fb7055da2dfc431723f5115a98aafcfd) · [After (L365-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/282.css#L365-L426) · [Before (L447-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/282.css#L447-L504)

```diff
-   display: flex;
-   font-size: .4em;
-   height: 2em;
-   justify-content: center;
-   position: absolute;
-   right: -.5em;
-   width: 2em
- }
- 
- .AchievementIcon.AchievementIconLocked {
-   --achievement-tile: #6b6f78;
-   --achievement-tile-light: #878a92;
-   --achievement-tile-dark: #5d5d5d
- }
- 
- .AchievementTile-mastery {
- ... (42 more removed lines; see GitHub link above)
+   font-size: 1.4rem;
+   text-align: left
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingMore .OnboardingMoreColours .OnboardingColours .OnboardingSwatches {
+   display: flex;
+   flex-wrap: wrap;
+   gap: .4rem
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingMore .OnboardingMoreColours .OnboardingColours .OnboardingSwatches .OnboardingSwatch {
+   background: none;
+   border: none;
+   box-sizing: content-box;
+   color: inherit;
+   font: inherit;
+ ... (46 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/282.css` (Changed code · before: `L506-L562` → after: `L428-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9fb4f0c0ffde0ee7358f6ac7554e6a61fb7055da2dfc431723f5115a98aafcfdR428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9fb4f0c0ffde0ee7358f6ac7554e6a61fb7055da2dfc431723f5115a98aafcfd) · [After (L428-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/282.css#L428-L436) · [Before (L506-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/282.css#L506-L562)

```diff
-   display: inline-flex;
-   flex-shrink: 0;
-   gap: .4em
- }
- 
- .AchievementDifficultyPips .AchievementDifficultyPipRow {
-   display: inline-flex;
-   gap: .25em
- }
- 
- .AchievementDifficultyPips .AchievementDifficultyLabel {
-   color: var(--achievement-colour);
-   font-size: .9em;
-   line-height: 1.2;
-   white-space: nowrap
- }
- ... (41 more removed lines; see GitHub link above)
+   display: flex;
+   flex: none;
+   font-size: 1.5rem;
+   gap: 1rem;
+   margin-top: 1rem;
+   text-align: left
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingSignIn .OnboardingSignInIcon {
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/282.css` (Changed code · before: `L564-L565` → after: `L438-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9fb4f0c0ffde0ee7358f6ac7554e6a61fb7055da2dfc431723f5115a98aafcfdR438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9fb4f0c0ffde0ee7358f6ac7554e6a61fb7055da2dfc431723f5115a98aafcfd) · [After (L438-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/282.css#L438-L508) · [Before (L564-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/282.css#L564-L565)

```diff
-   font-size: .9rem
- }
+   flex: none
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingSignIn .OnboardingSignInText {
+   display: flex;
+   flex: 1 1 auto;
+   flex-direction: column;
+   min-width: 0
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingSignIn .OnboardingSignInText .OnboardingSignInOptional {
+   color: #d2d2d2;
+   font-size: 1.2rem
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingSignInButton {
+ ... (55 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/336.css` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/css/336.css` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fa29d1616df175debfe157da2fc73be961c686a9af2caaf50bd25dadb7f9fc83)

#### 1. `bundles/preprod.bloxd.io/chunks/css/336.css` (Changed code · before: `L1-L7` → after: `L1-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fa29d1616df175debfe157da2fc73be961c686a9af2caaf50bd25dadb7f9fc83R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fa29d1616df175debfe157da2fc73be961c686a9af2caaf50bd25dadb7f9fc83) · [After (L1-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/336.css#L1-L103) · [Before (L1-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/336.css#L1-L7)

```diff
- .LobbyManage {
-   box-sizing: border-box;
-   display: flex;
-   flex: 1 1;
-   flex-direction: column;
-   min-height: 0;
-   overflow-y: auto;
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
+ ... (87 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/336.css` (Changed code · before: `L11-L56` → after: `L107-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fa29d1616df175debfe157da2fc73be961c686a9af2caaf50bd25dadb7f9fc83R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fa29d1616df175debfe157da2fc73be961c686a9af2caaf50bd25dadb7f9fc83) · [After (L107-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/336.css#L107-L147) · [Before (L11-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/336.css#L11-L56)

```diff
- @media(max-height:500px), (max-width:700px), (orientation:portrait) {
-   .LobbyManage {
-     padding: 1rem
-   }
- }
- 
- .LobbyManage {
-   align-self: center;
-   width: min(100%, 48rem)
- }
- 
- @media(max-height:500px) {
-   .LobbyManage {
-     width: min(100%, 70rem)
-   }
- }
- ... (30 more removed lines; see GitHub link above)
+ .StudioReplaysTab .StudioReplaysToolbar {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   gap: .5rem
+ }
+ 
+ .StudioReplaysTab .StudioReplaysToolbar .StudioReplaysQuota {
+   color: #adadad;
+   font-size: .85rem;
+   margin-left: auto
+ }
+ 
+ .StudioReplaysTab .StudioReplaysBody {
+   grid-gap: 1rem;
+   align-items: start;
+ ... (25 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/336.css` (Changed code · before: `L60` → after: `L151-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fa29d1616df175debfe157da2fc73be961c686a9af2caaf50bd25dadb7f9fc83R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fa29d1616df175debfe157da2fc73be961c686a9af2caaf50bd25dadb7f9fc83) · [After (L151-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/336.css#L151-L216) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/336.css#L60)

```diff
- .LobbyManage .LobbyManageStatusRefused {
+ .StudioReplaysTab .StudioReplaysBody .StudioReplaysList .StudioReplayListItem {
+   background-color: #3c4b68;
+   border: 2px solid transparent;
+   color: #f6f6f6;
+   cursor: pointer;
+   display: flex;
+   flex-direction: column;
+   font: inherit;
+   gap: .4rem;
+   padding: .6rem .75rem;
+   text-align: left
+ }
+ 
+ @media(hover:hover) {
+   .StudioReplaysTab .StudioReplaysBody .StudioReplaysList .StudioReplayListItem:hover {
+     background-color: #394980
+ ... (50 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/336.css` (Changed code · before: `L64-L90` → after: `L220-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fa29d1616df175debfe157da2fc73be961c686a9af2caaf50bd25dadb7f9fc83R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fa29d1616df175debfe157da2fc73be961c686a9af2caaf50bd25dadb7f9fc83) · [After (L220-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/336.css#L220-L272) · [Before (L64-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/336.css#L64-L90)

```diff
- .LobbyManage .LobbyManageBox {
-   align-items: stretch;
-   display: flex;
-   flex-direction: column;
-   gap: .6rem;
-   padding: 1rem
- }
- 
- .LobbyManage .LobbyManageBox .LobbyManageBoxHeading {
-   align-items: center;
-   display: flex;
-   gap: .5rem
- }
- 
- .LobbyManage .LobbyManageBox .LobbyManageBoxHeading .SocialSectionTitle {
-   flex: 1 1 auto;
- ... (11 more removed lines; see GitHub link above)
+ .StudioReplaysTab .StudioReplaysBody .StudioReplaysList .StudioReplayListItem .StudioReplayListItemTags .StudioReplayTag.StudioReplayTag-neverMoved,
+ .StudioReplaysTab .StudioReplaysBody .StudioReplaysList .StudioReplayListItem .StudioReplayListItemTags .StudioReplayTag.StudioReplayTag-quickQuit,
+ .StudioReplaysTab .StudioReplaysBody .StudioReplaysList .StudioReplayListItem .StudioReplayListItemTags .StudioReplayTag.StudioReplayTag-unboundKeys {
+   color: #ffd572
+ }
+ 
+ .StudioReplaysTab .StudioReplaysBody .StudioReplayViewer {
+   display: flex;
+   flex-direction: column;
+   max-width: calc(max(12rem, 100vh - 17rem)*16/9);
+   min-width: 0;
+   width: 100%
+ }
+ 
+ @media(max-width:900px) {
+   .StudioReplaysTab .StudioReplaysBody .StudioReplayViewer {
+ ... (37 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/336.css` (Changed code · before: `L94` → after: `L276-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fa29d1616df175debfe157da2fc73be961c686a9af2caaf50bd25dadb7f9fc83R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fa29d1616df175debfe157da2fc73be961c686a9af2caaf50bd25dadb7f9fc83) · [After (L276-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/336.css#L276-L285) · [Before (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/336.css#L94)

```diff
-   .LobbyManage .LobbyManageBox .LobbyManageBoxHeading .LobbyManageTitleAction {
+ 
+   .StudioReplaysTab .StudioReplaysBody .StudioReplayViewer .StudioReplayPlayer .brv-button:before,
+   .StudioReplaysTab .StudioReplaysBody .StudioReplayViewer .StudioReplayPlayer .brv-switch:before {
+     content: "";
+     inset: min(0px, (100% - 44px)/2) max(.5rem/-2, min(0px, (100% - 44px)/2)) min(0px, (100% - 44px)/2);
+     position: absolute
+   }
+ 
+   .StudioReplaysTab .StudioReplaysBody .StudioReplayViewer .StudioReplayPlayer .brv-chapter,
+   .StudioReplaysTab .StudioReplaysBody .StudioReplayViewer .StudioReplayPlayer .brv-speed {
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/336.css` (Changed code · before: `L101` → after: `L292-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fa29d1616df175debfe157da2fc73be961c686a9af2caaf50bd25dadb7f9fc83R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fa29d1616df175debfe157da2fc73be961c686a9af2caaf50bd25dadb7f9fc83) · [After (L292-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/336.css#L292-L296) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/336.css#L101)

```diff
- .LobbyManage .LobbyManageBox .LobbyManageConfirm {
+ .StudioReplaysTab .StudioReplaysBody .StudioReplayViewer .StudioReplaysMessage {
+   aspect-ratio: 16/9
+ }
+ 
+ .StudioReplaysTab .StudioReplaysBody .StudioReplayViewer .StudioReplayPlaceholder {
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/336.css` (Changed code · before: `L103-L119` → after: `L298-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fa29d1616df175debfe157da2fc73be961c686a9af2caaf50bd25dadb7f9fc83R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fa29d1616df175debfe157da2fc73be961c686a9af2caaf50bd25dadb7f9fc83) · [After (L298-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/336.css#L298-L306) · [Before (L103-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/336.css#L103-L119)

```diff
-   display: flex;
-   flex-wrap: wrap;
-   font-size: 1.1rem;
-   gap: .5rem;
-   justify-content: space-between
- }
- 
- .LobbyManage .LobbyManageBox .LobbyManageConfirm .LobbyManageConfirmText {
-   flex: 1 1 12rem
- }
- 
- .LobbyManage .LobbyManageBox .LobbyManageBoxStatus,
- .LobbyManage .LobbyManageBox .LobbyManageModeText {
-   font-size: 1.2rem
- }
- 
- ... (1 more removed lines; see GitHub link above)
+   aspect-ratio: 16/9;
+   background: none;
+   border: none;
+   color: #d2d2d2;
+   cursor: pointer;
+   display: flex;
+   flex-direction: column;
+   font: inherit;
+   gap: .75rem;
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/336.css` (Changed code · before: `L123-L158` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fa29d1616df175debfe157da2fc73be961c686a9af2caaf50bd25dadb7f9fc83R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fa29d1616df175debfe157da2fc73be961c686a9af2caaf50bd25dadb7f9fc83) · [After (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/336.css#L310) · [Before (L123-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/336.css#L123-L158)

```diff
- .LobbyManage .LobbyManageBox .LobbyManageFilter {
-   font-size: 1.2rem;
-   text-align: start
- }
- 
- @media(pointer:coarse) {
-   .LobbyManage .LobbyManageBox .LobbyManageFilter {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
- }
- 
- @container lobbyManagePlayers (max-width: 60rem) {
-   .LobbyManage .LobbyManageBox .PlayerRows:has(.LobbyManagePlayerRow) {
-     gap: 1.2rem
- ... (20 more removed lines; see GitHub link above)
+ .StudioReplaysTab .StudioReplaysBody .StudioReplayViewer .StudioReplayPlaceholder .StudioReplayPlaceholderPlay {
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/336.css` (Changed code · before: `L160-L183` → after: `L312-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fa29d1616df175debfe157da2fc73be961c686a9af2caaf50bd25dadb7f9fc83R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fa29d1616df175debfe157da2fc73be961c686a9af2caaf50bd25dadb7f9fc83) · [After (L312-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/336.css#L312-L338) · [Before (L160-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/336.css#L160-L183)

```diff
-   display: flex;
-   gap: .4rem;
-   justify-content: flex-end
- }
- 
- @media(pointer:coarse) {
-   .LobbyManage .LobbyManageButtons {
-     gap: 8px
-   }
- }
- 
- .LobbyManage .LobbyManageButtons .LobbyManageIconButton {
-   font-size: 1.1rem
- }
- 
- @media(pointer:coarse) {
- ... (8 more removed lines; see GitHub link above)
+   background-color: #ffb914;
+   color: #1d2540;
+   display: flex;
+   font-size: 1.75rem;
+   height: 4.5rem;
+   justify-content: center;
+   width: 4.5rem
+ }
+ 
+ @media(hover:hover) {
+   .StudioReplaysTab .StudioReplaysBody .StudioReplayViewer .StudioReplayPlaceholder:hover .StudioReplayPlaceholderPlay {
+     filter: brightness(1.1)
+   }
+ }
+ 
+ .StudioReplaysTab .StudioReplaysBody .StudioReplayViewer .StudioReplayPlaceholder.pad-focused .StudioReplayPlaceholderPlay {
+ ... (11 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/336.css` (Changed code · before: `L185-L187` → after: `L340-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fa29d1616df175debfe157da2fc73be961c686a9af2caaf50bd25dadb7f9fc83R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fa29d1616df175debfe157da2fc73be961c686a9af2caaf50bd25dadb7f9fc83) · [After (L340-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/336.css#L340-L343) · [Before (L185-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/336.css#L185-L187)

```diff
-   box-sizing: border-box;
-   display: flex;
-   gap: .35em;
+   color: #d2d2d2;
+   display: flex;
+   flex-direction: column;
+   gap: .75rem;
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/336.css` (Changed code · before: `L189-L902` → after: `L345-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fa29d1616df175debfe157da2fc73be961c686a9af2caaf50bd25dadb7f9fc83R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fa29d1616df175debfe157da2fc73be961c686a9af2caaf50bd25dadb7f9fc83) · [After (L345-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/336.css#L345-L352) · [Before (L189-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/336.css#L189-L902)

```diff
-   min-width: 1.8em;
-   padding: .4em .6em
- }
- 
- .LobbyManage .LobbyManageButtons .LobbyManageOutlineButton {
-   align-items: center;
-   box-sizing: border-box;
-   display: flex;
-   font-size: 1.1rem;
-   gap: .35em;
-   justify-content: center;
-   min-height: 2.2em;
-   padding: 0 .6em
- }
- 
- @media(pointer:coarse) {
- ... (698 more removed lines; see GitHub link above)
+   min-height: 12rem;
+   padding: 1rem;
+   text-align: center
+ }
+ 
+ .StudioReplaysTab .StudioReplaysMessage .svg-inline--fa,
+ .StudioReplaysTab.StudioReplaysMessage .svg-inline--fa {
+   color: #ffb914;
```

#### 12. `bundles/preprod.bloxd.io/chunks/css/336.css` (Changed code · before: `L906-L1022` → after: `L356-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fa29d1616df175debfe157da2fc73be961c686a9af2caaf50bd25dadb7f9fc83R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fa29d1616df175debfe157da2fc73be961c686a9af2caaf50bd25dadb7f9fc83) · [After (L356-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/336.css#L356-L358) · [Before (L906-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/336.css#L906-L1022)

```diff
- .PlayerNameField .AddFriendBodyOverlay.AddFriendBodyOverlaySuccess {
-   color: #1dd06d;
-   font-size: 2rem
- }
- 
- .PlayerNameField .AddFriendBodyOverlay.AddFriendBodyOverlayBecameFriends,
- .PlayerNameField .AddFriendBodyOverlay.AddFriendBodyOverlayError {
-   background-color: rgba(0, 0, 0, .92);
-   font-size: 1.05rem;
-   font-weight: 700;
-   line-height: 1.15;
-   padding: 0 .5rem
- }
- 
- .PlayerNameField .AddFriendBodyOverlay.AddFriendBodyOverlayBecameFriends {
-   color: #1dd06d
- ... (101 more removed lines; see GitHub link above)
+ .StudioReplaysTab.StudioReplaysMessage {
+   min-height: 50vh
+ }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/349.css` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/css/349.css` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a80103ce005850062a2fb58a997a0f130c081079c49b98273a99200010e7a554)

#### 1. `bundles/preprod.bloxd.io/chunks/css/349.css` (Changed code · before: `L1-L27` → after: `L1-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a80103ce005850062a2fb58a997a0f130c081079c49b98273a99200010e7a554R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a80103ce005850062a2fb58a997a0f130c081079c49b98273a99200010e7a554) · [After (L1-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/349.css#L1-L206) · [Before (L1-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/349.css#L1-L27)

```diff
- .CodeInsertFlash {
-   animation: CodeInsertFlash 1.5s ease-out forwards
- }
- 
- .CodeEditorLight .CodeInsertFlash {
-   animation-name: CodeInsertFlashLight
- }
- 
- @keyframes CodeInsertFlash {
-   0% {
-     background-color: rgba(137, 180, 250, .5)
-   }
- 
-   to {
-     background-color: rgba(137, 180, 250, 0)
-   }
- ... (11 more removed lines; see GitHub link above)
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
+ ... (190 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/clientGame-frontline-frontlineClient.css` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/css/clientGame-frontline-frontlineClient.css` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-62b1b29892677f0230f9d5af40cd71b51d294f939b09ad7e52e493dad0bec6b4)

#### 1. `bundles/preprod.bloxd.io/chunks/css/clientGame-frontline-frontlineClient.css` (Changed code · before: `L2` → after: `L2-L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-62b1b29892677f0230f9d5af40cd71b51d294f939b09ad7e52e493dad0bec6b4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-62b1b29892677f0230f9d5af40cd71b51d294f939b09ad7e52e493dad0bec6b4) · [After (L2-L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/clientGame-frontline-frontlineClient.css#L2-L3) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/clientGame-frontline-frontlineClient.css#L2)

```diff
- body.DamageFeedbackArcsShown .InGameUi:not([data-replay-ui-active]) .DirectionalDamage {
+ body.DamageFeedbackArcsShown .InGameUi:not([data-replay-ui-active]) .DirectionalDamage,
+ body.DamageFeedbackLowShown .InGameUi:not([data-replay-ui-active]) .LowHealthOutline {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/clientGame-luckyBedwars-luckyBedwarsClient.css` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/css/clientGame-luckyBedwars-luckyBedwarsClient.css` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a645770966abf578ad7d351ecda781d076ddcb952564ec9fc3875dd28b2575e4)

#### 1. `bundles/preprod.bloxd.io/chunks/css/clientGame-luckyBedwars-luckyBedwarsClient.css` (Changed code · before: `L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a645770966abf578ad7d351ecda781d076ddcb952564ec9fc3875dd28b2575e4R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a645770966abf578ad7d351ecda781d076ddcb952564ec9fc3875dd28b2575e4) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/clientGame-luckyBedwars-luckyBedwarsClient.css#L10) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/clientGame-luckyBedwars-luckyBedwarsClient.css#L10)

```diff
-   background-color: #0b2a0e;
+   background-color: #062a16;
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/clientGame-luckyBedwars-luckyBedwarsClient.css` (Changed code · before: `L15-L16` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a645770966abf578ad7d351ecda781d076ddcb952564ec9fc3875dd28b2575e4R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a645770966abf578ad7d351ecda781d076ddcb952564ec9fc3875dd28b2575e4) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/clientGame-luckyBedwars-luckyBedwarsClient.css#L16-L17) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/clientGame-luckyBedwars-luckyBedwarsClient.css#L15-L16)

```diff
-   gap: .4rem;
-   height: 2.5rem;
+   gap: .25rem;
+   height: calc(2.5rem + 2px);
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/clientGame-luckyBedwars-luckyBedwarsClient.css` (Changed code · before: `L18` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a645770966abf578ad7d351ecda781d076ddcb952564ec9fc3875dd28b2575e4R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a645770966abf578ad7d351ecda781d076ddcb952564ec9fc3875dd28b2575e4) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/clientGame-luckyBedwars-luckyBedwarsClient.css#L19) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/clientGame-luckyBedwars-luckyBedwarsClient.css#L18)

```diff
-   opacity: .9;
+   opacity: .8;
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/clientGame-luckyBedwars-luckyBedwarsClient.css` (Changed code · before: `L20-L22` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a645770966abf578ad7d351ecda781d076ddcb952564ec9fc3875dd28b2575e4R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a645770966abf578ad7d351ecda781d076ddcb952564ec9fc3875dd28b2575e4) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/clientGame-luckyBedwars-luckyBedwarsClient.css#L21-L23) · [Before (L20-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/clientGame-luckyBedwars-luckyBedwarsClient.css#L20-L22)

```diff
-   padding: 0 .5rem;
-   position: absolute;
-   width: 12rem
+   padding: 0 1vw;
+   position: absolute;
+   width: calc(13rem + 2px)
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/clientGame-luckyBedwars-luckyBedwarsClient.css` (Changed code · before: `L27` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a645770966abf578ad7d351ecda781d076ddcb952564ec9fc3875dd28b2575e4R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a645770966abf578ad7d351ecda781d076ddcb952564ec9fc3875dd28b2575e4) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/clientGame-luckyBedwars-luckyBedwarsClient.css#L28) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/clientGame-luckyBedwars-luckyBedwarsClient.css#L27)

```diff
-   box-shadow: inset 0 .4rem 0 0 #2ca433, inset 0 -.4rem 0 0 #06820c;
+   box-shadow: inset 0 .4rem 0 0 #17a657, inset 0 -.4rem 0 0 #117d41;
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/clientGame-luckyBedwars-luckyBedwarsClient.css` (Changed code · before: `L48` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a645770966abf578ad7d351ecda781d076ddcb952564ec9fc3875dd28b2575e4R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a645770966abf578ad7d351ecda781d076ddcb952564ec9fc3875dd28b2575e4) · [After (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/clientGame-luckyBedwars-luckyBedwarsClient.css#L49-L50) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/clientGame-luckyBedwars-luckyBedwarsClient.css#L48)

```diff
-   height: 2rem;
+   flex-shrink: 0;
+   height: 1.25rem;
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/clientGame-luckyBedwars-luckyBedwarsClient.css` (Changed code · before: `L50` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a645770966abf578ad7d351ecda781d076ddcb952564ec9fc3875dd28b2575e4R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a645770966abf578ad7d351ecda781d076ddcb952564ec9fc3875dd28b2575e4) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/clientGame-luckyBedwars-luckyBedwarsClient.css#L52) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/clientGame-luckyBedwars-luckyBedwarsClient.css#L50)

```diff
-   width: 2rem
+   width: 1.25rem
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/clientGame-luckyBedwars-luckyBedwarsClient.css` (Changed code · before: `L67-L69` → after: `L68-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a645770966abf578ad7d351ecda781d076ddcb952564ec9fc3875dd28b2575e4R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a645770966abf578ad7d351ecda781d076ddcb952564ec9fc3875dd28b2575e4) · [After (L68-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/clientGame-luckyBedwars-luckyBedwarsClient.css#L68-L70) · [Before (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/clientGame-luckyBedwars-luckyBedwarsClient.css#L67-L69)

```diff
-   font-size: 1.3rem;
-   font-variant-numeric: tabular-nums;
-   position: relative
+   font-size: 1rem;
+   position: relative;
+   white-space: nowrap
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/clientGame-luckyBedwars-luckyBedwarsClient.css` (Changed code · before: `L74` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a645770966abf578ad7d351ecda781d076ddcb952564ec9fc3875dd28b2575e4R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a645770966abf578ad7d351ecda781d076ddcb952564ec9fc3875dd28b2575e4) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/clientGame-luckyBedwars-luckyBedwarsClient.css#L75) · [Before (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/clientGame-luckyBedwars-luckyBedwarsClient.css#L74)

```diff
-   font-size: 1.4rem;
+   font-size: 1rem;
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/clientGame-shooting-shootingClient.css` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/css/clientGame-shooting-shootingClient.css` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-187321c4cb49994baf553cc70d7417900be55d22fc588aaac949cb74ce73a51a)

#### 1. `bundles/preprod.bloxd.io/chunks/css/clientGame-shooting-shootingClient.css` (Changed code · before: `L2` → after: `L2-L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-187321c4cb49994baf553cc70d7417900be55d22fc588aaac949cb74ce73a51aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-187321c4cb49994baf553cc70d7417900be55d22fc588aaac949cb74ce73a51a) · [After (L2-L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/clientGame-shooting-shootingClient.css#L2-L3) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/clientGame-shooting-shootingClient.css#L2)

```diff
- body.DamageFeedbackArcsShown .InGameUi:not([data-replay-ui-active]) .DirectionalDamage {
+ body.DamageFeedbackArcsShown .InGameUi:not([data-replay-ui-active]) .DirectionalDamage,
+ body.DamageFeedbackLowShown .InGameUi:not([data-replay-ui-active]) .LowHealthOutline {
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/clientGame-shooting-shootingClient.css` (Changed code · before: `L159` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-187321c4cb49994baf553cc70d7417900be55d22fc588aaac949cb74ce73a51aR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-187321c4cb49994baf553cc70d7417900be55d22fc588aaac949cb74ce73a51a) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/clientGame-shooting-shootingClient.css#L161) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/clientGame-shooting-shootingClient.css#L159)

```diff
-   padding: .225rem .9rem .525rem;
+   padding: calc(.1rem + .5px) .9rem calc(.4rem + .5px);
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/clientGame-shooting-shootingClient.css` (Changed code · before: `L164` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-187321c4cb49994baf553cc70d7417900be55d22fc588aaac949cb74ce73a51aR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-187321c4cb49994baf553cc70d7417900be55d22fc588aaac949cb74ce73a51a) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/clientGame-shooting-shootingClient.css#L166) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/clientGame-shooting-shootingClient.css#L164)

```diff
-   border-right: 0;
+   border-right-width: 0;
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/clientGame-shooting-shootingClient.css` (Changed code · before: `L169` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-187321c4cb49994baf553cc70d7417900be55d22fc588aaac949cb74ce73a51aR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-187321c4cb49994baf553cc70d7417900be55d22fc588aaac949cb74ce73a51a) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/clientGame-shooting-shootingClient.css#L171) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/clientGame-shooting-shootingClient.css#L169)

```diff
-   border-left: 0
+   border-left-width: 0
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/clientGame-shooting-shootingClient.css` (Changed code · before: `L175` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-187321c4cb49994baf553cc70d7417900be55d22fc588aaac949cb74ce73a51aR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-187321c4cb49994baf553cc70d7417900be55d22fc588aaac949cb74ce73a51a) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/clientGame-shooting-shootingClient.css#L177) · [Before (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/clientGame-shooting-shootingClient.css#L175)

```diff
-   background-color: color-mix(in srgb, var(--team) 70%, #171d33)
+   --boxBackground: color-mix(in srgb, var(--team) 70%, #171d33)
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/clientGame-shooting-shootingClient.css` (Changed code · before: `L283-L285` → after: `L285-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-187321c4cb49994baf553cc70d7417900be55d22fc588aaac949cb74ce73a51aR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-187321c4cb49994baf553cc70d7417900be55d22fc588aaac949cb74ce73a51a) · [After (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/clientGame-shooting-shootingClient.css#L285-L286) · [Before (L283-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/clientGame-shooting-shootingClient.css#L283-L285)

```diff
-   align-items: center;
-   background-color: #1d2540;
-   border: 1px solid #101010;
+   --boxBackground: #1d2540;
+   align-items: center;
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/clientGame-shooting-shootingClient.css` (Changed code · before: `L291` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-187321c4cb49994baf553cc70d7417900be55d22fc588aaac949cb74ce73a51aR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-187321c4cb49994baf553cc70d7417900be55d22fc588aaac949cb74ce73a51a) · [After (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/clientGame-shooting-shootingClient.css#L292) · [Before (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/clientGame-shooting-shootingClient.css#L291)

```diff
-   padding: .25rem .9rem
+   padding: calc(.125rem + .5px) .9rem
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/clientGame-shooting-shootingClient.css` (Changed code · before: `L343-L344` → after: `L343-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-187321c4cb49994baf553cc70d7417900be55d22fc588aaac949cb74ce73a51aR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-187321c4cb49994baf553cc70d7417900be55d22fc588aaac949cb74ce73a51a) · [After (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/css/clientGame-shooting-shootingClient.css#L343-L344) · [Before (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/css/clientGame-shooting-shootingClient.css#L343-L344)

```diff
-     padding-bottom: .875rem;
-     padding-top: .575rem
+     padding-bottom: calc(.75rem + .5px);
+     padding-top: calc(.45rem + .5px)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/100.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/100.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L4` → after: `L4-L16546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L4-L16546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/100.js#L4-L16546) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/100.js#L4)

```diff
-   42077: (pp, op, gp) => {
+   12691: (DD, JD) => {
+     JD.c = function(DD) {
+       for (var JD = [], FD = 0; FD < DD.length; FD++) {
+         var kD = DD[FD];
+         if (2 !== kD.length || 3 !== kD[0].length || 3 !== kD[1].length) throw new Error("Subvoxel boxes must contain two three-dimensional bounds");
+         for (var sD = 0; sD < 3; sD++) {
+           var UD = kD[0][sD],
+             xD = kD[1][sD];
+           if (!Number.isInteger(UD) || !Number.isInteger(xD) || UD < 0 || xD > 8 || UD >= xD) throw new Error("Subvoxel bounds must be integers satisfying 0 <= start < end <= 8");
+           JD[6 * FD + sD] = UD / 8, JD[6 * FD + sD + 3] = xD / 8
+         }
+       }
+       return JD
+     }
+   },
+   12747: (DD, JD, FD) => {
+ ... (16527 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L8` → after: `L16550-L16805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R16550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L16550-L16805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/100.js#L16550-L16805) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/100.js#L8)

```diff
-     const Zp = ["Boat", "Obsidian Boat", "Hovercraft", "Yellow Kart", "White Kart", "Red Kart", "Purple Kart", "Pink Kart", "Orange Kart", "Magenta Kart", "Lime Kart", "Light Gray Kart", "Light Blue Kart", "Green Kart", "Gray Kart", "Cyan Kart", "Brown Kart", "Blue Kart", "Black  … [truncated]
+     var kD = FD(12711);
+ 
+     function sD() {
+       return (0, kD.Db)("One Way Glass", {
+         displayName: {
+           translationKey: "item:oneWayGlass"
+         },
+         description: {
+           translationKey: "item:oneWayGlassDescription"
+         },
+         ttb: 450,
+         textureInfo: ["one_way_glass_clear", "one_way_glass"],
+         transTex: !0,
+         connectedTexture: !0,
+         unjoinedTextures: [1],
+         rotationsShareMaterials: !0,
+ ... (240 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/101.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/101.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L4-L253` → after: `L4-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L4-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/101.js#L4-L524) · [Before (L4-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/101.js#L4-L253)

```diff
-   42082: (pp, op, gp) => {
-     if (gp.d(op, {
-         e: () => ap,
-         i: () => Tp,
-         j: () => Op,
-         m: () => zp,
-         o: () => vp,
-         r: () => Up
-       }), 52 == gp.j) var Zp = gp(42087);
-     const Tp = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
-       zp = ["Blade", "Guard", "Handle"],
-       Op = {
-         Wood: {
-           material: "Wood",
-           baseSword: "Wood Sword",
-           value: 1,
- ... (234 more removed lines; see GitHub link above)
+   38746: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => kD
+     });
+     const kD = {
+       "AK-47": {
+         gunType: "semi_automatic",
+         scopeType: "none",
+         muzzleFlashOffsetFromGun: [-5.5, -.25, 0],
+         muzzleFlashScale: 1.5,
+         autoFireWithMouse: !0,
+         fireRate: 600,
+         cadenceMs: 75,
+         equipDelay: 24,
+         damage: 20,
+         reloadTime: 2300,
+ ... (505 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L255-L340` → after: `L526-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L526-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/101.js#L526-L527) · [Before (L255-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/101.js#L255-L340)

```diff
-     }
-     const Vp = new Map;
- 
-     function vp(pp) {
-       var op;
-       let gp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Cp;
-       const Zp = "string" === typeof pp ? dp(pp) : pp;
-       if (null === Zp) return null;
-       const Tp = rp(Zp),
-         ap = gp === Cp ? Vp.get(Tp) : void 0;
-       if (void 0 !== ap) return ap;
-       const ip = function(pp, op) {
-         var gp, Zp, Tp, ap, Cp, ip, Up, dp, Vp;
-         const {
-           blade: vp,
-           guard: yp,
- ... (70 more removed lines; see GitHub link above)
+     };
+     for (const sD of Object.values(kD)) sD.msPerRound = 60 / sD.fireRate * 1e3, sD.msPerRoundTouchScreen = void 0 !== sD.fireRateWithHeldTouch ? 60 / sD.fireRateWithHeldTouch * 1e3 : sD.msPerRound, sD.cadenceMs ??= sD.msPerRound, sD.altYVelocityInaccuracy ??= sD.yVelocityInaccura … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/102.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/102.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860)

#### 1. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L4` → after: `L4-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L4-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/102.js#L4-L27) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/102.js#L4)

```diff
-   42094: (pp, op, gp) => {
+   42769: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => sD
+     });
+     var kD = FD(42775);
+ 
+     function sD() {
+       const DD = {},
+         JD = (JD, FD) => {
+           DD[JD] = {
+             type: "Item",
+             textureInfo: "off_roader",
+             heldItemGlb: FD,
+             weight: 1,
+             heldItemScale: 1,
+             stackable: !1
+ ... (8 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L8-L12` → after: `L31-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L31-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/102.js#L31-L34) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/102.js#L8-L12)

```diff
-       i: () => Zp,
-       m: () => Bp,
-       q: () => Ip,
-       r: () => zp,
-       s: () => Op
+       h: () => pD,
+       l: () => zD,
+       n: () => dD,
+       q: () => rD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L14-L15` → after: `L36-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L36-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/102.js#L36-L39) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/102.js#L14-L15)

```diff
-     const Zp = 52 == gp.j ? [0, -.55, .15] : null,
-       Tp = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];
+     var kD = FD(424),
+       sD = FD(715),
+       UD = FD(430);
+     const xD = ["", "|meta|charging2", "|meta|charging3", "|meta|charging4"];
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L17-L18` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/102.js#L41-L42) · [Before (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/102.js#L17-L18)

```diff
-     function zp(pp) {
-       return `Car Dash ${pp} Silhouette`
+     function dD(DD, JD) {
+       return "" === JD ? DD : `${DD} ${JD}`
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L21-L22` → after: `L45-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L45-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/102.js#L45-L50) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/102.js#L21-L22)

```diff
-     function Op(pp) {
-       return Dp(zp(pp))
+     function uD(DD, JD, FD, sD) {
+       const UD = DD.replace((0, kD.Ud)(JD.material), (0, kD.Ud)(FD));
+       if (JD.kind === sD || "" === JD.kind) return UD;
+       const xD = (0, kD.Ud)(JD.kind);
+       if (!UD.includes(xD)) throw new Error(`Cannot name assets for "${dD(FD,sD)}": "${UD}" has no "${xD}" to replace`);
+       return UD.replace(xD, (0, kD.Ud)(sD))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L26` → after: `L54-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L54-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/102.js#L54-L61) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/102.js#L26)

```diff
-       return `INTERNAL_MESH_Dash ${pp.replace(/^Car Dash /,"")}`
+       return DD.creativeKinds ? DD.creativeKinds.flatMap((JD => DD.materials.map((DD => dD(DD, JD))))) : DD.materials.flatMap((JD => DD.kinds.filter((JD => {
+         var FD;
+         return !(null !== (FD = DD.hiddenKinds) && void 0 !== FD && FD.includes(JD))
+       })).map((DD => dD(JD, DD)))))
+     }
+ 
+     function zD(DD, JD) {
+       return DD.flatMap((DD => DD.kinds.includes(JD) ? DD.materials.map((DD => dD(DD, JD))) : []))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L28` → after: `L63-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L63-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/102.js#L63-L78) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/102.js#L28)

```diff
-     const ap = 5;
+     const jD = {
+       name: "diamondVariants",
+       materials: UD.n,
+       kinds: UD.m.map((DD => DD.trimStart())),
+       inheritsFrom: DD => ({
+         material: "Diamond",
+         kind: DD
+       }),
+       hiddenKinds: ["Crossbow Charged"],
+       creativeKinds: ["", "Fragment", "Pickaxe", "Axe", "Spade", "Hoe", "Sword", "Bow", "Crossbow", "Spear", "Dagger", "Club", "Mace", "Whip", "Boomerang", "Helmet", "Chestplate", "Gauntlets", "Leggings", "Boots"],
+       description: (DD, JD) => {
+         if ("Fragment" === JD) return {
+           translationKey: "Magmasteel" === DD ? "item:forgeFragmentDescription" : "item:elementalShardDescription"
+         }
+       }
+     };
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L31` → after: `L81-L9405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L81-L9405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/102.js#L81-L9405) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/102.js#L31)

```diff
-       return `Car Dash Driver ${pp}`
+       return {
+         translationKey: `item:${(0,kD.Qd)(DD)}`
+       }
+     }
+     const eD = {
+         name: "decorativeArmour",
+         materials: UD.g,
+         kinds: sD.b,
+         inheritsFrom: DD => ({
+           material: "Diamond",
+           kind: DD
+         }),
+         displayName: tD
+       },
+       yD = {
+         name: "keys",
+ ... (9309 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L35` → after: `L9409-L9680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R9409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L9409-L9680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/102.js#L9409-L9680) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/102.js#L35)

```diff
-       return Dp(Bp(pp))
+       return DD.split(" ")[0]
+     }
+     const nD = .0018;
+     let qD = Object.values(xD.h).reduce(((DD, JD) => Math.max(DD, JD.id)), 0) + 1;
+     for (const bD in hD) hD[bD].id = qD, hD[bD].name = bD, hD[qD] = hD[bD], (0, sD.k)(hD, hD[bD]), ++qD;
+     const ID = {};
+     for (const bD in hD) {
+       var cD;
+       const DD = hD[bD];
+       ID[bD] = null !== (cD = ID[DD.id]) && void 0 !== cD ? cD : new UD.g(DD)
+     }
+     const CD = {},
+       ZD = [xD.h, ID].flatMap(Object.entries);
+     for (const [bD, TD] of ZD) CD[bD] = TD, CD[TD.id] = TD;
+     for (const bD of zD.e) {
+       const DD = bD;
+ ... (256 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/103.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/103.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78)

#### 1. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/103.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/103.js#L4)

```diff
-   7227: (pp, op, gp) => {
+   42754: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L8-L792` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/103.js#L8) · [Before (L8-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/103.js#L8-L792)

```diff
-     var Zp = gp(18),
-       Tp = gp(20),
-       zp = gp(1662),
-       Op = gp(1735);
-     const Dp = 3e4,
-       ap = 1e3;
- 
-     function Bp() {
-       return "visible" === document.visibilityState && "inGame" === Zp.b.get("gameState") && (0, zp.B)()
-     }
- 
-     function Ip(pp, op) {
-       (0, Op.p)() || function(pp, op, gp) {
-         let Zp = 0;
-         const Tp = setInterval((() => {
-           op() && (Zp += ap, Zp >= pp && (clearInterval(Tp), gp()))
- ... (769 more removed lines; see GitHub link above)
+     const kD = ["Boat", "Obsidian Boat", "Hovercraft", "Yellow Kart", "White Kart", "Red Kart", "Purple Kart", "Pink Kart", "Orange Kart", "Magenta Kart", "Lime Kart", "Light Gray Kart", "Light Blue Kart", "Green Kart", "Gray Kart", "Cyan Kart", "Brown Kart", "Blue Kart", "Black  … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/104.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/104.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864)

#### 1. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L4-L39` → after: `L4-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L4-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/104.js#L4-L253) · [Before (L4-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/104.js#L4-L39)

```diff
-   7247: (pp, op, gp) => {
-     gp.d(op, {
-       e: () => rg,
-       g: () => Zg,
-       j: () => pg,
-       n: () => Wo,
-       q: () => Ug,
-       r: () => ig,
-       u: () => Yo
-     });
-     var Zp = gp(3339);
-     const Tp = Function.prototype.toString,
-       zp = RegExp.prototype.exec,
-       Op = Reflect.apply,
-       Dp = Function.prototype.call,
-       ap = Function.prototype.apply,
- ... (20 more removed lines; see GitHub link above)
+   42762: (DD, JD, FD) => {
+     if (FD.d(JD, {
+         d: () => uD,
+         h: () => sD,
+         j: () => xD,
+         n: () => UD,
+         q: () => fD,
+         u: () => GD
+       }), 55 == FD.j) var kD = FD(42765);
+     const sD = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
+       UD = ["Blade", "Guard", "Handle"],
+       xD = {
+         Wood: {
+           material: "Wood",
+           baseSword: "Wood Sword",
+           value: 1,
+ ... (234 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L41-L50` → after: `L255-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L255-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/104.js#L255-L324) · [Before (L41-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/104.js#L41-L50)

```diff
-     } catch {}
-     const ip = 16,
-       Up = 256,
-       rp = 0,
-       dp = 1,
-       Vp = 2,
-       vp = 3;
-     let Sp, Rp = rp,
-       Fp = Op,
-       Ap = 0;
+     }
+     const SD = new Map;
+ 
+     function fD(DD) {
+       var JD;
+       let FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hD;
+       const kD = "string" === typeof DD ? LD(DD) : DD;
+       if (null === kD) return null;
+       const sD = BD(kD),
+         uD = FD === hD ? SD.get(sD) : void 0;
+       if (void 0 !== uD) return uD;
+       const rD = function(DD, JD) {
+         var FD, kD, sD, uD, hD, rD, GD, LD, SD;
+         const {
+           blade: fD,
+           guard: CD,
+ ... (54 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L53-L498` → after: `L327-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L327-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/104.js#L327-L339) · [Before (L53-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/104.js#L53-L498)

```diff
-       return pp === `function ${op}() { [native code] }` || pp === `function ${op}() {\n    [native code]\n}`
-     }
-     const sp = 0,
-       Jp = 1,
-       Lp = 2;
-     let kp = sp;
- 
-     function Mp(pp, op, gp) {
-       if (kp === Lp && Rp === dp && ! function() {
-           const pp = Sp;
-           return Ap >= Up && (Fp(jp, bp, [pp]), Ap = 0), pp[Ap++] < 256 / ip
-         }()) return function(pp, op, gp) {
-         return Fp(pp, op, gp ?? 0)
-       }(...arguments);
-       if (kp === sp || Rp === Vp) return Op(pp, op, gp);
-       let Zp;
- ... (430 more removed lines; see GitHub link above)
+       return "Blade" === JD ? DD.blade : "Guard" === JD ? DD.guard : DD.handle
+     }
+ 
+     function qD(DD) {
+       return Math.round(100 * DD) / 100
+     }
+ 
+     function ID(DD) {
+       return `${Math.round(100*DD)}%`
+     }
+ 
+     function cD(DD) {
+       return `${DD>=0?"+":""}${ID(DD)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/105.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/105.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/105.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/105.js#L2)

```diff
- export const ids = [105, 267, 268];
+ export const ids = [105];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L4-L67` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/105.js#L4) · [Before (L4-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/105.js#L4-L67)

```diff
-   38214: (pp, op, gp) => {
-     gp.d(op, {
-       e: () => ap,
-       h: () => Op,
-       l: () => Dp,
-       p: () => zp
-     });
-     var Zp = gp(441),
-       Tp = gp(38223);
- 
-     function zp(pp) {
-       return Object.entries(pp).sort(((pp, op) => op[1] - pp[1]))
-     }
- 
-     function Op(pp, op) {
-       var gp, Zp;
- ... (48 more removed lines; see GitHub link above)
+   42775: (DD, JD, FD) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L70-L72` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/105.js#L7-L8) · [Before (L70-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/105.js#L70-L72)

```diff
-       g: () => rp,
-       h: () => ip,
-       l: () => ap,
+       f: () => sD,
+       j: () => kD,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L79-L93` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/105.js#L14-L15) · [Before (L79-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/105.js#L79-L93)

```diff
-     var Zp = gp(432),
-       Tp = gp(776),
-       zp = gp(441),
-       Op = gp(3929),
-       Dp = gp(38214);
- 
-     function ap(pp, op) {
-       var gp;
-       let {
-         player: Zp,
-         chestOrCreative: Tp
-       } = pp;
-       var zp;
-       return op < Zp.length ? null !== (zp = Zp[op]) && void 0 !== zp ? zp : null : null !== (gp = Tp[op - Zp.length]) && void 0 !== gp ? gp : null
-     }
+     const kD = 55 == FD.j ? [0, -.55, .15] : null,
+       sD = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L96-L97` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/105.js#L18) · [Before (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/105.js#L96-L97)

```diff
-       var op;
-       return null !== (op = pp.amount) && void 0 !== op ? op : 0
+       return `Car Dash ${DD} Silhouette`
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L101` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/105.js#L22) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/105.js#L101)

```diff
-       return 0 === pp.button || void 0 === pp.button
+       return dD(UD(DD))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L105` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/105.js#L26) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/105.js#L105)

```diff
-       return !!pp.shiftKey
+       return `INTERNAL_MESH_Dash ${DD.replace(/^Car Dash /,"")}`
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L109-L352` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/105.js#L31) · [Before (L109-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/105.js#L109-L352)

```diff
-       return "touches" in pp || "touch" === pp.pointerType || "pen" === pp.pointerType
-     }
-     const jp = new Set,
-       qp = 50;
- 
-     function Cp(pp, op) {
-       var gp;
-       const Zp = null === (gp = pp[op]) || void 0 === gp ? void 0 : gp.displayName;
-       return (0, Tp.G)(Zp) ? "string" !== typeof op ? "" : (!jp.has(op) && jp.size < qp && (jp.add(op), console.warn(`No item called "${op}", so its hover shows the name as given`)), op) : Zp
-     }
- 
-     function ip(pp, op, gp) {
-       var ap, Bp, Ip, lp, bp, jp, qp, ip, Up, rp, dp, Vp, vp, Sp;
-       const Rp = pp.attributes,
-         Fp = null !== (ap = null === (Bp = op[pp.name]) || void 0 === Bp ? void 0 : Bp.rootName) && void 0 !== ap ? ap : pp.name,
-         Ap = null !== (Ip = null !== (lp = Rp.customDisplayName) && void 0 !== lp ? lp : null === (bp = op[pp.name]) || void 0 === bp ? void 0 : bp.displayName) && void 0 !== Ip ? Ip : Cp(op, Fp);
- ... (228 more removed lines; see GitHub link above)
+       return `Car Dash Driver ${DD}`
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L356-L365` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/105.js#L35) · [Before (L356-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/105.js#L356-L365)

```diff
-       let op;
-       if ("number" === typeof pp) {
-         const gp = document.querySelector(`[data-inven-idx="${pp}"]`);
-         if (!gp) return null;
-         op = gp.getBoundingClientRect()
-       } else op = pp.getBoundingClientRect();
-       return {
-         x: op.left + op.width / 2,
-         y: op.top + op.height / 2
-       }
+       return dD(pD(DD))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L367-L3112` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/105.js#L37) · [Before (L367-L3112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/105.js#L367-L3112)

```diff
-   },
-   37975: (pp, op, gp) => {
-     gp.d(op, {
-       e: () => jp,
-       h: () => qp,
-       l: () => Cp
-     });
-     var Zp = gp(1607),
-       Tp = gp(64),
-       zp = gp(37983),
-       Op = gp(1803),
-       Dp = gp(6654),
-       ap = gp(4185),
-       Bp = gp(106),
-       Ip = gp(2670),
-       lp = gp(1962),
- ... (2730 more removed lines; see GitHub link above)
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/106.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/106.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66)

#### 1. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/106.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/106.js#L4-L6)

```diff
-   9452: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       AdinPlaySdkAdaptor: () => Lp
+   7336: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => zD
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L8-L13` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/106.js#L8-L13) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/106.js#L8-L13)

```diff
-     var Zp = gp(1808),
-       Tp = gp(399),
-       zp = gp(1506),
-       Op = gp(942),
-       Dp = gp(5724),
-       ap = gp(5727);
+     var kD = FD(18),
+       sD = FD(22),
+       UD = FD(1564),
+       xD = FD(1633);
+     const dD = 3e4,
+       uD = 1e3;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L15-L32` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/106.js#L15-L16) · [Before (L15-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/106.js#L15-L32)

```diff
-     function Bp(pp) {
-       let op = 0;
-       pp("addEventListener", 2, ((pp, gp) => {
-         if (!gp) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
-         !1 === pp.gdprApplies && (0, Dp.noteNoGdprChoiceComing)();
-         const Zp = function(pp) {
-           const op = "useractioncomplete" === pp.eventStatus || "tcloaded" === pp.eventStatus && !!pp.tcString;
-           return pp.gdprApplies && op ? ap.b.every((op => !0 === pp.purpose.consents[op])) : null
-         }(pp);
-         if (null === Zp) return;
-         const Tp = ++op;
-         if (!Zp) return void(0, Dp.updateAnalyticsConsent)(!1);
-         const zp = window.__tcfapi;
-         zp ? zp("getNonIABVendorConsents", 2, ((pp, gp) => {
-           var Zp;
-           Tp === op && (0, Dp.updateAnalyticsConsent)(gp && !0 === (null === (Zp = pp.nonIabVendorConsents) || void 0 === Zp ? void 0 : Zp[5]))
- ... (2 more removed lines; see GitHub link above)
+     function pD() {
+       return "visible" === document.visibilityState && "inGame" === kD.e.get("gameState") && (0, UD.B)()
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L38-L42` → after: `L19-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L19-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/106.js#L19-L36) · [Before (L38-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/106.js#L38-L42)

```diff
-     function jp(pp) {
-       const op = Array.isArray(pp) ? pp.flat(2)[0] : void 0;
-       if ("string" !== typeof op) return "";
-       const gp = op.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#:]/)[0].replace(/^www\./, "");
-       return Ip.l.test(gp) ? gp : ""
+     function zD(DD, JD) {
+       (0, xD.q)() || function(DD, JD, FD) {
+         let kD = 0;
+         const sD = setInterval((() => {
+           JD() && (kD += uD, kD >= DD && (clearInterval(sD), FD()))
+         }), uD)
+       }(dD, pD, (() => {
+         JD().then((() => {
+           DD(`saved for the player after ${dD/1e3} s of play`), (0, xD.y)(), sD.h.zj("chat", {
+             content: [{
+               str: "Saved a debug file to your downloads: please send it to us with a screenshot of the game.",
+               style: {
+                 color: "#ffd84a"
+               }
+             }]
+           })
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L46` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/106.js#L58) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/106.js#L46)

```diff
-       return "number" === typeof pp && Number.isSafeInteger(pp) && pp >= 0 ? pp : 0
+       return Math.round(DD / 100) / 10
```
