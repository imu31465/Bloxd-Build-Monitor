# Changed — Bundle Modifications Report (Part 076 / 082)

- **Updated at**: `2026-12-08T00:22 JST`
- **Part**: `76 / 82` (**375** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 075](part-075.md) · [Part 077 →](part-077.md)

## `bloxd.io` · `bundles/bloxd.io/main.css` (g2svyd.62c6887b → c6caxy.bad429cd · continued)

- **File**: `bundles/bloxd.io/main.css` (1567 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1)

#### 1127. `bundles/bloxd.io/main.css` (Changed code · before: `L15832-L15835` → after: `L15758-L15760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15758-L15760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15758-L15760) · [Before (L15832-L15835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15832-L15835)

```diff
- .GenericVideoWrapper .GenericVideo.AditudeVideo {
-   aspect-ratio: 16/9;
-   height: auto;
-   width: min(80vw, 160vh)
+ .AdBannerContainer .BloxdAdContainer {
+   position: absolute;
+   z-index: 1
```

#### 1128. `bundles/bloxd.io/main.css` (Changed code · before: `L15838-L15849` → after: `L15763-L15765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15763-L15765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15763-L15765) · [Before (L15838-L15849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15838-L15849)

```diff
- .LoadingOverlay {
-   align-items: stretch;
-   background-color: #22283b;
-   display: flex;
-   flex-direction: row;
-   height: 100vh;
-   height: 100dvh;
-   left: 0;
-   position: fixed;
-   top: 0;
-   width: 100vw;
-   z-index: 18
+ .AdBannerContainer .AdBannerSlot>.AdBanner,
+ .AdBannerContainer .AdBannerSlot>.AdBannerSdkWrapper {
+   flex-shrink: 0
```

#### 1129. `bundles/bloxd.io/main.css` (Changed code · before: `L15852-L15853` → after: `L15768-L15777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15768-L15777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15768-L15777) · [Before (L15852-L15853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15852-L15853)

```diff
- .LoadingOverlay.LoadingOverlayReady {
-   background-color: rgba(26, 31, 46, .6)
+ .AdBannerContainer .AdBanner {
+   background-color: rgba(0, 0, 0, .13);
+   border: 1px solid #0f0f0f;
+   border-radius: 0;
+   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
+   box-sizing: content-box;
+   display: block;
+   overflow: hidden;
+   pointer-events: all;
+   z-index: 2
```

#### 1130. `bundles/bloxd.io/main.css` (Changed code · before: `L15856-L15857` → after: `L15780-L15787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15780-L15787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15780-L15787) · [Before (L15856-L15857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15856-L15857)

```diff
- .LoadingOverlay.LoadingOverlayPromptShown .MiniLoadingMessage {
-   opacity: 0
+ .AdBannerContainer .AdBanner.AdBannerExtraContrast {
+   background-color: #fff;
+   border-color: #f2f2f2 !important;
+   border-style: solid !important;
+   border-width: var(--contrast-border-top) var(--contrast-border-right) var(--contrast-border-bottom) var(--contrast-border-left) !important;
+   outline: 1px solid #000;
+   overflow: visible;
+   position: relative
```

#### 1131. `bundles/bloxd.io/main.css` (Changed code · before: `L15860-L15870` → after: `L15790-L15794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15790-L15794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15790-L15794) · [Before (L15860-L15870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15860-L15870)

```diff
- .LoadingOverlay .LoadingOverlayEntryWait {
-   animation: LoadingOverlayEntryWaitSpin .8s linear infinite;
-   border: .12em solid;
-   border-radius: 50%;
-   border-right: .12em solid transparent;
-   box-sizing: border-box;
-   display: inline-block;
-   height: .7em;
-   margin-left: .35em;
-   vertical-align: -.05em;
-   width: .7em
+ .AdBannerContainer .AdBanner.AdBannerExtraContrast.AdBannerExtraContrastAnchorTop .AdBannerRemoveAds {
+   border-bottom: 1px solid #000;
+   border-top: none;
+   bottom: auto;
+   top: calc(100% + var(--contrast-border-bottom))
```

#### 1132. `bundles/bloxd.io/main.css` (Changed code · before: `L15873-L15875` → after: `L15797-L15801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15797-L15801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15797-L15801) · [Before (L15873-L15875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15873-L15875)

```diff
- .LoadingOverlay {
-   contain: layout style paint;
-   isolation: isolate
+ .AdBannerContainer .AdBanner.AdBannerAwaitingAd {
+   background-color: transparent;
+   border-style: none !important;
+   box-shadow: none;
+   outline: none
```

#### 1133. `bundles/bloxd.io/main.css` (Changed code · before: `L15878-L15879` → after: `L15804-L15805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15804-L15805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15804-L15805) · [Before (L15878-L15879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15878-L15879)

```diff
- .LoadingOverlay.LoadingOverlay-enter {
-   opacity: 0
+ .AdBannerContainer .AdBanner.AdBannerAwaitingAd .AdBannerRemoveAds {
+   visibility: hidden
```

#### 1134. `bundles/bloxd.io/main.css` (Changed code · before: `L15882-L15884` → after: `L15808-L15809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15808-L15809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15808-L15809) · [Before (L15882-L15884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15882-L15884)

```diff
- .LoadingOverlay.LoadingOverlay-enter-active,
- .LoadingOverlay.LoadingOverlay-exit {
-   opacity: 1
+ .AdBannerContainer .AdBanner .AdBannerRemoveAdsHost {
+   display: contents
```

#### 1135. `bundles/bloxd.io/main.css` (Changed code · before: `L15887-L15888` → after: `L15812-L15829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15812-L15829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15812-L15829) · [Before (L15887-L15888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15887-L15888)

```diff
- .LoadingOverlay.LoadingOverlay-exit-active {
-   opacity: 0
+ .AdBannerContainer .AdBanner .AdBannerRemoveAds {
+   align-items: center;
+   background-color: #f2f2f2;
+   border: 1px solid #000;
+   border-bottom: none;
+   bottom: calc(100% + var(--contrast-border-top));
+   color: #333;
+   cursor: pointer;
+   display: flex;
+   font-size: 1rem;
+   font-weight: 700;
+   gap: .3rem;
+   padding: .15rem .6rem;
+   pointer-events: all;
+   position: absolute;
+   right: calc(1rem - var(--contrast-border-right));
+ ... (2 more added lines; see GitHub link above)
```

#### 1136. `bundles/bloxd.io/main.css` (Changed code · before: `L15891-L15893` → after: `L15832-L15833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15832-L15833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15832-L15833) · [Before (L15891-L15893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15891-L15893)

```diff
- .LoadingOverlay .LoadingOverlayLeft {
-   display: flex;
-   flex-direction: column
+ .AdBannerContainer .AdBanner .AdBannerRemoveAds .svg-inline--fa {
+   color: #b6830e
```

#### 1137. `bundles/bloxd.io/main.css` (Changed code · before: `L15896-L15898` → after: `L15836-L15839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15836-L15839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15836-L15839) · [Before (L15896-L15898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15896-L15898)

```diff
- .LoadingOverlay .LoadingOverlayLeft .BackButtonContainer {
-   font-size: 2rem;
-   padding: max(var(--notchTop), 1rem) 0 0 max(var(--notchLeft), 1rem)
+ @media(hover:hover) {
+   .AdBannerContainer .AdBanner .AdBannerRemoveAds:hover {
+     color: #b6830e
+   }
```

#### 1138. `bundles/bloxd.io/main.css` (Changed code · before: `L15901-L15906` → after: `L15842-L15843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15842-L15843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15842-L15843) · [Before (L15901-L15906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15901-L15906)

```diff
- .LoadingOverlay .LoadingOverlayLeft .LoadingOverlayLeftInner {
-   align-items: center;
-   display: flex;
-   flex-grow: 1;
-   justify-content: flex-start;
-   width: 24rem
+ .AdBannerContainer .AdBanner .AdBannerRemoveAds.pad-focused {
+   color: #b6830e
```

#### 1139. `bundles/bloxd.io/main.css` (Changed code · before: `L15909-L15911` → after: `L15846-L15849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15846-L15849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15846-L15849) · [Before (L15909-L15911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15909-L15911)

```diff
- .LoadingOverlay.LoadingOverlayReady .BackButtonContainer .BackButton {
-   background-color: rgba(38, 52, 93, .85);
-   padding: .15em .5em
+ @media(hover:none) {
+   .AdBannerContainer .AdBanner .AdBannerRemoveAds:active {
+     color: #b6830e
+   }
```

#### 1140. `bundles/bloxd.io/main.css` (Changed code · before: `L15914-L15921` → after: `L15852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15852) · [Before (L15914-L15921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15914-L15921)

```diff
- .LoadingOverlay .LoadingOverlayRight {
-   align-items: stretch;
-   display: flex;
-   flex-direction: column;
-   flex-grow: 1;
-   justify-content: center;
-   min-width: 0
- }
+ @keyframes premiumBorderCycle {
```

#### 1141. `bundles/bloxd.io/main.css` (Changed code · before: `L15923-L15929` → after: `L15854-L15857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15854-L15857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15854-L15857) · [Before (L15923-L15929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15923-L15929)

```diff
- .LoadingOverlay .LoadingOverlayRight .LoadingOverlayRightAdBannerContainer {
-   align-items: flex-start;
-   display: flex;
-   height: 50%;
-   justify-content: center;
-   max-height: 400px
- }
+   0%,
+   to {
+     border-color: #5f4178
+   }
```

#### 1142. `bundles/bloxd.io/main.css` (Changed code · before: `L15931-L15940` → after: `L15859-L15861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15859-L15861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15859-L15861) · [Before (L15931-L15940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15931-L15940)

```diff
- .LoadingOverlay .LoadingOverlayRight .LoadingOverlayRightBody {
-   --title-lines: 1;
-   --tip-lines: 1;
-   container-type: inline-size;
-   align-items: center;
-   display: flex;
-   flex-direction: column;
-   flex-grow: 1;
-   justify-content: center
- }
+   33% {
+     border-color: #325a5f
+   }
```

#### 1143. `bundles/bloxd.io/main.css` (Changed code · before: `L15942-L15945` → after: `L15863-L15864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15863-L15864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15863-L15864) · [Before (L15942-L15945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15942-L15945)

```diff
- @media(orientation:portrait) {
-   .LoadingOverlay .LoadingOverlayRight .LoadingOverlayRightBody {
-     --title-lines: 2;
-     --tip-lines: 3
+   66% {
+     border-color: #ffb914
```

#### 1144. `bundles/bloxd.io/main.css` (Changed code · before: `L15949-L15952` → after: `L15868-L15871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15868-L15871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15868-L15871) · [Before (L15949-L15952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15949-L15952)

```diff
- .LoadingOverlay .LoadingOverlayRight .LoadingOverlayRightBody.LoadingOverlayRightBodyStuck {
-   justify-content: flex-end;
-   min-height: 0
- }
+ @keyframes premiumBorderSecond {
+   0% {
+     opacity: 0
+   }
```

#### 1145. `bundles/bloxd.io/main.css` (Changed code · before: `L15954-L15957` → after: `L15873-L15876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15873-L15876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15873-L15876) · [Before (L15954-L15957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15954-L15957)

```diff
- .LoadingOverlay .LoadingOverlayRight .LoadingOverlayRightBody.LoadingOverlayRightBodyStuck:before {
-   content: "";
-   margin-top: auto
- }
+   33%,
+   66% {
+     opacity: 1
+   }
```

#### 1146. `bundles/bloxd.io/main.css` (Changed code · before: `L15959-L15961` → after: `L15878-L15881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15878-L15881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15878-L15881) · [Before (L15959-L15961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15959-L15961)

```diff
- .LoadingOverlay .LoadingOverlayRight .LoadingOverlayRightBody.LoadingOverlayRightBodyStuck:after {
-   content: "";
-   margin-bottom: auto
+   66.01%,
+   to {
+     opacity: 0
+   }
```

#### 1147. `bundles/bloxd.io/main.css` (Changed code · before: `L15964-L15965` → after: `L15884-L15897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15884-L15897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15884-L15897) · [Before (L15964-L15965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15964-L15965)

```diff
- .LoadingOverlay .LoadingOverlayRight .LoadingOverlayRightBody.LoadingOverlayRightBodyStuck .LoadingCharacters {
-   min-height: 0
+ @keyframes premiumBorderThird {
+ 
+   0%,
+   33% {
+     opacity: 0
+   }
+ 
+   66% {
+     opacity: 1
+   }
+ 
+   to {
+     opacity: 0
+   }
```

#### 1148. `bundles/bloxd.io/main.css` (Changed code · before: `L15968-L15974` → after: `L15900-L15910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15900-L15910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15900-L15910) · [Before (L15968-L15974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15968-L15974)

```diff
- .LoadingOverlay .LoadingOverlayRight .LoadingOverlayRightBody .LogoLoaderLoadingContainer {
-   align-items: center;
-   display: flex;
-   font-size: 14rem;
-   height: 15rem;
-   justify-content: center;
-   width: 15rem
+ @keyframes cosmeticPackAdBorderFirst {
+ 
+   0%,
+   66% {
+     opacity: 1
+   }
+ 
+   66.01%,
+   to {
+     opacity: 0
+   }
```

#### 1149. `bundles/bloxd.io/main.css` (Changed code · before: `L15977-L15985` → after: `L15913-L15920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15913-L15920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15913-L15920) · [Before (L15977-L15985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15977-L15985)

```diff
- .LoadingOverlay .LoadingOverlayRight .LoadingOverlayRightBody .MainLoadingState {
-   flex-shrink: 0;
-   font-size: 3rem;
-   font-size: min(3rem, 4.5cqi);
-   height: calc(var(--title-lines)*1.2em);
-   line-height: 1.2;
-   margin-bottom: 1rem;
-   text-align: center;
-   width: 100%
+ @keyframes cosmeticPackAdStarTwinkle {
+   0% {
+     opacity: .4
+   }
+ 
+   to {
+     opacity: 1
+   }
```

#### 1150. `bundles/bloxd.io/main.css` (Changed code · before: `L15988-L15990` → after: `L15923-L15929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15923-L15929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15923-L15929) · [Before (L15988-L15990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15988-L15990)

```diff
- @media(orientation:portrait) {
-   .LoadingOverlay .LoadingOverlayRight .LoadingOverlayRightBody .MainLoadingState {
-     font-size: min(3rem, 7.5cqi)
+ @keyframes cosmeticPackAdNameShimmer {
+   0% {
+     transform: translateX(0)
+   }
+ 
+   to {
+     transform: translateX(85.71429%)
```

#### 1151. `bundles/bloxd.io/main.css` (Changed code · before: `L15994-L16000` → after: `L15933-L15940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15933-L15940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15933-L15940) · [Before (L15994-L16000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15994-L16000)

```diff
- .LoadingOverlay .LoadingOverlayRight .LoadingOverlayRightBody .MainLoadingState .MainLoadingStateText {
-   -webkit-box-orient: vertical;
-   -webkit-line-clamp: var(--title-lines);
-   display: -webkit-box;
-   margin: calc(max(.2em, 6px)*-1);
-   overflow: hidden;
-   padding: max(.2em, 6px)
+ @keyframes cosmeticPackAdNameShimmerPosition {
+   0% {
+     background-position: 100% 0
+   }
+ 
+   to {
+     background-position: -200% 0
+   }
```

#### 1152. `bundles/bloxd.io/main.css` (Changed code · before: `L16003-L16017` → after: `L15943-L15945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15943-L15945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15943-L15945) · [Before (L16003-L16017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16003-L16017)

```diff
- .LoadingOverlay .LoadingOverlayRight .LoadingOverlayRightBody .MiniLoadingMessage {
-   -webkit-box-orient: vertical;
-   -webkit-line-clamp: var(--tip-lines);
-   box-sizing: content-box;
-   color: #f2f2f2;
-   display: -webkit-box;
-   flex-shrink: 0;
-   font-size: 1.4rem;
-   height: calc(var(--tip-lines)*1.25em);
-   line-height: 1.25;
-   margin: -.15em;
-   overflow: hidden;
-   padding: .15em;
-   text-align: center;
-   width: 100%
+ .AdBannerContainer .AdBanner.SuperRankAd {
+   background-color: #303a59;
+   border-color: #ffb914
```

#### 1153. `bundles/bloxd.io/main.css` (Changed code · before: `L16020-L16021` → after: `L15948-L15949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15948-L15949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15948-L15949) · [Before (L16020-L16021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16020-L16021)

```diff
- .LoadingOverlay .LoadingOverlayRight .LoadingOverlayRightBody .LoadingOverlayStuck {
-   align-items: center;
+ .AdBannerContainer .AdBanner.SuperRankAd .SuperRankAdInner {
+   box-sizing: border-box;
```

#### 1154. `bundles/bloxd.io/main.css` (Changed code · before: `L16024-L16025` → after: `L15952-L15953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15952-L15953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15952-L15953) · [Before (L16024-L16025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16024-L16025)

```diff
-   gap: 1rem;
-   padding-bottom: max(var(--notchBottom), 1rem);
+   height: 100%;
+   padding: 12px;
```

#### 1155. `bundles/bloxd.io/main.css` (Changed code · before: `L16029-L16031` → after: `L15957-L15961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15957-L15961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15957-L15961) · [Before (L16029-L16031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16029-L16031)

```diff
- .LoadingOverlay .LoadingOverlayRight .LoadingOverlayRightBody .LoadingOverlayStuck .LoadingOverlayStuckMessage {
-   color: #fcd373;
-   height: auto
+ .AdBannerContainer .AdBanner.SuperRankAd .SuperRankAdInner .SuperRankAdLogoAndTitle {
+   align-items: flex-start;
+   color: #ffb914;
+   display: flex;
+   gap: 6px
```

#### 1156. `bundles/bloxd.io/main.css` (Changed code · before: `L16034-L16035` → after: `L15964-L15971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15964-L15971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15964-L15971) · [Before (L16034-L16035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16034-L16035)

```diff
- .LoadingOverlay .LoadingOverlayRight .LoadingOverlayRightBody .LoadingOverlayStuck .NewButton {
-   font-size: 2rem
+ .AdBannerContainer .AdBanner.SuperRankAd .SuperRankAdInner .SuperRankAdLogoAndTitle .SuperRankAdTitle {
+   -webkit-background-clip: text;
+   background-clip: text;
+   background-image: linear-gradient(140deg, #ffb914 40%, #fcd373);
+   color: transparent;
+   display: inline-block;
+   font-weight: 700;
+   text-shadow: none
```

#### 1157. `bundles/bloxd.io/main.css` (Changed code · before: `L16038-L16043` → after: `L15974-L15978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15974-L15978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15974-L15978) · [Before (L16038-L16043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16038-L16043)

```diff
- @media(pointer:coarse) {
-   .LoadingOverlay .LoadingOverlayRight .LoadingOverlayRightBody .LoadingOverlayStuck .NewButton {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .AdBannerContainer .AdBanner.SuperRankAd .SuperRankAdInner .SuperRankAdButton .NewButton {
+   align-items: center;
+   box-sizing: border-box;
+   display: flex;
+   justify-content: center
```

#### 1158. `bundles/bloxd.io/main.css` (Changed code · before: `L16046-L16048` → after: `L15981-L15983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15981-L15983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15981-L15983) · [Before (L16046-L16048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16046-L16048)

```diff
- .LoadingOverlay .LoadingOverlayRight.LoadingOverlayRightCharacters {
-   overflow-x: clip;
-   touch-action: none
+ .AdBannerContainer .AdBanner.SuperRankAd.SuperRankAd300x250 {
+   height: 250px;
+   width: 300px
```

#### 1159. `bundles/bloxd.io/main.css` (Changed code · before: `L16051-L16052` → after: `L15986-L15987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15986-L15987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15986-L15987) · [Before (L16051-L16052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16051-L16052)

```diff
- .LoadingOverlay .LoadingOverlayRight.LoadingOverlayRightCharacters .LoadingOverlayRightAdBannerContainer {
-   flex-shrink: 1000
+ .AdBannerContainer .AdBanner.SuperRankAd.SuperRankAd300x250 .SuperRankAdInner {
+   gap: 6px
```

#### 1160. `bundles/bloxd.io/main.css` (Changed code · before: `L16055-L16057` → after: `L15990-L15991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15990-L15991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15990-L15991) · [Before (L16055-L16057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16055-L16057)

```diff
- .LoadingOverlay .LoadingOverlayRight.LoadingOverlayRightCharacters .LoadingOverlayRightBody {
-   min-height: 0;
-   padding-bottom: max(var(--notchBottom), 1.5rem)
+ .AdBannerContainer .AdBanner.SuperRankAd.SuperRankAd300x250 .SuperRankAdInner .SuperRankAdLogoAndTitle {
+   font-size: 32px
```

#### 1161. `bundles/bloxd.io/main.css` (Changed code · before: `L16060-L16061` → after: `L15994-L15997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15994-L15997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15994-L15997) · [Before (L16060-L16061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16060-L16061)

```diff
- .LoadingOverlay .LoadingOverlayRight.LoadingOverlayRightCharacters .LoadingProgressBar {
-   flex-shrink: 0
+ .AdBannerContainer .AdBanner.SuperRankAd.SuperRankAd300x250 .SuperRankAdInner .SuperRankAdSubTitle {
+   flex-grow: 1;
+   font-size: 24px;
+   text-align: start
```

#### 1162. `bundles/bloxd.io/main.css` (Changed code · before: `L16064-L16067` → after: `L16000-L16001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16000-L16001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16000-L16001) · [Before (L16064-L16067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16064-L16067)

```diff
- @keyframes LoadingOverlayEntryWaitSpin {
-   to {
-     transform: rotate(1turn)
-   }
+ .AdBannerContainer .AdBanner.SuperRankAd.SuperRankAd300x250 .SuperRankAdInner .SuperRankAdButton .NewButton {
+   font-size: 24px
```

#### 1163. `bundles/bloxd.io/main.css` (Changed code · before: `L16070-L16073` → after: `L16004-L16005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16004-L16005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16004-L16005) · [Before (L16070-L16073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16070-L16073)

```diff
- .HidableBannerWrapperHidden *,
- .HidableBannerWrapperHidden :after,
- .HidableBannerWrapperHidden :before {
-   animation-play-state: paused !important
+ .AdBannerContainer .AdBanner.SuperRankAd.SuperRankAd300x250 .SuperRankAdInner .SuperRankAdTable {
+   display: none
```

#### 1164. `bundles/bloxd.io/main.css` (Changed code · before: `L16076-L16081` → after: `L16008-L16010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16008-L16010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16008-L16010) · [Before (L16076-L16081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16076-L16081)

```diff
- .LoadingProgressBar {
-   background-color: #1a1f2e;
-   height: .5rem;
-   margin: 1.5rem 0;
-   overflow: hidden;
-   width: min(100%, 30rem)
+ .AdBannerContainer .AdBanner.SuperRankAd.SuperRankAd728x90 {
+   height: 90px;
+   width: 728px
```

#### 1165. `bundles/bloxd.io/main.css` (Changed code · before: `L16084-L16089` → after: `L16013-L16014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16013-L16014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16013-L16014) · [Before (L16084-L16089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16084-L16089)

```diff
- .LoadingProgressBar .LoadingProgressBarFill {
-   background-color: #ffb914;
-   height: 100%;
-   transform-origin: left center;
-   transition-property: transform;
-   transition-timing-function: ease-out
+ .AdBannerContainer .AdBanner.SuperRankAd.SuperRankAd728x90 .SuperRankAdInner {
+   flex-wrap: wrap
```

#### 1166. `bundles/bloxd.io/main.css` (Changed code · before: `L16092-L16099` → after: `L16017-L16019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16017-L16019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16017-L16019) · [Before (L16092-L16099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16092-L16099)

```diff
- .LoadingCharacters {
-   --tag-room: 4.5rem;
-   align-self: stretch;
-   flex: 1 1 20rem;
-   margin: var(--tag-room) 1rem 2rem;
-   max-height: 46vh;
-   min-height: 8rem;
-   position: relative
+ .AdBannerContainer .AdBanner.SuperRankAd.SuperRankAd728x90 .SuperRankAdInner .SuperRankAdLogoAndTitle {
+   font-size: 26px;
+   line-height: 1.15
```

#### 1167. `bundles/bloxd.io/main.css` (Changed code · before: `L16102-L16103` → after: `L16022-L16024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16022-L16024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16022-L16024) · [Before (L16102-L16103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16102-L16103)

```diff
- .LoadingCharacters.LoadingCharactersOverFigure {
-   cursor: grab
+ .AdBannerContainer .AdBanner.SuperRankAd.SuperRankAd728x90 .SuperRankAdInner .SuperRankAdLogoAndTitle .SuperRankAdTitle {
+   margin-block: -.1em;
+   padding-block: .1em
```

#### 1168. `bundles/bloxd.io/main.css` (Changed code · before: `L16106-L16107` → after: `L16027-L16033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16027-L16033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16027-L16033) · [Before (L16106-L16107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16106-L16107)

```diff
- .LoadingCharacters.LoadingCharactersLarge {
-   max-height: 52vh
+ .AdBannerContainer .AdBanner.SuperRankAd.SuperRankAd728x90 .SuperRankAdInner .SuperRankAdSubTitle {
+   align-items: flex-end;
+   display: flex;
+   flex-grow: 1;
+   font-size: 18px;
+   line-height: 1;
+   max-width: calc(100% - 216px)
```

#### 1169. `bundles/bloxd.io/main.css` (Changed code · before: `L16110-L16115` → after: `L16036-L16039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16036-L16039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16036-L16039) · [Before (L16110-L16115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16110-L16115)

```diff
- .LoadingCharacters .LoadingFigure {
-   animation: LoadingFigureIn .2s ease-out;
-   bottom: 0;
-   position: absolute;
-   transform-origin: 50% 100%;
-   transition: transform .2s ease-out
+ .AdBannerContainer .AdBanner.SuperRankAd.SuperRankAd728x90 .SuperRankAdInner .SuperRankAdButton {
+   display: flex;
+   flex-grow: 1;
+   justify-content: flex-end
```

#### 1170. `bundles/bloxd.io/main.css` (Changed code · before: `L16118-L16122` → after: `L16042-L16044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16042-L16044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16042-L16044) · [Before (L16118-L16122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16118-L16122)

```diff
- @media(prefers-reduced-motion:reduce) {
-   .LoadingCharacters .LoadingFigure {
-     animation: none;
-     transition: none
-   }
+ .AdBannerContainer .AdBanner.SuperRankAd.SuperRankAd728x90 .SuperRankAdInner .SuperRankAdButton .NewButton {
+   font-size: 24px;
+   width: 220px
```

#### 1171. `bundles/bloxd.io/main.css` (Changed code · before: `L16125-L16134` → after: `L16047-L16058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16047-L16058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16047-L16058) · [Before (L16125-L16134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16125-L16134)

```diff
- .LoadingCharacters .LoadingFigure:after {
-   background: radial-gradient(closest-side, rgba(26, 31, 46, .7), rgba(26, 31, 46, 0));
-   bottom: 12%;
-   content: "";
-   height: 7%;
-   left: 12%;
-   pointer-events: none;
-   position: absolute;
-   right: 12%;
-   z-index: -1
+ .AdBannerContainer .AdBanner.SuperRankAd.SuperRankAd728x90 .SuperRankAdInner .SuperRankAdButton .NewButton .ButtonBody {
+   -webkit-line-clamp: 2;
+   -webkit-box-orient: vertical;
+   text-wrap: balance;
+   display: -webkit-box;
+   line-height: 1.3;
+   overflow-x: hidden;
+   overflow-y: hidden;
+   padding: 0 .4em;
+   text-overflow: ellipsis;
+   white-space: nowrap;
+   white-space: normal
```

#### 1172. `bundles/bloxd.io/main.css` (Changed code · before: `L16137-L16138` → after: `L16061-L16062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16061-L16062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16061-L16062) · [Before (L16137-L16138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16137-L16138)

```diff
- .LoadingCharacters .LoadingFigure {
-   pointer-events: none
+ .AdBannerContainer .AdBanner.SuperRankAd.SuperRankAd728x90 .SuperRankAdInner .SuperRankAdTable {
+   display: none
```

#### 1173. `bundles/bloxd.io/main.css` (Changed code · before: `L16141-L16147` → after: `L16065-L16067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16065-L16067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16065-L16067) · [Before (L16141-L16147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16141-L16147)

