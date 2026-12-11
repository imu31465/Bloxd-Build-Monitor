# Changed — Bundle Modifications Report (Part 006 / 118)

- **Updated at**: `2026-12-12T01:22 JST`
- **Part**: `6 / 118` (**364** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 005](part-005.md) · [Part 007 →](part-007.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/138.css` (u5xdw.1043d2f9 → bvbs3a.145410a6 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/css/138.css` (1536 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2)

#### 1087. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11263-L11269` → after: `L6770-L6772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R6770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L6770-L6772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L6770-L6772) · [Before (L11263-L11269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11263-L11269)

```diff
- .AuraBarWrapper .AuraBarLabel .AuraBarLabelImage,
- .AuraBarWrapper .AuraBarLabel .Confetti img {
-   -ms-interpolation-mode: nearest-neighbor;
-   image-rendering: optimizeSpeed;
-   image-rendering: -o-crisp-edges;
-   image-rendering: pixelated;
-   image-rendering: optimize-contrast
+ .DailyDropReveal .DailyDropRevealEquip .DailyDropRevealProgress {
+   color: #d2d2d2;
+   font-size: 1rem
```

#### 1088. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11272-L11275` → after: `L6775-L6778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R6775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L6775-L6778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L6775-L6778) · [Before (L11272-L11275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11272-L11275)

```diff
- .AuraBarWrapper .AuraBarLabel .AuraBarLabelImage {
-   height: 1rem;
-   width: 1rem
- }
+ @media(prefers-reduced-motion:reduce) {
+   .DailyDropReveal .DailyDropRevealStage .DailyDropRevealPiece {
+     animation: dailyDropRevealFadeIn .2s linear
+   }
```

#### 1089. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11277-L11278` → after: `L6780-L6782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R6780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L6780-L6782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L6780-L6782) · [Before (L11277-L11278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11277-L11278)

```diff
- .AuraBarWrapper .AuraBarLabel .AuraBarLabelText {
-   padding-bottom: .1rem
+   .DailyDropReveal.DailyDropRevealShrinking .DailyDropRevealStage .DailyDropRevealPiece {
+     animation: dailyDropRevealFadeOut .3s linear forwards
+   }
```

#### 1090. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11281-L11296` → after: `L6785-L6789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R6785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L6785-L6789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L6785-L6789) · [Before (L11281-L11296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11281-L11296)

```diff
- .AuraBarWrapper .AuraBar {
-   align-items: center;
-   background-color: #22283b;
-   border: 2px solid #0ec28c;
-   border-radius: 0;
-   box-sizing: border-box;
-   display: flex;
-   height: 100%;
-   justify-content: center;
-   left: 0;
-   overflow: hidden;
-   position: relative;
-   top: 0;
-   width: 100%;
-   z-index: 1
- }
+ @keyframes dailyDropRevealPieceIn {
+   0% {
+     opacity: 0;
+     transform: scale(.4)
+   }
```

#### 1091. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11298-L11304` → after: `L6791-L6794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R6791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L6791-L6794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L6791-L6794) · [Before (L11298-L11304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11298-L11304)

```diff
- .AuraBarWrapper .AuraBar .AuraBarBackground {
-   background: linear-gradient(100deg, #07940e, #0ec28c 125%);
-   height: 100%;
-   left: 0;
-   position: absolute;
-   top: 0;
-   width: calc(var(--perc)*100%)
+   to {
+     opacity: 1;
+     transform: scale(1)
+   }
```

#### 1092. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11307-L11317` → after: `L6797-L6801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R6797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L6797-L6801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L6797-L6801) · [Before (L11307-L11317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11307-L11317)

```diff
- .MiddleScreenBar {
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   height: .75rem;
-   left: 50%;
-   margin-top: 1.1rem;
-   opacity: .3;
-   overflow: hidden;
-   position: absolute;
-   top: 50%;
-   width: 4rem
+ @keyframes dailyDropRevealPieceShrink {
+   to {
+     opacity: 0;
+     transform: translateX(calc(min(11rem, 30vw)/2 + 2.25rem)) scale(.25)
+   }
```

#### 1093. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11320-L11328` → after: `L6804-L6807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R6804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L6804-L6807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L6804-L6807) · [Before (L11320-L11328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11320-L11328)

```diff
- .MiddleScreenBar .MiddleScreenBarFill {
-   background-color: #fff;
-   border-right: 2px solid #0f0f0f;
-   height: 100%;
-   left: 0;
-   position: absolute;
-   top: 0;
-   transform-origin: left;
-   width: 100%
+ @keyframes dailyDropRevealFadeIn {
+   0% {
+     opacity: 0
+   }
```

#### 1094. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11331-L11342` → after: `L6810-L6813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R6810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L6810-L6813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L6810-L6813) · [Before (L11331-L11342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11331-L11342)

```diff
- .UpdateCountdownBanner {
-   background-color: rgba(26, 31, 46, .6);
-   color: #fff;
-   font-size: 1.3rem;
-   left: 50%;
-   max-width: 90%;
-   padding: .5rem 1.25rem;
-   pointer-events: none;
-   position: absolute;
-   text-align: center;
-   top: 18%;
-   transform: translateX(-50%)
+ @keyframes dailyDropRevealFadeOut {
+   to {
+     opacity: 0
+   }
```

#### 1095. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11345-L11349` → after: `L6816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R6816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L6816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L6816) · [Before (L11345-L11349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11345-L11349)

```diff
- .UpdateCountdownBannerTitle {
-   color: #fcd373;
-   font-size: 1.7rem;
-   font-weight: 700
- }
+ @keyframes loginResumeHighlight {
```

#### 1096. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11351-L11366` → after: `L6818-L6822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R6818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L6818-L6822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L6818-L6822) · [Before (L11351-L11366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11351-L11366)

```diff
- .SleepingOverlay {
-   align-items: center;
-   background-color: rgba(26, 31, 46, .85);
-   contain: layout style paint;
-   display: flex;
-   flex-direction: column;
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
+   0%,
+   to {
+     filter: none;
+     transform: scale(1)
+   }
```

#### 1097. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11368-L11369` → after: `L6824-L6827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R6824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L6824-L6827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L6824-L6827) · [Before (L11368-L11369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11368-L11369)

```diff
- .SleepingOverlay.enter {
-   opacity: 0
+   50% {
+     filter: drop-shadow(0 0 .8rem rgba(255, 206, 91, .9));
+     transform: scale(1.08)
+   }
```

#### 1098. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11372-L11374` → after: `L6830-L6839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R6830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L6830-L6839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L6830-L6839) · [Before (L11372-L11374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11372-L11374)

```diff
- .SleepingOverlay.enter-active,
- .SleepingOverlay.exit {
-   opacity: 1
+ .NewPlayerDealClock {
+   --boxBackground: #171d33;
+   align-items: center;
+   color: #fff;
+   display: inline-flex;
+   font-size: 1rem;
+   font-weight: 900;
+   gap: .4rem;
+   padding: .15rem .6rem;
+   white-space: nowrap
```

#### 1099. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11377-L11378` → after: `L6842-L6845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R6842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L6842-L6845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L6842-L6845) · [Before (L11377-L11378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11377-L11378)

```diff
- .SleepingOverlay.exit-active {
-   opacity: 0
+ .NewPlayerDealClock svg {
+   color: #ffb914;
+   height: .95em;
+   width: .95em
```

#### 1100. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11381-L11384` → after: `L6848-L6849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R6848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L6848-L6849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L6848-L6849) · [Before (L11381-L11384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11381-L11384)

```diff
- .SleepingOverlay .SleepingOverlayBody {
-   box-sizing: border-box;
-   flex-direction: column;
-   padding: 0 1rem
+ .NewPlayerDealClock.NewPlayerDealClockBig {
+   font-size: 1.2rem
```

#### 1101. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11387-L11394` → after: `L6852-L6857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R6852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L6852-L6857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L6852-L6857) · [Before (L11387-L11394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11387-L11394)

```diff
- .SleepingOverlay .SleepingOverlayBody,
- .SleepingOverlay .SleepingOverlayBody .SleepingOverlayPerkList {
-   align-items: center;
-   display: flex;
-   gap: 1.5rem;
-   justify-content: center;
-   min-width: auto;
-   width: 100%
+ .NewPlayerDealPacks {
+   grid-row-gap: .8rem;
+   align-items: stretch;
+   display: grid;
+   min-width: 0;
+   row-gap: .8rem
```

#### 1102. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11397` → after: `L6860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R6860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L6860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L6860) · [Before (L11397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11397)

```diff
- .SleepingOverlay .SleepingOverlayBody .SleepingOverlayPerkList .ButtonBody {
+ .NewPlayerDealPacks .NewPlayerDealPack {
```

#### 1103. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11400-L11404` → after: `L6864-L6866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R6864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L6864-L6866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L6864-L6866) · [Before (L11400-L11404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11400-L11404)

```diff
-   flex-direction: column;
-   font-weight: 800;
-   gap: 0;
-   justify-content: center;
-   padding: .5rem 1rem
+   gap: 1rem;
+   min-width: 0;
+   padding: .4rem .8rem
```

#### 1104. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11407` → after: `L6869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R6869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L6869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L6869) · [Before (L11407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11407)

```diff
- .SleepingOverlay .SleepingOverlayBody .SleepingOverlayPerkList .ButtonBody .SleepingOverlayPerkTitle {
+ .NewPlayerDealPacks .NewPlayerDealPack .NewPlayerDealPackArt {
```

#### 1105. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11410-L11411` → after: `L6872-L6873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R6872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L6872-L6873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L6872-L6873) · [Before (L11410-L11411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11410-L11411)

```diff
-   font-size: 2rem;
-   font-weight: 800;
+   flex: 0 0 7rem;
+   height: 5.2rem;
```

#### 1106. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11413` → after: `L6875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R6875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L6875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L6875) · [Before (L11413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11413)

```diff
-   min-width: auto
+   position: relative
```

#### 1107. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11416-L11427` → after: `L6878-L6881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R6878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L6878-L6881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L6878-L6881) · [Before (L11416-L11427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11416-L11427)

```diff
- .SleepingOverlay .SleepingOverlayBody .SleepingOverlayPerkList .ButtonBody .SleepingOverlayPerkDescription {
-   -webkit-line-clamp: 2;
-   -webkit-box-orient: vertical;
-   color: #cfcfcf;
-   display: -webkit-box;
-   font-size: 1.25rem;
-   font-weight: 700;
-   overflow-x: hidden;
-   overflow-y: hidden;
-   text-overflow: ellipsis;
-   white-space: nowrap;
-   white-space: normal
+ .NewPlayerDealPacks .NewPlayerDealPack .NewPlayerDealPackArt img {
+   max-height: 100%;
+   max-width: 100%;
+   object-fit: contain
```

#### 1108. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11430-L11434` → after: `L6884-L6898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R6884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L6884-L6898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L6884-L6898) · [Before (L11430-L11434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11430-L11434)

```diff
- .SleepingOverlay .SleepingOverlayBody .SleepingOverlayPerkBottom {
-   align-items: center;
-   display: flex;
-   justify-content: center;
-   width: 100%
+ .NewPlayerDealPacks .NewPlayerDealPack .NewPlayerDealPackArt .NewPlayerDealTag {
+   --boxBackground: #ffb914;
+   color: #171d33;
+   font-size: 1rem;
+   font-weight: 900;
+   left: -.6rem;
+   letter-spacing: .02em;
+   line-height: 1.15;
+   padding: .1rem .55rem;
+   position: absolute;
+   rotate: -7deg;
+   text-shadow: none;
+   text-transform: uppercase;
+   top: -.5rem;
+   white-space: nowrap
```

#### 1109. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11437` → after: `L6901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R6901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L6901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L6901) · [Before (L11437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11437)

```diff
- .SleepingOverlay .SleepingOverlayBody .SleepingOverlayPerkBottom .SleepingOverlayPerkBottomSide {
+ .NewPlayerDealPacks .NewPlayerDealPack .NewPlayerDealPackText {
```

#### 1110. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11439-L11441` → after: `L6903-L6906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R6903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L6903-L6906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L6903-L6906) · [Before (L11439-L11441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11439-L11441)

```diff
-   flex: 12rem 1 1;
-   gap: .5rem;
-   justify-content: flex-end
+   flex: 1 1 auto;
+   flex-direction: column;
+   gap: .15rem;
+   min-width: 0
```

#### 1111. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11444-L11446` → after: `L6909-L6913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R6909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L6909-L6913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L6909-L6913) · [Before (L11444-L11446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11444-L11446)

```diff
- .SleepingOverlay .SleepingOverlayBody .SleepingOverlayPerkBottom .SleepingOverlayPerkBottomSide .SleepingOverlayBedIcon {
-   border-radius: 0;
-   font-size: 2rem
+ .NewPlayerDealPacks .NewPlayerDealPack .NewPlayerDealPackText .NewPlayerDealPackAmount {
+   color: #fff;
+   font-size: 1.8rem;
+   font-weight: 900;
+   text-shadow: -1px -1px 0 #171d33, -1px 0 0 #171d33, -1px 1px 0 #171d33, 0 -1px 0 #171d33, 0 0 0 #171d33, 0 1px 0 #171d33, 1px -1px 0 #171d33, 1px 0 0 #171d33, 1px 1px 0 #171d33
```

#### 1112. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11449-L11450` → after: `L6916-L6918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R6916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L6916-L6918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L6916-L6918) · [Before (L11449-L11450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11449-L11450)

```diff
- .SleepingOverlay .SleepingOverlayBody .SleepingOverlayPerkBottom .SleepingOverlayPerkBottomSide .SleepingOverlayBedIcon.SleepingOverlayBedIconActive {
-   border: 2px solid #ffb914
+ .NewPlayerDealPacks .NewPlayerDealPack .NewPlayerDealPackText .NewPlayerDealPackAmount .svg-inline--fa,
+ .NewPlayerDealPacks .NewPlayerDealPack .NewPlayerDealPackText .NewPlayerDealPackAmount.svg-inline--fa {
+   paint-order: stroke fill
```

#### 1113. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11453-L11455` → after: `L6921-L6926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R6921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L6921-L6926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L6921-L6926) · [Before (L11453-L11455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11453-L11455)

```diff
- .SleepingOverlay .SleepingOverlayBody .SleepingOverlayPerkBottom .SleepingOverlayPerkBottomSide .SleepingOverlayBedIcon:not(.SleepingOverlayBedIconActive) {
-   border: 2px solid #cfcfcf;
-   opacity: .4
+ .NewPlayerDealPacks .NewPlayerDealPack .NewPlayerDealPackText .NewPlayerDealPackAmount .svg-inline--fa path:only-of-type,
+ .NewPlayerDealPacks .NewPlayerDealPack .NewPlayerDealPackText .NewPlayerDealPackAmount.svg-inline--fa path:only-of-type {
+   stroke: #171d33;
+   vector-effect: non-scaling-stroke;
+   stroke-width: 2px;
+   stroke-linejoin: round
```

#### 1114. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11458-L11459` → after: `L6929-L6937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R6929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L6929-L6937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L6929-L6937) · [Before (L11458-L11459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11458-L11459)

```diff
- .SleepingOverlay .SleepingOverlayBody .SleepingOverlayPerkBottom .SleepingOverlayWakeUpButton {
-   font-size: 2rem
+ .NewPlayerDealPacks .NewPlayerDealPack .NewPlayerDealPackText .NewPlayerDealSplit {
+   align-self: center;
+   background-color: #1dd06d;
+   color: #171d33;
+   font-size: max(.8rem, 10px);
+   font-weight: 900;
+   padding: .05rem .4rem;
+   text-align: center;
+   text-shadow: none
```

#### 1115. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11462-L11468` → after: `L6940-L6942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R6940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L6940-L6942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L6940-L6942) · [Before (L11462-L11468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11462-L11468)

```diff
- .SleepingOverlay .SleepingOverlayBody .SleepingOverlayPerkBottom .SleepingOverlayWakeUpButton .ButtonBody {
-   align-items: center;
-   display: flex;
-   font-weight: 700;
-   justify-content: center;
-   min-width: 15rem;
-   padding: 1rem
+ .NewPlayerDealPacks .NewPlayerDealPack .NewPlayerDealBuy {
+   font-size: 1.15rem;
+   font-weight: 800
```

#### 1116. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11471-L11478` → after: `L6945-L6950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R6945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L6945-L6950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L6945-L6950) · [Before (L11471-L11478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11471-L11478)

```diff
- .CrosshairText {
-   font-size: 1.4rem;
-   left: 50%;
-   margin-left: 2rem;
-   pointer-events: none;
-   position: fixed;
-   top: 50%;
-   transform: translateY(-50%)
+ @media(pointer:coarse) {
+   .NewPlayerDealPacks .NewPlayerDealPack .NewPlayerDealBuy {
+     box-sizing: border-box;
+     min-height: 44px;
+     min-width: 44px
+   }
```

#### 1117. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11481-L11484` → after: `L6953-L6954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R6953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L6953-L6954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L6953-L6954) · [Before (L11481-L11484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11481-L11484)

```diff
- .CrosshairText.InteractPrompt {
-   align-items: center;
-   display: flex;
-   gap: .4em
+ .NewPlayerDealPacks .NewPlayerDealPack .NewPlayerDealBuy .ButtonBody {
+   white-space: normal
```

#### 1118. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11487-L11488` → after: `L6957-L6960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R6957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L6957-L6960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L6957-L6960) · [Before (L11487-L11488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11487-L11488)

```diff
- .CrosshairText.InteractPrompt .KeyboardButtonRepresentation {
-   margin-bottom: 0
+ .NewPlayerDealPacks .NewPlayerDealPack.NewPlayerDealPackHighlight {
+   animation: loginResumeHighlight .8s ease-in-out 3;
+   outline: 3px solid #fff;
+   outline-offset: -3px
```

#### 1119. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11491-L11493` → after: `L6963-L6967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R6963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L6963-L6967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L6963-L6967) · [Before (L11491-L11493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11491-L11493)

```diff
- .CrosshairText.InteractPrompt .KeyboardButtonRepresentation.ControllerButtonRepresentation {
-   --pad-glyph-size: 1.5em
- }
+ @media(orientation:portrait)and (max-width:600px) {
+   .NewPlayerDealPacks .NewPlayerDealPack {
+     gap: .5rem;
+     padding: .35rem .5rem
+   }
```

#### 1120. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11495-L11503` → after: `L6969-L6972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R6969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L6969-L6972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L6969-L6972) · [Before (L11495-L11503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11495-L11503)

```diff
- .TouchInteractHit {
-   bottom: calc(50% + 40px);
-   left: 50%;
-   padding: .5rem;
-   pointer-events: none;
-   position: fixed;
-   transform: translateX(-50%);
-   z-index: 5
- }
+   .NewPlayerDealPacks .NewPlayerDealPack .NewPlayerDealPackArt {
+     flex-basis: 4.6rem;
+     height: 3.8rem
+   }
```

#### 1121. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11505-L11508` → after: `L6974-L6978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R6974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L6974-L6978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L6974-L6978) · [Before (L11505-L11508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11505-L11508)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   .TouchInteractHit {
-     left: 35vw;
-     transform: none
+   .NewPlayerDealPacks .NewPlayerDealPack .NewPlayerDealPackArt .NewPlayerDealTag {
+     font-size: .8rem;
+     left: -.4rem;
+     padding: .02rem .3rem;
+     top: -.35rem
```

#### 1122. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11512-L11514` → after: `L6981-L6983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R6981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L6981-L6983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L6981-L6983) · [Before (L11512-L11514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11512-L11514)

```diff
- .TouchInteractHit {
-   --interact-scale: var(--hud-interact-scale, 1)
- }
+   .NewPlayerDealPacks .NewPlayerDealPack .NewPlayerDealPackText .NewPlayerDealPackAmount {
+     font-size: 1.35rem
+   }
```

#### 1123. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11516-L11517` → after: `L6985-L6987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R6985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L6985-L6987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L6985-L6987) · [Before (L11516-L11517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11516-L11517)

```diff
- .HudMove-interact .TouchInteractHit {
-   translate: calc(var(--hud-interact-dx, 0)*100vw) calc(var(--hud-interact-dy, 0)*var(--hud-viewport-height))
+   .NewPlayerDealPacks .NewPlayerDealPack .NewPlayerDealBuy {
+     font-size: .9rem
+   }
```

#### 1124. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11520-L11526` → after: `L6990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R6990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L6990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L6990) · [Before (L11520-L11526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11520-L11526)

```diff
- .TouchInteractHit .TouchInteractKey {
-   align-items: center;
-   background-color: var(--hud-key-face, rgba(60, 75, 104, .72));
-   border: 2px solid #0f0f0f;
-   box-shadow: inset 0 1.5px 0 var(--hud-key-bevel, #586e99), 0 3px 0 #1a1f2e;
-   box-sizing: border-box;
-   color: #fff;
+ .NewPlayerDealPacks .NewPlayerDealDivider {
```

#### 1125. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11530` → after: `L6993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R6993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L6993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L6993) · [Before (L11530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11530)

```diff
-   text-shadow: -1px -1px 0 #000, -1px 0 0 #000, -1px 1px 0 #000, 0 -1px 0 #000, 0 0 0 #000, 0 1px 0 #000, 1px -1px 0 #000, 1px 0 0 #000, 1px 1px 0 #000
+   padding: 0 1.1rem
```

#### 1126. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11533-L11535` → after: `L6996-L6999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R6996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L6996-L6999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L6996-L6999) · [Before (L11533-L11535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11533-L11535)

```diff
- .TouchInteractHit .TouchInteractKey .svg-inline--fa,
- .TouchInteractHit .TouchInteractKey.svg-inline--fa {
-   paint-order: stroke fill
+ .NewPlayerDealPacks .NewPlayerDealDivider i {
+   background-color: #ffb914;
+   display: block;
+   width: 4px
```

#### 1127. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11538-L11543` → after: `L7002-L7005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7002-L7005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7002-L7005) · [Before (L11538-L11543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11538-L11543)

```diff
- .TouchInteractHit .TouchInteractKey .svg-inline--fa path:only-of-type,
- .TouchInteractHit .TouchInteractKey.svg-inline--fa path:only-of-type {
-   stroke: #000;
-   vector-effect: non-scaling-stroke;
-   stroke-width: 2px;
-   stroke-linejoin: round
+ @media(orientation:portrait)and (max-width:600px) {
+   .NewPlayerDealPacks .NewPlayerDealDivider {
+     padding: 0 .5rem
+   }
```

#### 1128. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11546-L11554` → after: `L7008-L7011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7008-L7011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7008-L7011) · [Before (L11546-L11554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11546-L11554)

```diff
- .TouchInteractHit .TouchInteractKey {
-   flex-direction: row;
-   font-size: calc(1.1rem*var(--interact-scale));
-   gap: calc(.5rem*var(--interact-scale));
-   max-width: calc(30vw - 1rem);
-   min-height: max(36px, 44px*var(--interact-scale));
-   overflow: hidden;
-   padding: calc(.25rem*var(--interact-scale)) calc(1rem*var(--interact-scale)) calc(.25rem*var(--interact-scale)) calc(.3rem*var(--interact-scale));
-   white-space: nowrap
+ .NewPlayerDealPacks .NewPlayerDealUnder {
+   display: flex;
+   grid-column: 1/-1;
+   justify-content: center
```

#### 1129. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11557-L11560` → after: `L7014-L7022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7014-L7022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7014-L7022) · [Before (L11557-L11560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11557-L11560)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   .TouchInteractHit .TouchInteractKey {
-     max-width: calc(60vw - 1rem)
-   }
+ .NewPlayerDealPacks .NewPlayerDealUnder .NewPlayerDealLimit {
+   --boxBackground: #ffb914;
+   color: #171d33;
+   font-size: .95rem;
+   font-weight: 900;
+   letter-spacing: .02em;
+   padding: .1rem .7rem;
+   text-shadow: none;
+   white-space: nowrap
```

#### 1130. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11563-L11566` → after: `L7025-L7026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7025-L7026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7025-L7026) · [Before (L11563-L11566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11563-L11566)

```diff
- .TouchInteractHit .TouchInteractKey>:last-child {
-   overflow: hidden;
-   text-overflow: ellipsis;
-   white-space: nowrap
+ .NewPlayerDealPacks.NewPlayerDealPacksOne {
+   grid-template-columns: 1fr
```

#### 1131. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11569-L11578` → after: `L7029-L7031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7029-L7031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7029-L7031) · [Before (L11569-L11578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11569-L11578)

```diff
- .TouchInteractHit .TouchInteractKey .TouchInteractIcon {
-   align-items: center;
-   background-color: #ffb914;
-   color: #1a1f2e;
-   display: flex;
-   flex-shrink: 0;
-   font-size: calc(1rem*var(--interact-scale));
-   height: calc(34px*var(--interact-scale));
-   justify-content: center;
-   width: calc(34px*var(--interact-scale))
+ .NewPlayerDealPacks.NewPlayerDealPacksOne .NewPlayerDealPack .NewPlayerDealBuy {
+   flex: 0 1000 auto;
+   min-width: 11rem
```

#### 1132. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11581-L11582` → after: `L7034-L7037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7034-L7037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7034-L7037) · [Before (L11581-L11582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11581-L11582)

```diff
- .TouchKeysRound .TouchInteractHit .TouchInteractKey {
-   border-radius: 999px
+ @media(orientation:portrait)and (max-width:600px) {
+   .NewPlayerDealPacks.NewPlayerDealPacksOne .NewPlayerDealPack .NewPlayerDealBuy {
+     min-width: 7.6rem
+   }
```

#### 1133. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11585-L11586` → after: `L7040-L7041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7040-L7041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7040-L7041) · [Before (L11585-L11586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11585-L11586)

```diff
- .TouchKeysRound .TouchInteractHit .TouchInteractKey .TouchInteractIcon {
-   border-radius: 50%
+ .NewPlayerDealPacks.NewPlayerDealPacksTwo {
+   grid-template-columns: 1fr auto 1fr
```

#### 1134. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11589-L11590` → after: `L7044-L7047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7044-L7047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7044-L7047) · [Before (L11589-L11590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11589-L11590)

```diff
- .TouchInteractHit[data-pressing] {
-   transition: none
+ .NewPlayerDealPacks.NewPlayerDealPacksTwo .NewPlayerDealPack {
+   flex-direction: column;
+   gap: .4rem;
+   padding: .6rem
```

#### 1135. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11593-L11596` → after: `L7050-L7053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7050-L7053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7050-L7053) · [Before (L11593-L11596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11593-L11596)

```diff
- .TouchInteractHit[data-pressing] .TouchInteractKey {
-   background-color: var(--hud-key-pressed, rgba(75, 94, 130, .85));
-   box-shadow: inset 0 1.5px 0 var(--hud-key-bevel, #586e99), 0 1px 0 #1a1f2e;
-   transform: translateY(2px)
+ .NewPlayerDealPacks.NewPlayerDealPacksTwo .NewPlayerDealPack .NewPlayerDealPackArt {
+   flex: 0 0 auto;
+   height: 6.5rem;
+   width: 9rem
```

#### 1136. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11599-L11601` → after: `L7056-L7057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7056-L7057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7056-L7057) · [Before (L11599-L11601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11599-L11601)

```diff
- html.ScreenshotMode :is(#root, .WasmCameraLayer),
- html.ScreenshotMode :is(#root, .WasmCameraLayer) * {
-   visibility: hidden !important
+ .NewPlayerDealPacks.NewPlayerDealPacksTwo .NewPlayerDealPack .NewPlayerDealPackText {
+   align-items: center
```

#### 1137. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11604-L11612` → after: `L7060-L7062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7060-L7062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7060-L7062) · [Before (L11604-L11612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11604-L11612)

```diff
- .ScreenshotModeOverlay {
-   -webkit-touch-callout: none;
-   inset: 0;
-   pointer-events: none;
-   position: fixed;
-   touch-action: none;
-   user-select: none;
-   -webkit-user-select: none;
-   z-index: 16
+ .NewPlayerDealPacks.NewPlayerDealPacksTwo .NewPlayerDealPack .NewPlayerDealBuy {
+   align-self: stretch;
+   flex: 0 0 auto
```

#### 1138. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11615-L11622` → after: `L7065-L7069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7065-L7069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7065-L7069) · [Before (L11615-L11622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11615-L11622)

```diff
- .ScreenshotModeOverlay .ScreenshotModeViewfinder {
-   background: linear-gradient(#f2f2f2, #f2f2f2) 0 0/2.5rem 3px no-repeat, linear-gradient(#f2f2f2, #f2f2f2) 0 0/3px 2.5rem no-repeat, linear-gradient(#f2f2f2, #f2f2f2) 100% 0/2.5rem 3px no-repeat, linear-gradient(#f2f2f2, #f2f2f2) 100% 0/3px 2.5rem no-repeat, linear-gradient(#f2f … [truncated]
-   bottom: calc(var(--notchBottom) + 1rem);
-   left: calc(var(--notchLeft) + 1rem);
-   position: absolute;
-   right: calc(var(--notchRight) + 1rem);
-   top: calc(var(--notchTop) + 1rem)
- }
+ @media(orientation:portrait)and (max-width:600px) {
+   .NewPlayerDealPacks.NewPlayerDealPacksTwo .NewPlayerDealPack {
+     gap: .3rem;
+     padding: .4rem
+   }
```

#### 1139. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11624-L11628` → after: `L7071-L7073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7071-L7073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7071-L7073) · [Before (L11624-L11628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11624-L11628)

```diff
- @media(forced-colors:active) {
-   .ScreenshotModeOverlay .ScreenshotModeViewfinder {
-     background: linear-gradient(Highlight, Highlight) 0 0/2.5rem 3px no-repeat, linear-gradient(Highlight, Highlight) 0 0/3px 2.5rem no-repeat, linear-gradient(Highlight, Highlight) 100% 0/2.5rem 3px no-repeat, linear-gradient(Highlight, Highlight) 100% 0/3px 2.5rem no-repeat, li … [truncated]
-     color: CanvasText;
-     forced-color-adjust: none
+   .NewPlayerDealPacks.NewPlayerDealPacksTwo .NewPlayerDealPack .NewPlayerDealPackArt {
+     height: 4rem;
+     width: 5.5rem
```

#### 1140. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11631-L11632` → after: `L7076-L7077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7076-L7077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7076-L7077) · [Before (L11631-L11632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11631-L11632)

```diff
-   .ScreenshotModeOverlay .ScreenshotModeViewfinder>* {
-     forced-color-adjust: auto
+   .NewPlayerDealPacks.NewPlayerDealPacksTwo .NewPlayerDealPack .NewPlayerDealBuy {
+     font-size: .8rem
```

#### 1141. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11636-L11638` → after: `L7081-L7085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7081-L7085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7081-L7085) · [Before (L11636-L11638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11636-L11638)

```diff
- .ScreenshotModeOverlay .ScreenshotModeCentre,
- .ScreenshotModeOverlay .ScreenshotModeViewfinder {
-   filter: drop-shadow(0 0 .08rem rgba(0, 0, 0, .7))
+ .NewPlayerDealNotice {
+   --boxBackground: #171d33;
+   font-size: 1rem;
+   padding: .15rem .6rem;
+   text-align: center
```

#### 1142. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11641-L11648` → after: `L7088-L7105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7088-L7105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7088-L7105) · [Before (L11641-L11648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11641-L11648)

```diff
- .ScreenshotModeOverlay .ScreenshotModeCentre {
-   background: linear-gradient(#f2f2f2, #f2f2f2) 50%/100% 2px no-repeat, linear-gradient(#f2f2f2, #f2f2f2) 50%/2px 100% no-repeat;
-   height: 1.5rem;
-   left: 50%;
-   position: absolute;
-   top: 50%;
-   transform: translate(-50%, -50%);
-   width: 1.5rem
+ .NewPlayerDealBanner {
+   grid-gap: .6rem 1.4rem;
+   --boxArt: radial-gradient(circle at 50% 52%, #6b62e1, #463bd9 45%, #312998);
+   --boxArtOrigin: padding-box;
+   --boxArtPosition: 0 0;
+   --boxArtSize: auto;
+   --boxArtRepeat: repeat;
+   --boxEdgeColour: #ffb914;
+   align-items: center;
+   box-shadow: 0 0 1rem rgba(255, 185, 20, .45), inset 0 0 0 var(--boxRimWidth) var(--boxRimColour), 0 max(0px, -1*var(--boxOffset)) 0 calc(var(--boxEdgeWidth)*-1) var(--boxStripColour), 0 max(0px, -1*var(--boxOffset)) 0 0 var(--boxEdgeColour), var(--oldUiDropShadow, 0 0 transpare … [truncated]
+   box-sizing: border-box;
+   color: #fff;
+   display: grid;
+   gap: .6rem 1.4rem;
+   grid-template-columns: 15rem minmax(0, 1fr);
+   grid-template-rows: 1fr;
+ ... (2 more added lines; see GitHub link above)
```

#### 1143. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11651-L11656` → after: `L7108-L7112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7108-L7112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7108-L7112) · [Before (L11651-L11656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11651-L11656)

```diff
- .ScreenshotModeOverlay .ScreenshotModeFlash {
-   animation: ScreenshotModeFlash .35s ease-out;
-   background: #f2f2f2;
-   inset: 0;
-   opacity: 0;
-   position: absolute
+ .NewPlayerDealBanner .NewPlayerDealBannerHead {
+   align-items: flex-start;
+   display: flex;
+   flex-direction: column;
+   gap: .35rem
```

#### 1144. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11659-L11664` → after: `L7115-L7119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7115-L7119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7115-L7119) · [Before (L11659-L11664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11659-L11664)

```diff
- .ScreenshotModeOverlay .ScreenshotModeButton,
- .ScreenshotModeOverlay .ScreenshotModeSaveNote {
-   -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
-   cursor: pointer;
-   pointer-events: auto;
-   touch-action: manipulation
+ .NewPlayerDealBanner .NewPlayerDealBannerHead .NewPlayerDealBannerTitle {
+   font-size: 1.8rem;
+   font-weight: 900;
+   line-height: 1.1;
+   text-shadow: -1px -1px 0 #171d33, -1px 0 0 #171d33, -1px 1px 0 #171d33, 0 -1px 0 #171d33, 0 0 0 #171d33, 0 1px 0 #171d33, 1px -1px 0 #171d33, 1px 0 0 #171d33, 1px 1px 0 #171d33
```

#### 1145. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11667-L11684` → after: `L7122-L7124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7122-L7124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7122-L7124) · [Before (L11667-L11684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11667-L11684)

```diff
- .ScreenshotModeOverlay .ScreenshotModeButton {
-   align-items: center;
-   background: none;
-   border: none;
-   box-sizing: content-box;
-   color: inherit;
-   color: #fff;
-   display: flex;
-   font: inherit;
-   justify-content: center;
-   letter-spacing: inherit;
-   line-height: inherit;
-   margin: 0;
-   padding: 0;
-   position: absolute;
-   text-align: inherit;
- ... (2 more removed lines; see GitHub link above)
+ .NewPlayerDealBanner .NewPlayerDealBannerHead .NewPlayerDealBannerTitle .svg-inline--fa,
+ .NewPlayerDealBanner .NewPlayerDealBannerHead .NewPlayerDealBannerTitle.svg-inline--fa {
+   paint-order: stroke fill
```

#### 1146. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11687-L11688` → after: `L7127-L7132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7127-L7132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7127-L7132) · [Before (L11687-L11688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11687-L11688)

```diff
- .ScreenshotModeOverlay .ScreenshotModeButton:active {
-   transform: scale(.92)
+ .NewPlayerDealBanner .NewPlayerDealBannerHead .NewPlayerDealBannerTitle .svg-inline--fa path:only-of-type,
+ .NewPlayerDealBanner .NewPlayerDealBannerHead .NewPlayerDealBannerTitle.svg-inline--fa path:only-of-type {
+   stroke: #171d33;
+   vector-effect: non-scaling-stroke;
+   stroke-width: 2px;
+   stroke-linejoin: round
```

#### 1147. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11691-L11699` → after: `L7135-L7136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7135-L7136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7135-L7136) · [Before (L11691-L11699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11691-L11699)

```diff
- .ScreenshotModeOverlay .ScreenshotModeBack {
-   background: rgba(60, 75, 104, .72);
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   font-size: 1.4rem;
-   height: 3rem;
-   left: calc(var(--notchLeft) + 1.75rem);
-   top: calc(var(--notchTop) + 1.75rem);
-   width: 3rem
+ .NewPlayerDealBanner .NewPlayerDealPacks .NewPlayerDealPack {
+   background: rgba(57, 73, 128, .4)
```

#### 1148. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11702-L11712` → after: `L7139-L7141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7139-L7141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7139-L7141) · [Before (L11702-L11712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11702-L11712)

```diff
- .ScreenshotModeOverlay .ScreenshotModeShutter {
-   background: #f2f2f2;
-   border-radius: 50%;
-   box-shadow: 0 0 0 4px rgba(26, 31, 46, .6), 0 0 0 7px #f2f2f2;
-   color: #1a1f2e;
-   font-size: 1.8rem;
-   height: 4.5rem;
-   right: calc(var(--notchRight) + 2rem);
-   top: 50%;
-   transform: translateY(-50%);
-   width: 4.5rem
+ .NewPlayerDealBanner .NewPlayerDealPacks {
+   align-self: stretch;
+   grid-template-rows: 1fr auto
```

#### 1149. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11715-L11716` → after: `L7144-L7145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7144-L7145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7144-L7145) · [Before (L11715-L11716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11715-L11716)

```diff
- .ScreenshotModeOverlay .ScreenshotModeShutter:active {
-   transform: translateY(-50%) scale(.92)
+ .NewPlayerDealBanner .NewPlayerDealPacks.NewPlayerDealPacksTwo .NewPlayerDealPack .NewPlayerDealBuy {
+   font-size: 1.05rem
```

#### 1150. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11719-L11720` → after: `L7148-L7150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7148-L7150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7148-L7150) · [Before (L11719-L11720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11719-L11720)

```diff
- .ScreenshotModeOverlay .ScreenshotModeShutter[aria-busy=true] {
-   background: #a4a4a4
+ .NewPlayerDealBanner .NewPlayerDealNotice {
+   grid-column: 1/-1;
+   justify-self: center
```

#### 1151. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11723-L11728` → after: `L7153-L7163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7153-L7163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7153-L7163) · [Before (L11723-L11728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11723-L11728)

```diff
- @media(orientation:portrait) {
-   .ScreenshotModeOverlay .ScreenshotModeShutter {
-     bottom: calc(var(--notchBottom) + 2.5rem);
-     right: 50%;
-     top: auto;
-     transform: translateX(50%)
+ .NewPlayerDealBanner .NewPlayerDealPacks.NewPlayerDealPacksOne .NewPlayerDealPack .NewPlayerDealPackText {
+   align-items: center;
+   align-items: safe center
+ }
+ 
+ @media(orientation:portrait)and (max-width:600px) {
+   .NewPlayerDealBanner {
+     gap: .5rem;
+     grid-template-columns: minmax(0, 1fr);
+     grid-template-rows: auto 1fr;
+     padding: .6rem .6rem .9rem
```

#### 1152. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11731-L11732` → after: `L7166-L7170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7166-L7170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7166-L7170) · [Before (L11731-L11732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11731-L11732)

```diff
-   .ScreenshotModeOverlay .ScreenshotModeShutter:active {
-     transform: translateX(50%) scale(.92)
+   .NewPlayerDealBanner .NewPlayerDealBannerHead {
+     align-items: center;
+     flex-direction: row;
+     flex-wrap: wrap;
+     gap: .3rem .6rem
```

#### 1153. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11736-L11749` → after: `L7173-L7175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7173-L7175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7173-L7175) · [Before (L11736-L11749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11736-L11749)

```diff
- .ScreenshotModeOverlay .ScreenshotModeNote {
-   background: rgba(38, 52, 93, .85);
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   color: #fff;
-   font-size: 1rem;
-   left: 50%;
-   max-width: 70vw;
-   padding: .5rem 1rem;
-   position: absolute;
-   text-align: center;
-   top: calc(var(--notchTop) + 1.75rem);
-   transform: translateX(-50%)
- }
+   .NewPlayerDealBanner .NewPlayerDealBannerHead .NewPlayerDealBannerTitle {
+     font-size: 1.35rem
+   }
```

#### 1154. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11751-L11759` → after: `L7177-L7183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7177-L7183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7177-L7183) · [Before (L11751-L11759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11751-L11759)

```diff
- .ScreenshotModeOverlay .ScreenshotModeSaveNote {
-   align-items: center;
-   display: flex;
-   font-family: inherit;
-   font-weight: inherit;
-   gap: .5rem;
-   letter-spacing: inherit;
-   line-height: inherit;
-   margin: 0
+   .NewPlayerDealBanner .NewPlayerDealBannerHead .NewPlayerDealClock {
+     font-size: .85rem
+   }
+ 
+   .NewPlayerDealBanner .NewPlayerDealPacks.NewPlayerDealPacksOne .NewPlayerDealPack .NewPlayerDealPackText {
+     align-items: normal
+   }
```

#### 1155. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11762-L11764` → after: `L7186-L7191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7186-L7191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7186-L7191) · [Before (L11762-L11764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11762-L11764)

```diff
- @keyframes ScreenshotModeFlash {
-   0% {
-     opacity: .7
+ @container dealBannerSlot (max-width: 44rem) {
+   .NewPlayerDealBanner {
+     gap: .5rem;
+     grid-template-columns: minmax(0, 1fr);
+     grid-template-rows: auto 1fr;
+     padding: .6rem .6rem .9rem
```

#### 1156. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11767-L11768` → after: `L7194-L7198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7194-L7198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7194-L7198) · [Before (L11767-L11768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11767-L11768)

```diff
-   to {
-     opacity: 0
+   .NewPlayerDealBanner .NewPlayerDealBannerHead {
+     align-items: center;
+     flex-direction: row;
+     flex-wrap: wrap;
+     gap: .3rem .6rem
```

#### 1157. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11772-L11782` → after: `L7201-L7203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7201-L7203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7201-L7203) · [Before (L11772-L11782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11772-L11782)

```diff
- .QTEProgressBarWrapper {
-   display: flex;
-   flex-direction: column;
-   gap: .5rem;
-   left: 50%;
-   position: fixed;
-   top: 25%;
-   transform: translate(-50%);
-   width: 40rem;
-   z-index: 2
- }
+   .NewPlayerDealBanner .NewPlayerDealBannerHead .NewPlayerDealBannerTitle {
+     font-size: 1.35rem
+   }
```

#### 1158. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11784-L11792` → after: `L7205-L7211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7205-L7211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7205-L7211) · [Before (L11784-L11792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11784-L11792)

```diff
- .QTEProgressBarInteractionIndicator {
-   color: #fff;
-   left: var(--left, var(--notchLeft));
-   position: fixed;
-   rotate: var(--rotation, 15deg);
-   scale: var(--scale, 4);
-   text-shadow: 0 0 8px #000;
-   top: var(--top, 5%);
-   transition: transform .1s ease-out
+   .NewPlayerDealBanner .NewPlayerDealBannerHead .NewPlayerDealClock {
+     font-size: .85rem
+   }
+ 
+   .NewPlayerDealBanner .NewPlayerDealPacks.NewPlayerDealPacksOne .NewPlayerDealPack .NewPlayerDealPackText {
+     align-items: normal
+   }
```

#### 1159. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11795-L11796` → after: `L7214-L7215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7214-L7215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7214-L7215) · [Before (L11795-L11796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11795-L11796)

```diff
- .QTEProgressBarInteractionIndicator.pulse {
-   transform: scale(1.4)
+ .MiddleScreenPopupBackground .MiddleScreenPopup.NewPlayerDealAddedPopup {
+   white-space: normal
```

#### 1160. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11799-L11806` → after: `L7218-L7222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7218-L7222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7218-L7222) · [Before (L11799-L11806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11799-L11806)

```diff
- .QTEProgressBar {
-   appearance: none;
-   background-color: #303a59;
-   border: .25rem solid #303a59;
-   border-radius: 0;
-   box-sizing: border-box;
-   height: 3rem;
-   width: 100%
+ .NewPlayerDealAdded {
+   align-items: center;
+   display: flex;
+   flex-direction: column;
+   gap: 1rem
```

#### 1161. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11809-L11810` → after: `L7225-L7230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7225-L7230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7225-L7230) · [Before (L11809-L11810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11809-L11810)

```diff
- .QTEProgressBar[value]::-webkit-progress-bar {
-   background-color: #303a59
+ .NewPlayerDealAdded .NewPlayerDealAddedHead {
+   align-items: center;
+   display: flex;
+   font-size: 1.5rem;
+   font-weight: 900;
+   gap: .5rem
```

#### 1162. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11813-L11815` → after: `L7233-L7234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7233-L7234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7233-L7234) · [Before (L11813-L11815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11813-L11815)

```diff
- .QTEProgressBar[value]::-webkit-progress-value {
-   background-color: #eee;
-   box-shadow: 0 0 16px hsla(0, 0%, 100%, .15)
+ .NewPlayerDealAdded .NewPlayerDealAddedHead svg {
+   color: #1dd06d
```

#### 1163. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11818-L11820` → after: `L7237-L7238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7237-L7238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7237-L7238) · [Before (L11818-L11820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11818-L11820)

```diff
- .QTEProgressBar[value]::-moz-progress-bar {
-   background-color: #eee;
-   box-shadow: 0 0 16px hsla(0, 0%, 100%, .15)
+ .NewPlayerDealAdded .NewPlayerDealAddedOk {
+   width: 12rem
```

#### 1164. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11823-L11829` → after: `L7241-L7242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7241-L7242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7241-L7242) · [Before (L11823-L11829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11823-L11829)

```diff
- .QTEProgressBarDescription {
-   color: #fff;
-   display: flex;
-   font-size: 2rem;
-   font-weight: 800;
-   justify-content: space-between;
-   text-shadow: 0 2px 15px #000
+ .MiddleScreenPopupBackground .MiddleScreenPopup.NewPlayerDealGiftNoticePopup {
+   white-space: normal
```

#### 1165. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11832` → after: `L7245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7245) · [Before (L11832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11832)

```diff
- .QTETimedClick {
+ .NewPlayerDealGiftNotice {
```

#### 1166. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11835-L11842` → after: `L7248-L7250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7248-L7250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7248-L7250) · [Before (L11835-L11842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11835-L11842)

```diff
-   flex-direction: row;
-   gap: 1rem;
-   left: 50%;
-   position: fixed;
-   top: 25%;
-   transform: translate(-50%);
-   transition: opacity .2s ease-out;
-   z-index: 2
+   flex-direction: column;
+   gap: .8rem;
+   min-width: 18rem
```

#### 1167. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11845` → after: `L7253-L7254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7253-L7254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7253-L7254) · [Before (L11845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11845)

```diff
- .QTETimedClickCircleContainer {
+ .NewPlayerDealGiftNotice .NewPlayerDealGiftNoticeRows {
+   grid-gap: .4rem 1.2rem;
```

#### 1168. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11847-L11853` → after: `L7256-L7261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7256-L7261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7256-L7261) · [Before (L11847-L11853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11847-L11853)

```diff
-   display: flex;
-   height: 9rem;
-   justify-content: center;
-   min-height: 9rem;
-   min-width: 9rem;
-   position: relative;
-   width: 9rem
+   display: grid;
+   font-size: 1.2rem;
+   font-weight: 800;
+   gap: .4rem 1.2rem;
+   grid-template-columns: auto auto;
+   text-align: left
```

#### 1169. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11856-L11860` → after: `L7264-L7265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7264-L7265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7264-L7265) · [Before (L11856-L11860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11856-L11860)

```diff
- .QTETimedClickCircularProgress {
-   height: 100%;
-   position: absolute;
-   transform: rotate(-90deg);
-   width: 100%
+ .NewPlayerDealGiftNotice .NewPlayerDealGiftNoticeRows .PremiumCurrencyAmount {
+   justify-self: end
```

#### 1170. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11863-L11864` → after: `L7268-L7270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7268-L7270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7268-L7270) · [Before (L11863-L11864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11863-L11864)

```diff
- .QTETimedClickProgressTrack {
-   stroke: rgba(34, 40, 59, .6)
+ .NewPlayerDealGiftNotice .NewPlayerDealGiftNoticeWhy {
+   color: #f6f6f6;
+   font-size: 1rem
```

#### 1171. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11867-L11868` → after: `L7273-L7274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7273-L7274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7273-L7274) · [Before (L11867-L11868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11867-L11868)

```diff
- .QTETimedClickProgressArc {
-   stroke: #fff
+ .NewPlayerDealGiftNotice .NewPlayerDealGiftNoticeOk {
+   width: 12rem
```

#### 1172. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11871-L11872` → after: `L7277-L7278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7277-L7278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7277-L7278) · [Before (L11871-L11872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11871-L11872)

```diff
- .QTETimedClickCenterContent {
-   align-items: center;
+ .SocialMenu {
+   color: #fff;
```

#### 1173. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11875-L11883` → after: `L7282-L7286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7282-L7286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7282-L7286) · [Before (L11875-L11883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11875-L11883)

```diff
-   z-index: 1
- }
- 
- .QTETimedClickInnerText {
-   font-weight: 800;
-   line-height: 0;
-   rotate: var(--rotation, 0);
-   scale: var(--scale, 4);
-   text-shadow: 0 2px 4px rgba(0, 0, 0, .5)
+   min-height: 0;
+   overflow-y: auto;
+   pointer-events: all;
+   width: 100%;
+   z-index: 2
```

#### 1174. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11886-L11888` → after: `L7289-L7297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7289-L7297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7289-L7297) · [Before (L11886-L11888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11886-L11888)

```diff
- .QTETimedClickInnerText.QTETimedClickBreathe {
-   --breathing-scale: 1.4;
-   animation: breathing 1s infinite
+ .SocialMenu .SocialMenuInner {
+   align-items: stretch;
+   box-sizing: border-box;
+   display: flex;
+   flex-direction: column;
+   gap: 1rem;
+   max-width: 50rem;
+   padding: 2rem 2rem calc(2rem + var(--notchBottom)) 2rem;
+   width: 100%
```

#### 1175. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11891-L11893` → after: `L7300-L7301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7300-L7301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7300-L7301) · [Before (L11891-L11893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11891-L11893)

```diff
- .QTETimedClickIconContainer {
-   height: 5rem;
-   width: 5rem
+ .SocialMenu .SocialMenuInner .SocialMenuColumn {
+   display: contents
```

#### 1176. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11896-L11899` → after: `L7304-L7305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7304-L7305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7304-L7305) · [Before (L11896-L11899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11896-L11899)

```diff
- .QTETimedClickIconFallback {
-   color: #fff;
-   font-size: 2.5rem;
-   font-weight: 800
+ .SocialMenu .SocialMenuInner .SocialMenuParty {
+   order: -1
```

#### 1177. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11902-L11903` → after: `L7308-L7309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7308-L7309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7308-L7309) · [Before (L11902-L11903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11902-L11903)

```diff
- .QTETimedClickRightTextContainer {
-   align-items: flex-start;
+ .SocialMenu .SocialMenuInner .SocialMenuBox {
+   align-items: stretch;
```

#### 1178. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11906-L11907` → after: `L7312-L7313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7312-L7313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7312-L7313) · [Before (L11906-L11907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11906-L11907)

```diff
-   gap: .25rem;
-   justify-content: center
+   gap: .6rem;
+   padding: 1rem
```

#### 1179. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11910-L11914` → after: `L7316-L7318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7316-L7318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7316-L7318) · [Before (L11910-L11914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11910-L11914)

```diff
- .QTETimedClickLabelText {
-   color: #fff;
-   font-size: 2.2rem;
-   font-weight: 800;
-   text-shadow: 0 2px 15px #000
+ .SocialMenu .SocialMenuInner .SocialMenuBox .SocialMenuEmpty {
+   color: #949494;
+   font-size: 1.2rem
```

#### 1180. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11917-L11921` → after: `L7321-L7326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7321-L7326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7321-L7326) · [Before (L11917-L11921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11917-L11921)

```diff
- .QTETimedClickTimeText {
-   color: #fff;
-   font-size: 2.5rem;
-   font-weight: 800;
-   text-shadow: 0 2px 4px rgba(0, 0, 0, .5)
+ .SocialMenu .SocialMenuInner .SocialMenuBox .SocialMenuLoading {
+   align-items: center;
+   display: flex;
+   font-size: 2rem;
+   justify-content: center;
+   padding: 1rem
```

#### 1181. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11924-L11927` → after: `L7329-L7336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7329-L7336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7329-L7336) · [Before (L11924-L11927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11924-L11927)

```diff
- @keyframes breathing {
-   0% {
-     transform: scale(1)
-   }
+ .SocialMenu .SocialMenuInner .SocialMenuSameNetwork .PlayerRows {
+   max-height: 12rem;
+   overflow-x: hidden;
+   overflow-y: auto;
+   padding-right: .4rem;
+   scrollbar-color: #3c4b68 #2e3a66;
+   scrollbar-width: thin
+ }
```

#### 1182. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11929-L11931` → after: `L7338-L7341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7338-L7341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7338-L7341) · [Before (L11929-L11931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11929-L11931)

```diff
-   50% {
-     transform: scale(var(--breathing-scale))
-   }
+ .SocialMenu .SocialMenuInner .SocialMenuSameNetwork .PlayerRows::-webkit-scrollbar {
+   height: 6px;
+   width: 6px
+ }
```

#### 1183. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11933-L11935` → after: `L7343-L7349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7343-L7349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7343-L7349) · [Before (L11933-L11935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11933-L11935)

```diff
-   to {
-     transform: scale(1)
-   }
+ .SocialMenu .SocialMenuInner .SocialMenuSameNetwork .PlayerRows::-webkit-scrollbar-track {
+   background-color: #2e3a66
+ }
+ 
+ .SocialMenu .SocialMenuInner .SocialMenuSameNetwork .PlayerRows::-webkit-scrollbar-thumb {
+   background-color: #3c4b68;
+   border-radius: 0
```

#### 1184. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11938` → after: `L7352-L7354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7352-L7354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7352-L7354) · [Before (L11938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11938)

```diff
- .QTEGravityBar {
+ .SocialMenu .SocialMenuInner .SocialMenuHiddenLocationWarning {
+   align-items: stretch;
+   background-color: rgba(255, 185, 20, .4);
```

#### 1185. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11940-L11947` → after: `L7356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7356) · [Before (L11940-L11947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11940-L11947)

```diff
-   flex-direction: column;
-   gap: .5rem;
-   left: 50%;
-   position: fixed;
-   top: 25%;
-   transform: translate(-50%);
-   width: 35rem;
-   z-index: 2
+   max-width: 100%
```

#### 1186. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11950-L11954` → after: `L7359-L7364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7359-L7364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7359-L7364) · [Before (L11950-L11954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11950-L11954)

```diff
- .QTEGravityBarDescription {
-   color: #fff;
-   font-size: 2rem;
-   font-weight: 800;
-   text-shadow: 0 2px 15px #000
+ .SocialMenu .SocialMenuInner .SocialMenuHiddenLocationWarning .SocialMenuHiddenLocationWarningIcon {
+   align-items: center;
+   background-color: rgba(255, 185, 20, .4);
+   display: flex;
+   justify-content: center;
+   padding: .5rem 1rem
```

#### 1187. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11957-L11964` → after: `L7367-L7369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7367-L7369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7367-L7369) · [Before (L11957-L11964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11957-L11964)

```diff
- .QTEGravityBarProgress {
-   appearance: none;
-   background-color: #303a59;
-   border: .15rem solid #303a59;
-   border-radius: 0;
-   box-sizing: border-box;
-   height: 1rem;
-   width: 100%
+ .SocialMenu .SocialMenuInner .SocialMenuHiddenLocationWarning .SocialMenuHiddenLocationWarningText {
+   min-width: 0;
+   padding: .3rem .5rem
```

#### 1188. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11967-L11969` → after: `L7372-L7375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7372-L7375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7372-L7375) · [Before (L11967-L11969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11967-L11969)

```diff
- .QTEGravityBarProgress[value]::-webkit-progress-bar {
-   background-color: #303a59;
-   border-radius: 0
+ .SocialMenu .SocialMenuInner .SocialMenuParty:has(.PartyInformation) {
+   --boxBackground: #393a71;
+   --boxEdgeColour: #9b39d5;
+   --boxEdgeWidth: 0.2rem
```

#### 1189. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11972-L11975` → after: `L7378-L7379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7378-L7379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7378-L7379) · [Before (L11972-L11975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11972-L11975)

```diff
- .QTEGravityBarProgress[value]::-webkit-progress-value {
-   background-color: #eee;
-   border-radius: 0;
-   box-shadow: 0 0 12px hsla(0, 0%, 100%, .15)
+ .SocialMenu .SocialMenuInner .SocialMenuParty:has(.PartyInformation) .SocialSectionTitle {
+   color: #cd9cea
```

#### 1190. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11978-L11980` → after: `L7382-L7386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7382-L7386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7382-L7386) · [Before (L11978-L11980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11978-L11980)

```diff
- .QTEGravityBarProgress[value]::-moz-progress-bar {
-   background-color: #eee;
-   border-radius: 0
+ .SocialMenu .SocialMenuInner .SocialMenuInvites .SocialMenuInvite {
+   align-items: center;
+   display: flex;
+   gap: .8rem;
+   min-width: 0
```

#### 1191. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11983-L11991` → after: `L7389-L7391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7389-L7391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7389-L7391) · [Before (L11983-L11991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11983-L11991)

```diff
- .QTEGravityBarTrack {
-   background-color: #303a59;
-   border: .25rem solid rgba(34, 40, 59, .6);
-   border-radius: 0;
-   box-sizing: border-box;
-   height: 3rem;
-   overflow: visible;
-   position: relative;
-   width: 100%
+ .SocialMenu .SocialMenuInner .SocialMenuInvites .SocialMenuInvite .SocialMenuInviteIcon {
+   flex: 0 0 auto;
+   font-size: 1.6rem
```

#### 1192. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L11994-L12002` → after: `L7394-L7398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7394-L7398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7394-L7398) · [Before (L11994-L12002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L11994-L12002)

```diff
- .QTEGravityBarCatchZone {
-   background-color: hsla(0, 0%, 100%, .15);
-   border-left: 2px solid hsla(0, 0%, 100%, .3);
-   border-right: 2px solid hsla(0, 0%, 100%, .3);
-   box-sizing: border-box;
-   height: 100%;
-   position: absolute;
-   top: 0;
-   transition: background-color .15s ease
+ .SocialMenu .SocialMenuInner .SocialMenuInvites .SocialMenuInvite .SocialMenuInviteText {
+   flex: 1 1 auto;
+   font-size: 1.2rem;
+   min-width: 0;
+   overflow-wrap: anywhere
```

#### 1193. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12005-L12006` → after: `L7401-L7404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7401-L7404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7401-L7404) · [Before (L12005-L12006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12005-L12006)

```diff
- .QTEGravityBarCatchZone.catching {
-   background-color: rgba(54, 231, 133, .7)
+ .SocialMenu .SocialMenuInner .SocialMenuInvites .SocialMenuInvite .SocialMenuInviteDecline,
+ .SocialMenu .SocialMenuInner .SocialMenuInvites .SocialMenuInvite .SocialMenuInviteJoin {
+   flex: 0 0 auto;
+   font-size: 1.1rem
```

#### 1194. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12009` → after: `L7407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7407) · [Before (L12009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12009)

```diff
- .QTEGravityBarMover {
+ .SocialMenu .SocialMenuInner .SocialMenuAddFriend .AddFriendBody {
```

#### 1195. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12014-L12023` → after: `L7410-L7411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7410-L7411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7410-L7411) · [Before (L12014-L12023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12014-L12023)

```diff
-   flex-direction: column;
-   height: 80%;
-   position: absolute;
-   top: 10%;
-   transform: translateX(-50%);
-   width: .35rem
- }
- 
- .QTEGravityBarMover span {
-   margin-top: 2.5rem
+   font-size: 1.2rem;
+   position: relative
```

#### 1196. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12026` → after: `L7414-L7416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7414-L7416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7414-L7416) · [Before (L12026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12026)

```diff
- .QTEPrecisionBarWrapper {
+ .SocialMenu .SocialMenuInner .SocialMenuAddFriend .AddFriendBody .AddFriendBodyOverlay {
+   align-items: center;
+   background-color: rgba(0, 0, 0, .75);
```

#### 1197. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12028-L12035` → after: `L7418-L7427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7418-L7427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7418-L7427) · [Before (L12028-L12035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12028-L12035)

```diff
-   flex-direction: column;
-   gap: .5rem;
-   left: 50%;
-   position: fixed;
-   top: 25%;
-   transform: translate(-50%);
-   width: 40rem;
-   z-index: 2
+   height: 100%;
+   justify-content: center;
+   left: 0;
+   opacity: 1;
+   position: absolute;
+   text-align: center;
+   top: 0;
+   transition: opacity .2s;
+   width: 100%;
+   z-index: 3
```

#### 1198. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12038-L12046` → after: `L7430-L7432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7430-L7432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7430-L7432) · [Before (L12038-L12046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12038-L12046)

```diff
- .QTEPrecisionBarTrack {
-   background-color: #303a59;
-   border: .25rem solid #303a59;
-   border-radius: 0;
-   box-sizing: border-box;
-   height: 3rem;
-   overflow: hidden;
-   position: relative;
-   width: 100%
+ .SocialMenu .SocialMenuInner .SocialMenuAddFriend .AddFriendBody .AddFriendBodyOverlay.AddFriendBodyOverlayEnter {
+   opacity: 0;
+   pointer-events: none
```

#### 1199. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12049-L12057` → after: `L7435-L7436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7435-L7436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7435-L7436) · [Before (L12049-L12057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12049-L12057)

```diff
- .QTEPrecisionBarSuccessZone {
-   background-color: rgba(100, 220, 100, .35);
-   border-left: 2px solid rgba(100, 220, 100, .7);
-   border-right: 2px solid rgba(100, 220, 100, .7);
-   bottom: 0;
-   box-sizing: border-box;
-   pointer-events: none;
-   position: absolute;
-   top: 0
+ .SocialMenu .SocialMenuInner .SocialMenuAddFriend .AddFriendBody .AddFriendBodyOverlay.AddFriendBodyOverlayLoading {
+   font-size: 2rem
```

#### 1200. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12060-L12069` → after: `L7439-L7441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7439-L7441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7439-L7441) · [Before (L12060-L12069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12060-L12069)

```diff
- .QTEPrecisionBarMarker {
-   background-color: #fff;
-   bottom: -.25rem;
-   box-shadow: 0 0 10px hsla(0, 0%, 100%, .8);
-   pointer-events: none;
-   position: absolute;
-   top: -.25rem;
-   transform: translateX(-50%);
-   width: .35rem;
-   will-change: left
+ .SocialMenu .SocialMenuInner .SocialMenuAddFriend .AddFriendBody .AddFriendBodyOverlay.AddFriendBodyOverlaySuccess {
+   color: #1dd06d;
+   font-size: 2rem
```

#### 1201. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12072-L12078` → after: `L7444-L7450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7444-L7450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7444-L7450) · [Before (L12072-L12078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12072-L12078)

```diff
- .QTEPrecisionBarLabel {
-   color: #fff;
-   display: flex;
-   font-size: 2rem;
-   font-weight: 800;
-   justify-content: center;
-   text-shadow: 0 2px 15px #000
+ .SocialMenu .SocialMenuInner .SocialMenuAddFriend .AddFriendBody .AddFriendBodyOverlay.AddFriendBodyOverlayBecameFriends,
+ .SocialMenu .SocialMenuInner .SocialMenuAddFriend .AddFriendBody .AddFriendBodyOverlay.AddFriendBodyOverlayError {
+   background-color: rgba(0, 0, 0, .92);
+   font-size: 1.05rem;
+   font-weight: 700;
+   line-height: 1.15;
+   padding: 0 .5rem
```

#### 1202. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12081-L12088` → after: `L7453-L7454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7453-L7454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7453-L7454) · [Before (L12081-L12088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12081-L12088)

```diff
- .QTEPrecisionBarIcon {
-   display: flex;
-   justify-content: center;
-   line-height: 0;
-   margin-bottom: .25rem;
-   rotate: var(--rotation, 0);
-   scale: var(--scale, 4);
-   z-index: 1
+ .SocialMenu .SocialMenuInner .SocialMenuAddFriend .AddFriendBody .AddFriendBodyOverlay.AddFriendBodyOverlayBecameFriends {
+   color: #1dd06d
```

#### 1203. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12091-L12100` → after: `L7457-L7458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7457-L7458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7457-L7458) · [Before (L12091-L12100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12091-L12100)

```diff
- .QTERhythmClickWrapper {
-   align-items: center;
-   display: flex;
-   flex-direction: column;
-   gap: 1rem;
-   left: 50%;
-   position: fixed;
-   top: 15%;
-   transform: translate(-50%);
-   z-index: 2
+ .SocialMenu .SocialMenuInner .SocialMenuAddFriend .AddFriendBody .AddFriendBodyOverlay.AddFriendBodyOverlayError {
+   color: #f39898
```

#### 1204. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12103-L12104` → after: `L7461-L7462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7461-L7462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7461-L7462) · [Before (L12103-L12104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12103-L12104)

```diff
- .QTERhythmClickCircleContainer {
-   align-items: center;
+ .SocialMenu .SocialMenuInner .SocialMenuAddFriend .AddFriendBody .PlayerSearch {
+   align-items: stretch;
```

#### 1205. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12106-L12109` → after: `L7464-L7465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7464-L7465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7464-L7465) · [Before (L12106-L12109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12106-L12109)

```diff
-   height: 12rem;
-   justify-content: center;
-   position: relative;
-   width: 12rem
+   flex-grow: 1;
+   min-width: 0
```

#### 1206. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12112-L12115` → after: `L7468-L7473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7468-L7473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7468-L7473) · [Before (L12112-L12115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12112-L12115)

```diff
- .QTERhythmClickSvg {
-   height: 100%;
-   position: absolute;
-   width: 100%
+ .SocialMenu .SocialMenuInner .SocialMenuAddFriend .AddFriendBody .PlayerSearch .PlayerSearchInput {
+   border-bottom-right-radius: 0;
+   border-top-right-radius: 0;
+   flex: 1 1 auto;
+   font-size: 1.2rem;
+   min-width: 0
```

#### 1207. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12118-L12121` → after: `L7476-L7481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7476-L7481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7476-L7481) · [Before (L12118-L12121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12118-L12121)

```diff
- .QTERhythmClickInnerCircle {
-   fill: none;
-   stroke: #fff;
-   stroke-width: 3
+ @media(pointer:coarse) {
+   .SocialMenu .SocialMenuInner .SocialMenuAddFriend .AddFriendBody .PlayerSearch .PlayerSearchInput {
+     box-sizing: border-box;
+     min-height: 44px;
+     min-width: 44px
+   }
```

#### 1208. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12124-L12128` → after: `L7484-L7492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7484-L7492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7484-L7492) · [Before (L12124-L12128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12124-L12128)

```diff
- .QTERhythmClickOuterCircle {
-   fill: none;
-   stroke: #ffb914;
-   stroke-width: 3;
-   will-change: r
+ .SocialMenu .SocialMenuInner .SocialMenuAddFriend .AddFriendBody .PlayerSearch .PlayerSearchInput:has(+.NewButton) {
+   background-image: linear-gradient(hsla(0, 0%, 96%, .12), hsla(0, 0%, 96%, .12)), linear-gradient(hsla(0, 0%, 96%, .12), hsla(0, 0%, 96%, .12)), linear-gradient(hsla(0, 0%, 96%, .12), hsla(0, 0%, 96%, .12)), linear-gradient(hsla(0, 0%, 96%, .12), hsla(0, 0%, 96%, .12));
+   background-position: left var(--oldUiFlat, .15rem) top 0, left var(--oldUiFlat, .15rem) bottom calc(.25em + var(--oldUiEdge, .2rem)), left 0 top var(--oldUiFlat, .15rem), right 0 top var(--oldUiFlat, .15rem);
+   background-repeat: no-repeat;
+   background-size: calc(100% - var(--oldUiFlat, .15rem)) var(--oldUiFlat, .15rem), calc(100% - var(--oldUiFlat, .15rem)) var(--oldUiFlat, .15rem), var(--oldUiFlat, .15rem) calc(100% - .25em - var(--oldUiEdge, .2rem) - var(--oldUiFlat, .15rem)*2), 0 calc(100% - .25em - var(--oldUi … [truncated]
+   border-width: var(--oldUiEdge, .2rem);
+   border-bottom-width: 0;
+   box-shadow: inset 0 calc(var(--oldUiEdge, .2rem)*-1) 0 0 var(--inputSlabEdge, #101010), inset 0 calc(-.25em + var(--oldUiEdge, .2rem)*-1) 0 0 #1d2540;
+   padding-bottom: calc(.25em + var(--oldUiEdge, .2rem))
```

#### 1209. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12131-L12132` → after: `L7495-L7497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7495-L7497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7495-L7497) · [Before (L12131-L12132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12131-L12132)

```diff
- .QTERhythmClickOuterCircle--hit {
-   stroke: #1dd06d
+ .SocialMenu .SocialMenuInner .SocialMenuAddFriend .AddFriendBody .PlayerSearch .PlayerSearchInput:has(+.NewButton):focus {
+   --inputSlabEdge: #ffb914;
+   box-shadow: inset calc(var(--oldUiEdge, .2rem)*-1) 0 0 0 #ffb914, inset 0 calc(var(--oldUiEdge, .2rem)*-1) 0 0 #ffb914, inset 0 calc(-.25em + var(--oldUiEdge, .2rem)*-1) 0 0 #1d2540
```

#### 1210. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12135-L12136` → after: `L7500-L7501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7500-L7501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7500-L7501) · [Before (L12135-L12136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12135-L12136)

```diff
- .QTERhythmClickOuterCircle--miss {
-   stroke: #e34f4f
+ .SocialMenu .SocialMenuInner .SocialMenuAddFriend .AddFriendBody .PlayerSearch .PlayerSearchInput:has(+.NewButton) {
+   border-right-width: 0
```

#### 1211. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12139` → after: `L7504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7504) · [Before (L12139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12139)

```diff
- .QTERhythmClickCenterContent {
+ .SocialMenu .SocialMenuInner .SocialMenuAddFriend .AddFriendBody .PlayerSearch .PlayerSearchInputButton {
```

#### 1212. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12143` → after: `L7512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7512) · [Before (L12143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12143)

```diff
-   z-index: 1
+   min-width: 0
```

#### 1213. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12146-L12148` → after: `L7515-L7520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7515-L7520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7515-L7520) · [Before (L12146-L12148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12146-L12148)

```diff
- .QTERhythmClickIcon {
-   line-height: 0;
-   scale: 4
+ @media(pointer:coarse) {
+   .SocialMenu .SocialMenuInner .SocialMenuAddFriend .AddFriendBody .PlayerSearch .PlayerSearchInputButton {
+     box-sizing: border-box;
+     min-height: 44px;
+     min-width: 44px
+   }
```

#### 1214. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12151-L12152` → after: `L7523-L7524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7523-L7524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7523-L7524) · [Before (L12151-L12152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12151-L12152)

```diff
- .QTERhythmClickLabel {
-   color: #fff;
+ .SocialMenu .SocialMenuInner .SocialMenuAddFriend .AddFriendBody .PlayerSearch .PlayerSearchInputButton .ButtonBody {
+   align-items: center;
```

#### 1215. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12154-L12157` → after: `L7526-L7530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7526-L7530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7526-L7530) · [Before (L12154-L12157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12154-L12157)

```diff
-   font-size: 2rem;
-   font-weight: 800;
-   justify-content: center;
-   text-shadow: 0 2px 15px #000
+   gap: .4rem;
+   overflow-x: hidden;
+   padding: 0 .8rem;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 1216. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12160-L12163` → after: `L7533-L7534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7533-L7534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7533-L7534) · [Before (L12160-L12163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12160-L12163)

```diff
- .QTERhythmClickProgress {
-   display: flex;
-   gap: .5rem;
-   justify-content: center
+ .SocialMenu .SocialMenuInner .SocialMenuAddFriend .CopyFriendLink {
+   margin-top: .5rem
```

#### 1217. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12166-L12172` → after: `L7537-L7545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7537-L7545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7537-L7545) · [Before (L12166-L12172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12166-L12172)

```diff
- .QTERhythmClickDot {
-   background-color: #3c4b68;
-   border-radius: 50%;
-   height: .75rem;
-   transition: background-color .2s ease;
-   width: .75rem
- }
+ @media(min-width:600px)and (orientation:landscape) {
+   .SocialMenu .SocialMenuInner {
+     align-self: flex-start;
+     flex-direction: row;
+     gap: .8rem;
+     max-width: 70rem;
+     min-height: 100%;
+     padding: 1.2rem 1.2rem calc(1.2rem + var(--notchBottom)) 1.2rem
+   }
```

#### 1218. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12174-L12176` → after: `L7547-L7554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7547-L7554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7547-L7554) · [Before (L12174-L12176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12174-L12176)

```diff
- .QTERhythmClickDot--success {
-   background-color: #22ff2c
- }
+   .SocialMenu .SocialMenuInner .SocialMenuColumn {
+     align-items: stretch;
+     display: flex;
+     flex: 1 1;
+     flex-direction: column;
+     gap: .8rem;
+     min-width: 0
+   }
```

#### 1219. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12178-L12181` → after: `L7556-L7558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7556-L7558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7556-L7558) · [Before (L12178-L12181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12178-L12181)

```diff
- .QTERhythmClickDot--pendingSuccess {
-   background-color: #4ca172;
-   opacity: .35
- }
+   .SocialMenu .SocialMenuInner .SocialMenuBox {
+     padding: .8rem
+   }
```

#### 1220. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12183-L12185` → after: `L7560-L7565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7560-L7565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7560-L7565) · [Before (L12183-L12185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12183-L12185)

```diff
- .QTERhythmClickDot--miss {
-   background-color: #e34f4f
- }
+   .SocialMenu .SocialMenuInner .SocialMenuFriends,
+   .SocialMenu .SocialMenuInner .SocialMenuRecentPlayers,
+   .SocialMenu .SocialMenuInner .SocialMenuRequests {
+     flex: 1 1;
+     min-height: 8rem
+   }
```

#### 1221. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12187-L12190` → after: `L7567-L7572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7567-L7572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7567-L7572) · [Before (L12187-L12190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12187-L12190)

```diff
- .QTERhythmClickDot--pendingMiss {
-   background-color: #ba7878;
-   opacity: .35
- }
+   .SocialMenu .SocialMenuInner .SocialMenuFriends.SocialMenuBoxEmpty,
+   .SocialMenu .SocialMenuInner .SocialMenuRecentPlayers.SocialMenuBoxEmpty,
+   .SocialMenu .SocialMenuInner .SocialMenuRequests.SocialMenuBoxEmpty {
+     flex: 0 0 auto;
+     min-height: 0
+   }
```

#### 1222. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12192-L12193` → after: `L7574-L7621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7574-L7621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7574-L7621) · [Before (L12192-L12193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12192-L12193)

```diff
- .InlineIconTextGlue {
-   white-space: nowrap
+   .SocialMenu .SocialMenuInner .SocialMenuFriends.SocialMenuFriends,
+   .SocialMenu .SocialMenuInner .SocialMenuRecentPlayers.SocialMenuFriends,
+   .SocialMenu .SocialMenuInner .SocialMenuRequests.SocialMenuFriends {
+     min-height: 14rem
+   }
+ 
+   .SocialMenu .SocialMenuInner .SocialMenuFriends .PlayerRows,
+   .SocialMenu .SocialMenuInner .SocialMenuRecentPlayers .PlayerRows,
+   .SocialMenu .SocialMenuInner .SocialMenuRequests .PlayerRows {
+     flex: 1 1;
+     min-height: 0;
+     overflow-x: hidden;
+     overflow-y: auto;
+     padding-right: .4rem;
+     scrollbar-color: #3c4b68 #2e3a66;
+     scrollbar-width: thin
+ ... (32 more added lines; see GitHub link above)
```

#### 1223. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12196-L12198` → after: `L7624-L7632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7624-L7632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7624-L7632) · [Before (L12196-L12198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12196-L12198)

```diff
- .InlineIconTextGlue .InlineIconTextIcon {
-   display: inline-block;
-   height: 1.3em;
+ .SeasonPassScreen {
+   align-items: center;
+   color: #fff;
+   display: flex;
+   flex: 1 0 1rem;
+   flex-direction: column;
+   justify-content: center;
+   min-height: 0;
+   pointer-events: all;
```

#### 1224. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12200-L12201` → after: `L7634-L7635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7634-L7635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7634-L7635) · [Before (L12200-L12201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12200-L12201)

```diff
-   vertical-align: middle;
-   width: 1.3em
+   width: 100%;
+   z-index: 2
```

#### 1225. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12204` → after: `L7638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7638) · [Before (L12204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12204)

```diff
- .DialogueAnchor {
+ .SeasonPassScreen .SeasonPassScreenNotice {
```

#### 1226. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12208-L12215` → after: `L7644-L7647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7644-L7647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7644-L7647) · [Before (L12208-L12215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12208-L12215)

```diff
-   font-size: 1.25rem;
-   left: 50%;
-   pointer-events: none;
-   position: fixed;
-   top: calc(50% + 3rem);
-   transform: translateX(-50%);
-   width: min(28em, 84vw);
-   z-index: 6
+   gap: 1rem;
+   max-width: 24rem;
+   padding: 1.5rem 2rem;
+   text-align: center
```

#### 1227. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12218-L12222` → after: `L7650-L7652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7650-L7652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7650-L7652) · [Before (L12218-L12222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12218-L12222)

```diff
- @media(min-width:1200px)and (min-height:800px) {
-   .DialogueAnchor {
-     bottom: 25%;
-     font-size: clamp(1.25rem, 2vh, 2.25rem)
-   }
+ .SeasonPassScreen .SeasonPassScreenNotice .SeasonPassScreenMessage {
+   margin: 0
+ }
```

#### 1228. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12224-L12226` → after: `L7654-L7656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7654-L7656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7654-L7656) · [Before (L12224-L12226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12224-L12226)

```diff
-   .DialogueAnchor .Dialogue {
-     margin-top: auto
-   }
+ .SeasonPassScreen .SeasonPassScreenMessage {
+   font-size: 1.1rem;
+   font-weight: 800
```

#### 1229. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12229-L12231` → after: `L7659-L7660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7659-L7660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7659-L7660) · [Before (L12229-L12231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12229-L12231)

```diff
- .Dialogue {
-   background: rgba(38, 52, 93, .85);
-   color: #f2f2f2;
+ .SeasonPassScreen .SeasonPassScreenLoaded {
+   background-color: #1d2540;
```

#### 1230. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12234-L12237` → after: `L7664-L7667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7664-L7667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7664-L7667) · [Before (L12234-L12237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12234-L12237)

```diff
-   gap: .4em;
-   max-width: 100%;
-   padding: .6em .9em .7em;
-   text-align: left
+   min-height: 0;
+   overflow-y: auto;
+   padding-bottom: var(--notchBottom, 0);
+   width: 100%
```

#### 1231. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12240-L12242` → after: `L7670-L7671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7670-L7671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7670-L7671) · [Before (L12240-L12242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12240-L12242)

```diff
- .Dialogue .DialogueSpeaker {
-   color: #ffb914;
-   font-weight: 700
+ .SeasonPassScreen .SeasonPassScreenLoaded>* {
+   flex-shrink: 0
```

#### 1232. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12245-L12247` → after: `L7674-L7675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7674-L7675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7674-L7675) · [Before (L12245-L12247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12245-L12247)

```diff
- .Dialogue .DialogueSpeaker .TextFromServerGameIcon,
- .Dialogue .DialogueSpeaker .TextFromServerIngameItem {
-   margin-right: .4em
+ .SeasonPassScreen .SeasonPassScreenLoaded>.SeasonGifting {
+   flex-grow: 1
```

#### 1233. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12250-L12251` → after: `L7678-L7679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7678-L7679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7678-L7679) · [Before (L12250-L12251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12250-L12251)

```diff
- .Dialogue>.DialogueSpeaker {
-   font-size: .9em
+ .SeasonPassScreen .SeasonPassScreenLoaded.SeasonPassScreenPlaceholder .SeasonPassHyperUpsell {
+   visibility: hidden
```

#### 1234. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12254-L12259` → after: `L7682-L7683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7682-L7683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7682-L7683) · [Before (L12254-L12259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12254-L12259)

```diff
- .Dialogue .DialogueLine {
-   font-size: 1.15em;
-   line-height: 1.35;
-   margin: 0;
-   overflow-wrap: anywhere;
-   white-space: pre-line
+ .SeasonPassScreen .SeasonPassScreenLoaded>.SeasonPassScreenNotice {
+   margin: 2rem auto
```

#### 1235. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12262-L12263` → after: `L7686-L7687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7686-L7687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7686-L7687) · [Before (L12262-L12263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12262-L12263)

```diff
- .Dialogue .DialogueLine .DialogueGlue {
-   white-space: nowrap
+ .SeasonPassScreen .SeasonPassScreenLoaded.SeasonPassScreenLoadedGifting {
+   background-color: transparent
```

#### 1236. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12266-L12268` → after: `L7690-L7775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7690-L7775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7690-L7775) · [Before (L12266-L12268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12266-L12268)

```diff
- .Dialogue .DialogueLine .DialogueWord {
-   display: inline-block;
-   white-space: normal
+ .SeasonPassScreen .SeasonPassScreenActions {
+   display: none
+ }
+ 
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
+ ... (70 more added lines; see GitHub link above)
```

#### 1237. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12271-L12272` → after: `L7778-L7787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7778-L7787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7778-L7787) · [Before (L12271-L12272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12271-L12272)

```diff
- .Dialogue.DialogueAnimateIn .DialogueLine .DialogueWord {
-   animation: DialogueWordPop .16s ease-out var(--word-delay) both
+ @media(max-width:700px)and (orientation:landscape) {
+   .SeasonPassScreen .SeasonPassScreenActions .SeasonPassHyperUpsell.SeasonPassHyperUpsellWithTierGift .SeasonPassHyperUpsellButtonWrapper {
+     flex-basis: auto
+   }
+ 
+   .SeasonPassScreen .SeasonPassScreenActions .SeasonPassHyperUpsell.SeasonPassHyperUpsellWithTierGift .SeasonPassHyperUpsellGift,
+   .SeasonPassScreen .SeasonPassScreenActions .SeasonPassHyperUpsell.SeasonPassHyperUpsellWithTierGift .SeasonPassHyperUpsellGifts,
+   .SeasonPassScreen .SeasonPassScreenActions .SeasonPassHyperUpsell.SeasonPassHyperUpsellWithTierGift .SeasonPassHyperUpsellTierGift {
+     flex: 0 0 auto
+   }
```

#### 1238. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12275-L12278` → after: `L7790-L7793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7790-L7793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7790-L7793) · [Before (L12275-L12278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12275-L12278)

```diff
- @media(max-height:500px) {
-   .Dialogue {
-     gap: .25em;
-     padding: .4em .7em .5em
+ @media(max-width:700px) {
+   .SeasonPassScreen .SeasonPassScreenActions .SeasonPassHyperUpsell.SeasonPassHyperUpsellWithTierGift>.SeasonPassHyperUpsellButton {
+     flex: 1 1;
+     min-width: 0
```

#### 1239. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12281-L12282` → after: `L7796-L7800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7796-L7800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7796-L7800) · [Before (L12281-L12282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12281-L12282)

```diff
-   .Dialogue>.DialogueSpeaker {
-     font-size: .8em
+   .SeasonPassScreen .SeasonPassScreenActions .SeasonPassHyperUpsell.SeasonPassHyperUpsellWithTierGift>.SeasonPassHyperUpsellButtonTierGift {
+     box-sizing: border-box;
+     font-size: 12px;
+     height: 34px;
+     padding: 0 10px
```

#### 1240. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12285-L12286` → after: `L7803-L7805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7803-L7805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7803-L7805) · [Before (L12285-L12286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12285-L12286)

```diff
-   .Dialogue .DialogueLine {
-     font-size: 1.05em
+   .SeasonPassScreen .SeasonPassScreenActions .SeasonPassHyperUpsell .SeasonPassHyperUpsellButtonWrapper {
+     flex: 1 1;
+     min-width: 0
```

#### 1241. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12290-L12292` → after: `L7808-L7809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7808-L7809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7808-L7809) · [Before (L12290-L12292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12290-L12292)

```diff
- @media(prefers-reduced-motion:reduce) {
-   .Dialogue.DialogueAnimateIn .DialogueLine .DialogueWord {
-     animation: none
+   .SeasonPassScreen .SeasonPassScreenActions .SeasonPassHyperUpsell .SeasonPassHyperUpsellButton .ButtonBody {
+     white-space: normal
```

#### 1242. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12296-L12299` → after: `L7813-L7815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7813-L7815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7813-L7815) · [Before (L12296-L12299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12296-L12299)

```diff
- @keyframes DialogueWordPop {
-   0% {
-     opacity: 0;
-     transform: translateY(.3em) scale(.7)
+ @media(max-width:700px)and (orientation:portrait) {
+   .SeasonPassScreen .SeasonPassScreenLoaded {
+     overflow-y: hidden
```

#### 1243. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12302-L12304` → after: `L7818-L7819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7818-L7819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7818-L7819) · [Before (L12302-L12304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12302-L12304)

```diff
-   70% {
-     opacity: 1;
-     transform: translateY(-.05em) scale(1.08)
+   .SeasonPassScreen .SeasonPassScreenLoaded>.SeasonPassTrack {
+     flex-shrink: 1
```

#### 1244. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12307-L12309` → after: `L7822-L7825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7822-L7825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7822-L7825) · [Before (L12307-L12309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12307-L12309)

```diff
-   to {
-     opacity: 1;
-     transform: none
+   .SeasonPassScreen .SeasonPassScreenLoaded>.SeasonGifting {
+     flex: 1 1;
+     min-height: 0;
+     overflow-y: auto
```

#### 1245. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12313-L12315` → after: `L7829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7829) · [Before (L12313-L12315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12313-L12315)

```diff
- .HudTextPanel {
-   background-color: rgba(0, 0, 0, .3)
- }
+ @media(pointer:coarse) {
```

#### 1246. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12317-L12319` → after: `L7831-L7835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7831-L7835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7831-L7835) · [Before (L12317-L12319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12317-L12319)

```diff
- .HudTextPanel.NoBackground {
-   background-color: transparent;
-   text-shadow: -1px -1px 0 rgba(48, 58, 89, .4), -1px 0 0 rgba(48, 58, 89, .4), -1px 1px 0 rgba(48, 58, 89, .4), 0 -1px 0 rgba(48, 58, 89, .4), 0 0 0 rgba(48, 58, 89, .4), 0 1px 0 rgba(48, 58, 89, .4), 1px -1px 0 rgba(48, 58, 89, .4), 1px 0 0 rgba(48, 58, 89, .4), 1px 1px 0 rgba( … [truncated]
+   .SeasonPassScreen .SeasonPassClaimAllButton,
+   .SeasonPassScreen .SeasonPassHyperUpsellButton,
+   .SeasonPassScreen .SeasonPassScreenRetry {
+     min-height: 40px
+   }
```

#### 1247. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12322-L12324` → after: `L7838-L7846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7838-L7846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7838-L7846) · [Before (L12322-L12324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12322-L12324)

```diff
- .HudTextPanel.NoBackground .svg-inline--fa,
- .HudTextPanel.NoBackground.svg-inline--fa {
-   paint-order: stroke fill
+ .SeasonPassHeader {
+   grid-gap: .75rem 0;
+   align-items: center;
+   background-color: #1d2540;
+   border-bottom: 1px solid #101010;
+   display: grid;
+   gap: .75rem 0;
+   grid-template-columns: auto minmax(0, 1fr) auto;
+   padding: 1rem 5.5rem 1rem 1.5rem
```

#### 1248. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12327-L12332` → after: `L7849-L7850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7849-L7850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7849-L7850) · [Before (L12327-L12332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12327-L12332)

```diff
- .HudTextPanel.NoBackground .svg-inline--fa path:only-of-type,
- .HudTextPanel.NoBackground.svg-inline--fa path:only-of-type {
-   stroke: rgba(48, 58, 89, .4);
-   vector-effect: non-scaling-stroke;
-   stroke-width: 2px;
-   stroke-linejoin: round
+ .SeasonPassHeader.SeasonPassHeaderWithTabs {
+   padding-bottom: 0
```

#### 1249. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12335-L12336` → after: `L7853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7853) · [Before (L12335-L12336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12335-L12336)

```diff
- .MiddleTextTopContainer {
-   align-items: flex-start;
+ .SeasonPassHeader .SeasonPassHeaderTitleBlock {
```

#### 1250. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12338-L12359` → after: `L7855-L7856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7855-L7856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7855-L7856) · [Before (L12338-L12359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12338-L12359)

```diff
-   justify-content: center;
-   left: 0;
-   pointer-events: none;
-   position: absolute;
-   right: 0;
-   top: 0;
-   z-index: 14
- }
- 
- .MiddleTextTopContainer.MiddleTextTopBelow {
-   top: calc(var(--InGameHeaderRowsHeight, 2.5rem) + .25rem)
- }
- 
- .MiddleTextTopContainer .MiddleTextTop {
-   border-radius: 0;
-   font-size: 1.5rem;
- ... (6 more removed lines; see GitHub link above)
+   flex-direction: column;
+   gap: .3rem
```

#### 1251. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12362-L12363` → after: `L7859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7859) · [Before (L12362-L12363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12362-L12363)

```diff
- .HeaderChip,
- .MiddleTextTopContainer .MiddleTextTop {
+ .SeasonPassHeader .SeasonPassHeaderTitleBlock .SeasonPassHeaderTitleRow {
```

#### 1252. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12367` → after: `L7862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7862) · [Before (L12367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12367)

```diff
-   pointer-events: none
+   gap: .6rem
```

#### 1253. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12370-L12373` → after: `L7865-L7870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7865-L7870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7865-L7870) · [Before (L12370-L12373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12370-L12373)

```diff
- .HeaderChip {
-   font-size: 1.2rem;
-   line-height: 1;
-   padding: 0 .5rem
+ .SeasonPassHeader .SeasonPassHeaderTitle {
+   font-size: 1.9rem;
+   font-weight: 900;
+   line-height: 1.1;
+   margin: 0;
+   text-shadow: -1px -1px 0 #101010, -1px 0 0 #101010, -1px 1px 0 #101010, 0 -1px 0 #101010, 0 0 0 #101010, 0 1px 0 #101010, 1px -1px 0 #101010, 1px 0 0 #101010, 1px 1px 0 #101010
```

#### 1254. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12376-L12377` → after: `L7873-L7875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7873-L7875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7873-L7875) · [Before (L12376-L12377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12376-L12377)

```diff
- .HeaderChip:not(.NoBackground) {
-   background-color: rgba(34, 40, 59, .6)
+ .SeasonPassHeader .SeasonPassHeaderTitle .svg-inline--fa,
+ .SeasonPassHeader .SeasonPassHeaderTitle.svg-inline--fa {
+   paint-order: stroke fill
```

#### 1255. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12380-L12383` → after: `L7878-L7883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7878-L7883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7878-L7883) · [Before (L12380-L12383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12380-L12383)

```diff
- .EmoteWheelOverlay {
-   inset: 0;
-   position: fixed;
-   z-index: 5
+ .SeasonPassHeader .SeasonPassHeaderTitle .svg-inline--fa path:only-of-type,
+ .SeasonPassHeader .SeasonPassHeaderTitle.svg-inline--fa path:only-of-type {
+   stroke: #101010;
+   vector-effect: non-scaling-stroke;
+   stroke-width: 2px;
+   stroke-linejoin: round
```

#### 1256. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12386-L12387` → after: `L7886-L7888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7886-L7888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7886-L7888) · [Before (L12386-L12387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12386-L12387)

```diff
- .EmoteWheelOverlay.EmoteWheelOverlayPad {
-   z-index: 9
+ .SeasonPassHeader .SeasonPassHeaderInfo {
+   flex-shrink: 0;
+   font-size: 1.4rem
```

#### 1257. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12390-L12391` → after: `L7891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7891) · [Before (L12390-L12391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12390-L12391)

```diff
- .EmoteWheelOverlay {
-   align-items: center;
+ .SeasonPassHeader .SeasonPassHeaderProgress {
```

#### 1258. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12393-L12426` → after: `L7893-L7896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7893-L7896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7893-L7896) · [Before (L12393-L12426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12393-L12426)

```diff
-   justify-content: center;
-   padding-bottom: var(--pad-hint-bar-clearance, 0);
-   pointer-events: auto
- }
- 
- .EmoteWheelOverlay .EmoteWheel {
-   position: relative
- }
- 
- .EmoteWheelOverlay .EmoteWheelSvg {
-   height: 100%;
-   inset: 0;
-   position: absolute;
-   width: 100%
- }
- 
- ... (18 more removed lines; see GitHub link above)
+   flex-direction: column;
+   gap: .5rem;
+   margin-left: 2rem;
+   min-width: 0
```

#### 1259. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12429-L12430` → after: `L7899-L7902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7899-L7902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7899-L7902) · [Before (L12429-L12430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12429-L12430)

```diff
- .EmoteWheelOverlay .EmoteWheelWedge.pad-focused {
-   fill: rgba(60, 75, 104, .95)
+ .SeasonPassHeader .SeasonPassHeaderTimeLeft {
+   color: #d2d2d2;
+   font-size: .85rem;
+   font-weight: 800
```

#### 1260. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12433-L12436` → after: `L7905-L7909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7905-L7909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7905-L7909) · [Before (L12433-L12436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12433-L12436)

```diff
- @media(hover:none) {
-   .EmoteWheelOverlay .EmoteWheelWedge:active {
-     fill: rgba(60, 75, 104, .95)
-   }
+ .SeasonPassHeader .SeasonPassClaimAllButton {
+   font-size: 1.1rem;
+   margin-left: 2rem;
+   min-height: 3.25rem;
+   padding: 0 1.4rem
```

#### 1261. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12439-L12442` → after: `L7912-L7915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7912-L7915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7912-L7915) · [Before (L12439-L12442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12439-L12442)

```diff
- .EmoteWheelOverlay .EmoteWheelWedge.EmoteWheelWedgeHighlighted {
-   fill: rgba(60, 75, 104, .9);
-   stroke: #ffb914;
-   stroke-width: 1
+ .SeasonPassHeader .SeasonPassHeaderProgressRow {
+   align-items: center;
+   display: flex;
+   gap: .75rem
```

#### 1262. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12445-L12447` → after: `L7918-L7926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7918-L7926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7918-L7926) · [Before (L12445-L12447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12445-L12447)

```diff
- .EmoteWheelOverlay .EmoteWheelWedge.EmoteWheelWedgeDisabled {
-   fill: rgba(34, 40, 59, .9);
-   cursor: not-allowed
+ .SeasonPassHeader .SeasonPassHeaderNextTier,
+ .SeasonPassHeader .SeasonPassHeaderTierBadge {
+   align-items: center;
+   border: 1px solid #101010;
+   box-sizing: border-box;
+   display: flex;
+   flex-shrink: 0;
+   font-weight: 900;
+   justify-content: center
```

#### 1263. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12450-L12453` → after: `L7929-L7935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7929-L7935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7929-L7935) · [Before (L12450-L12453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12450-L12453)

```diff
- @media(hover:hover) {
-   .EmoteWheelOverlay .EmoteWheelWedge.EmoteWheelWedgeDisabled:hover {
-     fill: rgba(34, 40, 59, .9)
-   }
+ .SeasonPassHeader .SeasonPassHeaderTierBadge {
+   background-color: #ffb914;
+   box-shadow: inset 0 .2rem 0 #ffce5b, inset 0 -.25rem 0 #b3820e;
+   font-size: 1.6rem;
+   height: 3.25rem;
+   text-shadow: -2px -2px 0 #171d33, -2px -1px 0 #171d33, -2px 0 0 #171d33, -2px 1px 0 #171d33, -2px 2px 0 #171d33, -1px -2px 0 #171d33, -1px -1px 0 #171d33, -1px 0 0 #171d33, -1px 1px 0 #171d33, -1px 2px 0 #171d33, 0 -2px 0 #171d33, 0 -1px 0 #171d33, 0 0 0 #171d33, 0 1px 0 #171d3 … [truncated]
+   width: 3.25rem
```

#### 1264. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12456-L12457` → after: `L7938-L7940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7938-L7940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7938-L7940) · [Before (L12456-L12457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12456-L12457)

```diff
- .EmoteWheelOverlay .EmoteWheelWedge.EmoteWheelWedgeDisabled.pad-focused {
-   fill: rgba(34, 40, 59, .9)
+ .SeasonPassHeader .SeasonPassHeaderTierBadge .svg-inline--fa,
+ .SeasonPassHeader .SeasonPassHeaderTierBadge.svg-inline--fa {
+   paint-order: stroke fill
```

#### 1265. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12460-L12463` → after: `L7943-L7948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7943-L7948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7943-L7948) · [Before (L12460-L12463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12460-L12463)

```diff
- @media(hover:none) {
-   .EmoteWheelOverlay .EmoteWheelWedge.EmoteWheelWedgeDisabled:active {
-     fill: rgba(34, 40, 59, .9)
-   }
+ .SeasonPassHeader .SeasonPassHeaderTierBadge .svg-inline--fa path:only-of-type,
+ .SeasonPassHeader .SeasonPassHeaderTierBadge.svg-inline--fa path:only-of-type {
+   stroke: #171d33;
+   vector-effect: non-scaling-stroke;
+   stroke-width: 4px;
+   stroke-linejoin: round
```

#### 1266. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12466-L12471` → after: `L7951-L7956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7951-L7956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7951-L7956) · [Before (L12466-L12471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12466-L12471)

```diff
- .EmoteWheelOverlay .EmoteWheelWedgeOutline {
-   fill: none;
-   stroke: #ffb914;
-   stroke-width: 4;
-   stroke-linejoin: round;
-   pointer-events: none
+ .SeasonPassHeader .SeasonPassHeaderNextTier {
+   background-color: #171d33;
+   color: #d2d2d2;
+   font-size: 1.25rem;
+   height: 2.75rem;
+   width: 2.75rem
```

#### 1267. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12474-L12477` → after: `L7959-L7962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7959-L7962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7959-L7962) · [Before (L12474-L12477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12474-L12477)

```diff
- @media(forced-colors:active) {
-   .EmoteWheelOverlay .EmoteWheelWedgeOutline {
-     stroke: Highlight
-   }
+ .SeasonPassHeader .SeasonPassHeaderNextArrow {
+   color: #d2d2d2;
+   flex-shrink: 0;
+   font-size: 1.1rem
```

#### 1268. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12480-L12484` → after: `L7965-L7971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7965-L7971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7965-L7971) · [Before (L12480-L12484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12480-L12484)

```diff
- .EmoteWheelOverlay .EmoteWheelOuterRing {
-   fill: none;
-   stroke: #ffb914;
-   stroke-width: 2;
-   pointer-events: none
+ .SeasonPassHeader .SeasonPassHeaderBar {
+   background-color: #171d33;
+   border: 1px solid #101010;
+   flex: 1 1;
+   height: 1.9rem;
+   min-width: 0;
+   position: relative
```

#### 1269. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12487-L12491` → after: `L7974-L7977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7974-L7977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7974-L7977) · [Before (L12487-L12491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12487-L12491)

```diff
- .EmoteWheelOverlay .EmoteWheelInnerRing {
-   fill: rgba(34, 40, 59, .95);
-   stroke: #ffb914;
-   stroke-width: 1.5;
-   pointer-events: none
+ .SeasonPassHeader .SeasonPassHeaderBar .SeasonPassHeaderBarFill {
+   background-color: #ffb914;
+   box-shadow: inset 0 .2rem 0 #ffce5b;
+   height: 100%
```

#### 1270. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12494-L12499` → after: `L7980-L7985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7980-L7985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7980-L7985) · [Before (L12494-L12499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12494-L12499)

```diff
- .EmoteWheelOverlay .EmoteWheelSlotIcon {
-   background-position: 50%;
-   background-repeat: no-repeat;
-   background-size: contain;
-   height: 6.5rem;
-   pointer-events: none;
+ .SeasonPassHeader .SeasonPassHeaderBar .SeasonPassHeaderBarText {
+   align-items: center;
+   display: flex;
+   font-size: .95rem;
+   inset: 0;
+   justify-content: center;
```

#### 1271. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12501-L12514` → after: `L7987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7987) · [Before (L12501-L12514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12501-L12514)

```diff
-   transform: translate(-50%, -50%);
-   transition: filter .1s ease, transform .1s ease, opacity .1s ease;
-   width: 6.5rem
- }
- 
- @media(prefers-reduced-motion:reduce) {
-   .EmoteWheelOverlay .EmoteWheelSlotIcon {
-     transition: none
-   }
- }
- 
- .EmoteWheelOverlay .EmoteWheelSlotIcon.EmoteWheelSlotIconHighlighted {
-   filter: drop-shadow(0 0 .5rem #ffb914);
-   transform: translate(-50%, -50%) scale(1.15)
+   white-space: nowrap
```

#### 1272. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12517-L12518` → after: `L7990-L7996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7990-L7996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7990-L7996) · [Before (L12517-L12518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12517-L12518)

```diff
- .EmoteWheelOverlay .EmoteWheelSlotIcon.EmoteWheelSlotIconDisabled {
-   opacity: .5
+ .SeasonPassHeader .SeasonPassHeaderFootnotes {
+   display: flex;
+   flex-wrap: wrap;
+   font-size: .8rem;
+   font-weight: 800;
+   gap: .25rem 1rem;
+   justify-content: center
```

#### 1273. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12521-L12530` → after: `L7999-L8000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7999-L8000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L7999-L8000) · [Before (L12521-L12530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12521-L12530)

```diff
- .EmoteWheelOverlay .EmoteWheelHint {
-   color: #fcd373;
-   font-size: 1.6rem;
-   left: 50%;
-   max-width: 5rem;
-   pointer-events: none;
-   position: absolute;
-   text-align: center;
-   top: 50%;
-   transform: translate(-50%, -50%)
+ .SeasonPassHeader .SeasonPassHeaderFootnotes:empty {
+   display: none
```

#### 1274. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12533-L12534` → after: `L8003-L8005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8003-L8005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8003-L8005) · [Before (L12533-L12534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12533-L12534)

```diff
- .EmoteWheelOverlay.EmoteWheelOverlayInPlace .EmoteWheel {
-   will-change: opacity
+ .SeasonPassHeader .SeasonPassHeaderBoost {
+   color: #1dd06d;
+   font-weight: 800
```

#### 1275. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12537-L12552` → after: `L8008-L8009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8008-L8009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8008-L8009) · [Before (L12537-L12552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12537-L12552)

```diff
- .EmoteWheelOverlay.EmoteWheelOverlayClosed {
-   -webkit-backdrop-filter: none !important;
-   backdrop-filter: none !important;
-   background: none !important;
-   border: none !important;
-   box-shadow: none !important;
-   clip-path: none !important;
-   filter: none !important;
-   -webkit-mask: none !important;
-   mask: none !important;
-   opacity: 1 !important;
-   outline: none !important;
-   overflow: visible !important;
-   pointer-events: none !important;
-   position: fixed !important;
-   transform: none !important
+ .SeasonPassHeader .SeasonPassHeaderGuest {
+   color: #82b3f5
```

#### 1276. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12555-L12556` → after: `L8012-L8013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8012-L8013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8012-L8013) · [Before (L12555-L12556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12555-L12556)

```diff
- .EmoteWheelOverlay.EmoteWheelOverlayClosed * {
-   pointer-events: none !important
+ .SeasonPassHeader .SeasonPassHeaderHint {
+   color: #d2d2d2
```

#### 1277. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12559-L12561` → after: `L8016-L8023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8016-L8023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8016-L8023) · [Before (L12559-L12561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12559-L12561)

```diff
- .EmoteWheelOverlay.EmoteWheelOverlayClosed .EmoteWheel {
-   display: block !important;
-   opacity: 0 !important
+ .SeasonPassHeader .SeasonPassHeaderTabs.SegmentedToggle {
+   --boxBackground: transparent;
+   --boxEdgeWidth: 0px;
+   --boxRimWidth: 0px;
+   --boxStripDepth: 0px;
+   gap: .3rem;
+   grid-column: 1/-1;
+   justify-self: flex-start
```

#### 1278. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12564-L12566` → after: `L8026-L8034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8026-L8034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8026-L8034) · [Before (L12564-L12566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12564-L12566)

```diff
- .EmoteWheelOverlay.EmoteWheelOverlayClosed,
- .EmoteWheelOverlay.EmoteWheelOverlayClosed .EmoteWheel {
-   transition: none !important
+ .SeasonPassHeader .SeasonPassHeaderTabs.SegmentedToggle .SegmentedToggleOption {
+   border-bottom: .2rem solid #d2d2d2;
+   border-left: none;
+   color: #fff;
+   cursor: pointer;
+   font-size: 1.05rem;
+   font-weight: 800;
+   min-width: 9rem;
+   padding: .55em 1.6em
```

#### 1279. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12569-L12570` → after: `L8037-L8041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8037-L8041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8037-L8041) · [Before (L12569-L12570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12569-L12570)

```diff
- .EmoteWheelOverlay.EmoteWheelOverlayClosed.EmoteWheelOverlayClosedDrawing .EmoteWheel {
-   opacity: .004 !important
+ @media(hover:hover) {
+   .SeasonPassHeader .SeasonPassHeaderTabs.SegmentedToggle .SegmentedToggleOption:hover {
+     background-color: #394980;
+     border-bottom-color: #b3820e
+   }
```

#### 1280. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12573-L12574` → after: `L8044-L8046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8044-L8046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8044-L8046) · [Before (L12573-L12574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12573-L12574)

```diff
- .EmoteWheelOverlay.EmoteWheelOverlayClosed:not(.EmoteWheelOverlayClosedHighlight) * {
-   transition: none
+ .SeasonPassHeader .SeasonPassHeaderTabs.SegmentedToggle .SegmentedToggleOption.pad-focused {
+   background-color: #394980;
+   border-bottom-color: #b3820e
```

#### 1281. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12577-L12580` → after: `L8049-L8053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8049-L8053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8049-L8053) · [Before (L12577-L12580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12577-L12580)

```diff
- .ReplayTooltip {
-   font-size: 1rem;
-   max-width: 25rem;
-   text-align: center
+ @media(hover:none) {
+   .SeasonPassHeader .SeasonPassHeaderTabs.SegmentedToggle .SegmentedToggleOption:active {
+     background-color: #394980;
+     border-bottom-color: #b3820e
+   }
```

#### 1282. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12583-L12590` → after: `L8056-L8059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8056-L8059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8056-L8059) · [Before (L12583-L12590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12583-L12590)

```diff
- .ReplayViewerOverlay {
-   height: 100%;
-   left: 0;
-   pointer-events: none;
-   position: fixed;
-   top: 0;
-   width: 100%;
-   z-index: 14
+ .SeasonPassHeader .SeasonPassHeaderTabs.SegmentedToggle .SegmentedToggleOption.SegmentedToggleOptionSelected {
+   background-color: #3c4b68;
+   border-bottom-color: #ffb914;
+   color: #ffb914
```

#### 1283. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12593-L12599` → after: `L8062-L8066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8062-L8066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8062-L8066) · [Before (L12593-L12599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12593-L12599)

```diff
- .ReplayViewerOverlay .ReplayViewerCameraDragSurface {
-   cursor: grab;
-   inset: 0;
-   pointer-events: auto;
-   position: fixed;
-   touch-action: none;
-   z-index: 0
+ .SeasonPassHeader .SeasonPassHeaderTabs.SegmentedToggle .SegmentedToggleOption[data-pressing] {
+   background-color: #2d384e;
+   border-bottom-color: #ffb914;
+   color: #ffb914;
+   transition: none
```

#### 1284. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12602-L12604` → after: `L8069-L8074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8069-L8074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8069-L8074) · [Before (L12602-L12604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12602-L12604)

```diff
- .ReplayViewerOverlay .ReplayViewerCameraDragSurface.Dragging {
-   cursor: grabbing
- }
+ @media(max-height:500px) {
+   .SeasonPassHeader {
+     padding-bottom: .5rem;
+     padding-top: .5rem;
+     row-gap: .4rem
+   }
```

#### 1285. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12606-L12608` → after: `L8076-L8078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8076-L8078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8076-L8078) · [Before (L12606-L12608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12606-L12608)

```diff
- .ReplayViewerOverlay .ReplayViewerFileInput {
-   display: none
- }
+   .SeasonPassHeader .SeasonPassHeaderTitle {
+     font-size: 1.2rem
+   }
```

#### 1286. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12610-L12619` → after: `L8080-L8083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8080-L8083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8080-L8083) · [Before (L12610-L12619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12610-L12619)

```diff
- .ReplayViewerOverlay .ReplayViewerBar {
-   border-top: 1px solid rgba(255, 185, 20, .35);
-   bottom: 0;
-   flex-direction: column;
-   gap: 10px;
-   left: 0;
-   padding: 1rem 1rem .5rem;
-   right: 0;
-   z-index: 1
- }
+   .SeasonPassHeader .SeasonPassClaimAllButton {
+     font-size: .95rem;
+     min-height: 2.5rem
+   }
```

#### 1287. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12621-L12629` → after: `L8085-L8089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8085-L8089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8085-L8089) · [Before (L12621-L12629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12621-L12629)

```diff
- .ReplayViewerOverlay .ReplayViewerBar,
- .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerCollapseTab {
-   background: #22283b;
-   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
-   color: #f2f2f2;
-   display: flex;
-   pointer-events: auto;
-   position: absolute
- }
+   .SeasonPassHeader .SeasonPassHeaderTierBadge {
+     font-size: 1.2rem;
+     height: 2.4rem;
+     width: 2.4rem
+   }
```

#### 1288. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12631-L12643` → after: `L8091-L8094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8091-L8094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8091-L8094) · [Before (L12631-L12643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12631-L12643)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerCollapseTab {
-   align-items: center;
-   border: 1px solid rgba(255, 185, 20, .35);
-   border-bottom: 2px solid #22283b;
-   cursor: pointer;
-   font-size: 1.5rem;
-   font-weight: 700;
-   gap: .4rem;
-   left: -1px;
-   padding: .25rem 2rem;
-   top: 1px;
-   transform: translateY(-100%)
- }
+   .SeasonPassHeader .SeasonPassHeaderNextTier {
+     height: 2.1rem;
+     width: 2.1rem
+   }
```

#### 1289. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12645-L12647` → after: `L8096-L8097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8096-L8097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8096-L8097) · [Before (L12645-L12647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12645-L12647)

```diff
- @media(hover:hover) {
-   .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerCollapseTab:hover {
-     background: #3c4b68
+   .SeasonPassHeader .SeasonPassHeaderBar {
+     height: 1.4rem
```

#### 1290. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12651-L12653` → after: `L8100-L8102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8100-L8102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8100-L8102) · [Before (L12651-L12653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12651-L12653)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerCollapseTab.pad-focused {
-   background: #3c4b68
- }
+   .SeasonPassHeader .SeasonPassHeaderHint {
+     display: none
+   }
```

#### 1291. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12655-L12657` → after: `L8104-L8106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8104-L8106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8104-L8106) · [Before (L12655-L12657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12655-L12657)

```diff
- @media(hover:none) {
-   .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerCollapseTab:active {
-     background: #3c4b68
+   .SeasonPassHeader .SeasonPassHeaderTabs.SegmentedToggle .SegmentedToggleOption {
+     font-size: .9rem;
+     padding: .35em 1.4em
```

#### 1292. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12661-L12669` → after: `L8110-L8115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8110-L8115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8110-L8115) · [Before (L12661-L12669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12661-L12669)

```diff
- .ReplayViewerOverlay .ReplayViewerBar.Collapsed {
-   background: transparent;
-   border: none;
-   box-shadow: none;
-   gap: 0;
-   left: 0;
-   padding: 0;
-   right: auto
- }
+ @media(max-width:700px) {
+   .SeasonPassHeader {
+     gap: .6rem;
+     grid-template-columns: minmax(0, 1fr);
+     padding: .75rem 1rem
+   }
```

#### 1293. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12671-L12678` → after: `L8117-L8119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8117-L8119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8117-L8119) · [Before (L12671-L12678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12671-L12678)

```diff
- .ReplayViewerOverlay .ReplayViewerBar.Collapsed .ReplayViewerCollapseTab {
-   border: 1px solid rgba(255, 185, 20, .35);
-   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
-   left: auto;
-   position: relative;
-   top: auto;
-   transform: none
- }
+   .SeasonPassHeader .SeasonPassHeaderProgress {
+     margin-left: 0
+   }
```

#### 1294. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12680-L12685` → after: `L8121-L8123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8121-L8123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8121-L8123) · [Before (L12680-L12685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12680-L12685)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerBarBody {
-   display: flex;
-   flex-direction: column;
-   gap: inherit;
-   min-height: 0
- }
+   .SeasonPassHeader .SeasonPassHeaderTitleBlock {
+     padding-right: 3.5rem
+   }
```

#### 1295. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12687-L12693` → after: `L8125-L8127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8125-L8127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8125-L8127) · [Before (L12687-L12693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12687-L12693)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls {
-   grid-gap: 1rem;
-   align-items: center;
-   display: grid;
-   gap: 1rem;
-   grid-template-columns: minmax(min-content, 1fr) auto minmax(min-content, 1fr)
- }
+   .SeasonPassHeader .SeasonPassHeaderTitle {
+     font-size: 1.35rem
+   }
```

#### 1296. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12695-L12702` → after: `L8129-L8131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8129-L8131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8129-L8131) · [Before (L12695-L12702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12695-L12702)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlsLeftSide,
- .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlsRightSide {
-   align-items: center;
-   display: flex;
-   flex-direction: row;
-   gap: 1.5rem;
-   max-width: 45vw
- }
+   .SeasonPassHeader .SeasonPassClaimAllButton {
+     display: none
+   }
```

#### 1297. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12704-L12707` → after: `L8133-L8135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8133-L8135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8133-L8135) · [Before (L12704-L12707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12704-L12707)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlsLeftSide {
-   justify-self: start;
-   padding-right: 1rem
- }
+   .SeasonPassHeader .SeasonPassHeaderTabs.SegmentedToggle {
+     justify-self: stretch
+   }
```

#### 1298. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12709-L12711` → after: `L8137-L8140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8137-L8140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8137-L8140) · [Before (L12709-L12711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12709-L12711)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlsRightSide {
-   justify-self: end;
-   padding-left: 1rem
+   .SeasonPassHeader .SeasonPassHeaderTabs.SegmentedToggle .SegmentedToggleOption {
+     flex: 1 1;
+     min-width: 0
+   }
```

#### 1299. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12714-L12715` → after: `L8143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8143) · [Before (L12714-L12715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12714-L12715)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlsGroup {
-   align-items: center;
+ .SeasonPassInfoTooltip {
```

#### 1300. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12717` → after: `L8145-L8150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8145-L8150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8145-L8150) · [Before (L12717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12717)

```diff
-   gap: .5rem
+   flex-direction: column;
+   gap: .4rem;
+   margin: 0;
+   max-width: 22rem;
+   padding: 0 0 0 1.1rem;
+   text-align: left
```

#### 1301. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12720-L12722` → after: `L8153-L8156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8153-L8156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8153-L8156) · [Before (L12720-L12722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12720-L12722)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlsGroup.RecordKeyframeGroup {
-   align-items: stretch;
-   flex-direction: column
+ .SeasonPassClaimAllButton {
+   flex-shrink: 0;
+   font-size: 1rem;
+   white-space: nowrap
```

#### 1302. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12725` → after: `L8159-L8167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8159-L8167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8159-L8167) · [Before (L12725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12725)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlsGroup.FileGroup {
+ .SeasonPassTrack {
+   --seasonPassColumnWidth: 10.75rem;
+   --seasonPassRoadHeight: 3.75rem;
+   --seasonPassRailMinHeight: 10rem;
+   --seasonPassRailHeight: clamp(var(--seasonPassRailMinHeight), calc((100cqh - var(--seasonPassRoadHeight))/2), 16rem);
+   --seasonPassHyperRail: #2e80ee;
+   --seasonPassFreeRail: #28335a;
+   --seasonPassBurstMinSize: 20rem;
+   container-type: size;
```

#### 1303. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12727-L12742` → after: `L8169-L8171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8169-L8171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8169-L8171) · [Before (L12727-L12742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12727-L12742)

```diff
-   display: grid;
-   grid-template-columns: 1fr 1fr
- }
- 
- .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlsGroup.FileGroup .ReplayViewerFileName {
-   color: #f2f2f2;
-   font-size: .75rem;
-   grid-column: 1/-1;
-   line-height: 1.2;
-   min-width: 100%;
-   opacity: .85;
-   overflow: hidden;
-   text-align: center;
-   text-overflow: ellipsis;
-   white-space: nowrap;
-   width: 0
+   display: flex;
+   flex: 1 1 auto;
+   min-height: 0
```

#### 1304. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12745-L12746` → after: `L8174-L8177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8174-L8177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8174-L8177) · [Before (L12745-L12746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12745-L12746)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlsGroup.TimeGroup {
-   align-items: stretch;
+ .SeasonPassTrack .SeasonPassTrackLabels {
+   background-color: var(--seasonPassFreeRail);
+   border-right: 1px solid #101010;
+   display: flex;
```

#### 1305. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12748` → after: `L8179-L8180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8179-L8180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8179-L8180) · [Before (L12748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12748)

```diff
-   gap: 1rem
+   flex-shrink: 0;
+   width: 13.5rem
```

#### 1306. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12751-L12752` → after: `L8183-L8184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8183-L8184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8183-L8184) · [Before (L12751-L12752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12751-L12752)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlsGroup.TimeGroup .ReplayViewerTimecodeContainer {
-   align-items: center;
+ .SeasonPassTrack .SeasonPassTrackLabel {
+   box-sizing: border-box;
```

#### 1307. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12755-L12770` → after: `L8187-L8189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8187-L8189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8187-L8189) · [Before (L12755-L12770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12755-L12770)

```diff
-   gap: .25rem
- }
- 
- .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlsGroup.TimeGroup .ReplayViewerTimecodeContainer .ReplayViewerTimecode .ReplayViewerTimecodeNow,
- .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlsGroup.TimeGroup .ReplayViewerTimecodeContainer .ReplayViewerTimecode .ReplayViewerTimecodeTotal {
-   font-feature-settings: "tnum";
-   color: #f2f2f2;
-   font-size: 2rem;
-   font-variant-numeric: tabular-nums;
-   font-weight: 700
- }
- 
- .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlsGroup.TimeGroup .ReplayViewerTimecodeContainer .ReplayViewerTimecode .ReplayViewerTimecodeDivider {
-   color: #a4a4a4;
-   font-size: 2rem;
-   padding: 0 .5rem
+   gap: .9rem;
+   justify-content: center;
+   padding: 1.25rem 1.1rem
```

#### 1308. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12773-L12778` → after: `L8192-L8195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8192-L8195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8192-L8195) · [Before (L12773-L12778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12773-L12778)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlsGroup.TimeGroup .ReplayViewerTimecodeControls {
-   align-items: center;
-   display: flex;
-   flex-direction: row;
-   gap: 1.25rem;
-   justify-content: center
+ .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelFree,
+ .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelHyper {
+   flex: 1 1;
+   min-height: 0
```

#### 1309. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12781-L12783` → after: `L8198-L8201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8198-L8201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8198-L8201) · [Before (L12781-L12783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12781-L12783)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlsGroup.TimeGroup .ReplayViewerTimecodeControls .PlayButton {
-   font-size: 1.25rem;
-   padding: .5rem 1rem
+ .SeasonPassTrack .SeasonPassTrackLabel .SeasonPassTicket {
+   align-self: center;
+   font-size: .88rem;
+   width: 11.4em
```

#### 1310. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12786-L12788` → after: `L8204-L8208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8204-L8208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8204-L8208) · [Before (L12786-L12788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12786-L12788)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlsGroup.TimeGroup .ReplayViewerTimecodeControls .SkipButton {
-   font-size: 1rem;
-   padding: .25rem .75rem
+ .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelHyper {
+   background: radial-gradient(ellipse at center, #5899f1, transparent), var(--seasonPassHyperRail);
+   gap: 1.75rem;
+   overflow: hidden;
+   position: relative
```

#### 1311. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12791-L12792` → after: `L8211-L8223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8211-L8223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8211-L8223) · [Before (L12791-L12792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12791-L12792)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlsGroup.TimeGroup .ReplayViewerTimecodeControls .SkipButton svg {
-   font-size: 1rem
+ .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelHyper:before {
+   animation: SeasonPassHyperBurst 72s linear infinite;
+   aspect-ratio: 1;
+   background: repeating-conic-gradient(rgba(130, 179, 245, .35) 0 7deg, transparent 7deg 18deg);
+   content: "";
+   height: max(170%, var(--seasonPassBurstMinSize));
+   left: 50%;
+   -webkit-mask: radial-gradient(circle closest-side, #000 20%, rgba(0, 0, 0, .4));
+   mask: radial-gradient(circle closest-side, #000 20%, rgba(0, 0, 0, .4));
+   pointer-events: none;
+   position: absolute;
+   top: 50%;
+   transform: translate(-50%, -50%)
```

#### 1312. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12795-L12801` → after: `L8226-L8229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8226-L8229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8226-L8229) · [Before (L12795-L12801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12795-L12801)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlBox {
-   background: rgba(38, 52, 93, .55);
-   border: 1px solid #3c4b68;
-   display: flex;
-   flex-direction: column;
-   gap: .5rem;
-   padding: .5rem .75rem
+ @media(prefers-reduced-motion:reduce) {
+   .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelHyper:before {
+     animation: none
+   }
```

#### 1313. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12804-L12813` → after: `L8232-L8234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8232-L8234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8232-L8234) · [Before (L12804-L12813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12804-L12813)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlBox .ReplayViewerControlBoxLabel {
-   color: #a4a4a4;
-   display: flex;
-   flex-direction: row;
-   font-size: .75rem;
-   font-weight: 700;
-   gap: .5rem;
-   justify-content: flex-start;
-   letter-spacing: .06em;
-   text-transform: uppercase
+ .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelHyper[data-off-screen]:before,
+ html[data-app-covered] .WholeAppWrapper .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelHyper:before {
+   animation-play-state: paused
```

#### 1314. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12816-L12818` → after: `L8237-L8238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8237-L8238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8237-L8238) · [Before (L12816-L12818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12816-L12818)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlBox .ReplayViewerControlBoxLabel span {
-   align-items: center;
-   display: flex
+ .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelHyper.SeasonPassTrackLabelWithUpsell:before {
+   top: 40%
```

#### 1315. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12821-L12824` → after: `L8241-L8242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8241-L8242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8241-L8242) · [Before (L12821-L12824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12821-L12824)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlBox .ReplayViewerControlBoxBody {
-   align-items: center;
-   display: flex;
-   gap: .5rem
+ .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelHyper>* {
+   position: relative
```

#### 1316. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12827` → after: `L8245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8245) · [Before (L12827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12827)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlBox .ReplayViewerControlBoxBody.CameraModes {
+ .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelHyper .SeasonPassHyperUpsell {
```

#### 1317. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12830` → after: `L8248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8248) · [Before (L12830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12830)

```diff
-   flex-wrap: wrap
+   gap: .9rem
```

#### 1318. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12833-L12837` → after: `L8251-L8255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8251-L8255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8251-L8255) · [Before (L12833-L12837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12833-L12837)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlBox .ReplayViewerControlBoxBody.CameraModes .ReplayViewerModeButton {
-   font-size: 1rem;
-   font-weight: 700;
-   min-width: auto;
-   padding: .5rem
+ .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelHyper .SeasonPassHyperUpsell .SeasonPassHyperUpsellText {
+   color: #fff;
+   font-size: .875rem;
+   max-width: none;
+   text-align: left
```

#### 1319. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12840-L12847` → after: `L8258-L8261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8258-L8261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8258-L8261) · [Before (L12840-L12847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12840-L12847)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlBox .ReplayViewerControlBoxValue {
-   font-feature-settings: "tnum";
-   color: #cfcfcf;
-   font-size: 1rem;
-   font-variant-numeric: tabular-nums;
-   font-weight: 700;
-   min-width: 2.5rem;
-   text-align: center
+ .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelHyper .SeasonPassHyperUpsell .SeasonPassHyperUpsellButton {
+   font-size: .95rem;
+   min-height: 2.75rem;
+   width: 100%
```

#### 1320. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12850-L12855` → after: `L8264-L8267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8264-L8267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8264-L8267) · [Before (L12850-L12855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12850-L12855)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerTickLabel {
-   font-feature-settings: "tnum";
-   color: #a4a4a4;
-   font-size: .75rem;
-   font-variant-numeric: tabular-nums;
-   font-weight: 700
+ .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelHyper .SeasonPassHyperUpsell .SeasonPassHyperUpsellGifts {
+   align-self: center;
+   flex-wrap: wrap;
+   justify-content: center
```

#### 1321. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12858-L12863` → after: `L8270-L8273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8270-L8273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8270-L8273) · [Before (L12858-L12863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12858-L12863)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerEmptyState {
-   color: #a4a4a4;
-   font-size: .75rem;
-   font-weight: 700;
-   padding: .25rem;
-   text-align: center
+ @media(pointer:coarse) {
+   .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelHyper .SeasonPassHyperUpsell {
+     gap: max(.9rem, 16px)
+   }
```

#### 1322. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12866` → after: `L8276-L8277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8276-L8277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8276-L8277) · [Before (L12866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12866)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline {
+ .SeasonPassTrack .SeasonPassTrackScroller {
+   background: linear-gradient(var(--seasonPassHyperRail) 50%, var(--seasonPassFreeRail) 50%);
```

#### 1323. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12868-L12869` → after: `L8279-L8283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8279-L8283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8279-L8283) · [Before (L12868-L12869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12868-L12869)

```diff
-   flex-direction: column;
-   gap: .5rem
+   flex: 1 1 auto;
+   min-width: 0;
+   overflow-x: auto;
+   overflow-y: hidden;
+   scrollbar-width: none
```

#### 1324. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12872-L12877` → after: `L8286-L8290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8286-L8290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8286-L8290) · [Before (L12872-L12877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12872-L12877)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineSectionLabel {
-   color: #a4a4a4;
-   font-size: .75rem;
-   font-weight: 700;
-   letter-spacing: .06em;
-   text-transform: uppercase
+ .SeasonPassTrack .SeasonPassTrackRow {
+   display: flex;
+   margin: auto 0;
+   padding: 0 1.5rem;
+   width: max-content
```

#### 1325. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12880` → after: `L8293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8293) · [Before (L12880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12880)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineOverviewSection {
+ .SeasonPassTrack .SeasonPassTrackColumn {
```

#### 1326. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12883` → after: `L8296-L8298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8296-L8298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8296-L8298) · [Before (L12883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12883)

```diff
-   gap: .25rem
+   flex-shrink: 0;
+   height: calc(var(--seasonPassRailHeight)*2 + var(--seasonPassRoadHeight));
+   width: var(--seasonPassColumnWidth)
```

#### 1327. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12886-L12887` → after: `L8301-L8303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8301-L8303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8301-L8303) · [Before (L12886-L12887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12886-L12887)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineOverviewSection.Hidden {
-   display: none
+ .SeasonPassTrack .SeasonPassTrackSlot {
+   box-sizing: border-box;
+   display: flex
```

#### 1328. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12890-L12896` → after: `L8306-L8307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8306-L8307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8306-L8307) · [Before (L12890-L12896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12890-L12896)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineOverviewSection .ReplayTimelineOverviewTrack {
-   background: rgba(38, 52, 93, .85);
-   border: 1px solid #3c4b68;
-   cursor: pointer;
-   height: 1.25rem;
-   overflow: hidden;
-   position: relative
+ .SeasonPassTrack .SeasonPassTrackSlot .SeasonPassRewardTile {
+   flex: 1 1 auto
```

#### 1329. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12899-L12906` → after: `L8310-L8313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8310-L8313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8310-L8313) · [Before (L12899-L12906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12899-L12906)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineViewport {
-   background: rgba(255, 185, 20, .12);
-   border-left: 1px solid hsla(42, 96%, 72%, .5);
-   border-right: 1px solid hsla(42, 96%, 72%, .5);
-   bottom: 0;
-   pointer-events: none;
-   position: absolute;
-   top: 0
+ .SeasonPassTrack .SeasonPassTrackSlot.SeasonPassTrackSlot-free,
+ .SeasonPassTrack .SeasonPassTrackSlot.SeasonPassTrackSlot-hyper {
+   flex: 1 1;
+   min-height: 0
```

#### 1330. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12909-L12916` → after: `L8316-L8317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8316-L8317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8316-L8317) · [Before (L12909-L12916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12909-L12916)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineMarkRegion {
-   background: rgba(255, 185, 20, .12);
-   bottom: 0;
-   box-shadow: inset 0 2px 0 rgba(255, 185, 20, .8);
-   pointer-events: none;
-   position: absolute;
-   top: 0;
-   z-index: 1
+ .SeasonPassTrack .SeasonPassTrackSlot.SeasonPassTrackSlot-hyper {
+   padding: 1.25rem .8rem .9rem
```

#### 1331. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12919-L12921` → after: `L8320-L8321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8320-L8321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8320-L8321) · [Before (L12919-L12921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12919-L12921)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineMarkRegion.Overview {
-   bottom: 1px;
-   top: 1px
+ .SeasonPassTrack .SeasonPassTrackSlot.SeasonPassTrackSlot-free {
+   padding: .9rem .8rem 1.25rem
```

#### 1332. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12924-L12926` → after: `L8324-L8330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8324-L8330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8324-L8330) · [Before (L12924-L12926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12924-L12926)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineMarkRegion.Detail {
-   bottom: .5rem;
-   top: .5rem
+ .SeasonPassTrack .SeasonPassTrackRoad {
+   align-items: center;
+   display: flex;
+   flex-shrink: 0;
+   height: var(--seasonPassRoadHeight);
+   justify-content: center;
+   position: relative
```

#### 1333. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12929-L12930` → after: `L8333-L8336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8333-L8336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8333-L8336) · [Before (L12929-L12930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12929-L12930)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineMarkMarker {
-   pointer-events: none;
+ .SeasonPassTrack .SeasonPassTrackRoad .SeasonPassTrackRoadHalf {
+   background-color: #171d33;
+   height: .5rem;
+   margin-top: -.25rem;
```

#### 1334. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12932-L12939` → after: `L8338-L8339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8338-L8339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8338-L8339) · [Before (L12932-L12939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12932-L12939)

```diff
-   transform: translateX(-50%);
-   z-index: 2
- }
- 
- .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineMarkMarker.Overview {
-   bottom: 0;
-   top: 0;
-   width: 2px
+   top: 50%;
+   width: 50%
```

#### 1335. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12942-L12945` → after: `L8342-L8343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8342-L8343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8342-L8343) · [Before (L12942-L12945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12942-L12945)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineMarkMarker.Detail {
-   bottom: .25rem;
-   top: .25rem;
-   width: 3px
+ .SeasonPassTrack .SeasonPassTrackRoad .SeasonPassTrackRoadHalf.SeasonPassTrackRoadFilled {
+   background-color: #ffb914
```

#### 1336. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12948-L12950` → after: `L8346-L8347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8346-L8347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8346-L8347) · [Before (L12948-L12950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12948-L12950)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineMarkMarker.In {
-   background: #1dd06d;
-   box-shadow: 0 0 6px rgba(29, 208, 109, .55)
+ .SeasonPassTrack .SeasonPassTrackRoad .SeasonPassTrackRoadLeft {
+   left: 0
```

#### 1337. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12953-L12955` → after: `L8350-L8351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8350-L8351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8350-L8351) · [Before (L12953-L12955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12953-L12955)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineMarkMarker.Out {
-   background: #e34f4f;
-   box-shadow: 0 0 6px rgba(227, 79, 79, .55)
+ .SeasonPassTrack .SeasonPassTrackRoad .SeasonPassTrackRoadRight {
+   right: 0
```

#### 1338. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12958-L12960` → after: `L8354-L8355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8354-L8355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8354-L8355) · [Before (L12958-L12960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12958-L12960)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineSelectionRegion {
-   background: hsla(42, 96%, 72%, .35);
-   border: 1px solid rgba(255, 185, 20, .7);
+ .SeasonPassTrack .SeasonPassTrackRoad .SeasonPassTrackRoadProgress {
+   background-color: #ffb914;
```

#### 1339. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12962` → after: `L8357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8357) · [Before (L12962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12962)

```diff
-   pointer-events: none;
+   left: 0;
```

#### 1340. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12965` → after: `L8360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8360) · [Before (L12965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12965)

```diff
-   z-index: 2
+   width: var(--seasonPassRoadProgress)
```

#### 1341. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12968-L12970` → after: `L8363-L8364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8363-L8364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8363-L8364) · [Before (L12968-L12970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12968-L12970)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineSelectionRegion.Detail {
-   bottom: .5rem;
-   top: .5rem
+ .SeasonPassTrack .SeasonPassTrackRoad .SeasonPassTierNode {
+   z-index: 3
```

#### 1342. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12973-L12976` → after: `L8367-L8370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8367-L8370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8367-L8370) · [Before (L12973-L12976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12973-L12976)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineDetailSection {
-   display: flex;
-   flex-direction: column;
-   gap: .5rem
+ @media(max-height:760px) {
+   .SeasonPassTrack .SeasonPassTrackLabel .SeasonPassHyperUpsell .SeasonPassHyperUpsellText {
+     display: none
+   }
```

#### 1343. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12979-L12984` → after: `L8373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8373) · [Before (L12979-L12984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12979-L12984)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineDetailHeader {
-   align-items: baseline;
-   display: flex;
-   gap: .75rem;
-   justify-content: space-between
- }
+ @media(max-height:380px) {
```

#### 1344. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12986-L12991` → after: `L8375-L8378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8375-L8378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8375-L8378) · [Before (L12986-L12991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12986-L12991)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineDetailRange {
-   font-feature-settings: "tnum";
-   color: #a4a4a4;
-   font-size: .75rem;
-   font-variant-numeric: tabular-nums;
-   font-weight: 700
+   .SeasonPassTrack .SeasonPassTrackLabel .SeasonPassHyperUpsell .SeasonPassHyperUpsellButtonTierGift,
+   .SeasonPassTrack .SeasonPassTrackLabel .SeasonPassHyperUpsell .SeasonPassHyperUpsellGifts {
+     display: none
+   }
```

#### 1345. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L12994-L13001` → after: `L8381-L8384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8381-L8384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8381-L8384) · [Before (L12994-L13001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L12994-L13001)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineZoomBadge {
-   background: rgba(255, 185, 20, .15);
-   color: #fcd373;
-   font-size: .75rem;
-   font-weight: 700;
-   margin-left: .5rem;
-   padding: .125rem .4rem
- }
+ @media(max-height:500px) {
+   .SeasonPassTrack {
+     --seasonPassColumnWidth: 8rem
+   }
```

#### 1346. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13003-L13011` → after: `L8386-L8388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8386-L8388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8386-L8388) · [Before (L13003-L13011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13003-L13011)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineDetailTrack {
-   --replay-detail-track-height: min(3rem, 5vh);
-   background: linear-gradient(180deg, rgba(57, 73, 128, .55), rgba(38, 52, 93, .95));
-   border: 1px solid #3c4b68;
-   cursor: pointer;
-   height: var(--replay-detail-track-height);
-   position: relative;
-   touch-action: none
- }
+   .SeasonPassTrack .SeasonPassTrackLabels {
+     width: 10rem
+   }
```

#### 1347. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13013-L13020` → after: `L8390-L8394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8390-L8394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8390-L8394) · [Before (L13013-L13020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13013-L13020)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineDetailTrack:before {
-   background: rgba(34, 40, 59, .7);
-   content: "";
-   height: .5rem;
-   inset: min(1.25rem, 2vh) 0 auto;
-   margin: 0 .5rem;
-   position: absolute
- }
+   .SeasonPassTrack {
+     --seasonPassRoadHeight: 2.75rem;
+     --seasonPassRailMinHeight: 7rem;
+     --seasonPassBurstMinSize: 15rem
+   }
```

#### 1348. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13022-L13031` → after: `L8396-L8399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8396-L8399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8396-L8399) · [Before (L13022-L13031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13022-L13031)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineSecondMarker {
-   background: hsla(0, 0%, 64%, .4);
-   bottom: 0;
-   pointer-events: none;
-   position: absolute;
-   top: 0;
-   transform: translateX(-50%);
-   width: 1px;
-   z-index: 1
- }
+   .SeasonPassTrack .SeasonPassTrackLabel {
+     gap: .4rem;
+     padding: .5rem .75rem
+   }
```

#### 1349. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13033-L13037` → after: `L8401-L8403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8401-L8403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8401-L8403) · [Before (L13033-L13037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13033-L13037)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineSecondMarker.Overview {
-   background: hsla(0, 0%, 64%, .3);
-   bottom: 2px;
-   top: 2px
- }
+   .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelHyper {
+     gap: 1.4rem
+   }
```

#### 1350. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13039-L13043` → after: `L8405-L8407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8405-L8407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8405-L8407) · [Before (L13039-L13043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13039-L13043)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineSecondMarker.Detail {
-   background: hsla(0, 0%, 81%, .22);
-   bottom: .5rem;
-   top: .5rem
- }
+   .SeasonPassTrack .SeasonPassTrackLabel .SeasonPassTicket {
+     font-size: .6rem
+   }
```

#### 1351. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13045-L13056` → after: `L8409-L8414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8409-L8414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8409-L8414) · [Before (L13045-L13056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13045-L13056)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineCameraKeyframeMarker {
-   background: #07940e;
-   border: none;
-   box-shadow: 0 0 6px rgba(255, 185, 20, .55);
-   cursor: grab;
-   padding: 0;
-   pointer-events: auto;
-   position: absolute;
-   touch-action: none;
-   transform: translateX(-50%);
-   z-index: 5
- }
+   .SeasonPassTrack .SeasonPassTrackLabel .SeasonPassHyperUpsell .SeasonPassHyperUpsellButtonTierGift,
+   .SeasonPassTrack .SeasonPassTrackLabel .SeasonPassHyperUpsell .SeasonPassHyperUpsellGiftTextFull,
+   .SeasonPassTrack .SeasonPassTrackLabel .SeasonPassHyperUpsell .SeasonPassHyperUpsellText,
+   .SeasonPassTrack .SeasonPassTrackLabel .SeasonPassHyperUpsell .SeasonPassHyperUpsellTierGift {
+     display: none
+   }
```

#### 1352. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13058-L13060` → after: `L8416-L8418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8416-L8418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8416-L8418) · [Before (L13058-L13060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13058-L13060)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineCameraKeyframeMarker:hover {
-   box-shadow: 0 0 10px rgba(255, 185, 20, .85)
- }
+   .SeasonPassTrack .SeasonPassTrackLabel .SeasonPassHyperUpsell .SeasonPassHyperUpsellGiftTextShort {
+     display: inline
+   }
```

#### 1353. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13062-L13066` → after: `L8420-L8422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8420-L8422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8420-L8422) · [Before (L13062-L13066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13062-L13066)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineCameraKeyframeMarker.Overview {
-   height: 10px;
-   top: 2px;
-   width: 10px
- }
+   .SeasonPassTrack .SeasonPassTrackLabel .SeasonPassHyperUpsellButton .ButtonBody {
+     white-space: normal
+   }
```

#### 1354. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13068-L13072` → after: `L8424-L8426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8424-L8426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8424-L8426) · [Before (L13068-L13072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13068-L13072)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineCameraKeyframeMarker.Detail {
-   height: 12px;
-   top: 8px;
-   width: 12px
- }
+   .SeasonPassTrack .SeasonPassTrackSlot.SeasonPassTrackSlot-hyper {
+     padding: .75rem .55rem .6rem
+   }
```

#### 1355. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13074-L13078` → after: `L8428-L8443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8428-L8443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8428-L8443) · [Before (L13074-L13078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13074-L13078)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineCameraKeyframeMarker.Selected {
-   box-shadow: 0 0 12px #ffb914;
-   outline: 2px solid #f2f2f2;
-   outline-offset: 1px
- }
+   .SeasonPassTrack .SeasonPassTrackSlot.SeasonPassTrackSlot-free {
+     padding: .6rem .55rem 1.2rem
+   }
+ 
+   .SeasonPassTrack .SeasonPassTrackSlot .SeasonPassRewardTile .SeasonPassRewardIcon {
+     font-size: 2.25rem
+   }
+ 
+   .SeasonPassTrack .SeasonPassTrackSlot .SeasonPassRewardTile .SeasonPassRewardTileName {
+     font-size: .75rem;
+     height: 2.4rem
+   }
+ 
+   .SeasonPassTrack .SeasonPassTrackSlot .SeasonPassRewardTile.SeasonPassRewardTile-claimable .SeasonPassRewardTileNameText {
+     visibility: hidden
+   }
```

#### 1356. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13080-L13083` → after: `L8445-L8447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8445-L8447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8445-L8447) · [Before (L13080-L13083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13080-L13083)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineCameraKeyframeMarker.Dragging {
-   box-shadow: 0 0 12px #ffb914;
-   cursor: grabbing;
-   transform: translateX(-50%) scale(1.25)
+   .SeasonPassTrack .SeasonPassTrackSlot .SeasonPassRewardTile.SeasonPassRewardTile-claimable.SeasonPassRewardTile-superGemBonus .SeasonPassRewardTileName {
+     height: 2.4rem
+   }
```

#### 1357. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13086-L13094` → after: `L8450-L8457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8450-L8457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8450-L8457) · [Before (L13086-L13094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13086-L13094)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelinePlayhead {
-   appearance: none;
-   -webkit-appearance: none;
-   cursor: grab;
-   padding: 0;
-   pointer-events: auto;
-   position: absolute;
-   transform: translateX(-50%);
-   z-index: 4
+ @media(max-width:700px) {
+   .SeasonPassTrack {
+     --seasonPassColumnWidth: 7.5rem
+   }
+ 
+   .SeasonPassTrack .SeasonPassTrackLabels {
+     display: none
+   }
```

#### 1358. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13097-L13099` → after: `L8460-L8465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8460-L8465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8460-L8465) · [Before (L13097-L13099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13097-L13099)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelinePlayhead.Scrubbing {
-   cursor: grabbing
- }
+ @media(max-width:700px)and (orientation:portrait) {
+   .SeasonPassTrack {
+     --seasonPassRoadHeight: 3.5rem;
+     --seasonPassBurstMinSize: calc(100vw - 2rem);
+     flex-direction: column
+   }
```

#### 1359. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13101-L13108` → after: `L8467-L8475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8467-L8475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8467-L8475) · [Before (L13101-L13108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13101-L13108)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelinePlayhead.Overview {
-   background: #f2f2f2;
-   border: none;
-   bottom: 1px;
-   box-shadow: 0 0 6px hsla(0, 0%, 95%, .5);
-   top: 1px;
-   width: 3px
- }
+   .SeasonPassTrack .SeasonPassTrackLabels {
+     background: linear-gradient(to right, var(--seasonPassHyperRail) 50%, var(--seasonPassFreeRail) 50%);
+     border-bottom: 1px solid #101010;
+     border-right: none;
+     display: grid;
+     grid-template-areas: "hyper . free";
+     grid-template-columns: minmax(0, 1fr) var(--seasonPassRoadHeight) minmax(0, 1fr);
+     width: auto
+   }
```

#### 1360. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13110-L13117` → after: `L8477-L8480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8477-L8480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8477-L8480) · [Before (L13110-L13117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13110-L13117)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelinePlayhead.Detail {
-   background: #ffb914;
-   border: 2px solid #f2f2f2;
-   bottom: .25rem;
-   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
-   top: .25rem;
-   width: .75rem
- }
+   .SeasonPassTrack .SeasonPassTrackLabel {
+     align-items: center;
+     padding: .5rem 0
+   }
```

#### 1361. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13119-L13121` → after: `L8482-L8485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8482-L8485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8482-L8485) · [Before (L13119-L13121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13119-L13121)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineWheelHint {
-   font-size: .75rem
- }
+   .SeasonPassTrack .SeasonPassTrackLabel .SeasonPassTicket {
+     align-self: center;
+     font-size: .6rem
+   }
```

#### 1362. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13123-L13125` → after: `L8487-L8490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8487-L8490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8487-L8490) · [Before (L13123-L13125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13123-L13125)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineWheelHint .Select {
-   color: #e34f4f
- }
+   .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelFree,
+   .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelHyper {
+     height: auto
+   }
```

#### 1363. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13127-L13130` → after: `L8492-L8496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8492-L8496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8492-L8496) · [Before (L13127-L13130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13127-L13130)

```diff
- .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineWheelHint {
-   color: #838383;
-   text-align: right
- }
+   .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelHyper {
+     background: none;
+     border: none;
+     grid-area: hyper
+   }
```

#### 1364. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13132-L13136` → after: `L8498-L8499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8498-L8499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8498-L8499) · [Before (L13132-L13136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13132-L13136)

```diff
- @media(max-height:720px), (max-width:1100px) {
-   .ReplayViewerOverlay .ReplayViewerBar {
-     gap: .35rem;
-     max-height: 42vh;
-     padding: .4rem .75rem .35rem
+   .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelHyper .SeasonPassHyperUpsell {
+     display: none
```

#### 1365. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13139-L13142` → after: `L8502-L8503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8502-L8503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8502-L8503) · [Before (L13139-L13142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13139-L13142)

```diff
-   .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerBarBody {
-     flex: 1 1 auto;
-     overflow-x: auto;
-     overflow-y: auto
+   .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelHyper.SeasonPassTrackLabelWithUpsell:before {
+     top: 50%
```

#### 1366. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13145-L13146` → after: `L8506-L8508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8506-L8508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8506-L8508) · [Before (L13145-L13146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13145-L13146)

```diff
-   .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls {
-     gap: .5rem
+   .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelFree {
+     grid-area: free;
+     margin: 0
```

#### 1367. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13149-L13151` → after: `L8511-L8517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8511-L8517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8511-L8517) · [Before (L13149-L13151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13149-L13151)

```diff
-   .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlsLeftSide,
-   .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlsRightSide {
-     gap: .75rem
+   .SeasonPassTrack .SeasonPassTrackScroller {
+     background: linear-gradient(to right, var(--seasonPassHyperRail) 50%, var(--seasonPassFreeRail) 50%);
+     display: block;
+     flex: 1 1;
+     min-height: 0;
+     overflow-x: hidden;
+     overflow-y: auto
```

#### 1368. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13154-L13155` → after: `L8520-L8523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8520-L8523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8520-L8523) · [Before (L13154-L13155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13154-L13155)

```diff
-   .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlsLeftSide {
-     padding-right: .5rem
+   .SeasonPassTrack .SeasonPassTrackRow {
+     flex-direction: column;
+     padding: .25rem 0 1rem;
+     width: auto
```

#### 1369. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13158-L13159` → after: `L8526-L8531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8526-L8531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8526-L8531) · [Before (L13158-L13159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13158-L13159)

```diff
-   .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlsRightSide {
-     padding-left: .5rem
+   .SeasonPassTrack .SeasonPassTrackColumn {
+     display: grid;
+     grid-template-areas: "hyper road free";
+     grid-template-columns: minmax(0, 1fr) var(--seasonPassRoadHeight) minmax(0, 1fr);
+     height: 8.25rem;
+     width: auto
```

#### 1370. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13162-L13163` → after: `L8534-L8536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8534-L8536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8534-L8536) · [Before (L13162-L13163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13162-L13163)

```diff
-   .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlsGroup {
-     gap: .35rem
+   .SeasonPassTrack .SeasonPassTrackSlot.SeasonPassTrackSlot-free,
+   .SeasonPassTrack .SeasonPassTrackSlot.SeasonPassTrackSlot-hyper {
+     height: auto
```

#### 1371. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13166-L13167` → after: `L8539-L8541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8539-L8541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8539-L8541) · [Before (L13166-L13167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13166-L13167)

```diff
-   .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlsGroup.FileGroup .ReplayViewerFileName {
-     font-size: .65rem
+   .SeasonPassTrack .SeasonPassTrackSlot.SeasonPassTrackSlot-free {
+     grid-area: free;
+     padding: .5rem .75rem .9rem .25rem
```

#### 1372. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13170-L13171` → after: `L8544-L8545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8544-L8545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8544-L8545) · [Before (L13170-L13171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13170-L13171)

```diff
-   .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlsGroup.TimeGroup {
-     gap: .35rem
+   .SeasonPassTrack .SeasonPassTrackSlot.SeasonPassTrackSlot-free .SeasonPassRewardTileStateMark {
+     right: .25rem
```

#### 1373. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13174-L13177` → after: `L8548-L8550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8548-L8550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8548-L8550) · [Before (L13174-L13177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13174-L13177)

```diff
-   .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlsGroup.TimeGroup .ReplayViewerTimecode .ReplayViewerTimecodeDivider,
-   .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlsGroup.TimeGroup .ReplayViewerTimecode .ReplayViewerTimecodeNow,
-   .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlsGroup.TimeGroup .ReplayViewerTimecode .ReplayViewerTimecodeTotal {
-     font-size: 1.25rem
+   .SeasonPassTrack .SeasonPassTrackSlot.SeasonPassTrackSlot-hyper {
+     grid-area: hyper;
+     padding: .5rem .25rem .9rem .75rem
```

#### 1374. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13180-L13181` → after: `L8553-L8555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8553-L8555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8553-L8555) · [Before (L13180-L13181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13180-L13181)

```diff
-   .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlsGroup.TimeGroup .ReplayViewerTimecode .ReplayViewerTimecodeDivider {
-     padding: 0 .25rem
+   .SeasonPassTrack .SeasonPassTrackSlot.SeasonPassTrackSlot-hyper .SeasonPassRewardTilePadlock {
+     left: -.6rem;
+     right: auto
```

#### 1375. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13184-L13185` → after: `L8558-L8562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8558-L8562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8558-L8562) · [Before (L13184-L13185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13184-L13185)

```diff
-   .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlsGroup.TimeGroup .ReplayViewerTimecodeControls {
-     gap: .5rem
+   .SeasonPassTrack .SeasonPassTrackSlot .SeasonPassRewardTile {
+     flex-direction: row;
+     gap: .5rem;
+     justify-content: flex-start;
+     padding: .5rem
```

#### 1376. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13188-L13190` → after: `L8565-L8571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8565-L8571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8565-L8571) · [Before (L13188-L13190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13188-L13190)

```diff
-   .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlsGroup.TimeGroup .ReplayViewerTimecodeControls .PlayButton {
-     font-size: 1rem;
-     padding: .25rem .5rem
+   .SeasonPassTrack .SeasonPassTrackSlot .SeasonPassRewardTile .SeasonPassRewardIcon {
+     container-type: normal;
+     align-self: center;
+     background: none;
+     flex: none;
+     font-size: 2rem;
+     padding: 0
```

#### 1377. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13193-L13195` → after: `L8574-L8576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8574-L8576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8574-L8576) · [Before (L13193-L13195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13193-L13195)

```diff
-   .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlsGroup.TimeGroup .ReplayViewerTimecodeControls .SkipButton {
-     font-size: .5rem;
-     padding: .25rem .5rem
+   .SeasonPassTrack .SeasonPassTrackSlot .SeasonPassRewardTile .SeasonPassRewardIcon .SeasonPassRewardIconPreview {
+     height: 1.8em;
+     width: 1.8em
```

#### 1378. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13198-L13200` → after: `L8579-L8587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8579-L8587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8579-L8587) · [Before (L13198-L13200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13198-L13200)

```diff
-   .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlBox {
-     gap: .25rem;
-     padding: .25rem .4rem
+   .SeasonPassTrack .SeasonPassTrackSlot .SeasonPassRewardTile .SeasonPassRewardTileName {
+     background: none;
+     border: none;
+     flex: 1 1 auto;
+     height: auto;
+     justify-content: flex-start;
+     min-width: 0;
+     padding: 0;
+     text-align: left
```

#### 1379. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13203-L13205` → after: `L8590-L8592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8590-L8592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8590-L8592) · [Before (L13203-L13205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13203-L13205)

```diff
-   .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlBox .ReplayViewerControlBoxLabel {
-     font-size: .65rem;
-     letter-spacing: .04em
+   .SeasonPassTrack .SeasonPassTrackSlot .SeasonPassRewardTile.SeasonPassRewardTile-claimable .SeasonPassRewardTileName {
+     align-items: center;
+     padding: 0
```

#### 1380. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13208-L13210` → after: `L8595-L8597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8595-L8597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8595-L8597) · [Before (L13208-L13210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13208-L13210)

```diff
-   .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlBox .ReplayViewerControlBoxBody.CameraModes .ReplayViewerModeButton {
-     font-size: .85rem;
-     padding: .25rem .4rem
+   .SeasonPassTrack .SeasonPassTrackSlot .SeasonPassRewardTile.SeasonPassRewardTile-claimable.SeasonPassRewardTile-superGemBonus .SeasonPassRewardTileName {
+     height: auto;
+     padding: 0
```

#### 1381. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13213-L13215` → after: `L8600-L8603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8600-L8603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8600-L8603) · [Before (L13213-L13215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13213-L13215)

```diff
-   .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlBox .ReplayViewerControlBoxValue {
-     font-size: .85rem;
-     min-width: 2rem
+   .SeasonPassTrack .SeasonPassTrackRoad {
+     align-self: stretch;
+     grid-area: road;
+     height: auto
```

#### 1382. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13218-L13219` → after: `L8606-L8611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8606-L8611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8606-L8611) · [Before (L13218-L13219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13218-L13219)

```diff
-   .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerTickLabel {
-     display: none
+   .SeasonPassTrack .SeasonPassTrackRoad .SeasonPassTrackRoadHalf {
+     height: 50%;
+     left: 50%;
+     margin: 0 0 0 -.25rem;
+     top: auto;
+     width: .5rem
```

#### 1383. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13222-L13223` → after: `L8614-L8615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8614-L8615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8614-L8615) · [Before (L13222-L13223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13222-L13223)

```diff
-   .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline {
-     gap: .25rem
+   .SeasonPassTrack .SeasonPassTrackRoad .SeasonPassTrackRoadLeft {
+     top: 0
```

#### 1384. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13226-L13227` → after: `L8618-L8620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8618-L8620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8618-L8620) · [Before (L13226-L13227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13226-L13227)

```diff
-   .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineSectionLabel {
-     font-size: .65rem
+   .SeasonPassTrack .SeasonPassTrackRoad .SeasonPassTrackRoadRight {
+     bottom: 0;
+     right: auto
```

#### 1385. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13230-L13231` → after: `L8623-L8627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8623-L8627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8623-L8627) · [Before (L13230-L13231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13230-L13231)

```diff
-   .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineOverviewTrack {
-     height: .85rem
+   .SeasonPassTrack .SeasonPassTrackRoad .SeasonPassTrackRoadProgress {
+     bottom: auto;
+     height: var(--seasonPassRoadProgress);
+     right: 0;
+     width: auto
```

#### 1386. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13234-L13235` → after: `L8631-L8633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8631-L8633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8631-L8633) · [Before (L13234-L13235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13234-L13235)

```diff
-   .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineDetailHeader {
-     gap: .5rem
+ @keyframes SeasonPassHyperBurst {
+   0% {
+     transform: translate(-50%, -50%)
```

#### 1387. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13238-L13240` → after: `L8636-L8637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8636-L8637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8636-L8637) · [Before (L13238-L13240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13238-L13240)

```diff
-   .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineDetailRange,
-   .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineZoomBadge {
-     font-size: .65rem
+   to {
+     transform: translate(-50%, -50%) rotate(1turn)
```

#### 1388. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13243-L13244` → after: `L8649-L8652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8649-L8652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8649-L8652) · [Before (L13243-L13244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13243-L13244)

```diff
-   .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineDetailTrack {
-     --replay-detail-track-height: min(2rem, 4vh)
+ @media(max-width:700px)and (orientation:portrait) {
+   .SeasonPassTrack .SeasonPassTrackScroller {
+     scroll-padding-bottom: 11rem;
+     scroll-padding-right: 0
```

#### 1389. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13247-L13250` → after: `L8776-L8779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8776-L8779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8776-L8779) · [Before (L13247-L13250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13247-L13250)

```diff
-   .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineDetailTrack:before {
-     height: .35rem;
-     inset: min(.75rem, 1.5vh) 0 auto;
-     margin: 0 .35rem
+ @media(max-height:500px) {
+   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTrackSlot {
+     padding-left: 1.2rem;
+     padding-right: 1.2rem
```

#### 1390. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13253-L13256` → after: `L8782-L8783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8782-L8783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8782-L8783) · [Before (L13253-L13256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13253-L13256)

```diff
-   .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineCameraKeyframeMarker.Overview {
-     height: 7px;
-     top: 1px;
-     width: 7px
+   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassRewardTile.SeasonPassRewardTile-large .SeasonPassRewardIcon {
+     font-size: 2.5rem
```

#### 1391. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13259-L13262` → after: `L8786-L8788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8786-L8788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8786-L8788) · [Before (L13259-L13262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13259-L13262)

```diff
-   .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineCameraKeyframeMarker.Detail {
-     height: 9px;
-     top: calc(min(.75rem, 1.5vh) - 9px);
-     width: 9px
+   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTierNode.SeasonPassTierNodeLarge {
+     --tier-node-size: 2.5rem;
+     --tier-node-font-size: 1.1rem
```

#### 1392. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13265-L13270` → after: `L8791-L8795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8791-L8795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8791-L8795) · [Before (L13265-L13270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13265-L13270)

```diff
-   .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineMarkMarker.Detail,
-   .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineMarkRegion.Detail,
-   .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineSecondMarker.Detail,
-   .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineSelectionRegion.Detail {
-     bottom: .35rem;
-     top: .35rem
+   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTrackFinalRibbon {
+     font-size: .6rem;
+     letter-spacing: .04em;
+     padding-left: 1.1rem;
+     padding-right: 1.1rem
```

#### 1393. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13273-L13274` → after: `L8799-L8804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8799-L8804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8799-L8804) · [Before (L13273-L13274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13273-L13274)

```diff
-   .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineWheelHint {
-     display: none
+ @media(max-width:700px)and (orientation:portrait) {
+   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal {
+     bottom: 0;
+     height: 11rem;
+     right: auto;
+     width: auto
```

#### 1394. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13277-L13278` → after: `L8807-L8810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8807-L8810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8807-L8810) · [Before (L13277-L13278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13277-L13278)

```diff
-   .ReplayViewerOverlay .ReplayViewerBar .KeyboardButtonRepresentation {
-     font-size: .5rem
+   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal:before {
+     background: linear-gradient(to right, var(--seasonPassFreeRail) 50%, var(--seasonPassHyperRail) 50%);
+     -webkit-mask: linear-gradient(transparent, #000 1.5rem);
+     mask: linear-gradient(transparent, #000 1.5rem)
```

#### 1395. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13281-L13282` → after: `L8813-L8814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8813-L8814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8813-L8814) · [Before (L13281-L13282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13281-L13282)

```diff
-   .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerActionButton {
-     padding: .25rem .35rem
+   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTrackSlot:before {
+     width: 100%
```

#### 1396. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13285-L13286` → after: `L8817-L8818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8817-L8818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8817-L8818) · [Before (L13285-L13286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13285-L13286)

```diff
-   .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerActionButton .ButtonBody {
-     gap: .25rem
+   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTrackSlot.SeasonPassTrackSlot-free {
+     padding: .5rem .25rem .9rem .75rem
```

#### 1397. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13289-L13290` → after: `L8821-L8822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8821-L8822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8821-L8822) · [Before (L13289-L13290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13289-L13290)

```diff
-   .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerActionButton span {
-     font-size: .75rem
+   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTrackSlot.SeasonPassTrackSlot-hyper {
+     padding: .5rem .75rem .9rem .25rem
```

#### 1398. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13293-L13294` → after: `L8825-L8827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8825-L8827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8825-L8827) · [Before (L13293-L13294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13293-L13294)

```diff
-   .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerMediaButton {
-     padding: .25rem
+   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassRewardTile.SeasonPassRewardTile-large {
+     align-content: flex-start;
+     flex-wrap: wrap
```

#### 1399. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13297-L13298` → after: `L8830-L8831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8830-L8831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8830-L8831) · [Before (L13297-L13298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13297-L13298)

```diff
-   .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerMediaButton .ButtonBody {
-     gap: .15rem
+   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassRewardTile.SeasonPassRewardTile-large .SeasonPassRewardIcon {
+     font-size: 2.5rem
```

#### 1400. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13301-L13302` → after: `L8834-L8835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8834-L8835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8834-L8835) · [Before (L13301-L13302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13301-L13302)

```diff
-   .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerMediaButton svg {
-     font-size: 1.15rem
+   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassRewardTile.SeasonPassRewardTile-large .SeasonPassRewardTileName {
+     flex: 1 1
```

#### 1401. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13305-L13307` → after: `L8838-L8841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8838-L8841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8838-L8841) · [Before (L13305-L13307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13305-L13307)

```diff
-   .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerMediaButton.Compact {
-     font-size: 1.25rem;
-     padding: .25rem
+   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTrackFinalRibbon {
+     flex-basis: calc(100% + 1rem);
+     font-size: .65rem;
+     margin: -.5rem -.5rem 0
```

#### 1402. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13311-L13320` → after: `L8845-L8846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8845-L8846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8845-L8846) · [Before (L13311-L13320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13311-L13320)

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
+ .SeasonPassTrack.SeasonPassTrackHyperLocked {
+   --seasonPassHyperRail: #1f447c
```

#### 1403. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13323-L13324` → after: `L8849-L8851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8849-L8851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8849-L8851) · [Before (L13323-L13324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13323-L13324)

```diff
- .ReplayViewerActionButton .KeyboardButtonRepresentation {
-   font-size: .65rem
+ .SeasonPassTrack.SeasonPassTrackHyperLocked .SeasonPassTrackColumn.SeasonPassTrackColumnFinal:before,
+ .SeasonPassTrack.SeasonPassTrackHyperLocked .SeasonPassTrackScroller {
+   background: repeating-linear-gradient(-45deg, rgba(23, 29, 51, .35) 0 1.1rem, transparent 1.1rem 2.2rem) top/100% 50% no-repeat, linear-gradient(var(--seasonPassHyperRail) 50%, var(--seasonPassFreeRail) 50%)
```

#### 1404. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13327-L13330` → after: `L8854-L8855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8854-L8855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8854-L8855) · [Before (L13327-L13330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13327-L13330)

```diff
- .ReplayViewerActionButton span {
-   flex-grow: 1;
-   font-size: .85rem;
-   text-align: center
+ .SeasonPassTrack.SeasonPassTrackHyperLocked .SeasonPassTrackLabelHyper {
+   background: radial-gradient(ellipse at center, #2973d6, transparent), var(--seasonPassHyperRail)
```

#### 1405. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13333-L13334` → after: `L8858-L8864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8858-L8864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8858-L8864) · [Before (L13333-L13334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13333-L13334)

```diff
- .ReplayViewerMediaButton {
-   padding: .5rem
+ .SeasonPassTrack.SeasonPassTrackHyperLocked .SeasonPassTrackLabelHyper:before {
+   background: repeating-conic-gradient(rgba(130, 179, 245, .12) 0 7deg, transparent 7deg 18deg)
+ }
+ 
+ .SeasonPassTrack.SeasonPassTrackHyperLocked .SeasonPassTrackLabelHyper .SeasonPassTicketBody,
+ .SeasonPassTrack.SeasonPassTrackHyperLocked .SeasonPassTrackLabelHyper .SeasonPassTicketStub {
+   filter: saturate(.55) brightness(.8)
```

#### 1406. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13337` → after: `L8867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8867) · [Before (L13337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13337)

```diff
- .ReplayViewerMediaButton .ButtonBody {
+ .SeasonPassTrack.SeasonPassTrackHyperLocked .SeasonPassTicketLock {
```

#### 1407. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13340-L13341` → after: `L8874-L8875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8874-L8875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8874-L8875) · [Before (L13340-L13341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13340-L13341)

```diff
-   flex-direction: column;
-   gap: .5rem;
+   font-size: 1em;
+   height: 2.3em;
```

#### 1408. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13343-L13345` → after: `L8877-L8881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8877-L8881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8877-L8881) · [Before (L13343-L13345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13343-L13345)

```diff
-   overflow: visible;
-   text-overflow: unset;
-   white-space: normal
+   position: absolute;
+   right: -.7em;
+   rotate: calc(var(--ticketTilt)*-1);
+   top: -.7em;
+   width: 2.3em
```

#### 1409. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13348-L13350` → after: `L8884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8884) · [Before (L13348-L13350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13348-L13350)

```diff
- .ReplayViewerMediaButton .KeyboardButtonRepresentation {
-   font-size: .5rem
- }
+ @media(max-width:700px)and (orientation:portrait) {
```

#### 1410. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13352-L13353` → after: `L8886-L8889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8886-L8889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8886-L8889) · [Before (L13352-L13353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13352-L13353)

```diff
- .ReplayViewerMediaButton svg {
-   font-size: 1.75rem
+   .SeasonPassTrack.SeasonPassTrackHyperLocked .SeasonPassTrackColumn.SeasonPassTrackColumnFinal:before,
+   .SeasonPassTrack.SeasonPassTrackHyperLocked .SeasonPassTrackScroller {
+     background: repeating-linear-gradient(-45deg, rgba(23, 29, 51, .35) 0 1.1rem, transparent 1.1rem 2.2rem) 100%/50% 100% no-repeat, linear-gradient(to right, var(--seasonPassFreeRail) 50%, var(--seasonPassHyperRail) 50%)
+   }
```

#### 1411. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13356-L13359` → after: `L8892-L8899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8892-L8899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8892-L8899) · [Before (L13356-L13359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13356-L13359)

```diff
- .ReplayViewerMediaButton.Compact {
-   font-size: 1.5rem;
-   line-height: .75;
-   padding: .5rem .5rem .75rem
+ .PromptGenericPopup.SeasonPassRewardPreview {
+   --previewStageWidth: min(80vw, 22rem);
+   --previewStageHeight: min(50vh, 24rem);
+   align-items: center;
+   display: flex;
+   flex-direction: column;
+   gap: .75rem;
+   max-width: min(90vw, 36rem)
```

#### 1412. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13362-L13364` → after: `L8902-L8907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8902-L8907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8902-L8907) · [Before (L13362-L13364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13362-L13364)

```diff
- .ReplayViewerMediaButton.Compact .ButtonBody {
-   gap: .75rem;
-   overflow-y: hidden
+ .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewHeader {
+   align-items: stretch;
+   display: flex;
+   flex-wrap: wrap;
+   gap: .5rem;
+   justify-content: center
```

#### 1413. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13367-L13369` → after: `L8910-L8916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8910-L8916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8910-L8916) · [Before (L13367-L13369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13367-L13369)

```diff
- .ReplayViewerMediaButton.Compact .KeyboardButtonRepresentation {
-   font-size: .75rem;
-   line-height: 1.2
+ .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewHeader>span {
+   align-items: center;
+   border: 1px solid #101010;
+   display: flex;
+   font-size: .9rem;
+   gap: .4rem;
+   padding: .3rem .7rem
```

#### 1414. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13372-L13373` → after: `L8919-L8924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8919-L8924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8919-L8924) · [Before (L13372-L13373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13372-L13373)

```diff
- .ReplayViewerCompactButton {
-   font-size: .8rem
+ .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewHeader .SeasonPassRewardPreviewTier {
+   background-color: #ffb914;
+   box-shadow: inset 0 -.2rem 0 #b3820e;
+   color: #171d33;
+   color: #fff;
+   font-weight: 900
```

#### 1415. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13376-L13387` → after: `L8927-L8928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8927-L8928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8927-L8928) · [Before (L13376-L13387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13376-L13387)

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
+ .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewHeader .SeasonPassRewardPreviewTrack {
+   background-color: #3c4b68
```

#### 1416. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13390-L13391` → after: `L8931-L8932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8931-L8932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8931-L8932) · [Before (L13390-L13391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13390-L13391)

```diff
- .ReplayViewerPopover.Positioned {
-   visibility: visible
+ .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewHeader .SeasonPassRewardPreviewTrack .HyperRankLogo {
+   height: 1.1rem
```

#### 1417. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13394-L13395` → after: `L8935-L8940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8935-L8940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8935-L8940) · [Before (L13394-L13395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13394-L13395)

```diff
- .ReplayViewerPopover.Below {
-   transform: translate(-50%)
+ .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewHeader .SeasonPassRewardPreviewFinalTag {
+   background-color: #3c4b68;
+   border-color: #ffb914;
+   color: #ffce5b;
+   letter-spacing: .06em;
+   text-transform: uppercase
```

#### 1418. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13398-L13399` → after: `L8943-L8944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8943-L8944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8943-L8944) · [Before (L13398-L13399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13398-L13399)

```diff
- .ReplayViewerPopover.ReplayKeyframePopover {
-   width: min(360px, 100vw - 24px)
+ .PromptGenericPopup.SeasonPassRewardPreview .PopupHeader {
+   margin-bottom: 0
```

#### 1419. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13402-L13403` → after: `L8947-L8952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8947-L8952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8947-L8952) · [Before (L13402-L13403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13402-L13403)

```diff
- .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverHeader {
-   align-items: baseline;
+ .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewStage {
+   align-items: center;
+   background: radial-gradient(circle closest-side, #394980, #222c4d);
+   border: 1px solid #101010;
+   box-shadow: inset 0 .3rem 0 hsla(0, 0%, 96%, .1), inset 0 -.35rem 0 rgba(23, 29, 51, .6), .2rem .25rem 0 rgba(0, 0, 0, .32);
+   box-sizing: border-box;
```

#### 1420. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13405-L13407` → after: `L8954-L8959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8954-L8959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8954-L8959) · [Before (L13405-L13407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13405-L13407)

```diff
-   gap: 12px;
-   justify-content: space-between;
-   margin-bottom: 10px
+   height: var(--previewStageHeight);
+   isolation: isolate;
+   justify-content: center;
+   overflow: hidden;
+   position: relative;
+   width: var(--previewStageWidth)
```

#### 1421. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13410-L13413` → after: `L8962-L8974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8962-L8974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8962-L8974) · [Before (L13410-L13413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13410-L13413)

```diff
- .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverTitle {
-   color: #fcd373;
-   font-size: 14px;
-   font-weight: 700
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
```

#### 1422. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13416-L13418` → after: `L8977-L8979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8977-L8979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8977-L8979) · [Before (L13416-L13418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13416-L13418)

```diff
- .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverTick {
-   color: #a4a4a4;
-   font-size: 12px
+ .PromptGenericPopup.SeasonPassRewardPreview.SeasonPassRewardPreview-hyper .SeasonPassRewardPreviewStage {
+   background: linear-gradient(165deg, #6b62e1, #312998 55%, #171d33);
+   border: 2px solid #b3820e
```

#### 1423. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13421-L13425` → after: `L8982-L8984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8982-L8984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8982-L8984) · [Before (L13421-L13425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13421-L13425)

```diff
- .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 {
-   display: flex;
-   flex-direction: column;
-   gap: 6px;
-   margin-bottom: 10px
+ .PromptGenericPopup.SeasonPassRewardPreview.SeasonPassRewardPreviewFinal .SeasonPassRewardPreviewStage {
+   border: 2px solid #ffce5b;
+   box-shadow: 0 0 0 3px #ffb914, 0 0 0 5px #101010, inset 0 .3rem 0 hsla(0, 0%, 96%, .1), .2rem .25rem 0 rgba(0, 0, 0, .32)
```

#### 1424. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13428-L13433` → after: `L8987-L9004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R8987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L8987-L9004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L8987-L9004) · [Before (L13428-L13433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13428-L13433)

```diff
- .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 .ReplayKeyframePopoverVec3Label {
-   color: #a4a4a4;
-   font-size: 11px;
-   font-weight: 700;
-   letter-spacing: .05em;
-   text-transform: uppercase
+ .PromptGenericPopup.SeasonPassRewardPreview.SeasonPassRewardPreviewFinal .SeasonPassRewardPreviewStage:before {
+   background: repeating-conic-gradient(rgba(255, 206, 91, .3) 0 9deg, transparent 9deg 22deg)
+ }
+ 
+ .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewStage.SeasonPassRewardPreviewStageGameArt {
+   background: linear-gradient(rgba(23, 29, 51, .6), rgba(23, 29, 51, .6)), var(--previewGameArt) center/cover
+ }
+ 
+ .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewCharacter {
+   height: 100%;
+   width: 100%
+ }
+ 
+ .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewCharacter .CharCustomisationPreview,
+ .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewCharacter .CharCustomisationPreviewCanvas {
+   height: 100%;
+ ... (2 more added lines; see GitHub link above)
```

#### 1425. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13436` → after: `L9007-L9008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9007-L9008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L9007-L9008) · [Before (L13436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13436)

```diff
- .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 .ReplayKeyframePopoverVec3Inputs {
+ .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewIcon {
+   align-items: center;
```

#### 1426. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13438-L13439` → after: `L9010-L9012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9010-L9012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L9010-L9012) · [Before (L13438-L13439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13438-L13439)

```diff
-   flex-direction: column;
-   gap: 6px
+   height: 60%;
+   justify-content: center;
+   width: 60%
```

#### 1427. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13442` → after: `L9015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L9015) · [Before (L13442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13442)

```diff
- .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 .ReplayKeyframePopoverVec3Inputs .ReplayKeyframePopoverAxis {
+ .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewIcon .SeasonPassRewardIcon {
```

#### 1428. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13446-L13448` → after: `L9018-L9021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9018-L9021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L9018-L9021) · [Before (L13446-L13448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13446-L13448)

```diff
-   flex-direction: row;
-   font-size: 11px;
-   gap: 8px
+   font-size: 7rem;
+   height: 100%;
+   justify-content: center;
+   width: 100%
```

#### 1429. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13451-L13454` → after: `L9024-L9027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9024-L9027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L9024-L9027) · [Before (L13451-L13454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13451-L13454)

```diff
- .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 .ReplayKeyframePopoverVec3Inputs .ReplayKeyframePopoverAxis>span {
-   color: #a4a4a4;
-   flex: 0 0 14px;
-   font-weight: 700
+ .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewIcon .SeasonPassRewardIcon .SeasonPassRewardIconPreview {
+   height: 100%;
+   object-fit: contain;
+   width: 100%
```

#### 1430. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13457-L13465` → after: `L9030-L9032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9030-L9032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L9030-L9032) · [Before (L13457-L13465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13457-L13465)

```diff
- .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 .ReplayKeyframePopoverVec3Inputs .ReplayKeyframePopoverAxis input {
-   background: rgba(38, 52, 93, .85);
-   border: 1px solid #3c4b68;
-   color: #f2f2f2;
-   flex: 1 1;
-   font-size: 13px;
-   height: 30px;
-   min-width: 0;
-   padding: 0 8px
+ .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewProfileEffect {
+   height: 8rem;
+   width: 100%
```

#### 1431. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13468-L13470` → after: `L9035-L9037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9035-L9037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L9035-L9037) · [Before (L13468-L13470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13468-L13470)

```diff
- .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 .ReplayKeyframePopoverVec3Inputs .ReplayKeyframePopoverAxis input:focus {
-   border-color: #fcd373;
-   outline: none
+ .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewProfileEffect .CharCustomPart {
+   height: 100%;
+   width: 100%
```

#### 1432. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13473-L13477` → after: `L9040-L9042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9040-L9042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L9040-L9042) · [Before (L13473-L13477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13473-L13477)

```diff
- .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing {
-   display: flex;
-   flex-direction: column;
-   gap: 8px;
-   margin-bottom: 10px
+ .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewProfileEffect .ProfilePreview {
+   align-items: center;
+   font-size: 1.6rem
```

#### 1433. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13480-L13485` → after: `L9045-L9055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9045-L9055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L9045-L9055) · [Before (L13480-L13485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13480-L13485)

```diff
- .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingLabel {
-   color: #a4a4a4;
-   font-size: 11px;
-   font-weight: 700;
-   letter-spacing: .05em;
-   text-transform: uppercase
+ .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewProfileEffect .ProfilePreview .ProfilePreviewLeft {
+   transform: none
+ }
+ 
+ .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewDescription {
+   color: #d2d2d2;
+   font-size: .95rem;
+   line-height: 1.4;
+   margin: 0;
+   max-width: var(--previewStageWidth);
+   text-align: center
```

#### 1434. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13488` → after: `L9058-L9059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9058-L9059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L9058-L9059) · [Before (L13488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13488)

```diff
- .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets {
+ .PromptGenericPopup.SeasonPassRewardPreview .SeasonGiftingPrizeTopPlaces {
+   align-items: center;
```

#### 1435. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13490-L13501` → after: `L9061-L9062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9061-L9062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L9061-L9062) · [Before (L13490-L13501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13490-L13501)

```diff
-   flex-wrap: wrap;
-   gap: 4px
- }
- 
- .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets .ReplayKeyframePopoverPreset {
-   background: rgba(38, 52, 93, .85);
-   border: 1px solid #3c4b68;
-   color: #cfcfcf;
-   cursor: pointer;
-   font-size: 11px;
-   height: 26px;
-   padding: 0 8px
+   flex-direction: column;
+   gap: .35rem
```

#### 1436. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13504-L13508` → after: `L9065-L9071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9065-L9071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L9065-L9071) · [Before (L13504-L13508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13504-L13508)

```diff
- @media(hover:hover) {
-   .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets .ReplayKeyframePopoverPreset:hover {
-     border-color: #fcd373;
-     color: #f2f2f2
-   }
+ .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewState {
+   align-items: center;
+   color: #d2d2d2;
+   display: flex;
+   font-size: 1rem;
+   gap: .5rem;
+   text-align: center
```

#### 1437. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13511-L13513` → after: `L9074-L9075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9074-L9075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L9074-L9075) · [Before (L13511-L13513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13511-L13513)

```diff
- .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets .ReplayKeyframePopoverPreset.pad-focused {
-   border-color: #fcd373;
-   color: #f2f2f2
+ .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewState.SeasonPassRewardPreviewState-claimed {
+   color: #1dd06d
```

#### 1438. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13516-L13520` → after: `L9078-L9079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9078-L9079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L9078-L9079) · [Before (L13516-L13520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13516-L13520)

```diff
- @media(hover:none) {
-   .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets .ReplayKeyframePopoverPreset:active {
-     border-color: #fcd373;
-     color: #f2f2f2
-   }
+ .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewState.SeasonPassRewardPreviewState-claimable {
+   color: #ffce5b
```

#### 1439. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13523-L13526` → after: `L9082-L9083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9082-L9083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L9082-L9083) · [Before (L13523-L13526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13523-L13526)

```diff
- .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets .ReplayKeyframePopoverPreset.Active {
-   background: rgba(255, 185, 20, .15);
-   border-color: #ffb914;
-   color: #fcd373
+ .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewState.SeasonPassRewardPreviewState-needsHyper {
+   color: #ffd572
```

#### 1440. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13529` → after: `L9086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L9086) · [Before (L13529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13529)

```diff
- .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverActions {
+ .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewActions {
```

#### 1441. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13532-L13533` → after: `L9089-L9090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9089-L9090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L9089-L9090) · [Before (L13532-L13533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13532-L13533)

```diff
-   gap: 6px;
-   justify-content: flex-end
+   gap: .75rem;
+   justify-content: center
```

#### 1442. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13536-L13537` → after: `L9093-L9094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9093-L9094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L9093-L9094) · [Before (L13536-L13537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13536-L13537)

```diff
- .ReplayViewerPopover.ReplayTimelineSelectionPopover {
-   padding: 8px
+ .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewActions:empty {
+   display: none
```

#### 1443. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13540` → after: `L9097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L9097) · [Before (L13540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13540)

```diff
- .ReplayViewerPopover.ReplayTimelineSelectionPopover .ReplayTimelineSelectionPopoverActions {
+ .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewActions .SeasonPassRewardPreviewSkipLabel {
```

#### 1444. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13543-L13552` → after: `L9100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L9100) · [Before (L13543-L13552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13543-L13552)

```diff
-   flex-wrap: wrap;
-   gap: 6px
- }
- 
- .ReplayViewerPopover.ReplayTimelineSelectionPopover .ReplayTimelineSelectionPopoverActions .ReplayViewerActionButton.Quiet {
-   opacity: .75
- }
- 
- .ReplayViewerPopover.ReplayUiVisibilityPopover {
-   width: min(360px, 100vw - 24px)
+   gap: .4rem
```

#### 1445. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13555-L13556` → after: `L9103-L9106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9103-L9106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L9103-L9106) · [Before (L13555-L13556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13555-L13556)

```diff
- .ReplayViewerPopover.ReplayUiVisibilityPopover .ReplayUiVisibilityPopoverHeader {
-   margin-bottom: 10px
+ .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewSaveForLater {
+   align-items: center;
+   display: inline-flex;
+   gap: .4rem
```

#### 1446. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13559-L13562` → after: `L9109-L9111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9109-L9111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L9109-L9111) · [Before (L13559-L13562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13559-L13562)

```diff
- .ReplayViewerPopover.ReplayUiVisibilityPopover .ReplayUiVisibilityPopoverTitle {
-   color: #fcd373;
-   font-size: 14px;
-   font-weight: 700
+ .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewSaveForLater .ItemsIcon {
+   height: 1.3em;
+   width: 1.3em
```

#### 1447. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13565` → after: `L9114-L9116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9114-L9116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L9114-L9116) · [Before (L13565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13565)

```diff
- .ReplayViewerPopover.ReplayUiVisibilityPopover .ReplayUiVisibilityPopoverChecks {
+ .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewError {
+   align-items: center;
+   color: #f39898;
```

#### 1448. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13567-L13568` → after: `L9118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L9118) · [Before (L13567-L13568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13567-L13568)

```diff
-   flex-direction: column;
-   gap: 8px
+   gap: .4rem
```

#### 1449. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13571-L13578` → after: `L9121-L9125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9121-L9125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L9121-L9125) · [Before (L13571-L13578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13571-L13578)

```diff
- .ReplayViewerPopover.ReplayUiVisibilityPopover .ReplayUiVisibilityPopoverCheck {
-   align-items: flex-start;
-   color: #f2f2f2;
-   cursor: pointer;
-   display: flex;
-   font-size: 13px;
-   gap: 8px
- }
+ @media(max-height:500px) {
+   .PromptGenericPopup.SeasonPassRewardPreview {
+     --previewStageHeight: 45vh;
+     gap: .4rem
+   }
```

#### 1450. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L13580-L13582` → after: `L9127-L9129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9127-L9129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L9127-L9129) · [Before (L13580-L13582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L13580-L13582)

```diff
- .ReplayViewerPopover.ReplayUiVisibilityPopover .ReplayUiVisibilityPopoverCheck input {
-   accent-color: #ffb914;
-   margin-top: 2px
+   .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewIcon .SeasonPassRewardIcon {
+     font-size: 4rem
+   }
```