```diff
- .LoadingCharacters .LoadingFigure .LoadingFigureModel,
- .LoadingCharacters .LoadingFigure .LoadingFigureOutline,
- .LoadingCharacters .LoadingFigure .LoadingFigureStill {
-   height: 100%;
-   inset: 0;
-   position: absolute;
-   width: 100%
+ .AdBannerContainer .AdBanner.SuperRankAd.SuperRankAd970x250 {
+   height: 250px;
+   width: 970px
```

#### 1174. `bundles/bloxd.io/main.css` (Changed code · before: `L16150-L16152` → after: `L16070-L16073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16070-L16073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16070-L16073) · [Before (L16150-L16152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16150-L16152)

```diff
- .LoadingCharacters .LoadingFigure .LoadingFigureStill {
-   object-fit: contain;
-   pointer-events: none
+ .AdBannerContainer .AdBanner.SuperRankAd.SuperRankAd970x250 .SuperRankAdInner {
+   align-items: center;
+   flex-wrap: wrap;
+   gap: 16px 32px
```

#### 1175. `bundles/bloxd.io/main.css` (Changed code · before: `L16155-L16156` → after: `L16076-L16078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16076-L16078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16076-L16078) · [Before (L16155-L16156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16155-L16156)

```diff
- .LoadingCharacters .LoadingFigure .LoadingFigureOutline {
-   fill: #394980
+ .AdBannerContainer .AdBanner.SuperRankAd.SuperRankAd970x250 .SuperRankAdInner .SuperRankAdLogoAndTitle {
+   font-size: 36px;
+   width: 260px
```

#### 1176. `bundles/bloxd.io/main.css` (Changed code · before: `L16159-L16160` → after: `L16081-L16085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16081-L16085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16081-L16085) · [Before (L16159-L16160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16159-L16160)

```diff
- .LoadingCharacters .LoadingFigure .LoadingFigureModel {
-   visibility: hidden
+ .AdBannerContainer .AdBanner.SuperRankAd.SuperRankAd970x250 .SuperRankAdInner .SuperRankAdSubTitle {
+   flex-grow: 1;
+   font-size: 20px;
+   text-align: start;
+   width: 260px
```

#### 1177. `bundles/bloxd.io/main.css` (Changed code · before: `L16163-L16164` → after: `L16088-L16090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16088-L16090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16088-L16090) · [Before (L16163-L16164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16163-L16164)

```diff
- .LoadingCharacters .LoadingFigure .LoadingFigureModel.LoadingFigureModelShown {
-   visibility: visible
+ .AdBannerContainer .AdBanner.SuperRankAd.SuperRankAd970x250 .SuperRankAdInner .SuperRankAdButton .NewButton {
+   font-size: 26px;
+   width: 260px
```

#### 1178. `bundles/bloxd.io/main.css` (Changed code · before: `L16167` → after: `L16093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16093) · [Before (L16167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16167)

```diff
- .LoadingCharacters .LoadingFigure .LoadingFigureOverHead {
+ .AdBannerContainer .AdBanner.SuperRankAd.SuperRankAd970x250 .SuperRankAdInner .SuperRankAdTable {
```

#### 1179. `bundles/bloxd.io/main.css` (Changed code · before: `L16170-L16174` → after: `L16096-L16097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16096-L16097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16096-L16097) · [Before (L16170-L16174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16170-L16174)

```diff
-   flex-direction: column;
-   left: 50%;
-   pointer-events: none;
-   position: absolute;
-   transform: translateX(-50%)
+   flex-grow: 1;
+   font-size: 10px
```

#### 1180. `bundles/bloxd.io/main.css` (Changed code · before: `L16177-L16180` → after: `L16100-L16102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16100-L16102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16100-L16102) · [Before (L16177-L16180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16177-L16180)

```diff
- .LoadingCharacters .LoadingFigure .LoadingFigureOverHead .LoadingFigureTagRow {
-   align-items: center;
-   display: flex;
-   position: relative
+ .AdBannerContainer .AdBanner.SuperRankAd.SuperRankAd300x600 {
+   height: 704px;
+   width: 352px
```

#### 1181. `bundles/bloxd.io/main.css` (Changed code · before: `L16183` → after: `L16105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16105) · [Before (L16183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16183)

```diff
- .LoadingCharacters .LoadingFigure .LoadingFigureOverHead .LoadingFigureRelation {
+ .AdBannerContainer .AdBanner.SuperRankAd.SuperRankAd300x600 .SuperRankAdInner {
```

#### 1182. `bundles/bloxd.io/main.css` (Changed code · before: `L16185-L16190` → after: `L16107-L16108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16107-L16108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16107-L16108) · [Before (L16185-L16190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16185-L16190)

```diff
-   color: #fff;
-   display: flex;
-   gap: .25em;
-   padding-right: .25em;
-   position: absolute;
-   right: 100%
+   flex-wrap: wrap;
+   gap: 8px
```

#### 1183. `bundles/bloxd.io/main.css` (Changed code · before: `L16193-L16195` → after: `L16111-L16113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16111-L16113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16111-L16113) · [Before (L16193-L16195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16193-L16195)

```diff
- .LoadingCharacters .LoadingFigure .LoadingFigureOverHead .LoadingFigureNametag {
-   display: block;
-   max-width: none
+ .AdBannerContainer .AdBanner.SuperRankAd.SuperRankAd300x600 .SuperRankAdInner .SuperRankAdLogoAndTitle {
+   font-size: 40px;
+   width: 288px
```

#### 1184. `bundles/bloxd.io/main.css` (Changed code · before: `L16198-L16202` → after: `L16116-L16119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16116-L16119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16116-L16119) · [Before (L16198-L16202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16198-L16202)

```diff
- .LoadingCharacters .LoadingFigure .LoadingFigureOverHead .LoadingFigureName {
-   background-color: rgba(26, 31, 46, .6);
-   color: #fff;
-   padding: .1em .4em;
-   white-space: nowrap
+ .AdBannerContainer .AdBanner.SuperRankAd.SuperRankAd300x600 .SuperRankAdInner .SuperRankAdSubTitle {
+   font-size: 22px;
+   text-align: start;
+   width: 288px
```

#### 1185. `bundles/bloxd.io/main.css` (Changed code · before: `L16205-L16206` → after: `L16122-L16128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16122-L16128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16122-L16128) · [Before (L16205-L16206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16205-L16206)

```diff
- .LoadingCharacters .LoadingFigure .LoadingCharacterCustomise {
-   position: relative
+ .AdBannerContainer .AdBanner.SuperRankAd.SuperRankAd300x600 .SuperRankAdInner .SuperRankAdTable {
+   align-items: flex-start;
+   display: flex;
+   flex-grow: 1;
+   font-size: 16px;
+   margin-top: 32px;
+   order: 3
```

#### 1186. `bundles/bloxd.io/main.css` (Changed code · before: `L16209-L16212` → after: `L16131-L16135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16131-L16135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16131-L16135) · [Before (L16209-L16212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16209-L16212)

```diff
- .LoadingCharacters .LoadingFigure .LoadingCharacterCustomise:before {
-   content: "";
-   inset: min(-.6em, min(0px, (100% - 44px)/2)) min(-1em, min(0px, (100% - 44px)/2)) min(-.6em, min(0px, (100% - 44px)/2));
-   position: absolute
+ .AdBannerContainer .AdBanner.SuperRankAd.SuperRankAd300x600 .SuperRankAdInner .SuperRankAdTable tr td:first-of-type,
+ .AdBannerContainer .AdBanner.SuperRankAd.SuperRankAd300x600 .SuperRankAdInner .SuperRankAdTable tr th,
+ .AdBannerContainer .AdBanner.SuperRankAd.SuperRankAd300x600 .SuperRankAdInner .SuperRankAdTable tr.SuperRankPerksTableFreeRow,
+ .AdBannerContainer .AdBanner.SuperRankAd.SuperRankAd300x600 .SuperRankAdInner .SuperRankAdTable tr:first-of-type {
+   display: none
```

#### 1187. `bundles/bloxd.io/main.css` (Changed code · before: `L16215-L16223` → after: `L16138-L16139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16138-L16139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16138-L16139) · [Before (L16215-L16223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16215-L16223)

```diff
- .LoadingCharacters .LoadingFigure .LoadingCharacterCustomise {
-   align-items: center;
-   color: #cfcfcf;
-   cursor: pointer;
-   display: flex;
-   font-size: 1.3rem;
-   gap: .4em;
-   margin-bottom: .5rem;
-   pointer-events: auto
+ .AdBannerContainer .AdBanner.SuperRankAd.SuperRankAd300x600 .SuperRankAdInner .SuperRankAdTable tr:last-of-type .PerkContainer {
+   height: auto
```

#### 1188. `bundles/bloxd.io/main.css` (Changed code · before: `L16226-L16230` → after: `L16142-L16143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16142-L16143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16142-L16143) · [Before (L16226-L16230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16226-L16230)

```diff
- @media(hover:hover) {
-   .LoadingCharacters .LoadingFigure .LoadingCharacterCustomise:hover {
-     color: #fff;
-     text-decoration: underline
-   }
+ .AdBannerContainer .AdBanner.SuperRankAd.SuperRankAd300x600 .SuperRankAdInner .SuperRankAdButton {
+   order: 4
```

#### 1189. `bundles/bloxd.io/main.css` (Changed code · before: `L16233-L16235` → after: `L16146-L16148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16146-L16148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16146-L16148) · [Before (L16233-L16235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16233-L16235)

```diff
- .LoadingCharacters .LoadingFigure .LoadingCharacterCustomise.pad-focused {
-   color: #fff;
-   text-decoration: underline
+ .AdBannerContainer .AdBanner.SuperRankAd.SuperRankAd300x600 .SuperRankAdInner .SuperRankAdButton .NewButton {
+   font-size: 32px;
+   width: 288px
```

#### 1190. `bundles/bloxd.io/main.css` (Changed code · before: `L16238-L16242` → after: `L16151-L16153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16151-L16153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16151-L16153) · [Before (L16238-L16242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16238-L16242)

```diff
- @media(hover:none) {
-   .LoadingCharacters .LoadingFigure .LoadingCharacterCustomise:active {
-     color: #fff;
-     text-decoration: underline
-   }
+ .AdBannerContainer .AdBanner.SuperRankAd.SuperRankAd320x50 {
+   height: 50px;
+   width: 320px
```

#### 1191. `bundles/bloxd.io/main.css` (Changed code · before: `L16245-L16247` → after: `L16156-L16161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16156-L16161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16156-L16161) · [Before (L16245-L16247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16245-L16247)

```diff
- .LoadingCharacters .LoadingFigure .LoadingCharacterCustomise:focus-visible {
-   color: #fff;
-   text-decoration: underline
+ .AdBannerContainer .AdBanner.SuperRankAd.SuperRankAd320x50 .SuperRankAdInner {
+   align-items: flex-start;
+   column-gap: 8px;
+   flex-direction: row;
+   justify-content: space-around;
+   padding: 7px
```

#### 1192. `bundles/bloxd.io/main.css` (Changed code · before: `L16250-L16255` → after: `L16164-L16166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16164-L16166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16164-L16166) · [Before (L16250-L16255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16250-L16255)

```diff
- .LoadingCharacters .LoadingCharactersMore {
-   bottom: 0;
-   color: #cfcfcf;
-   font-size: 1.3rem;
-   position: absolute;
-   white-space: nowrap
+ .AdBannerContainer .AdBanner.SuperRankAd.SuperRankAd320x50 .SuperRankAdInner .SuperRankAdLogoAndTitle {
+   flex-shrink: 0;
+   font-size: 22px
```

#### 1193. `bundles/bloxd.io/main.css` (Changed code · before: `L16258-L16260` → after: `L16169-L16171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16169-L16171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16169-L16171) · [Before (L16258-L16260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16258-L16260)

```diff
- .LoadingCharacters .LoadingCharactersMore.LoadingCharactersMoreUnder {
-   bottom: -2rem;
-   transform: translateX(-50%)
+ .AdBannerContainer .AdBanner.SuperRankAd.SuperRankAd320x50 .SuperRankAdInner .SuperRankAdSubTitle,
+ .AdBannerContainer .AdBanner.SuperRankAd.SuperRankAd320x50 .SuperRankAdInner .SuperRankAdTable {
+   display: none
```

#### 1194. `bundles/bloxd.io/main.css` (Changed code · before: `L16263-L16266` → after: `L16174-L16175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16174-L16175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16174-L16175) · [Before (L16263-L16266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16263-L16266)

```diff
- @keyframes LoadingFigureIn {
-   0% {
-     opacity: 0
-   }
+ .AdBannerContainer .AdBanner.SuperRankAd.SuperRankAd320x50 .SuperRankAdInner .SuperRankAdButton {
+   align-self: center
```

#### 1195. `bundles/bloxd.io/main.css` (Changed code · before: `L16269-L16284` → after: `L16178-L16181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16178-L16181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16178-L16181) · [Before (L16269-L16284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16269-L16284)

```diff
- .ReconnectingOverlay {
-   align-items: center;
-   contain: layout style paint;
-   display: flex;
-   flex-direction: column;
-   gap: 1.5rem;
-   height: 100vh;
-   height: 100dvh;
-   isolation: isolate;
-   justify-content: center;
-   left: 0;
-   pointer-events: none;
-   position: fixed;
-   top: 0;
-   width: 100vw;
-   z-index: 20
+ .AdBannerContainer .AdBanner.SuperRankAd.SuperRankAd320x50 .SuperRankAdInner .SuperRankAdButton .NewButton {
+   font-size: 16px;
+   min-height: 2.1em;
+   min-width: 125px
```

#### 1196. `bundles/bloxd.io/main.css` (Changed code · before: `L16287-L16290` → after: `L16184-L16195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16184-L16195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16184-L16195) · [Before (L16287-L16290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16287-L16290)

```diff
- .ReconnectingOverlay.ReconnectingOverlayRestoring {
-   justify-content: flex-start;
-   padding-top: 30dvh;
-   z-index: 1
+ .AdBannerContainer .AdBanner.SuperRankAd.SuperRankAd320x50 .SuperRankAdInner .SuperRankAdButton .NewButton .ButtonBody {
+   -webkit-line-clamp: 2;
+   -webkit-box-orient: vertical;
+   text-wrap: balance;
+   display: -webkit-box;
+   line-height: 1.2;
+   overflow-x: hidden;
+   overflow-y: hidden;
+   padding: 0 .3em;
+   text-overflow: ellipsis;
+   white-space: nowrap;
+   white-space: normal
```

#### 1197. `bundles/bloxd.io/main.css` (Changed code · before: `L16293-L16295` → after: `L16198-L16203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16198-L16203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16198-L16203) · [Before (L16293-L16295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16293-L16295)

```diff
- .ReconnectingOverlay.ReconnectingOverlayRestoring .ReconnectingOverlayText {
-   font-size: min(2.5rem, 5vw, 6vh);
-   font-size: min(2.5rem, 5vw, 6dvh)
+ .AdBannerContainer .AdBanner.CosmeticPackAd {
+   background-color: rgba(57, 73, 128, .4);
+   border-color: #394980;
+   cursor: pointer;
+   overflow: visible;
+   transition: transform .15s, border-color .15s
```

#### 1198. `bundles/bloxd.io/main.css` (Changed code · before: `L16298-L16314` → after: `L16206-L16209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16206-L16209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16206-L16209) · [Before (L16298-L16314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16298-L16314)

```diff
- .ReconnectingOverlay.ReconnectingOverlayFrozen {
-   background-color: rgba(26, 31, 46, .85);
-   pointer-events: auto
- }
- 
- .ReconnectingOverlay .ReconnectingOverlayLoader {
-   align-items: center;
-   display: flex;
-   font-size: 10rem;
-   height: 10rem;
-   justify-content: center;
-   width: 10rem
- }
- 
- .ReconnectingOverlay .ReconnectingOverlayLoader .LogoLoader {
-   --border-size: 0.5rem
- ... (1 more removed lines; see GitHub link above)
+ @media(hover:hover) {
+   .AdBannerContainer .AdBanner.CosmeticPackAd:hover {
+     border-color: #b6830e
+   }
```

#### 1199. `bundles/bloxd.io/main.css` (Changed code · before: `L16316-L16320` → after: `L16211-L16213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16211-L16213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16211-L16213) · [Before (L16316-L16320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16316-L16320)

```diff
- .ReconnectingOverlay .ReconnectingOverlayText {
-   color: #fff;
-   font-size: min(4rem, 8vw);
-   padding: 0 1rem;
-   text-align: center
+   .AdBannerContainer .AdBanner.CosmeticPackAd:hover .CosmeticPackAdOverlay .CosmeticPackAdFooter .CosmeticPackAdCta .fa-arrow-up {
+     transform: rotate(90deg) translateY(-.2em)
+   }
```

#### 1200. `bundles/bloxd.io/main.css` (Changed code · before: `L16323-L16324` → after: `L16216-L16217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16216-L16217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16216-L16217) · [Before (L16323-L16324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16323-L16324)

```diff
- .ReconnectingOverlay .ReconnectingOverlayLeaveButton {
-   font-size: 1.75rem
+ .AdBannerContainer .AdBanner.CosmeticPackAd.pad-focused {
+   border-color: #b6830e
```

#### 1201. `bundles/bloxd.io/main.css` (Changed code · before: `L16327-L16341` → after: `L16220-L16221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16220-L16221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16220-L16221) · [Before (L16327-L16341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16327-L16341)

```diff
- .HomeSearchBackdrop {
-   align-items: center;
-   animation-duration: .3s;
-   animation-fill-mode: backwards;
-   animation-iteration-count: 1;
-   animation-name: fadeIn;
-   background-color: rgba(26, 31, 46, .6);
-   display: flex;
-   flex-direction: column;
-   inset: 0;
-   isolation: isolate;
-   padding-top: 8vh;
-   pointer-events: auto;
-   position: fixed;
-   z-index: 16
+ .AdBannerContainer .AdBanner.CosmeticPackAd.pad-focused .CosmeticPackAdOverlay .CosmeticPackAdFooter .CosmeticPackAdCta .fa-arrow-up {
+   transform: rotate(90deg) translateY(-.2em)
```

#### 1202. `bundles/bloxd.io/main.css` (Changed code · before: `L16344-L16352` → after: `L16224-L16226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16224-L16226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16224-L16226) · [Before (L16344-L16352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16344-L16352)

```diff
- .HomeSearchBackdrop .HomeSearchPanel {
-   animation-duration: .2s;
-   animation-fill-mode: backwards;
-   animation-iteration-count: 1;
-   animation-name: fadeInScaleUpNoOversize;
-   background-color: #303a59;
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
+ .AdBannerContainer .AdBanner.CosmeticPackAd .CosmeticPackAdOverlay {
+   background: linear-gradient(-90deg, rgba(34, 40, 59, .9), transparent);
+   bottom: 0;
```

#### 1203. `bundles/bloxd.io/main.css` (Changed code · before: `L16354-L16361` → after: `L16228-L16232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16228-L16232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16228-L16232) · [Before (L16354-L16361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16354-L16361)

```diff
-   flex-direction: column;
-   isolation: isolate;
-   width: min(90vw, 60rem)
- }
- 
- .HomeSearchBackdrop .HomeSearchPanel .HomeSearchBarContainer {
-   align-items: stretch;
-   display: flex
+   justify-content: center;
+   left: 0;
+   position: absolute;
+   right: 0;
+   top: 0
```

#### 1204. `bundles/bloxd.io/main.css` (Changed code · before: `L16364-L16370` → after: `L16235-L16243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16235-L16243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16235-L16243) · [Before (L16364-L16370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16364-L16370)

```diff
- .HomeSearchBackdrop .HomeSearchPanel .HomeSearchBarContainer .HomeSearchBar {
-   align-items: center;
-   display: flex;
-   flex-grow: 1;
-   gap: 1rem;
-   min-width: 0;
-   padding: .75rem 1.25rem
+ .AdBannerContainer .AdBanner.CosmeticPackAd .CosmeticPackAdOverlay .CosmeticShopBanner {
+   background-color: #ffb914;
+   border-width: 0;
+   bottom: 0;
+   box-shadow: none;
+   left: 0;
+   position: absolute;
+   right: 0;
+   z-index: 3
```

#### 1205. `bundles/bloxd.io/main.css` (Changed code · before: `L16373-L16376` → after: `L16246-L16250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16246-L16250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16246-L16250) · [Before (L16373-L16376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16373-L16376)

```diff
- .HomeSearchBackdrop .HomeSearchPanel .HomeSearchBarContainer .HomeSearchBar .HomeSearchBarIcon {
-   color: #a4a4a4;
-   flex-shrink: 0;
-   font-size: 1.6rem
+ .AdBannerContainer .AdBanner.CosmeticPackAd .CosmeticPackAdOverlay .CosmeticShopBanner .CosmeticShopBannerHeader {
+   font-size: 14px;
+   gap: .4em;
+   padding: 2px 8px;
+   text-shadow: -1px -1px 0 #303a59, -1px 0 0 #303a59, -1px 1px 0 #303a59, 0 -1px 0 #303a59, 0 0 0 #303a59, 0 1px 0 #303a59, 1px -1px 0 #303a59, 1px 0 0 #303a59, 1px 1px 0 #303a59
```

#### 1206. `bundles/bloxd.io/main.css` (Changed code · before: `L16379-L16389` → after: `L16253-L16255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16253-L16255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16253-L16255) · [Before (L16379-L16389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16379-L16389)

```diff
- .HomeSearchBackdrop .HomeSearchPanel .HomeSearchBarContainer .HomeSearchBar .HomeSearchInput {
-   background: transparent;
-   border: none;
-   border-radius: 0;
-   box-shadow: none;
-   color: #fff;
-   flex: 1 1;
-   font-size: 1.6rem;
-   min-width: 0;
-   outline: none;
-   text-align: left
+ .AdBannerContainer .AdBanner.CosmeticPackAd .CosmeticPackAdOverlay .CosmeticShopBanner .CosmeticShopBannerHeader .svg-inline--fa,
+ .AdBannerContainer .AdBanner.CosmeticPackAd .CosmeticPackAdOverlay .CosmeticShopBanner .CosmeticShopBannerHeader.svg-inline--fa {
+   paint-order: stroke fill
```

#### 1207. `bundles/bloxd.io/main.css` (Changed code · before: `L16392-L16393` → after: `L16258-L16263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16258-L16263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16258-L16263) · [Before (L16392-L16393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16392-L16393)

```diff
- .HomeSearchBackdrop .HomeSearchPanel .HomeSearchBarContainer .HomeSearchBar .HomeSearchInput::placeholder {
-   color: #838383
+ .AdBannerContainer .AdBanner.CosmeticPackAd .CosmeticPackAdOverlay .CosmeticShopBanner .CosmeticShopBannerHeader .svg-inline--fa path:only-of-type,
+ .AdBannerContainer .AdBanner.CosmeticPackAd .CosmeticPackAdOverlay .CosmeticShopBanner .CosmeticShopBannerHeader.svg-inline--fa path:only-of-type {
+   stroke: #303a59;
+   vector-effect: non-scaling-stroke;
+   stroke-width: 2px;
+   stroke-linejoin: round
```

#### 1208. `bundles/bloxd.io/main.css` (Changed code · before: `L16396-L16399` → after: `L16266-L16268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16266-L16268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16266-L16268) · [Before (L16396-L16399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16396-L16399)

```diff
- .HomeSearchBackdrop .HomeSearchPanel .HomeSearchBarContainer .GoldButton {
-   box-shadow: none;
-   flex-shrink: 0;
-   font-size: 2rem
+ .AdBannerContainer .AdBanner.CosmeticPackAd .CosmeticPackAdOverlay .CosmeticShopBanner .CosmeticShopBannerHeader .CosmeticShopBannerIcon,
+ .AdBannerContainer .AdBanner.CosmeticPackAd .CosmeticPackAdOverlay .CosmeticShopBanner .CosmeticShopBannerHeader .CountdownTime {
+   color: #fff
```

#### 1209. `bundles/bloxd.io/main.css` (Changed code · before: `L16402-L16403` → after: `L16271-L16272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16271-L16272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16271-L16272) · [Before (L16402-L16403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16402-L16403)

```diff
- .HomeSearchBackdrop .HomeSearchPanel .HomeSearchBarContainer .GoldButton .ButtonBody {
-   padding: 0 1rem
+ .AdBannerContainer .AdBanner.CosmeticPackAd .CosmeticPackAdOverlay .CosmeticShopBanner .CosmeticShopBannerContent {
+   display: none
```

#### 1210. `bundles/bloxd.io/main.css` (Changed code · before: `L16406-L16407` → after: `L16275-L16282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16275-L16282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16275-L16282) · [Before (L16406-L16407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16406-L16407)

```diff
- .HomeSearchBackdrop .HomeSearchPanel .HomeSearchBarContainer .GoldButton .svg-inline--fa {
-   transform: rotate(90deg)
+ .AdBannerContainer .AdBanner.CosmeticPackAd .CosmeticPackAdOverlay .CosmeticPackAdCharacters {
+   align-items: center;
+   display: flex;
+   flex-grow: 1;
+   gap: 10px;
+   height: 100%;
+   justify-content: space-around;
+   min-width: 0
```

#### 1211. `bundles/bloxd.io/main.css` (Changed code · before: `L16410-L16414` → after: `L16285-L16288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16285-L16288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16285-L16288) · [Before (L16410-L16414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16410-L16414)

```diff
- .HomeSearchBackdrop .HomeSearchPanel .HomeSearchBody {
-   border-top: 1px solid #1a1f2e;
-   max-height: 70vh;
-   min-height: 0;
-   overflow-y: auto
+ .AdBannerContainer .AdBanner.CosmeticPackAd .CosmeticPackAdOverlay .CosmeticPackAdCharacters .CosmeticPackAdCharacterPreview {
+   height: 100%;
+   min-width: 0;
+   object-fit: contain
```

#### 1212. `bundles/bloxd.io/main.css` (Changed code · before: `L16417` → after: `L16291-L16292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16291-L16292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16291-L16292) · [Before (L16417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16417)

```diff
- .HomeSearchBackdrop .HomeSearchPanel .HomeSearchBody .HomeSearchLoader {
+ .AdBannerContainer .AdBanner.CosmeticPackAd .CosmeticPackAdOverlay .CosmeticPackAdFooter {
+   align-items: flex-end;
```

#### 1213. `bundles/bloxd.io/main.css` (Changed code · before: `L16419` → after: `L16294-L16297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16294-L16297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16294-L16297) · [Before (L16419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16419)

```diff
-   font-size: 2.5rem;
+   flex-direction: column;
+   flex-shrink: 0;
+   font-size: 35px;
+   gap: .3em;
```

#### 1214. `bundles/bloxd.io/main.css` (Changed code · before: `L16421` → after: `L16299-L16300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16299-L16300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16299-L16300) · [Before (L16421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16421)

```diff
-   padding: 1rem
+   padding: 16px;
+   z-index: 2
```

#### 1215. `bundles/bloxd.io/main.css` (Changed code · before: `L16424-L16428` → after: `L16303-L16310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16303-L16310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16303-L16310) · [Before (L16424-L16428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16424-L16428)

```diff
- .HomeSearchBackdrop .HomeSearchPanel .HomeSearchBody .HomeSearchNoResults {
-   color: #a4a4a4;
-   font-size: 1.2rem;
-   padding: 1rem;
-   text-align: center
+ .AdBannerContainer .AdBanner.CosmeticPackAd .CosmeticPackAdOverlay .CosmeticPackAdFooter .CosmeticPackAdTitle {
+   align-items: center;
+   color: #ffb914;
+   display: flex;
+   font-weight: 800;
+   gap: .2em;
+   overflow: visible;
+   width: 100%
```

#### 1216. `bundles/bloxd.io/main.css` (Changed code · before: `L16431-L16436` → after: `L16313-L16315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16313-L16315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16313-L16315) · [Before (L16431-L16436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16431-L16436)

```diff
- .HomeSearchBackdrop .HomeSearchPanel .HomeSearchBody .HomeSearchResultsGrid {
-   grid-gap: .5rem;
-   display: grid;
-   gap: .5rem;
-   grid-template-columns: repeat(auto-fill, minmax(15rem, 1fr));
-   padding: 1rem
+ .AdBannerContainer .AdBanner.CosmeticPackAd .CosmeticPackAdOverlay .CosmeticPackAdFooter .CosmeticPackAdTitle .CosmeticPackAdName {
+   font-size: 1em;
+   overflow: visible
```

#### 1217. `bundles/bloxd.io/main.css` (Changed code · before: `L16439-L16441` → after: `L16318-L16326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16318-L16326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16318-L16326) · [Before (L16439-L16441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16439-L16441)

```diff
- .ChooseGameTooltip {
-   max-width: 20rem;
-   text-align: center
+ .AdBannerContainer .AdBanner.CosmeticPackAd .CosmeticPackAdOverlay .CosmeticPackAdFooter .CosmeticPackAdTitle .CosmeticPackAdItemCount {
+   align-items: center;
+   border: 3px solid #ffb914;
+   color: #ffb914;
+   display: flex;
+   font-weight: 800;
+   justify-content: center;
+   min-height: .6em;
+   padding: 0 4px
```

#### 1218. `bundles/bloxd.io/main.css` (Changed code · before: `L16444-L16447` → after: `L16329-L16330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16329-L16330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16329-L16330) · [Before (L16444-L16447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16444-L16447)

```diff
- .GameThumbnailPlaceholderContainer {
-   box-sizing: border-box;
-   flex-shrink: 0;
-   padding: .35rem
+ .AdBannerContainer .AdBanner.CosmeticPackAd .CosmeticPackAdOverlay .CosmeticPackAdFooter .CosmeticPackAdTitle .CosmeticPackAdItemCount .CosmeticPackAdItemCountInner {
+   font-size: .4em
```

#### 1219. `bundles/bloxd.io/main.css` (Changed code · before: `L16450` → after: `L16333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16333) · [Before (L16450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16450)

```diff
- .GameThumbnailPlaceholderContainer .GameThumbnailPlaceholderInner {
+ .AdBannerContainer .AdBanner.CosmeticPackAd .CosmeticPackAdOverlay .CosmeticPackAdFooter .CosmeticPackAdCta {
```

#### 1220. `bundles/bloxd.io/main.css` (Changed code · before: `L16452-L16455` → after: `L16335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16335) · [Before (L16452-L16455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16452-L16455)

```diff
-   background-color: rgba(57, 73, 128, .4);
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
+   color: #ffb914;
```

#### 1221. `bundles/bloxd.io/main.css` (Changed code · before: `L16457-L16462` → after: `L16337-L16340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16337-L16340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16337-L16340) · [Before (L16457-L16462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16457-L16462)

```diff
-   font-size: 2rem;
-   height: 100%;
-   justify-content: center;
-   overflow: hidden;
-   position: relative;
-   width: 100%
+   font-size: .5em;
+   font-weight: 800;
+   gap: .2em;
+   white-space: nowrap
```

#### 1222. `bundles/bloxd.io/main.css` (Changed code · before: `L16465-L16474` → after: `L16343-L16345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16343-L16345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16343-L16345) · [Before (L16465-L16474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16465-L16474)

```diff
- .GameThumbnailPlaceholderContainer .GameThumbnailPlaceholderInner:after {
-   animation: loadingShimmer 1.8s ease-in-out infinite;
-   background-image: linear-gradient(100deg, transparent 35%, hsla(0, 0%, 100%, .07) 50%, transparent 65%);
-   content: "";
-   height: 100%;
-   left: 0;
-   pointer-events: none;
-   position: absolute;
-   top: 0;
-   width: 300%
+ .AdBannerContainer .AdBanner.CosmeticPackAd .CosmeticPackAdOverlay .CosmeticPackAdFooter .CosmeticPackAdCta .fa-arrow-up {
+   transform: rotate(90deg);
+   transition: transform .2s
```

#### 1223. `bundles/bloxd.io/main.css` (Changed code · before: `L16477-L16479` → after: `L16348-L16351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16348-L16351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16348-L16351) · [Before (L16477-L16479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16477-L16479)

```diff
- .GameThumbnailPlaceholderContainer .GameThumbnailPlaceholderInner[data-off-screen]:after,
- html[data-app-covered] .WholeAppWrapper .GameThumbnailPlaceholderContainer .GameThumbnailPlaceholderInner:after {
-   animation-play-state: paused
+ .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAdEpic {
+   border-color: rgba(110, 170, 90, .6);
+   box-shadow: 0 0 19px rgba(110, 170, 90, .3), inset 0 0 8px rgba(110, 170, 90, .1);
+   transition: transform .15s, border-color .15s, box-shadow .3s
```

#### 1224. `bundles/bloxd.io/main.css` (Changed code · before: `L16482-L16486` → after: `L16354-L16357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16354-L16357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16354-L16357) · [Before (L16482-L16486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16482-L16486)

```diff
- @media(prefers-reduced-motion:reduce) {
-   .GameThumbnailPlaceholderContainer .GameThumbnailPlaceholderInner {
-     background-image: linear-gradient(100deg, transparent 35%, hsla(0, 0%, 100%, .07) 50%, transparent 65%);
-     background-repeat: no-repeat;
-     background-size: 300% 100%
+ @media(hover:hover) {
+   .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAdEpic:hover {
+     border-color: #6eaa5a;
+     box-shadow: 0 0 32px rgba(110, 170, 90, .5), inset 0 0 8px rgba(110, 170, 90, .15)
```

#### 1225. `bundles/bloxd.io/main.css` (Changed code · before: `L16489-L16491` → after: `L16361-L16363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16361-L16363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16361-L16363) · [Before (L16489-L16491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16489-L16491)

```diff
-   .GameThumbnailPlaceholderContainer .GameThumbnailPlaceholderInner:after {
-     display: none
-   }
+ .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAdEpic.pad-focused {
+   border-color: #6eaa5a;
+   box-shadow: 0 0 32px rgba(110, 170, 90, .5), inset 0 0 8px rgba(110, 170, 90, .15)
```

#### 1226. `bundles/bloxd.io/main.css` (Changed code · before: `L16494-L16495` → after: `L16366-L16367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16366-L16367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16366-L16367) · [Before (L16494-L16495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16494-L16495)

```diff
- .GameThumbnailPlaceholderContainer .GameThumbnailPlaceholderInner {
-   border: none
+ .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAdEpic .CosmeticPackAdOverlay {
+   z-index: 2
```

#### 1227. `bundles/bloxd.io/main.css` (Changed code · before: `L16498-L16508` → after: `L16370-L16371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16370-L16371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16370-L16371) · [Before (L16498-L16508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16498-L16508)

```diff
- .GameCardContainer {
-   box-sizing: border-box;
-   isolation: isolate;
-   opacity: 1;
-   padding: .35rem;
-   position: relative;
-   transition: filter .3s
- }
- 
- .GameCardContainer.DisabledGameCardContainer {
-   filter: brightness(50%)
+ .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAdEpic .CosmeticPackAdOverlay .CosmeticPackAdTitle {
+   color: #8cdc78
```

#### 1228. `bundles/bloxd.io/main.css` (Changed code · before: `L16511-L16512` → after: `L16374-L16379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16374-L16379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16374-L16379) · [Before (L16511-L16512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16511-L16512)

```diff
- .GameCardContainer.DisabledGameCardContainer .AvailableGame {
-   cursor: default
+ .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAdLegendary {
+   border-style: solid;
+   border-width: 4px;
+   box-shadow: 0 0 16px rgba(95, 65, 120, .5), 0 0 40px rgba(50, 90, 95, .3), inset 0 0 13px rgba(95, 65, 120, .15);
+   overflow: visible;
+   transition: box-shadow .3s
```

#### 1229. `bundles/bloxd.io/main.css` (Changed code · before: `L16516-L16517` → after: `L16383-L16384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16383-L16384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16383-L16384) · [Before (L16516-L16517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16516-L16517)

```diff
-   .GameCardContainer.DisabledGameCardContainer .AvailableGame:hover {
-     transform: none
+   .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAdLegendary:hover {
+     box-shadow: 0 0 24px rgba(95, 65, 120, .7), 0 0 56px rgba(50, 90, 95, .5), inset 0 0 16px rgba(95, 65, 120, .2)
```

#### 1230. `bundles/bloxd.io/main.css` (Changed code · before: `L16521-L16522` → after: `L16388-L16389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16388-L16389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16388-L16389) · [Before (L16521-L16522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16521-L16522)

```diff
- .GameCardContainer.DisabledGameCardContainer .AvailableGame.pad-focused {
-   transform: none
+ .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAdLegendary.pad-focused {
+   box-shadow: 0 0 24px rgba(95, 65, 120, .7), 0 0 56px rgba(50, 90, 95, .5), inset 0 0 16px rgba(95, 65, 120, .2)
```

#### 1231. `bundles/bloxd.io/main.css` (Changed code · before: `L16525-L16528` → after: `L16392-L16396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16392-L16396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16392-L16396) · [Before (L16525-L16528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16525-L16528)

```diff
- @media(hover:none) {
-   .GameCardContainer.DisabledGameCardContainer .AvailableGame:active {
-     transform: none
-   }
+ .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAdLegendary .CosmeticPackAdBorderCycle {
+   inset: 0;
+   pointer-events: none;
+   position: absolute;
+   z-index: 3
```

#### 1232. `bundles/bloxd.io/main.css` (Changed code · before: `L16531-L16533` → after: `L16399-L16403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16399-L16403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16399-L16403) · [Before (L16531-L16533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16531-L16533)

```diff
- .GameCardContainer.UpdateCountdown .AvailableGame {
-   border: 2px solid transparent;
-   border-image: linear-gradient(90deg, #07940e, #1dd06d 80%) 1
+ .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAdLegendary .CosmeticPackAdBorderCycle>div {
+   animation: cosmeticPackAdBorderFirst 4s linear infinite;
+   inset: 0;
+   outline: 4px solid #5f4178;
+   position: absolute
```

#### 1233. `bundles/bloxd.io/main.css` (Changed code · before: `L16536-L16539` → after: `L16406-L16408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16406-L16408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16406-L16408) · [Before (L16536-L16539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16536-L16539)

```diff
- .GameCardContainer.ReleaseCountdown {
-   filter: grayscale(100%) brightness(80%);
-   pointer-events: none;
-   width: 100%
+ .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAdLegendary .CosmeticPackAdBorderCycle>div:nth-child(2) {
+   animation-name: premiumBorderSecond;
+   outline-color: #325a5f
```

#### 1234. `bundles/bloxd.io/main.css` (Changed code · before: `L16542-L16543` → after: `L16411-L16413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16411-L16413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16411-L16413) · [Before (L16542-L16543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16542-L16543)

```diff
- .GameCardContainer.ReleaseCountdown .AvailableGame {
-   container-type: normal
+ .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAdLegendary .CosmeticPackAdBorderCycle>div:nth-child(3) {
+   animation-name: premiumBorderThird;
+   outline-color: #ffb914
```

#### 1235. `bundles/bloxd.io/main.css` (Changed code · before: `L16546-L16559` → after: `L16416-L16423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16416-L16423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16416-L16423) · [Before (L16546-L16559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16546-L16559)

```diff
- .GameCardContainer .AvailableGame {
-   container-type: size;
-   background-color: #394980;
-   background-position: 50%;
-   background-size: cover;
-   border: 0 solid transparent;
-   border-radius: 0;
-   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
-   box-sizing: border-box;
-   cursor: pointer;
-   height: 100%;
-   position: relative;
-   transition: transform .2s, margin .2s, border-width .2s, border-color .2s;
-   width: 100%
+ .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAdLegendary:after {
+   animation: cosmeticPackAdStarTwinkle 3s ease-in-out infinite alternate;
+   background-image: radial-gradient(1px 1px at 20% 30%, hsla(0, 0%, 100%, .8) 0, transparent 100%), radial-gradient(1px 1px at 40% 70%, hsla(0, 0%, 100%, .6) 0, transparent 100%), radial-gradient(1px 1px at 60% 15%, hsla(0, 0%, 100%, .7) 0, transparent 100%), radial-gradient(1px  … [truncated]
+   content: "";
+   inset: 0;
+   pointer-events: none;
+   position: absolute;
+   z-index: 1
```

#### 1236. `bundles/bloxd.io/main.css` (Changed code · before: `L16562-L16565` → after: `L16426-L16427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16426-L16427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16426-L16427) · [Before (L16562-L16565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16562-L16565)

```diff
- @media(hover:hover) {
-   .GameCardContainer .AvailableGame:hover {
-     transform: scale(1.03)
-   }
+ .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAdLegendary .CosmeticPackAdOverlay {
+   z-index: 2
```

#### 1237. `bundles/bloxd.io/main.css` (Changed code · before: `L16568-L16569` → after: `L16430-L16431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16430-L16431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16430-L16431) · [Before (L16568-L16569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16568-L16569)

```diff
- .GameCardContainer .AvailableGame.pad-focused {
-   transform: scale(1.03)
+ .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAdLegendary .CosmeticPackAdOverlay .CosmeticPackAdTitle {
+   -webkit-text-fill-color: transparent
```

#### 1238. `bundles/bloxd.io/main.css` (Changed code · before: `L16572-L16574` → after: `L16434-L16458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16434-L16458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16434-L16458) · [Before (L16572-L16574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16572-L16574)

```diff
- @media(hover:none) {
-   .GameCardContainer .AvailableGame:active {
-     transform: scale(1.03)
+ @supports(-webkit-mask-clip:text) and (overflow-x:clip) {
+   .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAdLegendary .CosmeticPackAdOverlay .CosmeticPackAdTitle {
+     margin-inline-end: auto;
+     min-width: min-content;
+     overflow-x: clip;
+     position: relative
+   }
+ 
+   .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAdLegendary .CosmeticPackAdOverlay .CosmeticPackAdTitle .CosmeticPackAdItemCountInner,
+   .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAdLegendary .CosmeticPackAdOverlay .CosmeticPackAdTitle .CosmeticPackAdName {
+     -webkit-mask-clip: text;
+     -webkit-mask-image: linear-gradient(#000, #000)
+   }
+ 
+   .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAdLegendary .CosmeticPackAdOverlay .CosmeticPackAdTitle .CosmeticPackAdItemCountInner:before,
+   .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAdLegendary .CosmeticPackAdOverlay .CosmeticPackAdTitle .CosmeticPackAdName:before {
+ ... (9 more added lines; see GitHub link above)
```

#### 1239. `bundles/bloxd.io/main.css` (Changed code · before: `L16578-L16580` → after: `L16462-L16468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16462-L16468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16462-L16468) · [Before (L16578-L16580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16578-L16580)

```diff
- .GameCardContainer .AvailableGame.Selected {
-   border-color: #ffb914;
-   border-width: 3px
+ @supports not ((-webkit-mask-clip:text) and (overflow-x:clip)) {
+   .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAdLegendary .CosmeticPackAdOverlay .CosmeticPackAdTitle {
+     animation: cosmeticPackAdNameShimmerPosition 3s linear infinite;
+     background: linear-gradient(90deg, #b388ff, #64ffda, #ffb914, #b388ff) 0 0/300% 100%;
+     -webkit-background-clip: text;
+     background-clip: text
+   }
```

#### 1240. `bundles/bloxd.io/main.css` (Changed code · before: `L16583-L16594` → after: `L16471-L16479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16471-L16479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16471-L16479) · [Before (L16583-L16594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16583-L16594)

```diff
- .GameCardContainer .AvailableGame .AvailableGameImageOverlay {
-   align-items: center;
-   display: flex;
-   font-size: 2rem;
-   height: 100%;
-   justify-content: center;
-   left: 0;
-   pointer-events: none;
-   position: absolute;
-   top: 0;
-   width: 100%;
-   z-index: 1
+ .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAdLegendary[data-off-screen] *,
+ .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAdLegendary[data-off-screen] :after,
+ .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAdLegendary[data-off-screen] :before,
+ .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAdLegendary[data-off-screen]:after,
+ html[data-app-covered] .WholeAppWrapper .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAdLegendary *,
+ html[data-app-covered] .WholeAppWrapper .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAdLegendary :after,
+ html[data-app-covered] .WholeAppWrapper .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAdLegendary :before,
+ html[data-app-covered] .WholeAppWrapper .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAdLegendary:after {
+   animation-play-state: paused !important
```

#### 1241. `bundles/bloxd.io/main.css` (Changed code · before: `L16597-L16598` → after: `L16482-L16486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16482-L16486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16482-L16486) · [Before (L16597-L16598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16597-L16598)

```diff
- .GameCardContainer .AvailableGame .AvailableGameImageOverlay .LogoLoaderOuter {
-   border-color: #a4a4a4 #f2f2f2 #f2f2f2
+ .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAd300x250 .CosmeticShopBannerSubtitle,
+ .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAd300x250 .CountdownTime,
+ .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAd300x600 .CosmeticShopBannerSubtitle,
+ .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAd300x600 .CountdownTime {
+   display: none
```

#### 1242. `bundles/bloxd.io/main.css` (Changed code · before: `L16601-L16603` → after: `L16489-L16491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16489-L16491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16489-L16491) · [Before (L16601-L16603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16601-L16603)

```diff
- .GameCardContainer .AvailableGame .AvailableGameImageOverlay.AvailableGameImageError {
-   color: #cfcfcf;
-   opacity: .4
+ .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAd300x250 {
+   height: 250px;
+   width: 300px
```

#### 1243. `bundles/bloxd.io/main.css` (Changed code · before: `L16606-L16616` → after: `L16494-L16495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16494-L16495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16494-L16495) · [Before (L16606-L16616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16606-L16616)

```diff
- .GameCardContainer .AvailableGame .AvailableGameVideo {
-   border-radius: 0;
-   height: 100%;
-   left: 0;
-   object-fit: cover;
-   opacity: 0;
-   pointer-events: none;
-   position: absolute;
-   top: 0;
-   transition: opacity .2s;
-   width: 100%
+ .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAd300x250 .CosmeticPackAdOverlay {
+   flex-direction: column
```

#### 1244. `bundles/bloxd.io/main.css` (Changed code · before: `L16619-L16620` → after: `L16498-L16500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16498-L16500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16498-L16500) · [Before (L16619-L16620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16619-L16620)

```diff
- .GameCardContainer .AvailableGame .AvailableGameVideo.AvailableGameVideoPlaying {
-   opacity: 1
+ .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAd300x250 .CosmeticPackAdOverlay .CosmeticPackAdFooter {
+   font-size: 29px;
+   padding: 10px 13px
```

#### 1245. `bundles/bloxd.io/main.css` (Changed code · before: `L16623-L16632` → after: `L16503-L16504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16503-L16504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16503-L16504) · [Before (L16623-L16632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16623-L16632)

```diff
- .GameCardContainer .AvailableGame .AvailableGameChipList {
-   align-items: stretch;
-   display: flex;
-   gap: .4rem;
-   justify-content: center;
-   pointer-events: none;
-   position: absolute;
-   right: 0;
-   top: 0;
-   z-index: 2
+ .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAd300x250 .CosmeticPackAdOverlay .CosmeticPackAdFooter .CosmeticPackAdTitle {
+   justify-content: flex-end
```

#### 1246. `bundles/bloxd.io/main.css` (Changed code · before: `L16635-L16648` → after: `L16507-L16509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16507-L16509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16507-L16509) · [Before (L16635-L16648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16635-L16648)

```diff
- .GameCardContainer .AvailableGame .AvailableGameChipList .AvailableGameCCU,
- .GameCardContainer .AvailableGame .AvailableGameChipList .AvailableGameChip {
-   align-items: center;
-   background-color: rgba(34, 40, 59, .4);
-   border-radius: 0;
-   color: #cfcfcf;
-   display: flex;
-   flex-shrink: 0;
-   font-size: 1rem;
-   gap: .3rem;
-   height: 1.7rem;
-   justify-content: center;
-   min-width: 2rem;
-   padding: 0 .4rem
+ .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAd300x600 {
+   height: 600px;
+   width: 300px
```

#### 1247. `bundles/bloxd.io/main.css` (Changed code · before: `L16651-L16655` → after: `L16512-L16513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16512-L16513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16512-L16513) · [Before (L16651-L16655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16651-L16655)

```diff
- .GameCardContainer .AvailableGame .AvailableGameChipList .AvailableGameCCUInner {
-   align-items: center;
-   display: flex;
-   gap: .3rem;
-   justify-content: center
+ .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAd300x600 .CosmeticPackAdOverlay {
+   flex-direction: column
```

#### 1248. `bundles/bloxd.io/main.css` (Changed code · before: `L16658-L16659` → after: `L16516-L16518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16516-L16518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16516-L16518) · [Before (L16658-L16659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16658-L16659)

```diff
- .GameCardContainer .AvailableGame .AvailableGameChipList .AvailableGamePublishedChip {
-   color: #ffb914
+ .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAd300x600 .CosmeticPackAdOverlay .CosmeticShopBanner .CosmeticShopBannerHeader {
+   font-size: 16px;
+   padding: 3px 10px
```

#### 1249. `bundles/bloxd.io/main.css` (Changed code · before: `L16662-L16664` → after: `L16521-L16523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16521-L16523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16521-L16523) · [Before (L16662-L16664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16662-L16664)

```diff
- .GameCardContainer .AvailableGame .AvailableGameChipList .LikeButton {
-   font-size: 1rem;
-   pointer-events: auto
+ .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAd300x600 .CosmeticPackAdOverlay .CosmeticPackAdCharacters {
+   flex-wrap: wrap;
+   min-height: 0
```

#### 1250. `bundles/bloxd.io/main.css` (Changed code · before: `L16667-L16672` → after: `L16526-L16528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16526-L16528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16526-L16528) · [Before (L16667-L16672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16667-L16672)

```diff
- .GameCardContainer .AvailableGame .AvailableGameInner {
-   border-radius: inherit;
-   display: block;
-   height: 100%;
-   position: relative;
-   width: 100%
+ .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAd300x600 .CosmeticPackAdOverlay .CosmeticPackAdCharacters .CosmeticPackAdCharacterPreview {
+   height: min(200px, 50% - 5px);
+   width: 130px
```

#### 1251. `bundles/bloxd.io/main.css` (Changed code · before: `L16675-L16678` → after: `L16531-L16533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16531-L16533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16531-L16533) · [Before (L16675-L16678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16675-L16678)

```diff
- .GameCardContainer .AvailableGame .AvailableGameInner[data-pressing] {
-   background-color: rgba(34, 40, 59, .35);
-   box-shadow: inset 0 0 0 3px #ffb914;
-   transition: none
+ .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAd300x600 .CosmeticPackAdOverlay .CosmeticPackAdFooter {
+   font-size: 42px;
+   padding: 22px 19px
```

#### 1252. `bundles/bloxd.io/main.css` (Changed code · before: `L16681-L16691` → after: `L16536-L16537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16536-L16537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16536-L16537) · [Before (L16681-L16691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16681-L16691)

```diff
- .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameLoadingOverlay {
-   align-items: center;
-   background-color: rgba(0, 0, 0, .75);
-   bottom: 0;
-   display: flex;
-   justify-content: center;
-   left: 0;
-   position: absolute;
-   right: 0;
-   top: 0;
-   z-index: 3
+ .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAd300x600 .CosmeticPackAdOverlay .CosmeticPackAdFooter .CosmeticPackAdTitle {
+   flex-wrap: wrap
```

#### 1253. `bundles/bloxd.io/main.css` (Changed code · before: `L16694-L16704` → after: `L16540-L16541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16540-L16541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16540-L16541) · [Before (L16694-L16704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16694-L16704)

```diff
- .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameTextWrapper {
-   align-items: flex-start;
-   bottom: 0;
-   color: #fff;
-   display: flex;
-   flex-direction: column;
-   font-size: 1rem;
-   left: 0;
-   position: absolute;
-   width: 100%;
-   z-index: 1
+ .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAd300x600 .CosmeticPackAdOverlay .CosmeticPackAdFooter .CosmeticPackAdTitle .CosmeticPackAdItemCount {
+   white-space: nowrap
```

#### 1254. `bundles/bloxd.io/main.css` (Changed code · before: `L16707-L16710` → after: `L16544-L16546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16544-L16546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16544-L16546) · [Before (L16707-L16710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16707-L16710)

```diff
- @media(hover:hover)and (-webkit-max-device-pixel-ratio:1.489795918367347), (hover:hover)and (max-resolution:1.49dppx) {
-   .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameTextWrapper {
-     transform: translateZ(0)
-   }
+ .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAd970x250 {
+   height: 250px;
+   width: 970px
```

#### 1255. `bundles/bloxd.io/main.css` (Changed code · before: `L16713-L16720` → after: `L16549-L16551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16549-L16551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16549-L16551) · [Before (L16713-L16720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16713-L16720)

```diff
- .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameTextWrapper .AvailableGameEyebrow {
-   color: #a8e08a;
-   font-size: .65rem;
-   font-weight: 800;
-   letter-spacing: .08em;
-   line-height: 1.4;
-   padding: 0 .5rem;
-   text-transform: uppercase
+ .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAd970x250 .CosmeticPackAdOverlay .CosmeticShopBanner .CosmeticShopBannerHeader {
+   font-size: 20px;
+   padding: 4px 12px
```

#### 1256. `bundles/bloxd.io/main.css` (Changed code · before: `L16723-L16725` → after: `L16554-L16556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16554-L16556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16554-L16556) · [Before (L16723-L16725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16723-L16725)

```diff
- .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameTextWrapper .AvailableGameEyebrow:lang(ar),
- .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameTextWrapper .AvailableGameEyebrow:lang(hi) {
-   letter-spacing: normal
+ .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAd970x250 .CosmeticPackAdOverlay .CosmeticPackAdFooter {
+   font-size: 48px;
+   padding: 24px 32px
```

#### 1257. `bundles/bloxd.io/main.css` (Changed code · before: `L16728-L16732` → after: `L16559-L16561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16559-L16561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16559-L16561) · [Before (L16728-L16732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16728-L16732)

```diff
- .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameTextWrapper .AvailableGameEyebrow {
-   background-color: rgba(57, 73, 128, .5);
-   transition: -webkit-backdrop-filter 0s .2s;
-   transition: backdrop-filter 0s .2s;
-   transition: backdrop-filter 0s .2s, -webkit-backdrop-filter 0s .2s
+ .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAd728x90 {
+   height: 90px;
+   width: 728px
```

#### 1258. `bundles/bloxd.io/main.css` (Changed code · before: `L16735-L16749` → after: `L16564-L16566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16564-L16566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16564-L16566) · [Before (L16735-L16749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16735-L16749)

```diff
- .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameTextWrapper .AvailableGameText {
-   -webkit-backdrop-filter: none;
-   backdrop-filter: none;
-   background-color: transparent;
-   border-radius: 0;
-   box-sizing: border-box;
-   font-size: 1rem;
-   isolation: isolate;
-   max-width: 100%;
-   overflow: hidden;
-   padding: .1rem .5rem;
-   position: relative;
-   transition: -webkit-backdrop-filter 0s .2s;
-   transition: backdrop-filter 0s .2s;
-   transition: backdrop-filter 0s .2s, -webkit-backdrop-filter 0s .2s
+ .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAd728x90 .CosmeticPackAdOverlay .CosmeticPackAdFooter {
+   font-size: 32px;
+   padding: 0 26px
```

#### 1259. `bundles/bloxd.io/main.css` (Changed code · before: `L16752-L16756` → after: `L16569-L16571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16569-L16571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16569-L16571) · [Before (L16752-L16756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16752-L16756)

```diff
- .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameTextWrapper .AvailableGameText:after,
- .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameTextWrapper .AvailableGameText:before {
-   content: "";
-   position: absolute;
-   z-index: -1
+ .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAd320x50 {
+   height: 50px;
+   width: 320px
```

#### 1260. `bundles/bloxd.io/main.css` (Changed code · before: `L16759-L16768` → after: `L16574-L16575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16574-L16575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16574-L16575) · [Before (L16759-L16768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16759-L16768)

```diff
- .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameTextWrapper .AvailableGameText:before {
-   background-image: var(--available-game-art, none);
-   background-position: 50%;
-   background-size: cover;
-   bottom: 0;
-   filter: blur(.1rem);
-   height: 100cqh;
-   left: 0;
-   transition: visibility 0s .2s;
-   width: 100cqw
+ .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAd320x50 .CosmeticPackAdOverlay {
+   background: linear-gradient(-90deg, rgba(34, 40, 59, .75), rgba(34, 40, 59, .6))
```

#### 1261. `bundles/bloxd.io/main.css` (Changed code · before: `L16771-L16776` → after: `L16578-L16580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16578-L16580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16578-L16580) · [Before (L16771-L16776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16771-L16776)

```diff
- .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameTextWrapper .AvailableGameText:after {
-   background-color: rgba(57, 73, 128, .5);
-   height: 100%;
-   left: 0;
-   top: 0;
-   width: 100%
+ .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAd320x50 .CosmeticPackAdOverlay .CosmeticPackAdCharacters,
+ .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAd320x50 .CosmeticPackAdOverlay .CosmeticShopBanner {
+   display: none
```

#### 1262. `bundles/bloxd.io/main.css` (Changed code · before: `L16779-L16784` → after: `L16583-L16591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16583-L16591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16583-L16591) · [Before (L16779-L16784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16779-L16784)

```diff
- .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameTextWrapper .AvailableGameText:not(:last-child),
- .TexturePackStylesThumbnails .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameTextWrapper .AvailableGameText {
-   -webkit-backdrop-filter: blur(.1rem);
-   backdrop-filter: blur(.1rem);
-   background-color: rgba(57, 73, 128, .5);
-   transition: none
+ .AdBannerContainer .AdBanner.CosmeticPackAd.CosmeticPackAd320x50 .CosmeticPackAdOverlay .CosmeticPackAdFooter {
+   align-items: center;
+   box-sizing: border-box;
+   flex-direction: row;
+   font-size: 22px;
+   gap: 10px;
+   justify-content: space-between;
+   padding: 0 13px;
+   width: 100%
```

#### 1263. `bundles/bloxd.io/main.css` (Changed code · before: `L16787-L16791` → after: `L16594-L16596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16594-L16596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16594-L16596) · [Before (L16787-L16791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16787-L16791)

```diff
- .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameTextWrapper .AvailableGameText:not(:last-child):after,
- .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameTextWrapper .AvailableGameText:not(:last-child):before,
- .TexturePackStylesThumbnails .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameTextWrapper .AvailableGameText:after,
- .TexturePackStylesThumbnails .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameTextWrapper .AvailableGameText:before {
-   display: none
+ .SuperRankPerksTable {
+   border-spacing: 0;
+   width: 100%
```

#### 1264. `bundles/bloxd.io/main.css` (Changed code · before: `L16794-L16805` → after: `L16599-L16601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16599-L16601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16599-L16601) · [Before (L16794-L16805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16794-L16805)

```diff
- @supports not (width:1cqw) {
-   .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameTextWrapper .AvailableGameText {
-     -webkit-backdrop-filter: blur(.1rem);
-     backdrop-filter: blur(.1rem);
-     background-color: rgba(57, 73, 128, .5);
-     transition: none
-   }
- 
-   .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameTextWrapper .AvailableGameText:after,
-   .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameTextWrapper .AvailableGameText:before {
-     display: none
-   }
+ .SuperRankPerksTable tr th {
+   min-width: 18em;
+   text-align: left
```

#### 1265. `bundles/bloxd.io/main.css` (Changed code · before: `L16808-L16810` → after: `L16604-L16607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16604-L16607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16604-L16607) · [Before (L16808-L16810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16808-L16810)

```diff
- .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameTextWrapper .AvailableGameText .AvailableGameSubText,
- .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameTextWrapper .AvailableGameText .fa-external-link {
-   color: #cfcfcf
+ .SuperRankPerksTable tr th .TableTitle {
+   align-items: flex-end;
+   display: flex;
+   height: 4.5em
```

#### 1266. `bundles/bloxd.io/main.css` (Changed code · before: `L16813-L16817` → after: `L16610-L16617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16610-L16617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16610-L16617) · [Before (L16813-L16817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16813-L16817)

```diff
- .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameTextWrapper .UpdateCountdownText {
-   background: linear-gradient(125deg, #07940e, #1dd06d);
-   font-size: .75rem;
-   overflow: hidden;
-   white-space: nowrap
+ .SuperRankPerksTable tr th .TableTitle .FreeTableTitle {
+   align-items: center;
+   background-color: hsla(0, 0%, 51%, .6);
+   border-radius: 0 0 0 0;
+   display: flex;
+   height: 80%;
+   padding: 0 1em;
+   width: 100%
```

#### 1267. `bundles/bloxd.io/main.css` (Changed code · before: `L16820-L16821` → after: `L16620-L16621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16620-L16621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16620-L16621) · [Before (L16820-L16821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16820-L16821)

```diff
- .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameTextWrapper .UpdateCountdownText .CountdownTime {
-   width: 6.7rem
+ .SuperRankPerksTable tr th .TableTitle .TableTitleText {
+   font-size: 1.7em
```

#### 1268. `bundles/bloxd.io/main.css` (Changed code · before: `L16824-L16825` → after: `L16624-L16627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16624-L16627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16624-L16627) · [Before (L16824-L16825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16824-L16825)

```diff
- .GameCardContainer .AvailableGame .AvailableGameInner .ReleaseCountdownText {
-   align-items: center;
+ .SuperRankPerksTable tr th .TableTitle .SuperRankTableTitle {
+   align-items: flex-end;
+   background: linear-gradient(140deg, #ffb914 40%, #fcd373);
+   border-radius: 0 0 0 0;
```

#### 1269. `bundles/bloxd.io/main.css` (Changed code · before: `L16827-L16828` → after: `L16629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16629) · [Before (L16827-L16828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16827-L16828)

```diff
-   flex-direction: column;
-   font-size: 1rem;
+   font-weight: 800;
```

#### 1270. `bundles/bloxd.io/main.css` (Changed code · before: `L16830-L16831` → after: `L16631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16631) · [Before (L16830-L16831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16830-L16831)

```diff
-   justify-content: flex-end;
-   overflow: hidden;
+   padding: 0 1em;
```

#### 1271. `bundles/bloxd.io/main.css` (Changed code · before: `L16835-L16836` → after: `L16635-L16638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16635-L16638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16635-L16638) · [Before (L16835-L16836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16835-L16836)

```diff
- .GameCardContainer .AvailableGame .AvailableGameInner .CountdownConfetti {
-   font-size: 4rem
+ .SuperRankPerksTable tr th .TableTitle .SuperRankTableTitle .SuperRankTableTitleInner {
+   align-items: center;
+   display: flex;
+   height: 80%
```

#### 1272. `bundles/bloxd.io/main.css` (Changed code · before: `L16839-L16843` → after: `L16641-L16642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16641-L16642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16641-L16642) · [Before (L16839-L16843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16839-L16843)

```diff
- .GameCardContainer .AvailableGame .AvailableGameVideoPlaying~.AvailableGameInner .AvailableGameTextWrapper .AvailableGameEyebrow,
- .GameCardContainer .AvailableGame .AvailableGameVideoPlaying~.AvailableGameInner .AvailableGameTextWrapper .AvailableGameText {
-   -webkit-backdrop-filter: blur(.1rem);
-   backdrop-filter: blur(.1rem);
-   transition: none
+ .SuperRankPerksTable tr th:first-child {
+   width: 40%
```

#### 1273. `bundles/bloxd.io/main.css` (Changed code · before: `L16846-L16848` → after: `L16645-L16646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16645-L16646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16645-L16646) · [Before (L16846-L16848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16846-L16848)

```diff
- .GameCardContainer .AvailableGame .AvailableGameVideoPlaying~.AvailableGameInner .AvailableGameTextWrapper .AvailableGameText:before {
-   transition: none;
-   visibility: hidden
+ .SuperRankPerksTable tr th:nth-child(2) {
+   width: 60%
```

#### 1274. `bundles/bloxd.io/main.css` (Changed code · before: `L16851-L16855` → after: `L16649-L16653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16649-L16653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16649-L16653) · [Before (L16851-L16855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16851-L16855)

```diff
- .GameCardContainer .AvailableGame .AvailableGameImageError~.AvailableGameInner .AvailableGameTextWrapper .AvailableGameText {
-   -webkit-backdrop-filter: blur(.1rem);
-   backdrop-filter: blur(.1rem);
-   background-color: rgba(57, 73, 128, .5);
-   transition: none
+ .SuperRankPerksTable tr td .PerkContainer {
+   align-items: flex-start;
+   display: flex;
+   height: 100%;
+   width: 100%
```

#### 1275. `bundles/bloxd.io/main.css` (Changed code · before: `L16858-L16860` → after: `L16656-L16660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16656-L16660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16656-L16660) · [Before (L16858-L16860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16858-L16860)

```diff
- .GameCardContainer .AvailableGame .AvailableGameImageError~.AvailableGameInner .AvailableGameTextWrapper .AvailableGameText:after,
- .GameCardContainer .AvailableGame .AvailableGameImageError~.AvailableGameInner .AvailableGameTextWrapper .AvailableGameText:before {
-   display: none
+ .SuperRankPerksTable tr td .PerkContainer .Perk {
+   background-color: hsla(0, 0%, 100%, .5);
+   height: 100%;
+   padding: .4em 1em;
+   width: 100%
```

#### 1276. `bundles/bloxd.io/main.css` (Changed code · before: `L16863-L16864` → after: `L16663-L16665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16663-L16665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16663-L16665) · [Before (L16863-L16864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16863-L16864)

```diff
- .GameCardContainer .AvailableGame .ProgressiveImagePlaceholderFadeOut~.AvailableGameInner .AvailableGameTextWrapper .AvailableGameText:before {
-   background-image: none
+ .SuperRankPerksTable tr td .PerkContainer .Perk:not(.Enabled) {
+   background-color: hsla(0, 0%, 81%, .4);
+   opacity: .5
```

#### 1277. `bundles/bloxd.io/main.css` (Changed code · before: `L16867-L16876` → after: `L16668-L16673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16668-L16673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16668-L16673) · [Before (L16867-L16876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16867-L16876)

```diff
- @supports not (aspect-ratio:1/1) {
-   .GameCardContainer {
-     display: flex
-   }
- 
-   .GameCardContainer:before {
-     content: "";
-     flex: 0 0;
-     padding-top: calc(100%*var(--card-height-per-width, 1) + (var(--card-height-per-width, 1) - 1)*2*.35rem)
-   }
+ .SuperRankPerksTable tr td .PerkContainer .Perk .PerkInner {
+   align-items: center;
+   display: flex;
+   gap: .6em;
+   width: 100%
+ }
```

#### 1278. `bundles/bloxd.io/main.css` (Changed code · before: `L16878-L16882` → after: `L16675-L16678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16675-L16678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16675-L16678) · [Before (L16878-L16882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16878-L16882)

```diff
-   .GameCardContainer>.AvailableGame {
-     flex: 1 1 auto;
-     height: auto;
-     min-width: 0
-   }
+ .SuperRankPerksTable tr td .PerkContainer .Perk .PerkInner .fa-x {
+   font-size: 1.2em;
+   padding-top: .3em
+ }
```

#### 1279. `bundles/bloxd.io/main.css` (Changed code · before: `L16884-L16886` → after: `L16680-L16684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16680-L16684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16680-L16684) · [Before (L16884-L16886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16884-L16886)

```diff
-   .GameThumbnailPlaceholderContainer {
-     display: flex
-   }
+ .SuperRankPerksTable tr td .PerkContainer .Perk .PerkInner .fa-check {
+   color: #1dd06d;
+   font-size: 1.4em;
+   padding-top: .2em
+ }
```

#### 1280. `bundles/bloxd.io/main.css` (Changed code · before: `L16888-L16892` → after: `L16686-L16688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16686-L16688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16686-L16688) · [Before (L16888-L16892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16888-L16892)

```diff
-   .GameThumbnailPlaceholderContainer:before {
-     content: "";
-     flex: 0 0;
-     padding-top: calc(100%*var(--card-height-per-width, 1) + (var(--card-height-per-width, 1) - 1)*2*.35rem)
-   }
+ .SuperRankPerksTable tr td .PerkContainer .Perk .PerkInner .PerkText {
+   font-size: 1.4em
+ }
```

#### 1281. `bundles/bloxd.io/main.css` (Changed code · before: `L16894-L16898` → after: `L16690-L16691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16690-L16691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16690-L16691) · [Before (L16894-L16898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16894-L16898)

```diff
-   .GameThumbnailPlaceholderContainer>.GameThumbnailPlaceholderInner {
-     flex: 1 1 auto;
-     height: auto;
-     min-width: 0
-   }
+ .SuperRankPerksTable tr td .PerkContainer .Perk .PerkInner .PerkRainbowText {
+   text-shadow: -2px -2px 0 #303a59, -2px -1px 0 #303a59, -2px 0 0 #303a59, -2px 1px 0 #303a59, -2px 2px 0 #303a59, -1px -2px 0 #303a59, -1px -1px 0 #303a59, -1px 0 0 #303a59, -1px 1px 0 #303a59, -1px 2px 0 #303a59, 0 -2px 0 #303a59, 0 -1px 0 #303a59, 0 0 0 #303a59, 0 1px 0 #303a5 … [truncated]
```

#### 1282. `bundles/bloxd.io/main.css` (Changed code · before: `L16901-L16902` → after: `L16694-L17225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R16694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L16694-L17225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L16694-L17225) · [Before (L16901-L16902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16901-L16902)

```diff
- .GameBadgeLiveDot {
-   animation: GameBadgeLivePulse 1.6s ease-in-out infinite;
+ .SuperRankPerksTable tr td .PerkContainer .Perk .PerkInner .PerkRainbowText .svg-inline--fa,
+ .SuperRankPerksTable tr td .PerkContainer .Perk .PerkInner .PerkRainbowText.svg-inline--fa {
+   paint-order: stroke fill
+ }
+ 
+ .SuperRankPerksTable tr td .PerkContainer .Perk .PerkInner .PerkRainbowText .svg-inline--fa path:only-of-type,
+ .SuperRankPerksTable tr td .PerkContainer .Perk .PerkInner .PerkRainbowText.svg-inline--fa path:only-of-type {
+   stroke: #303a59;
+   vector-effect: non-scaling-stroke;
+   stroke-width: 4px;
+   stroke-linejoin: round
+ }
+ 
+ .SuperRankPerksTable tr:last-of-type .PerkContainer {
+   height: 4.5em
+ }
+ ... (516 more added lines; see GitHub link above)
```

#### 1283. `bundles/bloxd.io/main.css` (Changed code · before: `L16905-L16907` → after: `L18296-L18488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18296-L18488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18296-L18488) · [Before (L16905-L16907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16905-L16907)

```diff
-   height: .45em;
-   margin-right: .35em;
-   width: .45em
+   font-size: 3rem;
+   font-size: min(3rem, 4.5cqi);
+   height: calc(var(--title-lines)*1.2em);
+   line-height: 1.2;
+   margin-bottom: 1rem;
+   text-align: center;
+   width: 100%
+ }
+ 
+ @media(orientation:portrait) {
+   .LoadingOverlay .LoadingOverlayRight .LoadingOverlayRightBody .MainLoadingState {
+     font-size: min(3rem, 7.5cqi)
+   }
+ }
+ 
+ .LoadingOverlay .LoadingOverlayRight .LoadingOverlayRightBody .MainLoadingState .MainLoadingStateText {
+ ... (177 more added lines; see GitHub link above)
```

#### 1284. `bundles/bloxd.io/main.css` (Changed code · before: `L16910` → after: `L18491-L18499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18491-L18499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18491-L18499) · [Before (L16910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16910)

```diff
- @keyframes GameBadgeLivePulse {
+ .LoadingCharacters .LoadingFigure .LoadingFigureOverHead {
+   align-items: center;
+   display: flex;
+   flex-direction: column;
+   left: 50%;
+   pointer-events: none;
+   position: absolute;
+   transform: translateX(-50%)
+ }
```

#### 1285. `bundles/bloxd.io/main.css` (Changed code · before: `L16912-L16914` → after: `L18501-L18553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18501-L18553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18501-L18553) · [Before (L16912-L16914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16912-L16914)

```diff
-   0%,
-   to {
-     opacity: 1
+ .LoadingCharacters .LoadingFigure .LoadingFigureOverHead .LoadingFigureTagRow {
+   align-items: center;
+   display: flex;
+   position: relative
+ }
+ 
+ .LoadingCharacters .LoadingFigure .LoadingFigureOverHead .LoadingFigureRelation {
+   align-items: center;
+   color: #fff;
+   display: flex;
+   gap: .25em;
+   padding-right: .25em;
+   position: absolute;
+   right: 100%
+ }
+ 
+ ... (37 more added lines; see GitHub link above)
```

#### 1286. `bundles/bloxd.io/main.css` (Changed code · before: `L16917-L16918` → after: `L18557-L18565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18557-L18565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18557-L18565) · [Before (L16917-L16918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16917-L16918)

```diff
-   50% {
-     opacity: .25
+ .LoadingCharacters .LoadingFigure .LoadingCharacterCustomise.pad-focused {
+   color: #fff;
+   text-decoration: underline
+ }
+ 
+ @media(hover:none) {
+   .LoadingCharacters .LoadingFigure .LoadingCharacterCustomise:active {
+     color: #fff;
+     text-decoration: underline
```

#### 1287. `bundles/bloxd.io/main.css` (Changed code · before: `L16922-L16923` → after: `L18569-L18571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18569-L18571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18569-L18571) · [Before (L16922-L16923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16922-L16923)

```diff
- .ProgressiveImageHost {
-   isolation: isolate
+ .LoadingCharacters .LoadingFigure .LoadingCharacterCustomise:focus-visible {
+   color: #fff;
+   text-decoration: underline
```

#### 1288. `bundles/bloxd.io/main.css` (Changed code · before: `L16926-L16933` → after: `L18574-L18577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18574-L18577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18574-L18577) · [Before (L16926-L16933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16926-L16933)

```diff
- .ProgressiveImagePlaceholder {
-   background-color: inherit;
-   background-position: inherit;
-   background-size: cover;
-   border-radius: inherit;
-   height: 100%;
-   left: 0;
-   pointer-events: none;
+ .LoadingCharacters .LoadingCharactersMore {
+   bottom: 0;
+   color: #cfcfcf;
+   font-size: 1.3rem;
```

#### 1289. `bundles/bloxd.io/main.css` (Changed code · before: `L16935-L16937` → after: `L18579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18579) · [Before (L16935-L16937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16935-L16937)

```diff
-   top: 0;
-   width: 100%;
-   z-index: -1
+   white-space: nowrap
```

#### 1290. `bundles/bloxd.io/main.css` (Changed code · before: `L16940-L16941` → after: `L18582-L18584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18582-L18584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18582-L18584) · [Before (L16940-L16941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16940-L16941)

```diff
- .ProgressiveImagePlaceholder.ProgressiveImagePlaceholderLoading {
-   overflow: hidden
+ .LoadingCharacters .LoadingCharactersMore.LoadingCharactersMoreUnder {
+   bottom: -2rem;
+   transform: translateX(-50%)
```

#### 1291. `bundles/bloxd.io/main.css` (Changed code · before: `L16944-L16948` → after: `L18587-L18602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18587-L18602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18587-L18602) · [Before (L16944-L16948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16944-L16948)

```diff
- .ProgressiveImagePlaceholder.ProgressiveImagePlaceholderLoading:after {
-   animation: loadingShimmer 1.8s ease-in-out infinite;
-   background-image: linear-gradient(100deg, transparent 35%, hsla(0, 0%, 100%, .07) 50%, transparent 65%);
-   content: "";
-   height: 100%;
+ @keyframes LoadingFigureIn {
+   0% {
+     opacity: 0
+   }
+ }
+ 
+ .ReconnectingOverlay {
+   align-items: center;
+   contain: layout style paint;
+   display: flex;
+   flex-direction: column;
+   gap: 1.5rem;
+   height: 100vh;
+   height: 100dvh;
+   isolation: isolate;
+   justify-content: center;
```

#### 1292. `bundles/bloxd.io/main.css` (Changed code · before: `L16951` → after: `L18605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18605) · [Before (L16951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16951)

```diff
-   position: absolute;
+   position: fixed;
```

#### 1293. `bundles/bloxd.io/main.css` (Changed code · before: `L16953` → after: `L18607-L18608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18607-L18608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18607-L18608) · [Before (L16953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16953)

```diff
-   width: 300%
+   width: 100vw;
+   z-index: 20
```

#### 1294. `bundles/bloxd.io/main.css` (Changed code · before: `L16956-L16958` → after: `L18611-L18614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18611-L18614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18611-L18614) · [Before (L16956-L16958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16956-L16958)

```diff
- .ProgressiveImagePlaceholder.ProgressiveImagePlaceholderLoading[data-off-screen]:after,
- html[data-app-covered] .WholeAppWrapper .ProgressiveImagePlaceholder.ProgressiveImagePlaceholderLoading:after {
-   animation-play-state: paused
+ .ReconnectingOverlay.ReconnectingOverlayRestoring {
+   justify-content: flex-start;
+   padding-top: 30dvh;
+   z-index: 1
```

#### 1295. `bundles/bloxd.io/main.css` (Changed code · before: `L16961-L16966` → after: `L18617-L18620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18617-L18620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18617-L18620) · [Before (L16961-L16966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16961-L16966)

```diff
- @media(prefers-reduced-motion:reduce) {
-   .ProgressiveImagePlaceholder.ProgressiveImagePlaceholderLoading {
-     background-image: linear-gradient(100deg, transparent 35%, hsla(0, 0%, 100%, .07) 50%, transparent 65%);
-     background-repeat: no-repeat;
-     background-size: 300% 100%
-   }
+ .ReconnectingOverlay.ReconnectingOverlayRestoring .ReconnectingOverlayText {
+   font-size: min(2.5rem, 5vw, 6vh);
+   font-size: min(2.5rem, 5vw, 6dvh)
+ }
```

#### 1296. `bundles/bloxd.io/main.css` (Changed code · before: `L16968-L16970` → after: `L18622-L18624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18622-L18624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18622-L18624) · [Before (L16968-L16970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16968-L16970)

```diff
-   .ProgressiveImagePlaceholder.ProgressiveImagePlaceholderLoading:after {
-     display: none
-   }
+ .ReconnectingOverlay.ReconnectingOverlayFrozen {
+   background-color: rgba(26, 31, 46, .85);
+   pointer-events: auto
```

#### 1297. `bundles/bloxd.io/main.css` (Changed code · before: `L16973-L16974` → after: `L18627-L18633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18627-L18633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18627-L18633) · [Before (L16973-L16974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16973-L16974)

```diff
- .ProgressiveImagePlaceholder.ProgressiveImagePlaceholderFadeOut {
-   animation: ProgressiveImagePlaceholderFadeOut .2s ease-out forwards
+ .ReconnectingOverlay .ReconnectingOverlayLoader {
+   align-items: center;
+   display: flex;
+   font-size: 10rem;
+   height: 10rem;
+   justify-content: center;
+   width: 10rem
```

#### 1298. `bundles/bloxd.io/main.css` (Changed code · before: `L16977-L16980` → after: `L18636-L18637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18636-L18637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18636-L18637) · [Before (L16977-L16980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16977-L16980)

```diff
- @media(prefers-reduced-motion:reduce) {
-   .ProgressiveImagePlaceholder.ProgressiveImagePlaceholderFadeOut {
-     animation-duration: 1ms
-   }
+ .ReconnectingOverlay .ReconnectingOverlayLoader .LogoLoader {
+   --border-size: 0.5rem
```

#### 1299. `bundles/bloxd.io/main.css` (Changed code · before: `L16983-L16986` → after: `L18640-L18723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18640-L18723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18640-L18723) · [Before (L16983-L16986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16983-L16986)

```diff
- @keyframes ProgressiveImagePlaceholderFadeOut {
-   to {
-     opacity: 0
-   }
+ .ReconnectingOverlay .ReconnectingOverlayText {
+   color: #fff;
+   font-size: min(4rem, 8vw);
+   padding: 0 1rem;
+   text-align: center
+ }
+ 
+ .ReconnectingOverlay .ReconnectingOverlayLeaveButton {
+   font-size: 1.75rem
+ }
+ 
+ .HomeSearchBackdrop {
+   align-items: center;
+   animation-duration: .3s;
+   animation-fill-mode: backwards;
+   animation-iteration-count: 1;
+ ... (68 more added lines; see GitHub link above)
```

#### 1300. `bundles/bloxd.io/main.css` (Changed code · before: `L16989-L17003` → after: `L18726-L18727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18726-L18727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18726-L18727) · [Before (L16989-L17003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L16989-L17003)

```diff
- .GameThumbnailDiscoverability {
-   align-items: flex-start;
-   background: rgba(26, 31, 46, .75);
-   display: flex;
-   flex-direction: column;
-   font-family: Consolas, Courier New, monospace;
-   gap: .15rem;
-   left: 0;
-   line-height: 1.2;
-   max-width: 100%;
-   padding: .2rem .35rem .3rem;
-   pointer-events: none;
-   position: absolute;
-   top: 0;
-   z-index: 4
+ .HomeSearchBackdrop .HomeSearchPanel .HomeSearchBarContainer .GoldButton .ButtonBody {
+   padding: 0 1rem
```

#### 1301. `bundles/bloxd.io/main.css` (Changed code · before: `L17006-L17009` → after: `L18730-L18731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18730-L18731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18730-L18731) · [Before (L17006-L17009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17006-L17009)

```diff
- .GameThumbnailDiscoverability .GameThumbnailDiscoverabilityHeadline {
-   align-items: baseline;
-   display: flex;
-   gap: .25rem
+ .HomeSearchBackdrop .HomeSearchPanel .HomeSearchBarContainer .GoldButton .svg-inline--fa {
+   transform: rotate(90deg)
```

#### 1302. `bundles/bloxd.io/main.css` (Changed code · before: `L17012-L17014` → after: `L18734-L18738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18734-L18738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18734-L18738) · [Before (L17012-L17014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17012-L17014)

```diff
- .GameThumbnailDiscoverability .GameThumbnailDiscoverabilityHeadline .GameThumbnailDiscoverabilityHeadlineLabel {
-   color: #a4a4a4;
-   font-size: .6rem
+ .HomeSearchBackdrop .HomeSearchPanel .HomeSearchBody {
+   border-top: 1px solid #1a1f2e;
+   max-height: 70vh;
+   min-height: 0;
+   overflow-y: auto
```

#### 1303. `bundles/bloxd.io/main.css` (Changed code · before: `L17017-L17020` → after: `L18741-L18745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18741-L18745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18741-L18745) · [Before (L17017-L17020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17017-L17020)

```diff
- .GameThumbnailDiscoverability .GameThumbnailDiscoverabilityHeadline .GameThumbnailDiscoverabilityHeadlineValue {
-   color: #ffb914;
-   font-size: 1.1rem;
-   font-weight: 700
+ .HomeSearchBackdrop .HomeSearchPanel .HomeSearchBody .HomeSearchLoader {
+   display: flex;
+   font-size: 2.5rem;
+   justify-content: center;
+   padding: 1rem
```

#### 1304. `bundles/bloxd.io/main.css` (Changed code · before: `L17023-L17026` → after: `L18748-L18752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18748-L18752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18748-L18752) · [Before (L17023-L17026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17023-L17026)

```diff
- .GameThumbnailDiscoverability .GameThumbnailDiscoverabilityChips {
-   display: flex;
-   flex-wrap: wrap;
-   gap: .15rem
+ .HomeSearchBackdrop .HomeSearchPanel .HomeSearchBody .HomeSearchNoResults {
+   color: #a4a4a4;
+   font-size: 1.2rem;
+   padding: 1rem;
+   text-align: center
```

#### 1305. `bundles/bloxd.io/main.css` (Changed code · before: `L17029-L17033` → after: `L18755-L18760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18755-L18760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18755-L18760) · [Before (L17029-L17033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17029-L17033)

```diff
- .GameThumbnailDiscoverability .GameThumbnailDiscoverabilityChips .GameThumbnailDiscoverabilityChip {
-   background: hsla(0, 0%, 51%, .45);
-   color: #f2f2f2;
-   font-size: .65rem;
-   padding: 0 .2rem
+ .HomeSearchBackdrop .HomeSearchPanel .HomeSearchBody .HomeSearchResultsGrid {
+   grid-gap: .5rem;
+   display: grid;
+   gap: .5rem;
+   grid-template-columns: repeat(auto-fill, minmax(15rem, 1fr));
+   padding: 1rem
```

#### 1306. `bundles/bloxd.io/main.css` (Changed code · before: `L17036-L17040` → after: `L18763-L18765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18763-L18765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18763-L18765) · [Before (L17036-L17040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17036-L17040)

```diff
- .ProfileCardHost {
-   inset: 0;
-   pointer-events: none;
-   position: fixed;
-   z-index: 17
+ .ChooseGameTooltip {
+   max-width: 20rem;
+   text-align: center
```

#### 1307. `bundles/bloxd.io/main.css` (Changed code · before: `L17043-L17047` → after: `L18768-L18771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18768-L18771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18768-L18771) · [Before (L17043-L17047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17043-L17047)

```diff
- .ProfileCardHost .ProfileCardScrim {
-   background-color: rgba(26, 31, 46, .6);
-   inset: 0;
-   pointer-events: auto;
-   position: absolute
+ .GameThumbnailPlaceholderContainer {
+   box-sizing: border-box;
+   flex-shrink: 0;
+   padding: .35rem
```

#### 1308. `bundles/bloxd.io/main.css` (Changed code · before: `L17050-L17051` → after: `L18774-L18776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18774-L18776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18774-L18776) · [Before (L17050-L17051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17050-L17051)

```diff
- .ProfileCardHost .ProfileCard {
-   background-color: #394980;
+ .GameThumbnailPlaceholderContainer .GameThumbnailPlaceholderInner {
+   align-items: center;
+   background-color: rgba(57, 73, 128, .4);
```

#### 1309. `bundles/bloxd.io/main.css` (Changed code · before: `L17057-L17062` → after: `L18781-L18786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18781-L18786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18781-L18786) · [Before (L17057-L17062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17057-L17062)

```diff
-   max-height: calc(100vh - 16px);
-   max-width: calc(100vw - 16px);
-   outline: none;
-   pointer-events: auto;
-   position: absolute;
-   width: 37rem
+   font-size: 2rem;
+   height: 100%;
+   justify-content: center;
+   overflow: hidden;
+   position: relative;
+   width: 100%
```

#### 1310. `bundles/bloxd.io/main.css` (Changed code · before: `L17065-L17066` → after: `L18789-L18795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18789-L18795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18789-L18795) · [Before (L17065-L17066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17065-L17066)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardNotch {
-   border: .65rem solid transparent;
+ .GameThumbnailPlaceholderContainer .GameThumbnailPlaceholderInner:after {
+   animation: loadingShimmer 1.8s ease-in-out infinite;
+   background-image: linear-gradient(100deg, transparent 35%, hsla(0, 0%, 100%, .07) 50%, transparent 65%);
+   content: "";
+   height: 100%;
+   left: 0;
+   pointer-events: none;
```

#### 1311. `bundles/bloxd.io/main.css` (Changed code · before: `L17068` → after: `L18797-L18798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18797-L18798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18797-L18798) · [Before (L17068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17068)

```diff
-   z-index: 1
+   top: 0;
+   width: 300%
```

#### 1312. `bundles/bloxd.io/main.css` (Changed code · before: `L17071-L17075` → after: `L18801-L18803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18801-L18803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18801-L18803) · [Before (L17071-L17075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17071-L17075)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardNotch.Notch-right {
-   border-right-color: #394980;
-   filter: drop-shadow(-1px 0 0 #0f0f0f);
-   left: -1.3rem;
-   transform: translateY(-50%)
+ .GameThumbnailPlaceholderContainer .GameThumbnailPlaceholderInner[data-off-screen]:after,
+ html[data-app-covered] .WholeAppWrapper .GameThumbnailPlaceholderContainer .GameThumbnailPlaceholderInner:after {
+   animation-play-state: paused
```

#### 1313. `bundles/bloxd.io/main.css` (Changed code · before: `L17078-L17083` → after: `L18806-L18811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18806-L18811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18806-L18811) · [Before (L17078-L17083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17078-L17083)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardNotch.Notch-left {
-   border-left-color: #303a59;
-   filter: drop-shadow(1px 0 0 #0f0f0f);
-   right: -1.3rem;
-   transform: translateY(-50%)
- }
+ @media(prefers-reduced-motion:reduce) {
+   .GameThumbnailPlaceholderContainer .GameThumbnailPlaceholderInner {
+     background-image: linear-gradient(100deg, transparent 35%, hsla(0, 0%, 100%, .07) 50%, transparent 65%);
+     background-repeat: no-repeat;
+     background-size: 300% 100%
+   }
```

#### 1314. `bundles/bloxd.io/main.css` (Changed code · before: `L17085-L17089` → after: `L18813-L18815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18813-L18815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18813-L18815) · [Before (L17085-L17089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17085-L17089)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardNotch.Notch-below {
-   border-bottom-color: #394980;
-   filter: drop-shadow(0 -1px 0 #0f0f0f);
-   top: -1.3rem;
-   transform: translateX(-50%)
+   .GameThumbnailPlaceholderContainer .GameThumbnailPlaceholderInner:after {
+     display: none
+   }
```

#### 1315. `bundles/bloxd.io/main.css` (Changed code · before: `L17092-L17093` → after: `L18818-L18819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18818-L18819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18818-L18819) · [Before (L17092-L17093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17092-L17093)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardNotch.Notch-below.NotchOverModel {
-   border-bottom-color: #303a59
+ .GameThumbnailPlaceholderContainer .GameThumbnailPlaceholderInner {
+   border: none
```

#### 1316. `bundles/bloxd.io/main.css` (Changed code · before: `L17096-L17100` → after: `L18822-L18828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18822-L18828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18822-L18828) · [Before (L17096-L17100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17096-L17100)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardNotch.Notch-above {
-   border-top-color: #394980;
-   bottom: -1.3rem;
-   filter: drop-shadow(0 1px 0 #0f0f0f);
-   transform: translateX(-50%)
+ .GameCardContainer {
+   box-sizing: border-box;
+   isolation: isolate;
+   opacity: 1;
+   padding: .35rem;
+   position: relative;
+   transition: filter .3s
```

#### 1317. `bundles/bloxd.io/main.css` (Changed code · before: `L17103-L17104` → after: `L18831-L18832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18831-L18832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18831-L18832) · [Before (L17103-L17104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17103-L17104)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardNotch.Notch-above.NotchOverModel {
-   border-top-color: #303a59
+ .GameCardContainer.DisabledGameCardContainer {
+   filter: brightness(50%)
```

#### 1318. `bundles/bloxd.io/main.css` (Changed code · before: `L17107-L17112` → after: `L18835-L18836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18835-L18836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18835-L18836) · [Before (L17107-L17112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17107-L17112)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardGrabber {
-   cursor: grab;
-   display: flex;
-   justify-content: center;
-   padding: .5rem 0;
-   touch-action: none
+ .GameCardContainer.DisabledGameCardContainer .AvailableGame {
+   cursor: default
```

#### 1319. `bundles/bloxd.io/main.css` (Changed code · before: `L17115-L17118` → after: `L18839-L18842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18839-L18842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18839-L18842) · [Before (L17115-L17118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17115-L17118)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardGrabber .ProfileCardGrabberBar {
-   background-color: hsla(0, 0%, 100%, .35);
-   height: .3rem;
-   width: 3rem
+ @media(hover:hover) {
+   .GameCardContainer.DisabledGameCardContainer .AvailableGame:hover {
+     transform: none
+   }
```

#### 1320. `bundles/bloxd.io/main.css` (Changed code · before: `L17121-L17129` → after: `L18845-L18846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18845-L18846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18845-L18846) · [Before (L17121-L17129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17121-L17129)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardConfirmOverlay {
-   align-items: center;
-   background-color: rgba(26, 31, 46, .6);
-   display: flex;
-   inset: 0;
-   justify-content: center;
-   padding: 1rem;
-   position: absolute;
-   z-index: 2
+ .GameCardContainer.DisabledGameCardContainer .AvailableGame.pad-focused {
+   transform: none
```

#### 1321. `bundles/bloxd.io/main.css` (Changed code · before: `L17132-L17140` → after: `L18849-L18852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18849-L18852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18849-L18852) · [Before (L17132-L17140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17132-L17140)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardConfirmOverlay .ProfileCardConfirm {
-   background-color: #394980;
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   display: flex;
-   flex-direction: column;
-   gap: .7rem;
-   max-width: 20rem;
-   padding: 1rem
+ @media(hover:none) {
+   .GameCardContainer.DisabledGameCardContainer .AvailableGame:active {
+     transform: none
+   }
```

#### 1322. `bundles/bloxd.io/main.css` (Changed code · before: `L17143-L17145` → after: `L18855-L18857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18855-L18857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18855-L18857) · [Before (L17143-L17145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17143-L17145)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardConfirmOverlay .ProfileCardConfirm .ProfileCardConfirmText {
-   font-size: .95rem;
-   text-align: center
+ .GameCardContainer.UpdateCountdown .AvailableGame {
+   border: 2px solid transparent;
+   border-image: linear-gradient(90deg, #07940e, #1dd06d 80%) 1
```

#### 1323. `bundles/bloxd.io/main.css` (Changed code · before: `L17148-L17150` → after: `L18860-L18863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18860-L18863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18860-L18863) · [Before (L17148-L17150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17148-L17150)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardConfirmOverlay .ProfileCardConfirm .ProfileCardConfirmButtons {
-   display: flex;
-   gap: .5rem
+ .GameCardContainer.ReleaseCountdown {
+   filter: grayscale(100%) brightness(80%);
+   pointer-events: none;
+   width: 100%
```

#### 1324. `bundles/bloxd.io/main.css` (Changed code · before: `L17153-L17154` → after: `L18866-L18867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18866-L18867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18866-L18867) · [Before (L17153-L17154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17153-L17154)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardConfirmOverlay .ProfileCardConfirm .ProfileCardConfirmButtons>* {
-   flex: 1 1
+ .GameCardContainer.ReleaseCountdown .AvailableGame {
+   container-type: normal
```

#### 1325. `bundles/bloxd.io/main.css` (Changed code · before: `L17157-L17161` → after: `L18870-L18880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18870-L18880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18870-L18880) · [Before (L17157-L17161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17157-L17161)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardModelPanel {
-   background-color: #303a59;
-   flex-shrink: 0;
-   min-height: 18rem;
-   overflow: hidden;
+ .GameCardContainer .AvailableGame {
+   container-type: size;
+   background-color: #394980;
+   background-position: 50%;
+   background-size: cover;
+   border: 0 solid transparent;
+   border-radius: 0;
+   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
+   box-sizing: border-box;
+   cursor: pointer;
+   height: 100%;
```

#### 1326. `bundles/bloxd.io/main.css` (Changed code · before: `L17163-L17178` → after: `L18882-L18883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18882-L18883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18882-L18883) · [Before (L17163-L17178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17163-L17178)

```diff
-   width: 13rem
- }
- 
- .ProfileCardHost .ProfileCard .ProfileCardModelPanel .ProfileCardEffect,
- .ProfileCardHost .ProfileCard .ProfileCardModelPanel .ProfileCardModel {
-   inset: 0;
-   position: absolute
- }
- 
- .ProfileCardHost .ProfileCard .ProfileCardModelPanel .ProfileCardModel .ProfileCardModelFallback,
- .ProfileCardHost .ProfileCard .ProfileCardModelPanel .ProfileCardModel .ProfileCardModelLoading {
-   align-items: center;
-   display: flex;
-   inset: 0;
-   justify-content: center;
-   position: absolute
+   transition: transform .2s, margin .2s, border-width .2s, border-color .2s;
+   width: 100%
```

#### 1327. `bundles/bloxd.io/main.css` (Changed code · before: `L17181-L17183` → after: `L18886-L18889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18886-L18889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18886-L18889) · [Before (L17181-L17183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17181-L17183)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardModelPanel .ProfileCardModel .ProfileCardModelFallback .ProfilePicture {
-   height: 7rem;
-   width: 7rem
+ @media(hover:hover) {
+   .GameCardContainer .AvailableGame:hover {
+     transform: scale(1.03)
+   }
```

#### 1328. `bundles/bloxd.io/main.css` (Changed code · before: `L17186-L17187` → after: `L18892-L18893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18892-L18893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18892-L18893) · [Before (L17186-L17187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17186-L17187)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardModelPanel .ProfileCardModel.Undressed .CharCustomisationPreview {
-   visibility: hidden
+ .GameCardContainer .AvailableGame.pad-focused {
+   transform: scale(1.03)
```

#### 1329. `bundles/bloxd.io/main.css` (Changed code · before: `L17190-L17192` → after: `L18896-L18899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18896-L18899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18896-L18899) · [Before (L17190-L17192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17190-L17192)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardModelPanel .ProfileCardModel .CharCustomisationPreview {
-   height: 100%;
-   width: 100%
+ @media(hover:none) {
+   .GameCardContainer .AvailableGame:active {
+     transform: scale(1.03)
+   }
```

#### 1330. `bundles/bloxd.io/main.css` (Changed code · before: `L17195-L17198` → after: `L18902-L18904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18902-L18904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18902-L18904) · [Before (L17195-L17198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17195-L17198)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardModelPanel .ProfileCardModel .CharCustomisationPreview .CharCustomisationPreviewCanvas {
-   height: 100%;
-   outline: none;
-   width: 100%
+ .GameCardContainer .AvailableGame.Selected {
+   border-color: #ffb914;
+   border-width: 3px
```

#### 1331. `bundles/bloxd.io/main.css` (Changed code · before: `L17201` → after: `L18907-L18908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18907-L18908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18907-L18908) · [Before (L17201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17201)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardInfo {
+ .GameCardContainer .AvailableGame .AvailableGameImageOverlay {
+   align-items: center;
```

#### 1332. `bundles/bloxd.io/main.css` (Changed code · before: `L17203-L17208` → after: `L18910-L18918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18910-L18918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18910-L18918) · [Before (L17203-L17208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17203-L17208)

```diff
-   flex: 1 1;
-   flex-direction: column;
-   min-width: 0;
-   overflow-y: auto;
-   scrollbar-color: #3c4b68 #394980;
-   scrollbar-width: thin
+   font-size: 2rem;
+   height: 100%;
+   justify-content: center;
+   left: 0;
+   pointer-events: none;
+   position: absolute;
+   top: 0;
+   width: 100%;
+   z-index: 1
```

#### 1333. `bundles/bloxd.io/main.css` (Changed code · before: `L17211-L17213` → after: `L18921-L18922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18921-L18922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18921-L18922) · [Before (L17211-L17213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17211-L17213)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardInfo::-webkit-scrollbar {
-   height: 6px;
-   width: 6px
+ .GameCardContainer .AvailableGame .AvailableGameImageOverlay .LogoLoaderOuter {
+   border-color: #a4a4a4 #f2f2f2 #f2f2f2
```

#### 1334. `bundles/bloxd.io/main.css` (Changed code · before: `L17216-L17217` → after: `L18925-L18927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18925-L18927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18925-L18927) · [Before (L17216-L17217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17216-L17217)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardInfo::-webkit-scrollbar-track {
-   background-color: #394980
+ .GameCardContainer .AvailableGame .AvailableGameImageOverlay.AvailableGameImageError {
+   color: #cfcfcf;
+   opacity: .4
```

#### 1335. `bundles/bloxd.io/main.css` (Changed code · before: `L17220-L17222` → after: `L18930-L18940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18930-L18940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18930-L18940) · [Before (L17220-L17222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17220-L17222)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardInfo::-webkit-scrollbar-thumb {
-   background-color: #3c4b68;
-   border-radius: 0
+ .GameCardContainer .AvailableGame .AvailableGameVideo {
+   border-radius: 0;
+   height: 100%;
+   left: 0;
+   object-fit: cover;
+   opacity: 0;
+   pointer-events: none;
+   position: absolute;
+   top: 0;
+   transition: opacity .2s;
+   width: 100%
```

#### 1336. `bundles/bloxd.io/main.css` (Changed code · before: `L17225-L17231` → after: `L18943-L18944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18943-L18944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18943-L18944) · [Before (L17225-L17231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17225-L17231)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardHead {
-   background: linear-gradient(180deg, rgba(0, 0, 0, .18), transparent);
-   display: flex;
-   flex-direction: column;
-   gap: .35rem;
-   padding: .9rem .9rem .5rem;
-   position: relative
+ .GameCardContainer .AvailableGame .AvailableGameVideo.AvailableGameVideoPlaying {
+   opacity: 1
```

#### 1337. `bundles/bloxd.io/main.css` (Changed code · before: `L17234-L17238` → after: `L18947-L18956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18947-L18956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18947-L18956) · [Before (L17234-L17238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17234-L17238)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardHead .ProfileCardName {
-   font-size: 1.35rem;
-   overflow-x: hidden;
-   text-overflow: ellipsis;
-   white-space: nowrap
+ .GameCardContainer .AvailableGame .AvailableGameChipList {
+   align-items: stretch;
+   display: flex;
+   gap: .4rem;
+   justify-content: center;
+   pointer-events: none;
+   position: absolute;
+   right: 0;
+   top: 0;
+   z-index: 2
```

#### 1338. `bundles/bloxd.io/main.css` (Changed code · before: `L17241` → after: `L18959-L18960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18959-L18960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18959-L18960) · [Before (L17241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17241)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardHead .ProfileCardStatusRow {
+ .GameCardContainer .AvailableGame .AvailableGameChipList .AvailableGameCCU,
+ .GameCardContainer .AvailableGame .AvailableGameChipList .AvailableGameChip {
```

#### 1339. `bundles/bloxd.io/main.css` (Changed code · before: `L17244-L17245` → after: `L18966-L18972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18966-L18972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18966-L18972) · [Before (L17244-L17245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17244-L17245)

```diff
-   flex-wrap: wrap;
-   gap: .5rem
+   flex-shrink: 0;
+   font-size: 1rem;
+   gap: .3rem;
+   height: 1.7rem;
+   justify-content: center;
+   min-width: 2rem;
+   padding: 0 .4rem
```

#### 1340. `bundles/bloxd.io/main.css` (Changed code · before: `L17248` → after: `L18975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18975) · [Before (L17248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17248)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardHead .ProfileCardStatusRow .ProfileCardStatus {
+ .GameCardContainer .AvailableGame .AvailableGameChipList .AvailableGameCCUInner {
```

#### 1341. `bundles/bloxd.io/main.css` (Changed code · before: `L17252-L17254` → after: `L18978-L18979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18978-L18979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18978-L18979) · [Before (L17252-L17254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17252-L17254)

```diff
-   font-size: .85rem;
-   gap: .4em;
-   min-width: 0
+   gap: .3rem;
+   justify-content: center
```

#### 1342. `bundles/bloxd.io/main.css` (Changed code · before: `L17257-L17262` → after: `L18982-L18983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18982-L18983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18982-L18983) · [Before (L17257-L17262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17257-L17262)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardHead .ProfileCardStatusRow .ProfileCardStatus .ProfileCardStatusDot {
-   background-color: #838383;
-   border: .15rem solid rgba(0, 0, 0, .4);
-   flex-shrink: 0;
-   height: .65rem;
-   width: .65rem
+ .GameCardContainer .AvailableGame .AvailableGameChipList .AvailableGamePublishedChip {
+   color: #ffb914
```

#### 1343. `bundles/bloxd.io/main.css` (Changed code · before: `L17265-L17266` → after: `L18986-L18988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18986-L18988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18986-L18988) · [Before (L17265-L17266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17265-L17266)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardHead .ProfileCardStatusRow .ProfileCardStatus.IsHomeScreen {
-   color: #4f94f1
+ .GameCardContainer .AvailableGame .AvailableGameChipList .LikeButton {
+   font-size: 1rem;
+   pointer-events: auto
```

#### 1344. `bundles/bloxd.io/main.css` (Changed code · before: `L17269-L17270` → after: `L18991-L18996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18991-L18996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18991-L18996) · [Before (L17269-L17270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17269-L17270)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardHead .ProfileCardStatusRow .ProfileCardStatus.IsHomeScreen .ProfileCardStatusDot {
-   background-color: #4f94f1
+ .GameCardContainer .AvailableGame .AvailableGameInner {
+   border-radius: inherit;
+   display: block;
+   height: 100%;
+   position: relative;
+   width: 100%
```

#### 1345. `bundles/bloxd.io/main.css` (Changed code · before: `L17273-L17275` → after: `L18999-L19002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18999-L19002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L18999-L19002) · [Before (L17273-L17275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17273-L17275)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardHead .ProfileCardStatusRow .ProfileCardStatus.IsInMatch .ProfileCardStatusDot,
- .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardHead .ProfileCardStatusRow .ProfileCardStatus.IsPlaying .ProfileCardStatusDot {
-   background-color: #1dd06d
+ .GameCardContainer .AvailableGame .AvailableGameInner[data-pressing] {
+   background-color: rgba(34, 40, 59, .35);
+   box-shadow: inset 0 0 0 3px #ffb914;
+   transition: none
```

#### 1346. `bundles/bloxd.io/main.css` (Changed code · before: `L17278-L17279` → after: `L19005-L19015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19005-L19015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19005-L19015) · [Before (L17278-L17279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17278-L17279)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardHead .ProfileCardStatusRow .ProfileCardStatus.IsPlaying {
-   color: #1dd06d
+ .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameLoadingOverlay {
+   align-items: center;
+   background-color: rgba(0, 0, 0, .75);
+   bottom: 0;
+   display: flex;
+   justify-content: center;
+   left: 0;
+   position: absolute;
+   right: 0;
+   top: 0;
+   z-index: 3
```

#### 1347. `bundles/bloxd.io/main.css` (Changed code · before: `L17282-L17289` → after: `L19018-L19028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19018-L19028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19018-L19028) · [Before (L17282-L17289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17282-L17289)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardHead .ProfileCardStatusRow .ProfileCardChip {
-   align-items: center;
-   background-color: rgba(0, 0, 0, .35);
-   border: 1px solid hsla(0, 0%, 100%, .15);
-   display: inline-flex;
-   font-size: .72rem;
-   gap: .3em;
-   padding: .15em .45em
+ .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameTextWrapper {
+   align-items: flex-start;
+   bottom: 0;
+   color: #fff;
+   display: flex;
+   flex-direction: column;
+   font-size: 1rem;
+   left: 0;
+   position: absolute;
+   width: 100%;
+   z-index: 1
```

#### 1348. `bundles/bloxd.io/main.css` (Changed code · before: `L17292-L17293` → after: `L19031-L19034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19031-L19034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19031-L19034) · [Before (L17292-L17293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17292-L17293)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardHead .ProfileCardStatusRow .ProfileCardChip.PartyChip {
-   color: #fcd373
+ @media(hover:hover)and (-webkit-max-device-pixel-ratio:1.489795918367347), (hover:hover)and (max-resolution:1.49dppx) {
+   .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameTextWrapper {
+     transform: translateZ(0)
+   }
```

#### 1349. `bundles/bloxd.io/main.css` (Changed code · before: `L17296-L17300` → after: `L19037-L19044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19037-L19044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19037-L19044) · [Before (L17296-L17300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17296-L17300)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardStats {
-   display: flex;
-   flex-wrap: wrap;
-   gap: .4rem;
-   padding: 0 .9rem
+ .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameTextWrapper .AvailableGameEyebrow {
+   color: #a8e08a;
+   font-size: .65rem;
+   font-weight: 800;
+   letter-spacing: .08em;
+   line-height: 1.4;
+   padding: 0 .5rem;
+   text-transform: uppercase
```

#### 1350. `bundles/bloxd.io/main.css` (Changed code · before: `L17303-L17310` → after: `L19047-L19049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19047-L19049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19047-L19049) · [Before (L17303-L17310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17303-L17310)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardStats .ProfileCardStat {
-   align-items: center;
-   background-color: rgba(0, 0, 0, .15);
-   display: flex;
-   flex: 1 1;
-   gap: .4rem;
-   min-width: 0;
-   padding: .3rem .5rem
+ .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameTextWrapper .AvailableGameEyebrow:lang(ar),
+ .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameTextWrapper .AvailableGameEyebrow:lang(hi) {
+   letter-spacing: normal
```

#### 1351. `bundles/bloxd.io/main.css` (Changed code · before: `L17313-L17315` → after: `L19052-L19056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19052-L19056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19052-L19056) · [Before (L17313-L17315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17313-L17315)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardStats .ProfileCardStat .ProfileCardStatIcon {
-   color: #a4a4a4;
-   flex-shrink: 0
+ .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameTextWrapper .AvailableGameEyebrow {
+   background-color: rgba(57, 73, 128, .5);
+   transition: -webkit-backdrop-filter 0s .2s;
+   transition: backdrop-filter 0s .2s;
+   transition: backdrop-filter 0s .2s, -webkit-backdrop-filter 0s .2s
```

#### 1352. `bundles/bloxd.io/main.css` (Changed code · before: `L17318-L17319` → after: `L19059-L19073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19059-L19073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19059-L19073) · [Before (L17318-L17319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17318-L17319)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardStats .ProfileCardStat .ProfileCardStatText {
-   min-width: 0
+ .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameTextWrapper .AvailableGameText {
+   -webkit-backdrop-filter: none;
+   backdrop-filter: none;
+   background-color: transparent;
+   border-radius: 0;
+   box-sizing: border-box;
+   font-size: 1rem;
+   isolation: isolate;
+   max-width: 100%;
+   overflow: hidden;
+   padding: .1rem .5rem;
+   position: relative;
+   transition: -webkit-backdrop-filter 0s .2s;
+   transition: backdrop-filter 0s .2s;
+   transition: backdrop-filter 0s .2s, -webkit-backdrop-filter 0s .2s
```

#### 1353. `bundles/bloxd.io/main.css` (Changed code · before: `L17322-L17325` → after: `L19076-L19080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19076-L19080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19076-L19080) · [Before (L17322-L17325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17322-L17325)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardStats .ProfileCardStat .ProfileCardStatText .ProfileCardStatLabel {
-   color: #a4a4a4;
-   font-size: .62rem;
-   text-transform: uppercase
+ .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameTextWrapper .AvailableGameText:after,
+ .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameTextWrapper .AvailableGameText:before {
+   content: "";
+   position: absolute;
+   z-index: -1
```

#### 1354. `bundles/bloxd.io/main.css` (Changed code · before: `L17328-L17332` → after: `L19083-L19092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19083-L19092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19083-L19092) · [Before (L17328-L17332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17328-L17332)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardStats .ProfileCardStat .ProfileCardStatText .ProfileCardStatValue {
-   font-size: .85rem;
-   overflow-x: hidden;
-   text-overflow: ellipsis;
-   white-space: nowrap
+ .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameTextWrapper .AvailableGameText:before {
+   background-image: var(--available-game-art, none);
+   background-position: 50%;
+   background-size: cover;
+   bottom: 0;
+   filter: blur(.1rem);
+   height: 100cqh;
+   left: 0;
+   transition: visibility 0s .2s;
+   width: 100cqw
```

#### 1355. `bundles/bloxd.io/main.css` (Changed code · before: `L17335-L17341` → after: `L19095-L19100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19095-L19100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19095-L19100) · [Before (L17335-L17341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17335-L17341)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardStats .ProfileCardShimmer {
-   animation: ProfileCardShimmer 1.2s linear infinite;
-   background: linear-gradient(90deg, hsla(0, 0%, 100%, .08), hsla(0, 0%, 100%, .18), hsla(0, 0%, 100%, .08));
-   background-size: 200% 100%;
-   height: .8rem;
-   margin-top: .15rem;
-   width: 3.5rem
+ .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameTextWrapper .AvailableGameText:after {
+   background-color: rgba(57, 73, 128, .5);
+   height: 100%;
+   left: 0;
+   top: 0;
+   width: 100%
```

#### 1356. `bundles/bloxd.io/main.css` (Changed code · before: `L17344-L17348` → after: `L19103-L19108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19103-L19108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19103-L19108) · [Before (L17344-L17348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17344-L17348)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardActions {
-   display: flex;
-   flex-direction: column;
-   gap: .5rem;
-   padding: .9rem .9rem .6rem
+ .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameTextWrapper .AvailableGameText:not(:last-child),
+ .TexturePackStylesThumbnails .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameTextWrapper .AvailableGameText {
+   -webkit-backdrop-filter: blur(.1rem);
+   backdrop-filter: blur(.1rem);
+   background-color: rgba(57, 73, 128, .5);
+   transition: none
```

#### 1357. `bundles/bloxd.io/main.css` (Changed code · before: `L17351-L17354` → after: `L19111-L19115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19111-L19115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19111-L19115) · [Before (L17351-L17354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17351-L17354)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardActions .ProfileCardPrimaryActions {
-   display: flex;
-   flex-direction: column;
-   gap: .5rem
+ .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameTextWrapper .AvailableGameText:not(:last-child):after,
+ .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameTextWrapper .AvailableGameText:not(:last-child):before,
+ .TexturePackStylesThumbnails .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameTextWrapper .AvailableGameText:after,
+ .TexturePackStylesThumbnails .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameTextWrapper .AvailableGameText:before {
+   display: none
```

#### 1358. `bundles/bloxd.io/main.css` (Changed code · before: `L17357-L17358` → after: `L19118-L19129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19118-L19129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19118-L19129) · [Before (L17357-L17358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17357-L17358)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardActions .ProfileCardPrimaryActions .ProfileCardJoin {
-   display: flex
+ @supports not (width:1cqw) {
+   .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameTextWrapper .AvailableGameText {
+     -webkit-backdrop-filter: blur(.1rem);
+     backdrop-filter: blur(.1rem);
+     background-color: rgba(57, 73, 128, .5);
+     transition: none
+   }
+ 
+   .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameTextWrapper .AvailableGameText:after,
+   .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameTextWrapper .AvailableGameText:before {
+     display: none
+   }
```

#### 1359. `bundles/bloxd.io/main.css` (Changed code · before: `L17361-L17362` → after: `L19132-L19134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19132-L19134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19132-L19134) · [Before (L17361-L17362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17361-L17362)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardActions .ProfileCardPrimaryActions .ProfileCardJoin>* {
-   flex: 1 1
+ .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameTextWrapper .AvailableGameText .AvailableGameSubText,
+ .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameTextWrapper .AvailableGameText .fa-external-link {
+   color: #cfcfcf
```

#### 1360. `bundles/bloxd.io/main.css` (Changed code · before: `L17365-L17369` → after: `L19137-L19140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19137-L19140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19137-L19140) · [Before (L17365-L17369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17365-L17369)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardActions .ProfileCardPrimaryActions .JoinFriendButton,
- .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardActions .ProfileCardPrimaryActions .ProfileCardPrimaryButton {
-   box-shadow: none;
-   font-size: 1.05rem;
-   min-height: 2.6rem;
+ .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameTextWrapper .UpdateCountdownText {
+   background: linear-gradient(125deg, #07940e, #1dd06d);
+   font-size: .75rem;
+   overflow: hidden;
```

#### 1361. `bundles/bloxd.io/main.css` (Changed code · before: `L17373-L17377` → after: `L19144-L19145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19144-L19145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19144-L19145) · [Before (L17373-L17377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17373-L17377)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardActions .ProfileCardPrimaryActions .ProfileCardGiftButton {
-   --buttonNormalColour: #f38ab6;
-   --buttonHoverColour: #c16088;
-   --buttonTopColour: #f38ab6;
-   --buttonBottomColour: #b64e6a
+ .GameCardContainer .AvailableGame .AvailableGameInner .AvailableGameTextWrapper .UpdateCountdownText .CountdownTime {
+   width: 6.7rem
```

#### 1362. `bundles/bloxd.io/main.css` (Changed code · before: `L17380` → after: `L19148-L19149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19148-L19149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19148-L19149) · [Before (L17380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17380)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardActions .ProfileCardSecondaryRow {
+ .GameCardContainer .AvailableGame .AvailableGameInner .ReleaseCountdownText {
+   align-items: center;
```

#### 1363. `bundles/bloxd.io/main.css` (Changed code · before: `L17382-L17383` → after: `L19151-L19156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19151-L19156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19151-L19156) · [Before (L17382-L17383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17382-L17383)

```diff
-   flex-wrap: wrap;
-   gap: .4rem
+   flex-direction: column;
+   font-size: 1rem;
+   height: 100%;
+   justify-content: flex-end;
+   overflow: hidden;
+   width: 100%
```

#### 1364. `bundles/bloxd.io/main.css` (Changed code · before: `L17386-L17388` → after: `L19159-L19160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19159-L19160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19159-L19160) · [Before (L17386-L17388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17386-L17388)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardActions .ProfileCardSecondaryRow>* {
-   flex: 1 1;
-   white-space: nowrap
+ .GameCardContainer .AvailableGame .AvailableGameInner .CountdownConfetti {
+   font-size: 4rem
```

#### 1365. `bundles/bloxd.io/main.css` (Changed code · before: `L17391-L17396` → after: `L19163-L19167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19163-L19167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19163-L19167) · [Before (L17391-L17396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17391-L17396)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardActions .ProfileCardModeration {
-   border-top: 1px solid hsla(0, 0%, 95%, .1);
-   display: flex;
-   flex-wrap: wrap;
-   gap: .4rem;
-   padding-top: .5rem
+ .GameCardContainer .AvailableGame .AvailableGameVideoPlaying~.AvailableGameInner .AvailableGameTextWrapper .AvailableGameEyebrow,
+ .GameCardContainer .AvailableGame .AvailableGameVideoPlaying~.AvailableGameInner .AvailableGameTextWrapper .AvailableGameText {
+   -webkit-backdrop-filter: blur(.1rem);
+   backdrop-filter: blur(.1rem);
+   transition: none
```

#### 1366. `bundles/bloxd.io/main.css` (Changed code · before: `L17399-L17401` → after: `L19170-L19172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19170-L19172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19170-L19172) · [Before (L17399-L17401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17399-L17401)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardActions .ProfileCardModeration>* {
-   flex: 1 1;
-   white-space: nowrap
+ .GameCardContainer .AvailableGame .AvailableGameVideoPlaying~.AvailableGameInner .AvailableGameTextWrapper .AvailableGameText:before {
+   transition: none;
+   visibility: hidden
```

#### 1367. `bundles/bloxd.io/main.css` (Changed code · before: `L17404-L17407` → after: `L19175-L19179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19175-L19179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19175-L19179) · [Before (L17404-L17407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17404-L17407)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardGames {
-   background-color: rgba(0, 0, 0, .15);
-   margin: .4rem .9rem 0;
-   padding: .3rem .5rem .5rem
+ .GameCardContainer .AvailableGame .AvailableGameImageError~.AvailableGameInner .AvailableGameTextWrapper .AvailableGameText {
+   -webkit-backdrop-filter: blur(.1rem);
+   backdrop-filter: blur(.1rem);
+   background-color: rgba(57, 73, 128, .5);
+   transition: none
```

#### 1368. `bundles/bloxd.io/main.css` (Changed code · before: `L17410-L17414` → after: `L19182-L19184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19182-L19184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19182-L19184) · [Before (L17410-L17414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17410-L17414)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardGames .ProfileCardGamesTitle {
-   color: #a4a4a4;
-   font-size: .62rem;
-   margin-bottom: .3rem;
-   text-transform: uppercase
+ .GameCardContainer .AvailableGame .AvailableGameImageError~.AvailableGameInner .AvailableGameTextWrapper .AvailableGameText:after,
+ .GameCardContainer .AvailableGame .AvailableGameImageError~.AvailableGameInner .AvailableGameTextWrapper .AvailableGameText:before {
+   display: none
```

#### 1369. `bundles/bloxd.io/main.css` (Changed code · before: `L17417-L17422` → after: `L19187-L19188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19187-L19188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19187-L19188) · [Before (L17417-L17422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17417-L17422)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardGames .ProfileCardGamesGrid {
-   grid-gap: .4rem;
-   display: grid;
-   font-size: .75rem;
-   gap: .4rem;
-   grid-template-columns: repeat(2, 1fr)
+ .GameCardContainer .AvailableGame .ProgressiveImagePlaceholderFadeOut~.AvailableGameInner .AvailableGameTextWrapper .AvailableGameText:before {
+   background-image: none
```

#### 1370. `bundles/bloxd.io/main.css` (Changed code · before: `L17425-L17433` → after: `L19191-L19194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19191-L19194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19191-L19194) · [Before (L17425-L17433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17425-L17433)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardFooter {
-   align-items: center;
-   display: flex;
-   flex-wrap: wrap;
-   gap: .3rem .8rem;
-   justify-content: space-between;
-   margin-top: auto;
-   padding: .4rem .9rem .6rem
- }
+ @supports not (aspect-ratio:1/1) {
+   .GameCardContainer {
+     display: flex
+   }
```

#### 1371. `bundles/bloxd.io/main.css` (Changed code · before: `L17435-L17443` → after: `L19196-L19200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19196-L19200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19196-L19200) · [Before (L17435-L17443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17435-L17443)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardFooter .ProfileCardTextAction {
-   align-items: center;
-   color: #a4a4a4;
-   cursor: pointer;
-   display: inline-flex;
-   font-size: .75rem;
-   gap: .3em;
-   text-decoration: none
- }
+   .GameCardContainer:before {
+     content: "";
+     flex: 0 0;
+     padding-top: calc(100%*var(--card-height-per-width, 1) + (var(--card-height-per-width, 1) - 1)*2*.35rem)
+   }
```

#### 1372. `bundles/bloxd.io/main.css` (Changed code · before: `L17445-L17450` → after: `L19202-L19205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19202-L19205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19202-L19205) · [Before (L17445-L17450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17445-L17450)

```diff
- @media(pointer:coarse) {
-   .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardFooter .ProfileCardTextAction {
-     box-sizing: border-box;
-     font-size: inherit;
-     min-height: 44px;
-     min-width: 44px
+   .GameCardContainer>.AvailableGame {
+     flex: 1 1 auto;
+     height: auto;
+     min-width: 0
```

#### 1373. `bundles/bloxd.io/main.css` (Changed code · before: `L17454-L17456` → after: `L19208-L19209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19208-L19209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19208-L19209) · [Before (L17454-L17456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17454-L17456)

```diff
- @media(hover:hover) {
-   .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardFooter .ProfileCardRemoveFriend:hover {
-     color: #ff8a80
+   .GameThumbnailPlaceholderContainer {
+     display: flex
```

#### 1374. `bundles/bloxd.io/main.css` (Changed code · before: `L17460-L17462` → after: `L19212-L19216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19212-L19216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19212-L19216) · [Before (L17460-L17462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17460-L17462)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardFooter .ProfileCardRemoveFriend.pad-focused {
-   color: #ff8a80
- }
+   .GameThumbnailPlaceholderContainer:before {
+     content: "";
+     flex: 0 0;
+     padding-top: calc(100%*var(--card-height-per-width, 1) + (var(--card-height-per-width, 1) - 1)*2*.35rem)
+   }
```

#### 1375. `bundles/bloxd.io/main.css` (Changed code · before: `L17464-L17466` → after: `L19218-L19221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19218-L19221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19218-L19221) · [Before (L17464-L17466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17464-L17466)

```diff
- @media(hover:none) {
-   .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardFooter .ProfileCardRemoveFriend:active {
-     color: #ff8a80
+   .GameThumbnailPlaceholderContainer>.GameThumbnailPlaceholderInner {
+     flex: 1 1 auto;
+     height: auto;
+     min-width: 0
```

#### 1376. `bundles/bloxd.io/main.css` (Changed code · before: `L17470-L17471` → after: `L19225-L19231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19225-L19231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19225-L19231) · [Before (L17470-L17471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17470-L17471)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardFooter .ProfileCardViewProfile {
-   margin-left: auto
+ .GameBadgeLiveDot {
+   animation: GameBadgeLivePulse 1.6s ease-in-out infinite;
+   background-color: #fff;
+   flex-shrink: 0;
+   height: .45em;
+   margin-right: .35em;
+   width: .45em
```

#### 1377. `bundles/bloxd.io/main.css` (Changed code · before: `L17474-L17476` → after: `L19234-L19238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19234-L19238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19234-L19238) · [Before (L17474-L17476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17474-L17476)

```diff
- @media(hover:hover) {
-   .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardFooter .ProfileCardViewProfile:hover {
-     color: #f2f2f2
+ @keyframes GameBadgeLivePulse {
+ 
+   0%,
+   to {
+     opacity: 1
```

#### 1378. `bundles/bloxd.io/main.css` (Changed code · before: `L17480-L17481` → after: `L19241-L19243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19241-L19243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19241-L19243) · [Before (L17480-L17481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17480-L17481)

```diff
- .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardFooter .ProfileCardViewProfile.pad-focused {
-   color: #f2f2f2
+   50% {
+     opacity: .25
+   }
```

#### 1379. `bundles/bloxd.io/main.css` (Changed code · before: `L17484-L17487` → after: `L19246-L19247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19246-L19247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19246-L19247) · [Before (L17484-L17487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17484-L17487)

```diff
- @media(hover:none) {
-   .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardFooter .ProfileCardViewProfile:active {
-     color: #f2f2f2
-   }
+ .ProgressiveImageHost {
+   isolation: isolate
```

#### 1380. `bundles/bloxd.io/main.css` (Changed code · before: `L17490-L17495` → after: `L19250-L19255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19250-L19255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19250-L19255) · [Before (L17490-L17495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17490-L17495)

```diff
- .ProfileCardHost.Sheet .ProfileCard {
-   animation: ProfileCardSheetIn .15s ease-out;
-   border-bottom: none;
-   bottom: 0;
-   flex-direction: column;
-   height: 40rem;
+ .ProgressiveImagePlaceholder {
+   background-color: inherit;
+   background-position: inherit;
+   background-size: cover;
+   border-radius: inherit;
+   height: 100%;
```

#### 1381. `bundles/bloxd.io/main.css` (Changed code · before: `L17497-L17502` → after: `L19257-L19261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19257-L19261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19257-L19261) · [Before (L17497-L17502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17497-L17502)

```diff
-   max-height: 90vh;
-   max-width: none;
-   padding-bottom: env(safe-area-inset-bottom);
-   right: 0;
-   transition: transform .15s;
-   width: auto
+   pointer-events: none;
+   position: absolute;
+   top: 0;
+   width: 100%;
+   z-index: -1
```

#### 1382. `bundles/bloxd.io/main.css` (Changed code · before: `L17505-L17507` → after: `L19264-L19265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19264-L19265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19264-L19265) · [Before (L17505-L17507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17505-L17507)

```diff
- .ProfileCardHost.Sheet .ProfileCard .ProfileCardGrabber {
-   background-color: #303a59;
-   order: -2
+ .ProgressiveImagePlaceholder.ProgressiveImagePlaceholderLoading {
+   overflow: hidden
```

#### 1383. `bundles/bloxd.io/main.css` (Changed code · before: `L17510-L17514` → after: `L19268-L19277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19268-L19277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19268-L19277) · [Before (L17510-L17514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17510-L17514)

```diff
- .ProfileCardHost.Sheet .ProfileCard .ProfileCardModelPanel {
-   height: 12rem;
-   min-height: 0;
-   order: -1;
-   width: 100%
+ .ProgressiveImagePlaceholder.ProgressiveImagePlaceholderLoading:after {
+   animation: loadingShimmer 1.8s ease-in-out infinite;
+   background-image: linear-gradient(100deg, transparent 35%, hsla(0, 0%, 100%, .07) 50%, transparent 65%);
+   content: "";
+   height: 100%;
+   left: 0;
+   pointer-events: none;
+   position: absolute;
+   top: 0;
+   width: 300%
```

#### 1384. `bundles/bloxd.io/main.css` (Changed code · before: `L17517-L17519` → after: `L19280-L19289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19280-L19289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19280-L19289) · [Before (L17517-L17519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17517-L17519)

```diff
- @media(max-height:500px) {
-   .ProfileCardHost .ProfileCard .ProfileCardModelPanel {
-     min-height: 0
+ .ProgressiveImagePlaceholder.ProgressiveImagePlaceholderLoading[data-off-screen]:after,
+ html[data-app-covered] .WholeAppWrapper .ProgressiveImagePlaceholder.ProgressiveImagePlaceholderLoading:after {
+   animation-play-state: paused
+ }
+ 
+ @media(prefers-reduced-motion:reduce) {
+   .ProgressiveImagePlaceholder.ProgressiveImagePlaceholderLoading {
+     background-image: linear-gradient(100deg, transparent 35%, hsla(0, 0%, 100%, .07) 50%, transparent 65%);
+     background-repeat: no-repeat;
+     background-size: 300% 100%
```

#### 1385. `bundles/bloxd.io/main.css` (Changed code · before: `L17522` → after: `L19292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19292) · [Before (L17522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17522)

```diff
-   .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardGames {
+   .ProgressiveImagePlaceholder.ProgressiveImagePlaceholderLoading:after {
```

#### 1386. `bundles/bloxd.io/main.css` (Changed code · before: `L17527-L17529` → after: `L19297-L19303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19297-L19303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19297-L19303) · [Before (L17527-L17529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17527-L17529)

```diff
- @keyframes ProfileCardShimmer {
-   to {
-     background-position: -200% 0
+ .ProgressiveImagePlaceholder.ProgressiveImagePlaceholderFadeOut {
+   animation: ProgressiveImagePlaceholderFadeOut .2s ease-out forwards
+ }
+ 
+ @media(prefers-reduced-motion:reduce) {
+   .ProgressiveImagePlaceholder.ProgressiveImagePlaceholderFadeOut {
+     animation-duration: 1ms
```

#### 1387. `bundles/bloxd.io/main.css` (Changed code · before: `L17533-L17535` → after: `L19307-L19309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19307-L19309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19307-L19309) · [Before (L17533-L17535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17533-L17535)

```diff
- @keyframes ProfileCardSheetIn {
-   0% {
-     transform: translateY(100%)
+ @keyframes ProgressiveImagePlaceholderFadeOut {
+   to {
+     opacity: 0
```

#### 1388. `bundles/bloxd.io/main.css` (Changed code · before: `L17539-L17555` → after: `L19313-L19327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19313-L19327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19313-L19327) · [Before (L17539-L17555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17539-L17555)

```diff
- .PlayerExclusionButton {
-   align-items: center;
-   background: none;
-   border: none;
-   box-sizing: content-box;
-   color: inherit;
-   cursor: pointer;
-   display: inline-flex;
-   font: inherit;
-   gap: .3em;
-   letter-spacing: inherit;
-   line-height: inherit;
-   margin: 0;
-   padding: 0;
-   text-align: inherit;
-   text-shadow: inherit;
- ... (1 more removed lines; see GitHub link above)
+ .GameThumbnailDiscoverability {
+   align-items: flex-start;
+   background: rgba(26, 31, 46, .75);
+   display: flex;
+   flex-direction: column;
+   font-family: Consolas, Courier New, monospace;
+   gap: .15rem;
+   left: 0;
+   line-height: 1.2;
+   max-width: 100%;
+   padding: .2rem .35rem .3rem;
+   pointer-events: none;
+   position: absolute;
+   top: 0;
+   z-index: 4
```

#### 1389. `bundles/bloxd.io/main.css` (Changed code · before: `L17558-L17561` → after: `L19330-L19333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19330-L19333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19330-L19333) · [Before (L17558-L17561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17558-L17561)

```diff
- @media(hover:hover) {
-   .PlayerExclusionButton.PlayerExclusionButton-block:hover {
-     color: #ff8a80
-   }
+ .GameThumbnailDiscoverability .GameThumbnailDiscoverabilityHeadline {
+   align-items: baseline;
+   display: flex;
+   gap: .25rem
```

#### 1390. `bundles/bloxd.io/main.css` (Changed code · before: `L17564-L17565` → after: `L19336-L19338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19336-L19338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19336-L19338) · [Before (L17564-L17565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17564-L17565)

```diff
- .PlayerExclusionButton.PlayerExclusionButton-block.pad-focused {
-   color: #ff8a80
+ .GameThumbnailDiscoverability .GameThumbnailDiscoverabilityHeadline .GameThumbnailDiscoverabilityHeadlineLabel {
+   color: #a4a4a4;
+   font-size: .6rem
```

#### 1391. `bundles/bloxd.io/main.css` (Changed code · before: `L17568-L17571` → after: `L19341-L19344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19341-L19344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19341-L19344) · [Before (L17568-L17571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17568-L17571)

```diff
- @media(hover:none) {
-   .PlayerExclusionButton.PlayerExclusionButton-block:active {
-     color: #ff8a80
-   }
+ .GameThumbnailDiscoverability .GameThumbnailDiscoverabilityHeadline .GameThumbnailDiscoverabilityHeadlineValue {
+   color: #ffb914;
+   font-size: 1.1rem;
+   font-weight: 700
```

#### 1392. `bundles/bloxd.io/main.css` (Changed code · before: `L17574-L17591` → after: `L19347-L19350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19347-L19350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19347-L19350) · [Before (L17574-L17591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17574-L17591)

```diff
- .DebugOverlay {
-   background: rgba(26, 31, 46, .9);
-   bottom: 0;
-   color: #cfcfcf;
-   font-family: Consolas, Courier New, monospace;
-   font-size: .75rem;
-   left: 0;
-   line-height: 1.5;
-   max-height: 90vh;
-   max-width: 34rem;
-   min-width: 15rem;
-   overflow-y: auto;
-   padding: .5rem;
-   pointer-events: none;
-   position: fixed;
-   width: -moz-fit-content;
- ... (2 more removed lines; see GitHub link above)
+ .GameThumbnailDiscoverability .GameThumbnailDiscoverabilityChips {
+   display: flex;
+   flex-wrap: wrap;
+   gap: .15rem
```

#### 1393. `bundles/bloxd.io/main.css` (Changed code · before: `L17594-L17600` → after: `L19353-L19357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19353-L19357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19353-L19357) · [Before (L17594-L17600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17594-L17600)

```diff
- .DebugOverlay .DebugOverlayHeader {
-   border-bottom: .1rem solid hsla(0, 0%, 51%, .2);
-   color: #ffb914;
-   font-size: .75rem;
-   font-weight: 700;
-   margin-bottom: .4rem;
-   padding-bottom: .25rem
+ .GameThumbnailDiscoverability .GameThumbnailDiscoverabilityChips .GameThumbnailDiscoverabilityChip {
+   background: hsla(0, 0%, 51%, .45);
+   color: #f2f2f2;
+   font-size: .65rem;
+   padding: 0 .2rem
```

#### 1394. `bundles/bloxd.io/main.css` (Changed code · before: `L17603-L17604` → after: `L19360-L19364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19360-L19364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19360-L19364) · [Before (L17603-L17604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17603-L17604)

```diff
- .DebugOverlay .DebugOverlaySection {
-   margin-bottom: .4rem
+ .ProfileCardHost {
+   inset: 0;
+   pointer-events: none;
+   position: fixed;
+   z-index: 17
```

#### 1395. `bundles/bloxd.io/main.css` (Changed code · before: `L17607-L17608` → after: `L19367-L19371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19367-L19371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19367-L19371) · [Before (L17607-L17608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17607-L17608)

```diff
- .DebugOverlay .DebugOverlaySection:last-child {
-   margin-bottom: 0
+ .ProfileCardHost .ProfileCardScrim {
+   background-color: rgba(26, 31, 46, .6);
+   inset: 0;
+   pointer-events: auto;
+   position: absolute
```

#### 1396. `bundles/bloxd.io/main.css` (Changed code · before: `L17611-L17618` → after: `L19374-L19379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19374-L19379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19374-L19379) · [Before (L17611-L17618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17611-L17618)

```diff
- .DebugOverlay .DebugOverlaySection .DebugOverlaySectionTitle {
-   align-items: center;
-   background: none;
-   border: none;
-   box-sizing: content-box;
-   color: inherit;
-   color: #4f94f1;
-   cursor: pointer;
+ .ProfileCardHost .ProfileCard {
+   background-color: #394980;
+   border: 1px solid #0f0f0f;
+   border-radius: 0;
+   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
+   cursor: default;
```

#### 1397. `bundles/bloxd.io/main.css` (Changed code · before: `L17620-L17626` → after: `L19381-L19383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19381-L19383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19381-L19383) · [Before (L17620-L17626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17620-L17626)

```diff
-   font: inherit;
-   font-weight: 700;
-   gap: .3rem;
-   letter-spacing: inherit;
-   line-height: inherit;
-   margin: 0 0 .125rem;
-   padding: 0;
+   max-height: calc(100vh - 16px);
+   max-width: calc(100vw - 16px);
+   outline: none;
```

#### 1398. `bundles/bloxd.io/main.css` (Changed code · before: `L17628-L17633` → after: `L19385-L19386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19385-L19386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19385-L19386) · [Before (L17628-L17633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17628-L17633)

```diff
-   text-align: inherit;
-   text-shadow: inherit;
-   text-transform: inherit;
-   -webkit-user-select: none;
-   user-select: none;
-   width: 100%
+   position: absolute;
+   width: 37rem
```

#### 1399. `bundles/bloxd.io/main.css` (Changed code · before: `L17636-L17639` → after: `L19389-L19392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19389-L19392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19389-L19392) · [Before (L17636-L17639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17636-L17639)

```diff
- @media(hover:hover) {
-   .DebugOverlay .DebugOverlaySection .DebugOverlaySectionTitle:hover {
-     color: #ffb914
-   }
+ .ProfileCardHost .ProfileCard .ProfileCardNotch {
+   border: .65rem solid transparent;
+   position: absolute;
+   z-index: 1
```

#### 1400. `bundles/bloxd.io/main.css` (Changed code · before: `L17642-L17643` → after: `L19395-L19399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19395-L19399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19395-L19399) · [Before (L17642-L17643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17642-L17643)

```diff
- .DebugOverlay .DebugOverlaySection .DebugOverlaySectionTitle.pad-focused {
-   color: #ffb914
+ .ProfileCardHost .ProfileCard .ProfileCardNotch.Notch-right {
+   border-right-color: #394980;
+   filter: drop-shadow(-1px 0 0 #0f0f0f);
+   left: -1.3rem;
+   transform: translateY(-50%)
```

#### 1401. `bundles/bloxd.io/main.css` (Changed code · before: `L17646-L17649` → after: `L19402-L19406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19402-L19406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19402-L19406) · [Before (L17646-L17649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17646-L17649)

```diff
- @media(hover:none) {
-   .DebugOverlay .DebugOverlaySection .DebugOverlaySectionTitle:active {
-     color: #ffb914
-   }
+ .ProfileCardHost .ProfileCard .ProfileCardNotch.Notch-left {
+   border-left-color: #303a59;
+   filter: drop-shadow(1px 0 0 #0f0f0f);
+   right: -1.3rem;
+   transform: translateY(-50%)
```

#### 1402. `bundles/bloxd.io/main.css` (Changed code · before: `L17652-L17654` → after: `L19409-L19413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19409-L19413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19409-L19413) · [Before (L17652-L17654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17652-L17654)

```diff
- .DebugOverlay .DebugOverlaySection .DebugOverlaySectionTitle .DebugOverlaySectionArrow {
-   color: #a4a4a4;
-   font-size: .55rem
+ .ProfileCardHost .ProfileCard .ProfileCardNotch.Notch-below {
+   border-bottom-color: #394980;
+   filter: drop-shadow(0 -1px 0 #0f0f0f);
+   top: -1.3rem;
+   transform: translateX(-50%)
```

#### 1403. `bundles/bloxd.io/main.css` (Changed code · before: `L17657` → after: `L19416-L19432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19416-L19432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19416-L19432) · [Before (L17657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17657)

```diff
- .DebugOverlay .DebugOverlaySection .DebugOverlayEntry {
+ .ProfileCardHost .ProfileCard .ProfileCardNotch.Notch-below.NotchOverModel {
+   border-bottom-color: #303a59
+ }
+ 
+ .ProfileCardHost .ProfileCard .ProfileCardNotch.Notch-above {
+   border-top-color: #394980;
+   bottom: -1.3rem;
+   filter: drop-shadow(0 1px 0 #0f0f0f);
+   transform: translateX(-50%)
+ }
+ 
+ .ProfileCardHost .ProfileCard .ProfileCardNotch.Notch-above.NotchOverModel {
+   border-top-color: #303a59
+ }
+ 
+ .ProfileCardHost .ProfileCard .ProfileCardGrabber {
+ ... (1 more added lines; see GitHub link above)
```

#### 1404. `bundles/bloxd.io/main.css` (Changed code · before: `L17659-L17661` → after: `L19434-L19436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19434-L19436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19434-L19436) · [Before (L17659-L17661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17659-L17661)

```diff
-   gap: .75rem;
-   justify-content: space-between;
-   padding: .15rem .25rem .1rem
+   justify-content: center;
+   padding: .5rem 0;
+   touch-action: none
```

#### 1405. `bundles/bloxd.io/main.css` (Changed code · before: `L17664-L17665` → after: `L19439-L19442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19439-L19442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19439-L19442) · [Before (L17664-L17665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17664-L17665)

```diff
- .DebugOverlay .DebugOverlaySection .DebugOverlayEntry:nth-child(2n) {
-   background: hsla(0, 0%, 51%, .2)
+ .ProfileCardHost .ProfileCard .ProfileCardGrabber .ProfileCardGrabberBar {
+   background-color: hsla(0, 0%, 100%, .35);
+   height: .3rem;
+   width: 3rem
```

#### 1406. `bundles/bloxd.io/main.css` (Changed code · before: `L17668-L17670` → after: `L19445-L19453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19445-L19453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19445-L19453) · [Before (L17668-L17670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17668-L17670)

```diff
- .DebugOverlay .DebugOverlaySection .DebugOverlayEntry .DebugOverlayLabel {
-   color: #cfcfcf;
-   white-space: nowrap
+ .ProfileCardHost .ProfileCard .ProfileCardConfirmOverlay {
+   align-items: center;
+   background-color: rgba(26, 31, 46, .6);
+   display: flex;
+   inset: 0;
+   justify-content: center;
+   padding: 1rem;
+   position: absolute;
+   z-index: 2
```

#### 1407. `bundles/bloxd.io/main.css` (Changed code · before: `L17673-L17676` → after: `L19456-L19464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19456-L19464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19456-L19464) · [Before (L17673-L17676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17673-L17676)

```diff
- .DebugOverlay .DebugOverlaySection .DebugOverlayEntry .DebugOverlayValue {
-   color: #f2f2f2;
-   text-align: right;
-   word-break: break-all
+ .ProfileCardHost .ProfileCard .ProfileCardConfirmOverlay .ProfileCardConfirm {
+   background-color: #394980;
+   border: 1px solid #0f0f0f;
+   border-radius: 0;
+   display: flex;
+   flex-direction: column;
+   gap: .7rem;
+   max-width: 20rem;
+   padding: 1rem
```

#### 1408. `bundles/bloxd.io/main.css` (Changed code · before: `L17679-L17683` → after: `L19467-L19478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19467-L19478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19467-L19478) · [Before (L17679-L17683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17679-L17683)

```diff
- .DebugOverlay .DebugOverlaySection .DebugOverlayEntry .DebugOverlayToggle {
-   cursor: pointer;
-   min-width: 2.5rem;
-   padding: 0 .35rem;
-   pointer-events: auto
+ .ProfileCardHost .ProfileCard .ProfileCardConfirmOverlay .ProfileCardConfirm .ProfileCardConfirmText {
+   font-size: .95rem;
+   text-align: center
+ }
+ 
+ .ProfileCardHost .ProfileCard .ProfileCardConfirmOverlay .ProfileCardConfirm .ProfileCardConfirmButtons {
+   display: flex;
+   gap: .5rem
+ }
+ 
+ .ProfileCardHost .ProfileCard .ProfileCardConfirmOverlay .ProfileCardConfirm .ProfileCardConfirmButtons>* {
+   flex: 1 1
```

#### 1409. `bundles/bloxd.io/main.css` (Changed code · before: `L17686-L17691` → after: `L19481-L19482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19481-L19482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19481-L19482) · [Before (L17686-L17691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17686-L17691)

```diff
- @media(pointer:coarse) {
-   .DebugOverlay .DebugOverlaySection .DebugOverlayEntry .DebugOverlayToggle {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .ProfileCardHost .ProfileCard .ProfileCardConfirmOverlay .ProfileCardConfirm .ProfileCardConfirmButtons.ProfileCardConfirmButtonsFitLabels>* {
+   flex: 1 1 auto
```

#### 1410. `bundles/bloxd.io/main.css` (Changed code · before: `L17694-L17698` → after: `L19485-L19491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19485-L19491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19485-L19491) · [Before (L17694-L17698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17694-L17698)

```diff
- .DebugOverlay .DebugOverlaySection .DebugOverlayEntry .DebugOverlayToggle {
-   background: hsla(0, 0%, 51%, .35);
-   border: .1rem solid hsla(0, 0%, 51%, .5);
-   color: #a4a4a4;
-   font: inherit
+ .ProfileCardHost .ProfileCard .ProfileCardModelPanel {
+   background-color: #303a59;
+   flex-shrink: 0;
+   min-height: 18rem;
+   overflow: hidden;
+   position: relative;
+   width: 13rem
```

#### 1411. `bundles/bloxd.io/main.css` (Changed code · before: `L17701-L17704` → after: `L19494-L19497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19494-L19497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19494-L19497) · [Before (L17701-L17704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17701-L17704)

```diff
- .DebugOverlay .DebugOverlaySection .DebugOverlayEntry .DebugOverlayToggle.DebugOverlayToggleOn {
-   background: #36e785;
-   border-color: #36e785;
-   color: #1a1f2e
+ .ProfileCardHost .ProfileCard .ProfileCardModelPanel .ProfileCardEffect,
+ .ProfileCardHost .ProfileCard .ProfileCardModelPanel .ProfileCardModel {
+   inset: 0;
+   position: absolute
```

#### 1412. `bundles/bloxd.io/main.css` (Changed code · before: `L17707-L17710` → after: `L19500-L19506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19500-L19506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19500-L19506) · [Before (L17707-L17710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17707-L17710)

```diff
- @media(hover:hover) {
-   .DebugOverlay .DebugOverlaySection .DebugOverlayEntry .DebugOverlayToggle:hover {
-     border-color: #ffb914
-   }
+ .ProfileCardHost .ProfileCard .ProfileCardModelPanel .ProfileCardModel .ProfileCardModelFallback,
+ .ProfileCardHost .ProfileCard .ProfileCardModelPanel .ProfileCardModel .ProfileCardModelLoading {
+   align-items: center;
+   display: flex;
+   inset: 0;
+   justify-content: center;
+   position: absolute
```

#### 1413. `bundles/bloxd.io/main.css` (Changed code · before: `L17713-L17714` → after: `L19509-L19511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19509-L19511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19509-L19511) · [Before (L17713-L17714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17713-L17714)

```diff
- .DebugOverlay .DebugOverlaySection .DebugOverlayEntry .DebugOverlayToggle.pad-focused {
-   border-color: #ffb914
+ .ProfileCardHost .ProfileCard .ProfileCardModelPanel .ProfileCardModel .ProfileCardModelFallback .ProfilePicture {
+   height: 7rem;
+   width: 7rem
```

#### 1414. `bundles/bloxd.io/main.css` (Changed code · before: `L17717-L17720` → after: `L19514-L19515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19514-L19515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19514-L19515) · [Before (L17717-L17720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17717-L17720)

```diff
- @media(hover:none) {
-   .DebugOverlay .DebugOverlaySection .DebugOverlayEntry .DebugOverlayToggle:active {
-     border-color: #ffb914
-   }
+ .ProfileCardHost .ProfileCard .ProfileCardModelPanel .ProfileCardModel.Undressed .CharCustomisationPreview {
+   visibility: hidden
```

#### 1415. `bundles/bloxd.io/main.css` (Changed code · before: `L17723-L17725` → after: `L19518-L19519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19518-L19519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19518-L19519) · [Before (L17723-L17725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17723-L17725)

```diff
- .DebugOverlay .DebugOverlaySection .DebugOverlayTable {
-   border-collapse: collapse;
-   white-space: nowrap;
+ .ProfileCardHost .ProfileCard .ProfileCardModelPanel .ProfileCardModel .CharCustomisationPreview {
+   height: 100%;
```

#### 1416. `bundles/bloxd.io/main.css` (Changed code · before: `L17729-L17737` → after: `L19523-L19526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19523-L19526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19523-L19526) · [Before (L17729-L17737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17729-L17737)

```diff
- .DebugOverlay .DebugOverlaySection .DebugOverlayTable th {
-   border-bottom: .1rem solid hsla(0, 0%, 51%, .2);
-   color: #cfcfcf;
-   font-weight: 600;
-   text-align: left
- }
- 
- .DebugOverlay .DebugOverlaySection .DebugOverlayTable td {
-   color: #f2f2f2
+ .ProfileCardHost .ProfileCard .ProfileCardModelPanel .ProfileCardModel .CharCustomisationPreview .CharCustomisationPreviewCanvas {
+   height: 100%;
+   outline: none;
+   width: 100%
```

#### 1417. `bundles/bloxd.io/main.css` (Changed code · before: `L17740-L17741` → after: `L19529-L19536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19529-L19536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19529-L19536) · [Before (L17740-L17741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17740-L17741)

```diff
- .DebugOverlay .DebugOverlaySection .DebugOverlayTable td.DebugOverlayTone-good {
-   color: #36e785
+ .ProfileCardHost .ProfileCard .ProfileCardInfo {
+   display: flex;
+   flex: 1 1;
+   flex-direction: column;
+   min-width: 0;
+   overflow-y: auto;
+   scrollbar-color: #3c4b68 #394980;
+   scrollbar-width: thin
```

#### 1418. `bundles/bloxd.io/main.css` (Changed code · before: `L17744-L17745` → after: `L19539-L19541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19539-L19541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19539-L19541) · [Before (L17744-L17745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17744-L17745)

```diff
- .DebugOverlay .DebugOverlaySection .DebugOverlayTable td.DebugOverlayTone-bad {
-   color: #fc6464
+ .ProfileCardHost .ProfileCard .ProfileCardInfo::-webkit-scrollbar {
+   height: 6px;
+   width: 6px
```

#### 1419. `bundles/bloxd.io/main.css` (Changed code · before: `L17748-L17749` → after: `L19544-L19545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19544-L19545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19544-L19545) · [Before (L17748-L17749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17748-L17749)

```diff
- .DebugOverlay .DebugOverlaySection .DebugOverlayTable td.DebugOverlayTone-notice {
-   color: #4f94f1
+ .ProfileCardHost .ProfileCard .ProfileCardInfo::-webkit-scrollbar-track {
+   background-color: #394980
```

#### 1420. `bundles/bloxd.io/main.css` (Changed code · before: `L17752-L17753` → after: `L19548-L19550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19548-L19550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19548-L19550) · [Before (L17752-L17753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17752-L17753)

```diff
- .DebugOverlay .DebugOverlaySection .DebugOverlayTable td.DebugOverlayTone-warn {
-   color: #ffb914
+ .ProfileCardHost .ProfileCard .ProfileCardInfo::-webkit-scrollbar-thumb {
+   background-color: #3c4b68;
+   border-radius: 0
```

#### 1421. `bundles/bloxd.io/main.css` (Changed code · before: `L17756-L17758` → after: `L19553-L19559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19553-L19559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19553-L19559) · [Before (L17756-L17758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17756-L17758)

```diff
- .DebugOverlay .DebugOverlaySection .DebugOverlayTable td,
- .DebugOverlay .DebugOverlaySection .DebugOverlayTable th {
-   padding: .15rem .35rem .1rem .25rem
+ .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardHead {
+   background: linear-gradient(180deg, rgba(0, 0, 0, .18), transparent);
+   display: flex;
+   flex-direction: column;
+   gap: .35rem;
+   padding: .9rem .9rem .5rem;
+   position: relative
```

#### 1422. `bundles/bloxd.io/main.css` (Changed code · before: `L17761-L17764` → after: `L19562-L19566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19562-L19566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19562-L19566) · [Before (L17761-L17764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17761-L17764)

```diff
- .DebugOverlay .DebugOverlaySection .DebugOverlayTable td:not(:first-child),
- .DebugOverlay .DebugOverlaySection .DebugOverlayTable th:not(:first-child) {
-   border-left: .1rem solid hsla(0, 0%, 51%, .15);
-   text-align: right
+ .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardHead .ProfileCardName {
+   font-size: 1.35rem;
+   overflow-x: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 1423. `bundles/bloxd.io/main.css` (Changed code · before: `L17767-L17768` → after: `L19569-L19573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19569-L19573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19569-L19573) · [Before (L17767-L17768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17767-L17768)

```diff
- .DebugOverlay .DebugOverlaySection .DebugOverlayTable tbody tr:nth-child(2n) {
-   background: hsla(0, 0%, 51%, .2)
+ .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardHead .ProfileCardStatusRow {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   gap: .5rem
```

#### 1424. `bundles/bloxd.io/main.css` (Changed code · before: `L17771-L17772` → after: `L19576-L19578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19576-L19578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19576-L19578) · [Before (L17771-L17772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17771-L17772)

```diff
- .NotificationToasts {
-   align-items: flex-end;
+ .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardHead .ProfileCardStatusRow .ProfileCardStatus {
+   align-items: center;
+   color: #a4a4a4;
```

#### 1425. `bundles/bloxd.io/main.css` (Changed code · before: `L17774-L17777` → after: `L19580-L19582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19580-L19582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19580-L19582) · [Before (L17774-L17777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17774-L17777)

```diff
-   flex-direction: column;
-   gap: .5rem;
-   pointer-events: none;
-   transition: opacity .2s
+   font-size: .85rem;
+   gap: .4em;
+   min-width: 0
```

#### 1426. `bundles/bloxd.io/main.css` (Changed code · before: `L17780-L17781` → after: `L19585-L19590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19585-L19590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19585-L19590) · [Before (L17780-L17781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17780-L17781)

```diff
- .NotificationToasts:empty {
-   display: none
+ .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardHead .ProfileCardStatusRow .ProfileCardStatus .ProfileCardStatusDot {
+   background-color: #838383;
+   border: .15rem solid rgba(0, 0, 0, .4);
+   flex-shrink: 0;
+   height: .65rem;
+   width: .65rem
```

#### 1427. `bundles/bloxd.io/main.css` (Changed code · before: `L17784-L17788` → after: `L19593-L19594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19593-L19594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19593-L19594) · [Before (L17784-L17788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17784-L17788)

```diff
- .NotificationToasts.NotificationToasts-page {
-   position: fixed;
-   right: calc(1rem + var(--notchRight));
-   top: calc(7rem + var(--notchTop));
-   z-index: 16
+ .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardHead .ProfileCardStatusRow .ProfileCardStatus.IsHomeScreen {
+   color: #4f94f1
```

#### 1428. `bundles/bloxd.io/main.css` (Changed code · before: `L17791-L17792` → after: `L19597-L19598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19597-L19598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19597-L19598) · [Before (L17791-L17792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17791-L17792)

```diff
- .NotificationToasts.NotificationToasts-page.NotificationToastsCornerClear {
-   top: calc(1rem + var(--notchTop))
+ .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardHead .ProfileCardStatusRow .ProfileCardStatus.IsHomeScreen .ProfileCardStatusDot {
+   background-color: #4f94f1
```

#### 1429. `bundles/bloxd.io/main.css` (Changed code · before: `L17795-L17797` → after: `L19601-L19603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19601-L19603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19601-L19603) · [Before (L17795-L17797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17795-L17797)

```diff
- .NotificationToasts.NotificationToasts-inGame {
-   margin-top: .6rem;
-   z-index: 1
+ .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardHead .ProfileCardStatusRow .ProfileCardStatus.IsInMatch .ProfileCardStatusDot,
+ .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardHead .ProfileCardStatusRow .ProfileCardStatus.IsPlaying .ProfileCardStatusDot {
+   background-color: #1dd06d
```

#### 1430. `bundles/bloxd.io/main.css` (Changed code · before: `L17800-L17802` → after: `L19606-L19607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19606-L19607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19606-L19607) · [Before (L17800-L17802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17800-L17802)

```diff
- .NotificationToasts.NotificationToasts-inGame:not(:has(>.NotificationToastContainer:not(.NotificationToastContainer-exit))) {
-   margin-top: 0;
-   transition: opacity .2s, margin-top .25s cubic-bezier(.2, .8, .2, 1) .1s
+ .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardHead .ProfileCardStatusRow .ProfileCardStatus.IsPlaying {
+   color: #1dd06d
```

#### 1431. `bundles/bloxd.io/main.css` (Changed code · before: `L17805-L17806` → after: `L19610-L19617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19610-L19617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19610-L19617) · [Before (L17805-L17806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17805-L17806)

```diff
- .NotificationToasts.NotificationToasts-inGame .NotificationToast {
-   max-width: calc(100vw - 8rem - var(--notchLeft) - var(--notchRight))
+ .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardHead .ProfileCardStatusRow .ProfileCardChip {
+   align-items: center;
+   background-color: rgba(0, 0, 0, .35);
+   border: 1px solid hsla(0, 0%, 100%, .15);
+   display: inline-flex;
+   font-size: .72rem;
+   gap: .3em;
+   padding: .15em .45em
```

#### 1432. `bundles/bloxd.io/main.css` (Changed code · before: `L17809-L17812` → after: `L19620-L19621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19620-L19621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19620-L19621) · [Before (L17809-L17812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17809-L17812)

```diff
- .NotificationToasts.NotificationToastsTouch .NotificationToast .NotificationToastButtons {
-   align-items: stretch;
-   align-self: stretch;
-   gap: 8px
+ .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardHead .ProfileCardStatusRow .ProfileCardChip.PartyChip {
+   color: #fcd373
```

#### 1433. `bundles/bloxd.io/main.css` (Changed code · before: `L17815-L17819` → after: `L19624-L19628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19624-L19628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19624-L19628) · [Before (L17815-L17819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17815-L17819)

```diff
- .NotificationToasts.NotificationToastsTouch .NotificationToast .NotificationToastButtons .NotificationToastButton,
- .NotificationToasts.NotificationToastsTouch .NotificationToast .NotificationToastButtons .NotificationToastClose {
-   justify-content: center;
-   min-width: 44px;
-   position: relative
+ .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardStats {
+   display: flex;
+   flex-wrap: wrap;
+   gap: .4rem;
+   padding: 0 .9rem
```

#### 1434. `bundles/bloxd.io/main.css` (Changed code · before: `L17822` → after: `L19631-L19639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19631-L19639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19631-L19639) · [Before (L17822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17822)

```diff
- @media(pointer:coarse) {
+ .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardStats .ProfileCardStat {
+   align-items: center;
+   background-color: rgba(0, 0, 0, .15);
+   display: flex;
+   flex: 1 1;
+   gap: .4rem;
+   min-width: 0;
+   padding: .3rem .5rem
+ }
```

#### 1435. `bundles/bloxd.io/main.css` (Changed code · before: `L17824-L17829` → after: `L19641-L19643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19641-L19643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19641-L19643) · [Before (L17824-L17829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17824-L17829)

```diff
-   .NotificationToasts.NotificationToastsTouch .NotificationToast .NotificationToastButtons .NotificationToastButton:before,
-   .NotificationToasts.NotificationToastsTouch .NotificationToast .NotificationToastButtons .NotificationToastClose:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
-     position: absolute
-   }
+ .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardStats .ProfileCardStat .ProfileCardStatIcon {
+   color: #a4a4a4;
+   flex-shrink: 0
```

#### 1436. `bundles/bloxd.io/main.css` (Changed code · before: `L17832-L17833` → after: `L19646-L19647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19646-L19647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19646-L19647) · [Before (L17832-L17833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17832-L17833)

```diff
- .NotificationToasts.NotificationToastsTouch .NotificationToast .NotificationToastButtons .NotificationToastButton {
-   overflow: visible
+ .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardStats .ProfileCardStat .ProfileCardStatText {
+   min-width: 0
```

#### 1437. `bundles/bloxd.io/main.css` (Changed code · before: `L17836-L17837` → after: `L19650-L19653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19650-L19653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19650-L19653) · [Before (L17836-L17837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17836-L17837)

```diff
- .NotificationToasts .NotificationToastContainer {
-   position: relative
+ .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardStats .ProfileCardStat .ProfileCardStatText .ProfileCardStatLabel {
+   color: #a4a4a4;
+   font-size: .62rem;
+   text-transform: uppercase
```

#### 1438. `bundles/bloxd.io/main.css` (Changed code · before: `L17840-L17843` → after: `L19656-L19660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19656-L19660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19656-L19660) · [Before (L17840-L17843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17840-L17843)

```diff
- .NotificationToasts .NotificationToastContainer.NotificationToastContainer-exit {
-   opacity: 1;
-   pointer-events: none;
-   transform: translateX(0)
+ .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardStats .ProfileCardStat .ProfileCardStatText .ProfileCardStatValue {
+   font-size: .85rem;
+   overflow-x: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 1439. `bundles/bloxd.io/main.css` (Changed code · before: `L17846-L17850` → after: `L19663-L19669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19663-L19669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19663-L19669) · [Before (L17846-L17850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17846-L17850)

```diff
- .NotificationToasts .NotificationToastContainer.NotificationToastContainer-exit-active {
-   opacity: 0;
-   pointer-events: none;
-   transform: translateX(1.5rem);
-   transition: opacity .2s ease-in, transform .2s ease-in
+ .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardStats .ProfileCardShimmer {
+   animation: ProfileCardShimmer 1.2s linear infinite;
+   background: linear-gradient(90deg, hsla(0, 0%, 100%, .08), hsla(0, 0%, 100%, .18), hsla(0, 0%, 100%, .08));
+   background-size: 200% 100%;
+   height: .8rem;
+   margin-top: .15rem;
+   width: 3.5rem
```

#### 1440. `bundles/bloxd.io/main.css` (Changed code · before: `L17853-L17855` → after: `L19672-L19676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19672-L19676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19672-L19676) · [Before (L17853-L17855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17853-L17855)

```diff
- .NotificationToasts .NotificationToastContainer.NotificationToastContainer-exit {
-   height: var(--TopRightStackExitHeight);
-   min-height: 0
+ .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardActions {
+   display: flex;
+   flex-direction: column;
+   gap: .5rem;
+   padding: .9rem .9rem .6rem
```

#### 1441. `bundles/bloxd.io/main.css` (Changed code · before: `L17858-L17861` → after: `L19679-L19682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19679-L19682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19679-L19682) · [Before (L17858-L17861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17858-L17861)

```diff
- .NotificationToasts .NotificationToastContainer.NotificationToastContainer-exit-active {
-   height: 0;
-   margin-top: -.5rem;
-   transition: opacity .2s ease-in, transform .2s ease-in, height .25s cubic-bezier(.2, .8, .2, 1) .1s, margin-top .25s cubic-bezier(.2, .8, .2, 1) .1s, margin-bottom .25s cubic-bezier(.2, .8, .2, 1) .1s
+ .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardActions .ProfileCardPrimaryActions {
+   display: flex;
+   flex-direction: column;
+   gap: .5rem
```

#### 1442. `bundles/bloxd.io/main.css` (Changed code · before: `L17864-L17866` → after: `L19685-L19686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19685-L19686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19685-L19686) · [Before (L17864-L17866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17864-L17866)

```diff
- .NotificationToasts .NotificationToastContainer.NotificationToastContainer-exit-active:first-child {
-   margin-bottom: -.5rem;
-   margin-top: 0
+ .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardActions .ProfileCardPrimaryActions .ProfileCardJoin {
+   display: flex
```

#### 1443. `bundles/bloxd.io/main.css` (Changed code · before: `L17869-L17870` → after: `L19689-L19690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19689-L19690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19689-L19690) · [Before (L17869-L17870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17869-L17870)

```diff
- .NotificationToasts .NotificationToastContainer.NotificationToastContainer-exit .NotificationToast {
-   pointer-events: none
+ .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardActions .ProfileCardPrimaryActions .ProfileCardJoin>* {
+   flex: 1 1
```

#### 1444. `bundles/bloxd.io/main.css` (Changed code · before: `L17873-L17891` → after: `L19693-L19698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19693-L19698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19693-L19698) · [Before (L17873-L17891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17873-L17891)

```diff
- .NotificationToasts .NotificationToast {
-   align-items: center;
-   animation-duration: .25s;
-   animation-fill-mode: backwards;
-   animation-iteration-count: 1;
-   animation-name: topRightStackIn;
-   animation-timing-function: cubic-bezier(.2, .8, .2, 1);
-   background-color: #303a59;
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
-   box-sizing: border-box;
-   display: flex;
-   gap: .8rem;
-   max-width: calc(100vw - 2rem);
-   min-width: min(300px + 1.5rem + 2px, 100vw - 8rem - var(--notchLeft) - var(--notchRight));
- ... (3 more removed lines; see GitHub link above)
+ .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardActions .ProfileCardPrimaryActions .JoinFriendButton,
+ .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardActions .ProfileCardPrimaryActions .ProfileCardPrimaryButton {
+   box-shadow: none;
+   font-size: 1.05rem;
+   min-height: 2.6rem;
+   white-space: nowrap
```

#### 1445. `bundles/bloxd.io/main.css` (Changed code · before: `L17894-L17897` → after: `L19701-L19705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19701-L19705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19701-L19705) · [Before (L17894-L17897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17894-L17897)

```diff
- .NotificationToasts .NotificationToast.NotificationToastMessage {
-   min-width: 0;
-   padding: .7rem 1.1rem;
-   width: auto
+ .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardActions .ProfileCardPrimaryActions .ProfileCardGiftButton {
+   --buttonNormalColour: #f38ab6;
+   --buttonHoverColour: #c16088;
+   --buttonTopColour: #f38ab6;
+   --buttonBottomColour: #b64e6a
```

#### 1446. `bundles/bloxd.io/main.css` (Changed code · before: `L17900-L17903` → after: `L19708-L19711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19708-L19711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19708-L19711) · [Before (L17900-L17903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17900-L17903)

```diff
- .NotificationToasts .NotificationToast .NotificationToastIcon {
-   color: #ffb914;
-   flex: 0 0 auto;
-   font-size: max(1.6rem, 15px)
+ .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardActions .ProfileCardSecondaryRow {
+   display: flex;
+   flex-wrap: wrap;
+   gap: .4rem
```

#### 1447. `bundles/bloxd.io/main.css` (Changed code · before: `L17906-L17919` → after: `L19714-L19716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19714-L19716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19714-L19716) · [Before (L17906-L17919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17906-L17919)

```diff
- .NotificationToasts .NotificationToast .NotificationToastText {
-   -webkit-line-clamp: 3;
-   -webkit-box-orient: vertical;
-   display: -webkit-box;
-   flex: 1 1 auto;
-   font-size: max(1.1rem, 13px);
-   font-weight: 700;
-   min-width: 0;
-   overflow-wrap: anywhere;
-   overflow-x: hidden;
-   overflow-y: hidden;
-   text-overflow: ellipsis;
-   white-space: nowrap;
-   white-space: normal
+ .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardActions .ProfileCardSecondaryRow>* {
+   flex: 1 1;
+   white-space: nowrap
```

#### 1448. `bundles/bloxd.io/main.css` (Changed code · before: `L17922-L17924` → after: `L19719-L19724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19719-L19724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19719-L19724) · [Before (L17922-L17924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17922-L17924)

```diff
- .NotificationToasts .NotificationToast.NotificationToastNamed .NotificationToastText {
-   display: block;
-   overflow-wrap: normal
+ .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardActions .ProfileCardModeration {
+   border-top: 1px solid hsla(0, 0%, 95%, .1);
+   display: flex;
+   flex-wrap: wrap;
+   gap: .4rem;
+   padding-top: .5rem
```

#### 1449. `bundles/bloxd.io/main.css` (Changed code · before: `L17927-L17930` → after: `L19727-L19728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19727-L19728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19727-L19728) · [Before (L17927-L17930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17927-L17930)

```diff
- .NotificationToasts .NotificationToast.NotificationToastNamed .NotificationToastText .NotificationToastName {
-   font-weight: 900;
-   overflow-x: hidden;
-   text-overflow: ellipsis;
+ .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardActions .ProfileCardModeration>* {
+   flex: 1 1;
```

#### 1450. `bundles/bloxd.io/main.css` (Changed code · before: `L17934-L17944` → after: `L19732-L19735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19732-L19735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19732-L19735) · [Before (L17934-L17944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17934-L17944)

```diff
- .NotificationToasts .NotificationToast.NotificationToastNamed .NotificationToastText .NotificationToastStatus {
-   -webkit-line-clamp: 2;
-   -webkit-box-orient: vertical;
-   color: #cfcfcf;
-   display: -webkit-box;
-   overflow-wrap: break-word;
-   overflow-x: hidden;
-   overflow-y: hidden;
-   text-overflow: ellipsis;
-   white-space: nowrap;
-   white-space: normal
+ .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardGames {
+   background-color: rgba(0, 0, 0, .15);
+   margin: .4rem .9rem 0;
+   padding: .3rem .5rem .5rem
```

#### 1451. `bundles/bloxd.io/main.css` (Changed code · before: `L17947-L17951` → after: `L19738-L19742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19738-L19742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19738-L19742) · [Before (L17947-L17951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17947-L17951)

```diff
- .NotificationToasts .NotificationToast .NotificationToastButtons {
-   align-items: center;
-   display: flex;
-   flex: 0 0 auto;
-   gap: .3rem
+ .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardGames .ProfileCardGamesTitle {
+   color: #a4a4a4;
+   font-size: .62rem;
+   margin-bottom: .3rem;
+   text-transform: uppercase
```

#### 1452. `bundles/bloxd.io/main.css` (Changed code · before: `L17954-L17956` → after: `L19745-L19750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19745-L19750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19745-L19750) · [Before (L17954-L17956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17954-L17956)

```diff
- .NotificationToasts .NotificationToast .NotificationToastButtons .NotificationToastButton {
-   box-shadow: none;
-   font-size: 1rem
+ .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardGames .ProfileCardGamesGrid {
+   grid-gap: .4rem;
+   display: grid;
+   font-size: .75rem;
+   gap: .4rem;
+   grid-template-columns: repeat(2, 1fr)
```

#### 1453. `bundles/bloxd.io/main.css` (Changed code · before: `L17959` → after: `L19753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19753) · [Before (L17959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17959)

```diff
- .NotificationToasts .NotificationToast .NotificationToastButtons .NotificationToastButton .ButtonBody {
+ .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardFooter {
```

#### 1454. `bundles/bloxd.io/main.css` (Changed code · before: `L17962-L17966` → after: `L19756-L19760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19756-L19760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19756-L19760) · [Before (L17962-L17966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17962-L17966)

```diff
-   gap: .6rem
- }
- 
- .NotificationToasts .NotificationToast .NotificationToastButtons .NotificationToastButton.NotificationToastAnswer {
-   font-size: 1.1rem
+   flex-wrap: wrap;
+   gap: .3rem .8rem;
+   justify-content: space-between;
+   margin-top: auto;
+   padding: .4rem .9rem .6rem
```

#### 1455. `bundles/bloxd.io/main.css` (Changed code · before: `L17969` → after: `L19763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19763) · [Before (L17969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17969)

```diff
- .NotificationToasts .NotificationToast .NotificationToastButtons .NotificationToastClose {
+ .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardFooter .ProfileCardTextAction {
```

#### 1456. `bundles/bloxd.io/main.css` (Changed code · before: `L17971-L17973` → after: `L19765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19765) · [Before (L17971-L17973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17971-L17973)

```diff
-   background: none;
-   border: none;
-   color: #cfcfcf;
+   color: #a4a4a4;
```

#### 1457. `bundles/bloxd.io/main.css` (Changed code · before: `L17975-L17979` → after: `L19767-L19779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19767-L19779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19767-L19779) · [Before (L17975-L17979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17975-L17979)

```diff
-   display: flex;
-   font-family: inherit;
-   font-size: 1.2rem;
-   gap: .4rem;
-   padding: .4rem .5rem
+   display: inline-flex;
+   font-size: .75rem;
+   gap: .3em;
+   text-decoration: none
+ }
+ 
+ @media(pointer:coarse) {
+   .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardFooter .ProfileCardTextAction {
+     box-sizing: border-box;
+     font-size: inherit;
+     min-height: 44px;
+     min-width: 44px
+   }
```

#### 1458. `bundles/bloxd.io/main.css` (Changed code · before: `L17983` → after: `L19783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19783) · [Before (L17983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17983)

```diff
-   .NotificationToasts .NotificationToast .NotificationToastButtons .NotificationToastClose:hover {
+   .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardFooter .ProfileCardRemoveFriend:hover {
```

#### 1459. `bundles/bloxd.io/main.css` (Changed code · before: `L17988` → after: `L19788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19788) · [Before (L17988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17988)

```diff
- .NotificationToasts .NotificationToast .NotificationToastButtons .NotificationToastClose.pad-focused {
+ .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardFooter .ProfileCardRemoveFriend.pad-focused {
```

#### 1460. `bundles/bloxd.io/main.css` (Changed code · before: `L17993` → after: `L19793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19793) · [Before (L17993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17993)

```diff
-   .NotificationToasts .NotificationToast .NotificationToastButtons .NotificationToastClose:active {
+   .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardFooter .ProfileCardRemoveFriend:active {
```

#### 1461. `bundles/bloxd.io/main.css` (Changed code · before: `L17998-L17999` → after: `L19798-L19799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19798-L19799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19798-L19799) · [Before (L17998-L17999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L17998-L17999)

```diff
- .NotificationToasts .NotificationToast .NotificationToastButtons .KeyboardButtonRepresentation {
-   font-size: .8rem
+ .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardFooter .ProfileCardViewProfile {
+   margin-left: auto
```

#### 1462. `bundles/bloxd.io/main.css` (Changed code · before: `L18002-L18005` → after: `L19802-L19804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19802-L19804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19802-L19804) · [Before (L18002-L18005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L18002-L18005)

```diff
- @keyframes purchasedToastIn {
-   0% {
-     opacity: 0;
-     transform: translateX(110%) scale(.85)
+ @media(hover:hover) {
+   .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardFooter .ProfileCardViewProfile:hover {
+     color: #f2f2f2
```

#### 1463. `bundles/bloxd.io/main.css` (Changed code · before: `L18008-L18011` → after: `L19808-L19810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19808-L19810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19808-L19810) · [Before (L18008-L18011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L18008-L18011)

```diff
-   55% {
-     opacity: 1;
-     transform: translateX(-5%) scale(1.04)
-   }
+ .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardFooter .ProfileCardViewProfile.pad-focused {
+   color: #f2f2f2
+ }
```

#### 1464. `bundles/bloxd.io/main.css` (Changed code · before: `L18013-L18014` → after: `L19812-L19814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19812-L19814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19812-L19814) · [Before (L18013-L18014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L18013-L18014)

```diff
-   75% {
-     transform: translateX(2%) scale(.99)
+ @media(hover:none) {
+   .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardFooter .ProfileCardViewProfile:active {
+     color: #f2f2f2
```

#### 1465. `bundles/bloxd.io/main.css` (Changed code · before: `L18017-L18019` → after: `L19818-L19830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19818-L19830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19818-L19830) · [Before (L18017-L18019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L18017-L18019)

```diff
-   to {
-     transform: none
-   }
+ .ProfileCardHost.Sheet .ProfileCard {
+   animation: ProfileCardSheetIn .15s ease-out;
+   border-bottom: none;
+   bottom: 0;
+   flex-direction: column;
+   height: 40rem;
+   left: 0;
+   max-height: 90vh;
+   max-width: none;
+   padding-bottom: env(safe-area-inset-bottom);
+   right: 0;
+   transition: transform .15s;
+   width: auto
```

#### 1466. `bundles/bloxd.io/main.css` (Changed code · before: `L18022-L18025` → after: `L19833-L19836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19833-L19836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19833-L19836) · [Before (L18022-L18025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L18022-L18025)

```diff
- @keyframes purchasedToastGlow {
-   0% {
-     box-shadow: 0 0 1.6rem .3rem #ffb914
-   }
+ .ProfileCardHost.Sheet .ProfileCard .ProfileCardGrabber {
+   background-color: #303a59;
+   order: -2
+ }
```

#### 1467. `bundles/bloxd.io/main.css` (Changed code · before: `L18027-L18029` → after: `L19838-L19842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19838-L19842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19838-L19842) · [Before (L18027-L18029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L18027-L18029)

```diff
-   to {
-     box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32)
-   }
+ .ProfileCardHost.Sheet .ProfileCard .ProfileCardModelPanel {
+   height: 12rem;
+   min-height: 0;
+   order: -1;
+   width: 100%
```

#### 1468. `bundles/bloxd.io/main.css` (Changed code · before: `L18032-L18034` → after: `L19845-L19847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19845-L19847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19845-L19847) · [Before (L18032-L18034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L18032-L18034)

```diff
- @keyframes purchasedToastShine {
-   0% {
-     transform: translateX(-100%)
+ @media(max-height:500px) {
+   .ProfileCardHost .ProfileCard .ProfileCardModelPanel {
+     min-height: 0
```

#### 1469. `bundles/bloxd.io/main.css` (Changed code · before: `L18037-L18038` → after: `L19850-L19851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19850-L19851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19850-L19851) · [Before (L18037-L18038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L18037-L18038)

```diff
-   to {
-     transform: translateX(350%)
+   .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardGames {
+     display: none
```

#### 1470. `bundles/bloxd.io/main.css` (Changed code · before: `L18042-L18048` → after: `L19855-L19857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19855-L19857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19855-L19857) · [Before (L18042-L18048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L18042-L18048)

```diff
- @keyframes purchasedToastArtPop {
-   0% {
-     transform: scale(0) rotate(-20deg)
-   }
- 
-   60% {
-     transform: scale(1.25) rotate(6deg)
+ @keyframes ProfileCardShimmer {
+   to {
+     background-position: -200% 0
```

#### 1471. `bundles/bloxd.io/main.css` (Changed code · before: `L18051-L18052` → after: `L19861-L19863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19861-L19863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19861-L19863) · [Before (L18051-L18052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L18051-L18052)

```diff
-   80% {
-     transform: scale(.95) rotate(-2deg)
+ @keyframes ProfileCardSheetIn {
+   0% {
+     transform: translateY(100%)
```

#### 1472. `bundles/bloxd.io/main.css` (Changed code · before: `L18055-L18057` → after: `L19867-L19883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19867-L19883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19867-L19883) · [Before (L18055-L18057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L18055-L18057)

```diff
-   to {
-     transform: none
-   }
+ .PlayerExclusionButton {
+   align-items: center;
+   background: none;
+   border: none;
+   box-sizing: content-box;
+   color: inherit;
+   cursor: pointer;
+   display: inline-flex;
+   font: inherit;
+   gap: .3em;
+   letter-spacing: inherit;
+   line-height: inherit;
+   margin: 0;
+   padding: 0;
+   text-align: inherit;
+   text-shadow: inherit;
+ ... (1 more added lines; see GitHub link above)
```

#### 1473. `bundles/bloxd.io/main.css` (Changed code · before: `L18060-L18072` → after: `L19886-L19888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19886-L19888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19886-L19888) · [Before (L18060-L18072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L18060-L18072)

```diff
- @keyframes purchasedToastEyebrowIn {
-   0% {
-     opacity: 0;
-     transform: translateY(.6rem) scale(.6)
-   }
- 
-   70% {
-     opacity: 1;
-     transform: translateY(-.1rem) scale(1.15)
-   }
- 
-   to {
-     transform: none
+ @media(hover:hover) {
+   .PlayerExclusionButton.PlayerExclusionButton-block:hover {
+     color: #ff8a80
```

#### 1474. `bundles/bloxd.io/main.css` (Changed code · before: `L18076-L18079` → after: `L19892-L19893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19892-L19893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19892-L19893) · [Before (L18076-L18079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L18076-L18079)

```diff
- .NotificationToasts .NotificationToast.PurchasedToast {
-   animation: purchasedToastIn .6s cubic-bezier(.2, .9, .3, 1) backwards, purchasedToastGlow 1.4s ease-out .35s backwards;
-   border-color: #ffb914;
-   position: relative
+ .PlayerExclusionButton.PlayerExclusionButton-block.pad-focused {
+   color: #ff8a80
```

#### 1475. `bundles/bloxd.io/main.css` (Changed code · before: `L18082-L18086` → after: `L19896-L19899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19896-L19899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19896-L19899) · [Before (L18082-L18086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L18082-L18086)

```diff
- .NotificationToasts .NotificationToast.PurchasedToast .PurchasedToastShine {
-   inset: 0;
-   overflow: hidden;
-   pointer-events: none;
-   position: absolute
+ @media(hover:none) {
+   .PlayerExclusionButton.PlayerExclusionButton-block:active {
+     color: #ff8a80
+   }
```

#### 1476. `bundles/bloxd.io/main.css` (Changed code · before: `L18089-L18091` → after: `L19902-L19903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19902-L19903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19902-L19903) · [Before (L18089-L18091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L18089-L18091)

```diff
- .NotificationToasts .NotificationToast.PurchasedToast .PurchasedToastShine:after {
-   animation: purchasedToastShine .9s ease-in-out .5s both;
-   background: linear-gradient(105deg, transparent, hsla(42, 96%, 72%, .45), transparent);
+ .DebugOverlay {
+   background: rgba(26, 31, 46, .9);
```

#### 1477. `bundles/bloxd.io/main.css` (Changed code · before: `L18093` → after: `L19905-L19907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19905-L19907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19905-L19907) · [Before (L18093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L18093)

```diff
-   content: "";
+   color: #cfcfcf;
+   font-family: Consolas, Courier New, monospace;
+   font-size: .75rem;
```

#### 1478. `bundles/bloxd.io/main.css` (Changed code · before: `L18095-L18104` → after: `L19909-L19919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19909-L19919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19909-L19919) · [Before (L18095-L18104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L18095-L18104)

```diff
-   position: absolute;
-   top: 0;
-   transform: translateX(-100%);
-   width: 35%
- }
- 
- .NotificationToasts .NotificationToast.PurchasedToast .PurchasedToastArt {
-   animation: purchasedToastArtPop .6s cubic-bezier(.2, .9, .3, 1) .25s backwards;
-   height: 3.9rem;
-   width: 3.9rem
+   line-height: 1.5;
+   max-height: 90vh;
+   max-width: 34rem;
+   min-width: 15rem;
+   overflow-y: auto;
+   padding: .5rem;
+   pointer-events: none;
+   position: fixed;
+   width: -moz-fit-content;
+   width: fit-content;
+   z-index: 99999999999
```

#### 1479. `bundles/bloxd.io/main.css` (Changed code · before: `L18107-L18108` → after: `L19922-L19923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19922-L19923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19922-L19923) · [Before (L18107-L18108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L18107-L18108)

```diff
- .NotificationToasts .NotificationToast.PurchasedToast .PurchasedToastEyebrow {
-   animation: purchasedToastEyebrowIn .5s cubic-bezier(.2, .9, .3, 1) .4s backwards;
+ .DebugOverlay .DebugOverlayHeader {
+   border-bottom: .1rem solid hsla(0, 0%, 51%, .2);
```

#### 1480. `bundles/bloxd.io/main.css` (Changed code · before: `L18110-L18113` → after: `L19925-L19928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19925-L19928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19925-L19928) · [Before (L18110-L18113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L18110-L18113)

```diff
-   font-size: max(.85rem, 11px);
-   font-weight: 900;
-   text-transform: uppercase;
-   transform-origin: left center
+   font-size: .75rem;
+   font-weight: 700;
+   margin-bottom: .4rem;
+   padding-bottom: .25rem
```

#### 1481. `bundles/bloxd.io/main.css` (Changed code · before: `L18116-L18123` → after: `L19931-L19933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19931-L19933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19931-L19933) · [Before (L18116-L18123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L18116-L18123)

```diff
- @media(prefers-reduced-motion:reduce) {
-   .NotificationToasts .NotificationToast.PurchasedToast {
-     animation-duration: .25s;
-     animation-fill-mode: backwards;
-     animation-iteration-count: 1;
-     animation-name: topRightStackIn;
-     animation-timing-function: cubic-bezier(.2, .8, .2, 1)
-   }
+ .DebugOverlay .DebugOverlaySection {
+   margin-bottom: .4rem
+ }
```

#### 1482. `bundles/bloxd.io/main.css` (Changed code · before: `L18125-L18129` → after: `L19935-L19936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19935-L19936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19935-L19936) · [Before (L18125-L18129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L18125-L18129)

```diff
-   .NotificationToasts .NotificationToast.PurchasedToast .PurchasedToastArt,
-   .NotificationToasts .NotificationToast.PurchasedToast .PurchasedToastEyebrow,
-   .NotificationToasts .NotificationToast.PurchasedToast .PurchasedToastShine:after {
-     animation: none
-   }
+ .DebugOverlay .DebugOverlaySection:last-child {
+   margin-bottom: 0
```

#### 1483. `bundles/bloxd.io/main.css` (Changed code · before: `L18132` → after: `L19939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19939) · [Before (L18132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L18132)

```diff
- .SeasonPassRewardTile {
+ .DebugOverlay .DebugOverlaySection .DebugOverlaySectionTitle {
```

#### 1484. `bundles/bloxd.io/main.css` (Changed code · before: `L18134-L18137` → after: `L19941-L19946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19941-L19946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19941-L19946) · [Before (L18134-L18137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L18134-L18137)

```diff
-   background-color: #3c4b68;
-   border: 1px solid #0f0f0f;
-   box-sizing: border-box;
-   color: #fff;
+   background: none;
+   border: none;
+   box-sizing: content-box;
+   color: inherit;
+   color: #4f94f1;
+   cursor: pointer;
```

#### 1485. `bundles/bloxd.io/main.css` (Changed code · before: `L18141-L18143` → after: `L19949-L19961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19949-L19961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19949-L19961) · [Before (L18141-L18143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L18141-L18143)

```diff
-   justify-content: center;
-   margin: 0;
-   position: relative
+   font-weight: 700;
+   gap: .3rem;
+   letter-spacing: inherit;
+   line-height: inherit;
+   margin: 0 0 .125rem;
+   padding: 0;
+   pointer-events: auto;
+   text-align: inherit;
+   text-shadow: inherit;
+   text-transform: inherit;
+   -webkit-user-select: none;
+   user-select: none;
+   width: 100%
```

#### 1486. `bundles/bloxd.io/main.css` (Changed code · before: `L18146-L18147` → after: `L19964-L19967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19964-L19967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19964-L19967) · [Before (L18146-L18147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L18146-L18147)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-hyper {
-   background-color: #604c20
+ @media(hover:hover) {
+   .DebugOverlay .DebugOverlaySection .DebugOverlaySectionTitle:hover {
+     color: #ffb914
+   }
```

#### 1487. `bundles/bloxd.io/main.css` (Changed code · before: `L18150-L18153` → after: `L19970-L19971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19970-L19971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19970-L19971) · [Before (L18150-L18153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L18150-L18153)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-small {
-   gap: 0;
-   height: 2.5rem;
-   width: 2.75rem
+ .DebugOverlay .DebugOverlaySection .DebugOverlaySectionTitle.pad-focused {
+   color: #ffb914
```

#### 1488. `bundles/bloxd.io/main.css` (Changed code · before: `L18156-L18157` → after: `L19974-L19977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19974-L19977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19974-L19977) · [Before (L18156-L18157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L18156-L18157)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-small .SeasonPassRewardIcon {
-   font-size: 1.1rem
+ @media(hover:none) {
+   .DebugOverlay .DebugOverlaySection .DebugOverlaySectionTitle:active {
+     color: #ffb914
+   }
```

#### 1489. `bundles/bloxd.io/main.css` (Changed code · before: `L18160-L18161` → after: `L19980-L19981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19980-L19981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19980-L19981) · [Before (L18160-L18161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L18160-L18161)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-small .SeasonPassRewardTileHyperMark,
- .SeasonPassRewardTile.SeasonPassRewardTile-small .SeasonPassRewardTileStateMark {
+ .DebugOverlay .DebugOverlaySection .DebugOverlaySectionTitle .DebugOverlaySectionArrow {
+   color: #a4a4a4;
```

#### 1490. `bundles/bloxd.io/main.css` (Changed code · before: `L18165-L18170` → after: `L19985-L19989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19985-L19989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19985-L19989) · [Before (L18165-L18170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L18165-L18170)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-large {
-   --tileRing: 0 0 0 0 transparent;
-   --tileFrame: inset 0 0.25rem 0 hsla(0, 0%, 95%, .1), inset 0 -0.3rem 0 rgba(26, 31, 46, .6);
-   box-shadow: var(--tileRing), var(--tileFrame), .2rem .25rem 0 rgba(0, 0, 0, .32);
-   justify-content: flex-start;
-   min-width: 0
+ .DebugOverlay .DebugOverlaySection .DebugOverlayEntry {
+   display: flex;
+   gap: .75rem;
+   justify-content: space-between;
+   padding: .15rem .25rem .1rem
```

#### 1491. `bundles/bloxd.io/main.css` (Changed code · before: `L18173-L18182` → after: `L19992-L19993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19992-L19993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19992-L19993) · [Before (L18173-L18182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L18173-L18182)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-large .SeasonPassRewardIcon {
-   container-type: size;
-   align-self: stretch;
-   background: radial-gradient(circle closest-side, #394980, transparent);
-   box-sizing: border-box;
-   flex: 1 1;
-   font-size: 3.75rem;
-   min-height: 0;
-   overflow: hidden;
-   padding: .4rem
+ .DebugOverlay .DebugOverlaySection .DebugOverlayEntry:nth-child(2n) {
+   background: hsla(0, 0%, 51%, .2)
```

#### 1492. `bundles/bloxd.io/main.css` (Changed code · before: `L18185-L18187` → after: `L19996-L19998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R19996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L19996-L19998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L19996-L19998) · [Before (L18185-L18187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L18185-L18187)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-large .SeasonPassRewardIcon .SeasonPassRewardIconPreview {
-   height: min(100cqw, 100cqh);
-   width: min(100cqw, 100cqh)
+ .DebugOverlay .DebugOverlaySection .DebugOverlayEntry .DebugOverlayLabel {
+   color: #cfcfcf;
+   white-space: nowrap
```

#### 1493. `bundles/bloxd.io/main.css` (Changed code · before: `L18190-L18203` → after: `L20001-L20004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R20001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L20001-L20004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L20001-L20004) · [Before (L18190-L18203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L18190-L18203)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-large .SeasonPassRewardTileName {
-   align-items: center;
-   align-self: stretch;
-   background-color: rgba(26, 31, 46, .6);
-   border-top: 1px solid #0f0f0f;
-   box-sizing: border-box;
-   display: flex;
-   flex: none;
-   font-size: .85rem;
-   height: 3.1rem;
-   justify-content: center;
-   line-height: 1.2;
-   padding: 0 .4rem .3rem;
-   text-align: center
+ .DebugOverlay .DebugOverlaySection .DebugOverlayEntry .DebugOverlayValue {
+   color: #f2f2f2;
+   text-align: right;
+   word-break: break-all
```

#### 1494. `bundles/bloxd.io/main.css` (Changed code · before: `L18206-L18214` → after: `L20007-L20011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R20007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L20007-L20011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L20007-L20011) · [Before (L18206-L18214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L18206-L18214)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-large .SeasonPassRewardTileName .SeasonPassRewardTileNameText {
-   -webkit-line-clamp: 2;
-   -webkit-box-orient: vertical;
-   display: -webkit-box;
-   overflow-x: hidden;
-   overflow-y: hidden;
-   text-overflow: ellipsis;
-   white-space: nowrap;
-   white-space: normal
+ .DebugOverlay .DebugOverlaySection .DebugOverlayEntry .DebugOverlayToggle {
+   cursor: pointer;
+   min-width: 2.5rem;
+   padding: 0 .35rem;
+   pointer-events: auto
```

#### 1495. `bundles/bloxd.io/main.css` (Changed code · before: `L18217-L18220` → after: `L20014-L20019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R20014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L20014-L20019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L20014-L20019) · [Before (L18217-L18220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L18217-L18220)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-large.SeasonPassRewardTile-hyper {
-   --tileFrame: inset 0 0.4rem 0 hsla(0, 0%, 95%, .1);
-   background: linear-gradient(165deg, #545efa, #222a9f 55%, #1a1f2e);
-   border: 2px solid #b6830e
+ @media(pointer:coarse) {
+   .DebugOverlay .DebugOverlaySection .DebugOverlayEntry .DebugOverlayToggle {
+     box-sizing: border-box;
+     min-height: 44px;
+     min-width: 44px
+   }
```

#### 1496. `bundles/bloxd.io/main.css` (Changed code · before: `L18223-L18224` → after: `L20022-L20026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R20022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L20022-L20026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L20022-L20026) · [Before (L18223-L18224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L18223-L18224)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-large.SeasonPassRewardTile-hyper .SeasonPassRewardIcon {
-   background: radial-gradient(circle closest-side, #2e80ee, transparent)
+ .DebugOverlay .DebugOverlaySection .DebugOverlayEntry .DebugOverlayToggle {
+   background: hsla(0, 0%, 51%, .35);
+   border: .1rem solid hsla(0, 0%, 51%, .5);
+   color: #a4a4a4;
+   font: inherit
```

#### 1497. `bundles/bloxd.io/main.css` (Changed code · before: `L18227-L18228` → after: `L20029-L20032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R20029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L20029-L20032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L20029-L20032) · [Before (L18227-L18228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L18227-L18228)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-large.SeasonPassRewardTile-hyper .SeasonPassRewardTileName {
-   border-top: 2px solid #b6830e
+ .DebugOverlay .DebugOverlaySection .DebugOverlayEntry .DebugOverlayToggle.DebugOverlayToggleOn {
+   background: #36e785;
+   border-color: #36e785;
+   color: #1a1f2e
```

#### 1498. `bundles/bloxd.io/main.css` (Changed code · before: `L18231-L18232` → after: `L20035-L20061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R20035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L20035-L20061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L20035-L20061) · [Before (L18231-L18232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L18231-L18232)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-large.SeasonPassRewardTile-claimed .SeasonPassRewardTileName {
-   background-color: #0f651b
+ @media(hover:hover) {
+   .DebugOverlay .DebugOverlaySection .DebugOverlayEntry .DebugOverlayToggle:hover {
+     border-color: #ffb914
+   }
+ }
+ 
+ .DebugOverlay .DebugOverlaySection .DebugOverlayEntry .DebugOverlayToggle.pad-focused {
+   border-color: #ffb914
+ }
+ 
+ @media(hover:none) {
+   .DebugOverlay .DebugOverlaySection .DebugOverlayEntry .DebugOverlayToggle:active {
+     border-color: #ffb914
+   }
+ }
+ 
+ ... (11 more added lines; see GitHub link above)
```

#### 1499. `bundles/bloxd.io/main.css` (Changed code · before: `L18235-L18236` → after: `L20064-L20065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R20064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L20064-L20065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L20064-L20065) · [Before (L18235-L18236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L18235-L18236)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-large.SeasonPassRewardTile-claimable {
-   --tileRing: 0 0 0 3px #ffb914, 0 0 1.4rem 0.25rem rgba(255, 185, 20, .55)
+ .DebugOverlay .DebugOverlaySection .DebugOverlayTable td {
+   color: #f2f2f2
```

#### 1500. `bundles/bloxd.io/main.css` (Changed code · before: `L18239-L18240` → after: `L20068-L20069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R20068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L20068-L20069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L20068-L20069) · [Before (L18239-L18240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L18239-L18240)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-large.SeasonPassRewardTile-claimable.SeasonPassRewardTile-hyper {
-   border-color: #ffb914
+ .DebugOverlay .DebugOverlaySection .DebugOverlayTable td.DebugOverlayTone-good {
+   color: #36e785
```

#### 1501. `bundles/bloxd.io/main.css` (Changed code · before: `L18243-L18244` → after: `L20072-L20073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R20072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L20072-L20073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L20072-L20073) · [Before (L18243-L18244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L18243-L18244)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-large.SeasonPassRewardTile-claimable .SeasonPassRewardIcon {
-   background: radial-gradient(circle closest-side, #b6830e, transparent)
+ .DebugOverlay .DebugOverlaySection .DebugOverlayTable td.DebugOverlayTone-bad {
+   color: #fc6464
```
