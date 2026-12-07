# Changed — Bundle Modifications Report (Part 079 / 084)

- **Updated at**: `2026-12-08T00:10 JST`
- **Part**: `79 / 84` (**407** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 078](part-078.md) · [Part 080 →](part-080.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/main.css` (tjvbl.ddc90569 → c6caxy.bad429cd · continued)

- **File**: `bundles/preprod.bloxd.io/main.css` (1567 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a)

#### 1465. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18017-L18019` → after: `L19818-L19830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR19818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L19818-L19830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L19818-L19830) · [Before (L18017-L18019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18017-L18019)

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

#### 1466. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18022-L18025` → after: `L19833-L19836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR19833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L19833-L19836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L19833-L19836) · [Before (L18022-L18025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18022-L18025)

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

#### 1467. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18027-L18029` → after: `L19838-L19842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR19838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L19838-L19842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L19838-L19842) · [Before (L18027-L18029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18027-L18029)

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

#### 1468. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18032-L18034` → after: `L19845-L19847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR19845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L19845-L19847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L19845-L19847) · [Before (L18032-L18034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18032-L18034)

```diff
- @keyframes purchasedToastShine {
-   0% {
-     transform: translateX(-100%)
+ @media(max-height:500px) {
+   .ProfileCardHost .ProfileCard .ProfileCardModelPanel {
+     min-height: 0
```

#### 1469. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18037-L18038` → after: `L19850-L19851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR19850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L19850-L19851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L19850-L19851) · [Before (L18037-L18038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18037-L18038)

```diff
-   to {
-     transform: translateX(350%)
+   .ProfileCardHost .ProfileCard .ProfileCardInfo .ProfileCardGames {
+     display: none
```

#### 1470. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18042-L18048` → after: `L19855-L19857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR19855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L19855-L19857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L19855-L19857) · [Before (L18042-L18048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18042-L18048)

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

#### 1471. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18051-L18052` → after: `L19861-L19863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR19861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L19861-L19863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L19861-L19863) · [Before (L18051-L18052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18051-L18052)

```diff
-   80% {
-     transform: scale(.95) rotate(-2deg)
+ @keyframes ProfileCardSheetIn {
+   0% {
+     transform: translateY(100%)
```

#### 1472. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18055-L18057` → after: `L19867-L19883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR19867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L19867-L19883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L19867-L19883) · [Before (L18055-L18057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18055-L18057)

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

#### 1473. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18060-L18072` → after: `L19886-L19888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR19886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L19886-L19888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L19886-L19888) · [Before (L18060-L18072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18060-L18072)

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

#### 1474. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18076-L18079` → after: `L19892-L19893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR19892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L19892-L19893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L19892-L19893) · [Before (L18076-L18079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18076-L18079)

```diff
- .NotificationToasts .NotificationToast.PurchasedToast {
-   animation: purchasedToastIn .6s cubic-bezier(.2, .9, .3, 1) backwards, purchasedToastGlow 1.4s ease-out .35s backwards;
-   border-color: #ffb914;
-   position: relative
+ .PlayerExclusionButton.PlayerExclusionButton-block.pad-focused {
+   color: #ff8a80
```

#### 1475. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18082-L18086` → after: `L19896-L19899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR19896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L19896-L19899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L19896-L19899) · [Before (L18082-L18086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18082-L18086)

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

#### 1476. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18089-L18091` → after: `L19902-L19903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR19902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L19902-L19903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L19902-L19903) · [Before (L18089-L18091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18089-L18091)

```diff
- .NotificationToasts .NotificationToast.PurchasedToast .PurchasedToastShine:after {
-   animation: purchasedToastShine .9s ease-in-out .5s both;
-   background: linear-gradient(105deg, transparent, hsla(42, 96%, 72%, .45), transparent);
+ .DebugOverlay {
+   background: rgba(26, 31, 46, .9);
```

#### 1477. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18093` → after: `L19905-L19907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR19905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L19905-L19907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L19905-L19907) · [Before (L18093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18093)

```diff
-   content: "";
+   color: #cfcfcf;
+   font-family: Consolas, Courier New, monospace;
+   font-size: .75rem;
```

#### 1478. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18095-L18104` → after: `L19909-L19919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR19909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L19909-L19919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L19909-L19919) · [Before (L18095-L18104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18095-L18104)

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

#### 1479. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18107-L18108` → after: `L19922-L19923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR19922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L19922-L19923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L19922-L19923) · [Before (L18107-L18108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18107-L18108)

```diff
- .NotificationToasts .NotificationToast.PurchasedToast .PurchasedToastEyebrow {
-   animation: purchasedToastEyebrowIn .5s cubic-bezier(.2, .9, .3, 1) .4s backwards;
+ .DebugOverlay .DebugOverlayHeader {
+   border-bottom: .1rem solid hsla(0, 0%, 51%, .2);
```

#### 1480. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18110-L18113` → after: `L19925-L19928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR19925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L19925-L19928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L19925-L19928) · [Before (L18110-L18113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18110-L18113)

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

#### 1481. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18116-L18123` → after: `L19931-L19933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR19931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L19931-L19933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L19931-L19933) · [Before (L18116-L18123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18116-L18123)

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

#### 1482. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18125-L18129` → after: `L19935-L19936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR19935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L19935-L19936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L19935-L19936) · [Before (L18125-L18129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18125-L18129)

```diff
-   .NotificationToasts .NotificationToast.PurchasedToast .PurchasedToastArt,
-   .NotificationToasts .NotificationToast.PurchasedToast .PurchasedToastEyebrow,
-   .NotificationToasts .NotificationToast.PurchasedToast .PurchasedToastShine:after {
-     animation: none
-   }
+ .DebugOverlay .DebugOverlaySection:last-child {
+   margin-bottom: 0
```

#### 1483. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18132` → after: `L19939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR19939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L19939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L19939) · [Before (L18132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18132)

```diff
- .SeasonPassRewardTile {
+ .DebugOverlay .DebugOverlaySection .DebugOverlaySectionTitle {
```

#### 1484. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18134-L18137` → after: `L19941-L19946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR19941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L19941-L19946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L19941-L19946) · [Before (L18134-L18137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18134-L18137)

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

#### 1485. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18141-L18143` → after: `L19949-L19961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR19949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L19949-L19961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L19949-L19961) · [Before (L18141-L18143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18141-L18143)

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

#### 1486. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18146-L18147` → after: `L19964-L19967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR19964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L19964-L19967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L19964-L19967) · [Before (L18146-L18147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18146-L18147)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-hyper {
-   background-color: #604c20
+ @media(hover:hover) {
+   .DebugOverlay .DebugOverlaySection .DebugOverlaySectionTitle:hover {
+     color: #ffb914
+   }
```

#### 1487. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18150-L18153` → after: `L19970-L19971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR19970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L19970-L19971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L19970-L19971) · [Before (L18150-L18153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18150-L18153)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-small {
-   gap: 0;
-   height: 2.5rem;
-   width: 2.75rem
+ .DebugOverlay .DebugOverlaySection .DebugOverlaySectionTitle.pad-focused {
+   color: #ffb914
```

#### 1488. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18156-L18157` → after: `L19974-L19977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR19974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L19974-L19977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L19974-L19977) · [Before (L18156-L18157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18156-L18157)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-small .SeasonPassRewardIcon {
-   font-size: 1.1rem
+ @media(hover:none) {
+   .DebugOverlay .DebugOverlaySection .DebugOverlaySectionTitle:active {
+     color: #ffb914
+   }
```

#### 1489. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18160-L18161` → after: `L19980-L19981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR19980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L19980-L19981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L19980-L19981) · [Before (L18160-L18161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18160-L18161)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-small .SeasonPassRewardTileHyperMark,
- .SeasonPassRewardTile.SeasonPassRewardTile-small .SeasonPassRewardTileStateMark {
+ .DebugOverlay .DebugOverlaySection .DebugOverlaySectionTitle .DebugOverlaySectionArrow {
+   color: #a4a4a4;
```

#### 1490. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18165-L18170` → after: `L19985-L19989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR19985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L19985-L19989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L19985-L19989) · [Before (L18165-L18170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18165-L18170)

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

#### 1491. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18173-L18182` → after: `L19992-L19993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR19992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L19992-L19993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L19992-L19993) · [Before (L18173-L18182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18173-L18182)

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

#### 1492. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18185-L18187` → after: `L19996-L19998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR19996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L19996-L19998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L19996-L19998) · [Before (L18185-L18187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18185-L18187)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-large .SeasonPassRewardIcon .SeasonPassRewardIconPreview {
-   height: min(100cqw, 100cqh);
-   width: min(100cqw, 100cqh)
+ .DebugOverlay .DebugOverlaySection .DebugOverlayEntry .DebugOverlayLabel {
+   color: #cfcfcf;
+   white-space: nowrap
```

#### 1493. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18190-L18203` → after: `L20001-L20004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20001-L20004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20001-L20004) · [Before (L18190-L18203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18190-L18203)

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

#### 1494. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18206-L18214` → after: `L20007-L20011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20007-L20011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20007-L20011) · [Before (L18206-L18214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18206-L18214)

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

#### 1495. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18217-L18220` → after: `L20014-L20019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20014-L20019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20014-L20019) · [Before (L18217-L18220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18217-L18220)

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

#### 1496. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18223-L18224` → after: `L20022-L20026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20022-L20026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20022-L20026) · [Before (L18223-L18224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18223-L18224)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-large.SeasonPassRewardTile-hyper .SeasonPassRewardIcon {
-   background: radial-gradient(circle closest-side, #2e80ee, transparent)
+ .DebugOverlay .DebugOverlaySection .DebugOverlayEntry .DebugOverlayToggle {
+   background: hsla(0, 0%, 51%, .35);
+   border: .1rem solid hsla(0, 0%, 51%, .5);
+   color: #a4a4a4;
+   font: inherit
```

#### 1497. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18227-L18228` → after: `L20029-L20032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20029-L20032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20029-L20032) · [Before (L18227-L18228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18227-L18228)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-large.SeasonPassRewardTile-hyper .SeasonPassRewardTileName {
-   border-top: 2px solid #b6830e
+ .DebugOverlay .DebugOverlaySection .DebugOverlayEntry .DebugOverlayToggle.DebugOverlayToggleOn {
+   background: #36e785;
+   border-color: #36e785;
+   color: #1a1f2e
```

#### 1498. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18231-L18232` → after: `L20035-L20061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20035-L20061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20035-L20061) · [Before (L18231-L18232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18231-L18232)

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

#### 1499. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18235-L18236` → after: `L20064-L20065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20064-L20065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20064-L20065) · [Before (L18235-L18236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18235-L18236)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-large.SeasonPassRewardTile-claimable {
-   --tileRing: 0 0 0 3px #ffb914, 0 0 1.4rem 0.25rem rgba(255, 185, 20, .55)
+ .DebugOverlay .DebugOverlaySection .DebugOverlayTable td {
+   color: #f2f2f2
```

#### 1500. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18239-L18240` → after: `L20068-L20069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20068-L20069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20068-L20069) · [Before (L18239-L18240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18239-L18240)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-large.SeasonPassRewardTile-claimable.SeasonPassRewardTile-hyper {
-   border-color: #ffb914
+ .DebugOverlay .DebugOverlaySection .DebugOverlayTable td.DebugOverlayTone-good {
+   color: #36e785
```

#### 1501. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18243-L18244` → after: `L20072-L20073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20072-L20073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20072-L20073) · [Before (L18243-L18244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18243-L18244)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-large.SeasonPassRewardTile-claimable .SeasonPassRewardIcon {
-   background: radial-gradient(circle closest-side, #b6830e, transparent)
+ .DebugOverlay .DebugOverlaySection .DebugOverlayTable td.DebugOverlayTone-bad {
+   color: #fc6464
```

#### 1502. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18247-L18249` → after: `L20076-L20077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20076-L20077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20076-L20077) · [Before (L18247-L18249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18247-L18249)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-large.SeasonPassRewardTile-claimable .SeasonPassRewardTileName {
-   align-items: flex-start;
-   padding-top: .2rem
+ .DebugOverlay .DebugOverlaySection .DebugOverlayTable td.DebugOverlayTone-notice {
+   color: #4f94f1
```

#### 1503. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18252-L18253` → after: `L20080-L20081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20080-L20081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20080-L20081) · [Before (L18252-L18253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18252-L18253)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-large.SeasonPassRewardTile-claimable .SeasonPassRewardTileName .SeasonPassRewardTileNameText {
-   -webkit-line-clamp: 1
+ .DebugOverlay .DebugOverlaySection .DebugOverlayTable td.DebugOverlayTone-warn {
+   color: #ffb914
```

#### 1504. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18256-L18257` → after: `L20084-L20086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20084-L20086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20084-L20086) · [Before (L18256-L18257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18256-L18257)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-large.SeasonPassRewardTile-needsHyper {
-   border-color: #ffb914
+ .DebugOverlay .DebugOverlaySection .DebugOverlayTable td,
+ .DebugOverlay .DebugOverlaySection .DebugOverlayTable th {
+   padding: .15rem .35rem .1rem .25rem
```

#### 1505. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18260-L18262` → after: `L20089-L20092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20089-L20092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20089-L20092) · [Before (L18260-L18262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18260-L18262)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-large.SeasonPassRewardTile-locked {
-   --tileFrame: inset 0 -0.3rem 0 rgba(26, 31, 46, .6);
-   background: #2b3249
+ .DebugOverlay .DebugOverlaySection .DebugOverlayTable td:not(:first-child),
+ .DebugOverlay .DebugOverlaySection .DebugOverlayTable th:not(:first-child) {
+   border-left: .1rem solid hsla(0, 0%, 51%, .15);
+   text-align: right
```

#### 1506. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18265-L18266` → after: `L20095-L20096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20095-L20096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20095-L20096) · [Before (L18265-L18266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18265-L18266)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-large.SeasonPassRewardTile-locked .SeasonPassRewardIcon {
-   background: none
+ .DebugOverlay .DebugOverlaySection .DebugOverlayTable tbody tr:nth-child(2n) {
+   background: hsla(0, 0%, 51%, .2)
```

#### 1507. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18269-L18270` → after: `L20099-L20105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20099-L20105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20099-L20105) · [Before (L18269-L18270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18269-L18270)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-large.SeasonPassRewardTile-locked .SeasonPassRewardIcon>* {
-   filter: saturate(.6) brightness(.65)
+ .NotificationToasts {
+   align-items: flex-end;
+   display: flex;
+   flex-direction: column;
+   gap: .5rem;
+   pointer-events: none;
+   transition: opacity .2s
```

#### 1508. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18273-L18274` → after: `L20108-L20109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20108-L20109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20108-L20109) · [Before (L18273-L18274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18273-L18274)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-large.SeasonPassRewardTile-locked .SeasonPassRewardTileName {
-   color: #a4a4a4
+ .NotificationToasts:empty {
+   display: none
```

#### 1509. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18277-L18280` → after: `L20112-L20116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20112-L20116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20112-L20116) · [Before (L18277-L18280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18277-L18280)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-large.SeasonPassRewardTile-locked.SeasonPassRewardTile-hyper {
-   --tileFrame: 0 0 0 0 transparent;
-   background: linear-gradient(165deg, #1f2672, #1a1f2e);
-   border-color: #70561c
+ .NotificationToasts.NotificationToasts-page {
+   position: fixed;
+   right: calc(1rem + var(--notchRight));
+   top: calc(7rem + var(--notchTop));
+   z-index: 16
```

#### 1510. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18283-L18284` → after: `L20119-L20120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20119-L20120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20119-L20120) · [Before (L18283-L18284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18283-L18284)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-large.SeasonPassRewardTile-gameArt .SeasonPassRewardIcon {
-   background: linear-gradient(rgba(26, 31, 46, .6), rgba(26, 31, 46, .6)), var(--tileGameArt) center/cover
+ .NotificationToasts.NotificationToasts-page.NotificationToastsCornerClear {
+   top: calc(1rem + var(--notchTop))
```

#### 1511. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18287-L18302` → after: `L20123-L20124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20123-L20124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20123-L20124) · [Before (L18287-L18302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18287-L18302)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-large .SeasonPassRewardTilePreview {
-   background: none;
-   border: none;
-   box-sizing: content-box;
-   color: inherit;
-   cursor: pointer;
-   font: inherit;
-   inset: 0;
-   letter-spacing: inherit;
-   line-height: inherit;
-   margin: 0;
-   padding: 0;
-   position: absolute;
-   text-align: inherit;
-   text-shadow: inherit;
-   text-transform: inherit;
+ .NotificationToasts.NotificationToasts-inGame {
+   margin-top: .6rem;
```

#### 1512. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18306-L18313` → after: `L20128-L20130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20128-L20130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20128-L20130) · [Before (L18306-L18313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18306-L18313)

```diff
- @media(hover:hover) {
-   .SeasonPassRewardTile.SeasonPassRewardTile-large .SeasonPassRewardTilePreview:hover {
-     background-color: rgba(57, 73, 128, .4)
-   }
- }
- 
- .SeasonPassRewardTile.SeasonPassRewardTile-large .SeasonPassRewardTilePreview.pad-focused {
-   background-color: rgba(57, 73, 128, .4)
+ .NotificationToasts.NotificationToasts-inGame:not(:has(>.NotificationToastContainer:not(.NotificationToastContainer-exit))) {
+   margin-top: 0;
+   transition: opacity .2s, margin-top .25s cubic-bezier(.2, .8, .2, 1) .1s
```

#### 1513. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18316-L18319` → after: `L20133-L20134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20133-L20134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20133-L20134) · [Before (L18316-L18319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18316-L18319)

```diff
- @media(hover:none) {
-   .SeasonPassRewardTile.SeasonPassRewardTile-large .SeasonPassRewardTilePreview:active {
-     background-color: rgba(57, 73, 128, .4)
-   }
+ .NotificationToasts.NotificationToasts-inGame .NotificationToast {
+   max-width: calc(100vw - 8rem - var(--notchLeft) - var(--notchRight))
```

#### 1514. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18322-L18331` → after: `L20137-L20140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20137-L20140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20137-L20140) · [Before (L18322-L18331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18322-L18331)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-large .SeasonPassRewardTileClaim {
-   bottom: -1.2rem;
-   font-size: .95rem;
-   left: 0;
-   margin: 0 auto;
-   padding: .35rem 1.1rem;
-   position: absolute;
-   right: 0;
-   width: max-content;
-   z-index: 1
+ .NotificationToasts.NotificationToastsTouch .NotificationToast .NotificationToastButtons {
+   align-items: stretch;
+   align-self: stretch;
+   gap: 8px
```

#### 1515. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18334-L18342` → after: `L20143-L20144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20143-L20144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20143-L20144) · [Before (L18334-L18342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18334-L18342)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-large .SeasonPassRewardTileHyperMark {
-   align-items: center;
-   background-color: #ffb914;
-   border: 1px solid #0f0f0f;
-   box-shadow: inset 0 -.2rem 0 #b6830e;
-   color: #1a1f2e;
-   display: flex;
-   font-size: .85rem;
-   height: 1.6rem;
+ .NotificationToasts.NotificationToastsTouch .NotificationToast .NotificationToastButtons .NotificationToastButton,
+ .NotificationToasts.NotificationToastsTouch .NotificationToast .NotificationToastButtons .NotificationToastClose {
```

#### 1516. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18344-L18347` → after: `L20146-L20147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20146-L20147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20146-L20147) · [Before (L18344-L18347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18344-L18347)

```diff
-   left: -.6rem;
-   top: -.6rem;
-   width: 1.6rem;
-   z-index: 1
+   min-width: 44px;
+   position: relative
```

#### 1517. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18350-L18364` → after: `L20150-L20157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20150-L20157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20150-L20157) · [Before (L18350-L18364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18350-L18364)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-large .SeasonPassRewardTileStateMark {
-   align-items: center;
-   background-color: #1dd06d;
-   border: 1px solid #0f0f0f;
-   box-shadow: inset 0 -.2rem 0 #07940e;
-   color: #fff;
-   display: flex;
-   font-size: 1rem;
-   height: 1.85rem;
-   justify-content: center;
-   left: auto;
-   right: -.6rem;
-   top: -.6rem;
-   width: 1.85rem;
-   z-index: 1
+ @media(pointer:coarse) {
+ 
+   .NotificationToasts.NotificationToastsTouch .NotificationToast .NotificationToastButtons .NotificationToastButton:before,
+   .NotificationToasts.NotificationToastsTouch .NotificationToast .NotificationToastButtons .NotificationToastClose:before {
+     content: "";
+     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     position: absolute
+   }
```

#### 1518. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18367-L18373` → after: `L20160-L20161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20160-L20161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20160-L20161) · [Before (L18367-L18373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18367-L18373)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-large .SeasonPassRewardTilePadlock {
-   box-shadow: inset 0 -.2rem 0 #b6830e;
-   font-size: .95rem;
-   height: 1.85rem;
-   right: -.6rem;
-   top: -.75rem;
-   width: 1.85rem
+ .NotificationToasts.NotificationToastsTouch .NotificationToast .NotificationToastButtons .NotificationToastButton {
+   overflow: visible
```

#### 1519. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18376-L18379` → after: `L20164-L20165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20164-L20165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20164-L20165) · [Before (L18376-L18379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18376-L18379)

```diff
- .SeasonPassRewardTile .SeasonPassRewardIcon {
-   align-items: center;
-   display: flex;
-   justify-content: center
+ .NotificationToasts .NotificationToastContainer {
+   position: relative
```

#### 1520. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18382-L18385` → after: `L20168-L20171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20168-L20171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20168-L20171) · [Before (L18382-L18385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18382-L18385)

```diff
- .SeasonPassRewardTile .SeasonPassRewardIcon .SeasonPassRewardIconPreview {
-   height: 1.8em;
-   object-fit: contain;
-   width: 1.8em
+ .NotificationToasts .NotificationToastContainer.NotificationToastContainer-exit {
+   opacity: 1;
+   pointer-events: none;
+   transform: translateX(0)
```

#### 1521. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18388-L18393` → after: `L20174-L20178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20174-L20178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20174-L20178) · [Before (L18388-L18393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18388-L18393)

```diff
- .SeasonPassRewardTile .SeasonPassRewardTileHyperMark {
-   color: #ffb914;
-   font-size: .65rem;
-   position: absolute;
-   right: .2rem;
-   top: .15rem
+ .NotificationToasts .NotificationToastContainer.NotificationToastContainer-exit-active {
+   opacity: 0;
+   pointer-events: none;
+   transform: translateX(1.5rem);
+   transition: opacity .2s ease-in, transform .2s ease-in
```

#### 1522. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18396-L18401` → after: `L20181-L20183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20181-L20183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20181-L20183) · [Before (L18396-L18401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18396-L18401)

```diff
- .SeasonPassRewardTile .SeasonPassRewardTileStateMark {
-   color: #cfcfcf;
-   font-size: .65rem;
-   left: .2rem;
-   position: absolute;
-   top: .15rem
+ .NotificationToasts .NotificationToastContainer.NotificationToastContainer-exit {
+   height: var(--TopRightStackExitHeight);
+   min-height: 0
```

#### 1523. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18404-L18407` → after: `L20186-L20189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20186-L20189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20186-L20189) · [Before (L18404-L18407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18404-L18407)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-empty .SeasonPassRewardIcon,
- .SeasonPassRewardTile.SeasonPassRewardTile-owned .SeasonPassRewardIcon,
- .SeasonPassRewardTile.SeasonPassRewardTile-small.SeasonPassRewardTile-claimed .SeasonPassRewardIcon {
-   filter: grayscale(.6) brightness(.6)
+ .NotificationToasts .NotificationToastContainer.NotificationToastContainer-exit-active {
+   height: 0;
+   margin-top: -.5rem;
+   transition: opacity .2s ease-in, transform .2s ease-in, height .25s cubic-bezier(.2, .8, .2, 1) .1s, margin-top .25s cubic-bezier(.2, .8, .2, 1) .1s, margin-bottom .25s cubic-bezier(.2, .8, .2, 1) .1s
```

#### 1524. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18410-L18418` → after: `L20192-L20194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20192-L20194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20192-L20194) · [Before (L18410-L18418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18410-L18418)

```diff
- .SeasonPassRewardTile .SeasonPassRewardTileOwnedGems {
-   font-size: .6rem;
-   left: 50%;
-   pointer-events: none;
-   position: absolute;
-   top: 50%;
-   transform: translate(-50%, -50%);
-   white-space: nowrap;
-   z-index: 1
+ .NotificationToasts .NotificationToastContainer.NotificationToastContainer-exit-active:first-child {
+   margin-bottom: -.5rem;
+   margin-top: 0
```

#### 1525. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18421-L18423` → after: `L20197-L20198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20197-L20198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20197-L20198) · [Before (L18421-L18423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18421-L18423)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-large .SeasonPassRewardTileOwnedGems {
-   font-size: 1.4rem;
-   top: calc(50% - 1.55rem)
+ .NotificationToasts .NotificationToastContainer.NotificationToastContainer-exit .NotificationToast {
+   pointer-events: none
```

#### 1526. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18426` → after: `L20201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20201) · [Before (L18426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18426)

```diff
- .SeasonPassRewardTile .SeasonPassRewardTilePadlock {
+ .NotificationToasts .NotificationToast {
```

#### 1527. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18428` → after: `L20203-L20208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20203-L20208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20203-L20208) · [Before (L18428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18428)

```diff
-   background-color: #ffb914;
+   animation-duration: .25s;
+   animation-fill-mode: backwards;
+   animation-iteration-count: 1;
+   animation-name: topRightStackIn;
+   animation-timing-function: cubic-bezier(.2, .8, .2, 1);
+   background-color: #303a59;
```

#### 1528. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18430` → after: `L20210-L20212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20210-L20212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20210-L20212) · [Before (L18430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18430)

```diff
-   color: #1a1f2e;
+   border-radius: 0;
+   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
+   box-sizing: border-box;
```

#### 1529. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18432-L18447` → after: `L20214-L20219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20214-L20219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20214-L20219) · [Before (L18432-L18447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18432-L18447)

```diff
-   font-size: .7rem;
-   height: 1.4rem;
-   justify-content: center;
-   position: absolute;
-   right: -.5rem;
-   top: -.5rem;
-   width: 1.4rem;
-   z-index: 1
- }
- 
- .SeasonPassRewardTile.SeasonPassRewardTile-small .SeasonPassRewardTilePadlock {
-   font-size: .55rem;
-   height: 1.1rem;
-   right: -.4rem;
-   top: -.4rem;
-   width: 1.1rem
+   gap: .8rem;
+   max-width: calc(100vw - 2rem);
+   min-width: min(300px + 1.5rem + 2px, 100vw - 8rem - var(--notchLeft) - var(--notchRight));
+   padding: .6rem .6rem .6rem .9rem;
+   pointer-events: auto;
+   width: 31.5rem
```

#### 1530. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18450-L18451` → after: `L20222-L20225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20222-L20225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20222-L20225) · [Before (L18450-L18451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18450-L18451)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-small.SeasonPassRewardTile-needsHyper {
-   border: 2px solid #fcd373
+ .NotificationToasts .NotificationToast.NotificationToastMessage {
+   min-width: 0;
+   padding: .7rem 1.1rem;
+   width: auto
```

#### 1531. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18454-L18456` → after: `L20228-L20231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20228-L20231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20228-L20231) · [Before (L18454-L18456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18454-L18456)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-small.SeasonPassRewardTile-claimable {
-   outline: 3px solid #ffb914;
-   outline-offset: 1px
+ .NotificationToasts .NotificationToast .NotificationToastIcon {
+   color: #ffb914;
+   flex: 0 0 auto;
+   font-size: max(1.6rem, 15px)
```

#### 1532. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18459-L18460` → after: `L20234-L20247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20234-L20247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20234-L20247) · [Before (L18459-L18460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18459-L18460)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-pressable {
-   cursor: pointer
+ .NotificationToasts .NotificationToast .NotificationToastText {
+   -webkit-line-clamp: 3;
+   -webkit-box-orient: vertical;
+   display: -webkit-box;
+   flex: 1 1 auto;
+   font-size: max(1.1rem, 13px);
+   font-weight: 700;
+   min-width: 0;
+   overflow-wrap: anywhere;
+   overflow-x: hidden;
+   overflow-y: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap;
+   white-space: normal
```

#### 1533. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18463-L18466` → after: `L20250-L20252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20250-L20252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20250-L20252) · [Before (L18463-L18466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18463-L18466)

```diff
- @media(hover:hover) {
-   .SeasonPassRewardTile.SeasonPassRewardTile-pressable:hover {
-     background-color: #394980
-   }
+ .NotificationToasts .NotificationToast .NotificationToastText.NotificationToastTextFull {
+   -webkit-line-clamp: unset;
+   display: block
```

#### 1534. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18469-L18470` → after: `L20255-L20257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20255-L20257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20255-L20257) · [Before (L18469-L18470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18469-L18470)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-pressable.pad-focused {
-   background-color: #394980
+ .NotificationToasts .NotificationToast.NotificationToastNamed .NotificationToastText {
+   display: block;
+   overflow-wrap: normal
```

#### 1535. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18473-L18476` → after: `L20260-L20264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20260-L20264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20260-L20264) · [Before (L18473-L18476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18473-L18476)

```diff
- @media(hover:none) {
-   .SeasonPassRewardTile.SeasonPassRewardTile-pressable:active {
-     background-color: #394980
-   }
+ .NotificationToasts .NotificationToast.NotificationToastNamed .NotificationToastText .NotificationToastName {
+   font-weight: 900;
+   overflow-x: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 1536. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18479-L18480` → after: `L20267-L20269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20267-L20269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20267-L20269) · [Before (L18479-L18480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18479-L18480)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-pressable:disabled {
-   cursor: default
+ .NotificationToasts .NotificationToast.NotificationToastNamed .NotificationToastText .NotificationToastStatus {
+   color: #cfcfcf;
+   overflow-wrap: break-word
```

#### 1537. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18483-L18484` → after: `L20272-L20281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20272-L20281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20272-L20281) · [Before (L18483-L18484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18483-L18484)

```diff
- .SeasonPassRewardIcon.SeasonPassRewardIcon-xpBoost {
-   color: #85baff
+ .NotificationToasts .NotificationToast.NotificationToastNamed .NotificationToastText .NotificationToastStatus,
+ .NotificationToasts .NotificationToast.SeasonPassTierReachedToast.NotificationToastNamed .NotificationToastText .NotificationToastName {
+   -webkit-line-clamp: 2;
+   -webkit-box-orient: vertical;
+   display: -webkit-box;
+   overflow-x: hidden;
+   overflow-y: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap;
+   white-space: normal
```

#### 1538. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18487` → after: `L20284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20284) · [Before (L18487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18487)

```diff
- .SeasonPassRewardIcon .SeasonPassRewardIconMultiplier {
+ .NotificationToasts .NotificationToast .NotificationToastButtons {
```

#### 1539. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18490-L18498` → after: `L20287-L20288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20287-L20288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20287-L20288) · [Before (L18490-L18498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18490-L18498)

```diff
-   flex-direction: column;
-   font-size: .85em;
-   font-weight: 900;
-   line-height: 1;
-   white-space: nowrap
- }
- 
- .SeasonPassRewardIcon .SeasonPassRewardIconMultiplier .SeasonPassRewardIconMultiplierXp {
-   font-size: .5em
+   flex: 0 0 auto;
+   gap: .3rem
```

#### 1540. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18501-L18502` → after: `L20291-L20293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20291-L20293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20291-L20293) · [Before (L18501-L18502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18501-L18502)

```diff
- .SeasonPassRewardIcon.SeasonPassRewardIcon-cosmetic {
-   color: #fcd373
+ .NotificationToasts .NotificationToast .NotificationToastButtons .NotificationToastButton {
+   box-shadow: none;
+   font-size: 1rem
```

#### 1541. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18505-L18506` → after: `L20296-L20299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20296-L20299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20296-L20299) · [Before (L18505-L18506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18505-L18506)

```diff
- .SeasonPassRewardIcon.SeasonPassRewardIcon-gameCurrency {
-   color: #ffb914
+ .NotificationToasts .NotificationToast .NotificationToastButtons .NotificationToastButton .ButtonBody {
+   align-items: center;
+   display: flex;
+   gap: .6rem
```

#### 1542. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18509-L18513` → after: `L20302-L20303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20302-L20303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20302-L20303) · [Before (L18509-L18513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18509-L18513)

```diff
- .SeasonPassRewardIcon .SeasonPassRewardIconEffect {
-   border-radius: 0;
-   display: block;
-   overflow: hidden;
-   position: relative
+ .NotificationToasts .NotificationToast .NotificationToastButtons .NotificationToastButton.NotificationToastAnswer {
+   font-size: 1.1rem
```

#### 1543. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18516-L18517` → after: `L20306-L20316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20306-L20316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20306-L20316) · [Before (L18516-L18517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18516-L18517)

```diff
- .SeasonPassRewardIcon .SeasonPassRewardIconEffect .PackBackground {
-   font-size: .25em
+ .NotificationToasts .NotificationToast .NotificationToastButtons .NotificationToastClose {
+   align-items: center;
+   background: none;
+   border: none;
+   color: #cfcfcf;
+   cursor: pointer;
+   display: flex;
+   font-family: inherit;
+   font-size: 1.2rem;
+   gap: .4rem;
+   padding: .4rem .5rem
```

#### 1544. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18520-L18522` → after: `L20319-L20322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20319-L20322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20319-L20322) · [Before (L18520-L18522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18520-L18522)

```diff
- .SeasonPassRewardIcon .SeasonPassRewardIconCharacter {
-   display: block;
-   position: relative
+ @media(hover:hover) {
+   .NotificationToasts .NotificationToast .NotificationToastButtons .NotificationToastClose:hover {
+     color: #ff8a80
+   }
```

#### 1545. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18525-L18530` → after: `L20325-L20326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20325-L20326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20325-L20326) · [Before (L18525-L18530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18525-L18530)

```diff
- .SeasonPassRewardIcon .SeasonPassRewardIconCharacter img {
-   height: 100%;
-   inset: 0;
-   object-fit: contain;
-   position: absolute;
-   width: 100%
+ .NotificationToasts .NotificationToast .NotificationToastButtons .NotificationToastClose.pad-focused {
+   color: #ff8a80
```

#### 1546. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18533-L18538` → after: `L20329-L20332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20329-L20332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20329-L20332) · [Before (L18533-L18538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18533-L18538)

```diff
- .SeasonPassRewardTile .SeasonPassRewardTileConfetti {
-   font-size: 4rem;
-   inset: 0;
-   pointer-events: none;
-   position: absolute;
-   z-index: 1
+ @media(hover:none) {
+   .NotificationToasts .NotificationToast .NotificationToastButtons .NotificationToastClose:active {
+     color: #ff8a80
+   }
```

#### 1547. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18541-L18542` → after: `L20335-L20336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20335-L20336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20335-L20336) · [Before (L18541-L18542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18541-L18542)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-small .SeasonPassRewardTileConfetti {
-   font-size: 2.5rem
+ .NotificationToasts .NotificationToast .NotificationToastButtons .KeyboardButtonRepresentation {
+   font-size: .8rem
```

#### 1548. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18545-L18557` → after: `L20339-L20343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20339-L20343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20339-L20343) · [Before (L18545-L18557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18545-L18557)

```diff
- .SeasonPassRewardTile .SeasonPassRewardTileClaimFlash {
-   animation: SeasonPassRewardTileClaimFlash .65s ease-out;
-   background-color: hsla(42, 96%, 72%, .35);
-   border: 3px solid #fcd373;
-   border-radius: inherit;
-   box-shadow: 0 0 1rem .3rem rgba(255, 185, 20, .7);
-   box-sizing: border-box;
-   inset: 0;
-   opacity: 0;
-   pointer-events: none;
-   position: absolute;
-   z-index: 1
- }
+ @keyframes purchasedToastIn {
+   0% {
+     opacity: 0;
+     transform: translateX(110%) scale(.85)
+   }
```

#### 1549. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18559-L18561` → after: `L20345-L20347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20345-L20347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20345-L20347) · [Before (L18559-L18561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18559-L18561)

```diff
- @media(prefers-reduced-motion:reduce) {
-   .SeasonPassRewardTile .SeasonPassRewardTileClaimFlash {
-     animation-name: SeasonPassRewardTileClaimFade
+   55% {
+     opacity: 1;
+     transform: translateX(-5%) scale(1.04)
```

#### 1550. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18565-L18567` → after: `L20350-L20352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20350-L20352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20350-L20352) · [Before (L18565-L18567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18565-L18567)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-justClaimed .SeasonPassRewardIcon {
-   animation: SeasonPassRewardTilePop .6s ease-out
- }
+   75% {
+     transform: translateX(2%) scale(.99)
+   }
```

#### 1551. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18569-L18570` → after: `L20354-L20356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20354-L20356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20354-L20356) · [Before (L18569-L18570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18569-L18570)

```diff
- .SeasonPassRewardTile.SeasonPassRewardTile-justClaimed .SeasonPassRewardTileStateMark {
-   animation: SeasonPassRewardTileMarkPop .45s ease-out .2s backwards
+   to {
+     transform: none
+   }
```

#### 1552. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18573` → after: `L20359-L20362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20359-L20362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20359-L20362) · [Before (L18573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18573)

```diff
- @media(prefers-reduced-motion:reduce) {
+ @keyframes purchasedToastGlow {
+   0% {
+     box-shadow: 0 0 1.6rem .3rem #ffb914
+   }
```

#### 1553. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18575-L18577` → after: `L20364-L20365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20364-L20365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20364-L20365) · [Before (L18575-L18577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18575-L18577)

```diff
-   .SeasonPassRewardTile.SeasonPassRewardTile-justClaimed .SeasonPassRewardIcon,
-   .SeasonPassRewardTile.SeasonPassRewardTile-justClaimed .SeasonPassRewardTileStateMark {
-     animation: none
+   to {
+     box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32)
```

#### 1554. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18581` → after: `L20369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20369) · [Before (L18581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18581)

```diff
- @keyframes SeasonPassRewardTileClaimFlash {
+ @keyframes purchasedToastShine {
```

#### 1555. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18583-L18584` → after: `L20371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20371) · [Before (L18583-L18584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18583-L18584)

```diff
-     opacity: 1;
-     transform: scale(1)
+     transform: translateX(-100%)
```

#### 1556. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18588-L18589` → after: `L20375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20375) · [Before (L18588-L18589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18588-L18589)

```diff
-     opacity: 0;
-     transform: scale(1.5)
+     transform: translateX(350%)
```

#### 1557. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18593` → after: `L20379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20379) · [Before (L18593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18593)

```diff
- @keyframes SeasonPassRewardTileClaimFade {
+ @keyframes purchasedToastArtPop {
```

#### 1558. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18595` → after: `L20381-L20389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20381-L20389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20381-L20389) · [Before (L18595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18595)

```diff
-     opacity: 1
+     transform: scale(0) rotate(-20deg)
+   }
+ 
+   60% {
+     transform: scale(1.25) rotate(6deg)
+   }
+ 
+   80% {
+     transform: scale(.95) rotate(-2deg)
```

#### 1559. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18599` → after: `L20393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20393) · [Before (L18599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18599)

```diff
-     opacity: 0
+     transform: none
```

#### 1560. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18603` → after: `L20397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20397) · [Before (L18603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18603)

```diff
- @keyframes SeasonPassRewardTilePop {
+ @keyframes purchasedToastEyebrowIn {
```

#### 1561. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18605-L18610` → after: `L20399-L20400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20399-L20400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20399-L20400) · [Before (L18605-L18610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18605-L18610)

```diff
-     transform: scale(1)
-   }
- 
-   35% {
-     filter: brightness(1.7);
-     transform: scale(1.3)
+     opacity: 0;
+     transform: translateY(.6rem) scale(.6)
```

#### 1562. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18614` → after: `L20404-L20405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20404-L20405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20404-L20405) · [Before (L18614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18614)

```diff
-     transform: scale(.95)
+     opacity: 1;
+     transform: translateY(-.1rem) scale(1.15)
```

#### 1563. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18618` → after: `L20409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20409) · [Before (L18618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18618)

```diff
-     transform: scale(1)
+     transform: none
```

#### 1564. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18622-L18628` → after: `L20413-L20459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20413-L20459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20413-L20459) · [Before (L18622-L18628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18622-L18628)

```diff
- @keyframes SeasonPassRewardTileMarkPop {
-   0% {
-     transform: scale(0)
-   }
- 
-   60% {
-     transform: scale(1.4)
+ .NotificationToasts .NotificationToast.PurchasedToast {
+   animation: purchasedToastIn .6s cubic-bezier(.2, .9, .3, 1) backwards, purchasedToastGlow 1.4s ease-out .35s backwards;
+   border-color: #ffb914;
+   position: relative
+ }
+ 
+ .NotificationToasts .NotificationToast.PurchasedToast .PurchasedToastShine {
+   inset: 0;
+   overflow: hidden;
+   pointer-events: none;
+   position: absolute
+ }
+ 
+ .NotificationToasts .NotificationToast.PurchasedToast .PurchasedToastShine:after {
+   animation: purchasedToastShine .9s ease-in-out .5s both;
+   background: linear-gradient(105deg, transparent, hsla(42, 96%, 72%, .45), transparent);
+ ... (31 more added lines; see GitHub link above)
```

#### 1565. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18631-L18632` → after: `L20462-L20465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR20462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L20462-L20465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L20462-L20465) · [Before (L18631-L18632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L18631-L18632)

```diff
-   to {
-     transform: scale(1)
+   .NotificationToasts .NotificationToast.PurchasedToast .PurchasedToastArt,
+   .NotificationToasts .NotificationToast.PurchasedToast .PurchasedToastEyebrow,
+   .NotificationToasts .NotificationToast.PurchasedToast .PurchasedToastShine:after {
+     animation: none
```

#### 1566. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L21192` → after: `L23107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR23107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L23107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L23107) · [Before (L21192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L21192)

```diff
-   inset: 0;
+   left: 0;
```

#### 1567. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L21201-L21202` → after: `L23118-L23121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR23118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L23118-L23121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.css#L23118-L23121) · [Before (L21201-L21202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.css#L21201-L21202)

```diff
-   inset: 40% 0 0 0;
-   position: absolute
+   left: 0;
+   position: absolute;
+   right: 0;
+   top: 40%
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/main.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/main.js` (2120 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78)

#### 1. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L1)

```diff
- /*! For license information please see tjvbl.main.ddc90569.js.LICENSE.txt */
+ /*! For license information please see c6caxy.main.bad429cd.js.LICENSE.txt */
```

#### 2. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L3) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L3)

```diff
-     var FF = [, , , , , , , , , , , , , (FF, cF, IF) => {
+     var bb = [, , , , , , , (bb, Lb, Qb) => {
```

#### 3. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L8) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L7)

```diff
-             I: () => qF,
+             G: () => eb,
```

#### 4. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L9` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L10) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L9)

```diff
-             M: () => UF,
+             O: () => xb,
```

#### 5. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L11-L14` → after: `L12-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L12-L14) · [Before (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L11-L14)

```diff
-             Q: () => kF,
-             U: () => RF,
-             X: () => PF,
-             _: () => rF,
+             R: () => sb,
+             V: () => jb,
+             Y: () => Ab,
```

#### 6. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L18-L19) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L17-L19)

```diff
-             db: () => VF,
-             fb: () => tF,
-             h: () => BF,
+             eb: () => mb,
+             g: () => kb,
```

#### 7. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23-L25` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L23-L24) · [Before (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L23-L25)

```diff
-             jb: () => xF,
-             l: () => iF,
-             mb: () => KF,
+             k: () => rb,
+             kb: () => Yb,
```

#### 8. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L27-L28) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L28)

```diff
-             t: () => hF,
+             u: () => ub,
+             v: () => Vb,
```

#### 9. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L141` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L141) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L141)

```diff
-         }, , , , , , (FF, cF, IF) => {
+         }, , , , , , , , (bb, Lb, Qb) => {
```

#### 10. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L145-L146` → after: `L145-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L145-L146) · [Before (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L145-L146)

```diff
-           var KF = IF(26),
-             sF = IF(1218);
+           var Yb = Qb(23),
+             Vb = Qb(1266);
```

#### 11. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L172` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L172) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L172)

```diff
-         }, , , , , , , (FF, cF, IF) => {
+         }, , , , , , , , (bb, Lb, Qb) => {
```

#### 12. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L175-L178` → after: `L175-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L175-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L175-L178) · [Before (L175-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L175-L178)

```diff
-             d: () => Dc,
-             h: () => ec,
-             j: () => Mc,
-             n: () => Lc
+             e: () => eL,
+             f: () => JL,
+             i: () => gL,
+             m: () => KL
```

#### 13. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L180-L185` → after: `L180-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L180-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L180-L185) · [Before (L180-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L180-L185)

```diff
-           var KF, sF, AF, uF, iF, bF, oF, rF, GF, kF, QF, YF, zF, BF, JF, SF, VF, tF, RF, pF, fF, MF, eF, DF, LF, CF, xF, aF, qF, PF, TF, dF, XF, yF, lF, HF, OF, UF, hF = IF(34),
-             mF = IF(440),
-             nF = IF(450),
-             ZF = IF(49),
-             jF = IF(74),
-             NF = IF(43),
+           var Yb, Vb, Hb, Sb, rb, fb, mb, Ab, Fb, wb, Xb, Gb, Tb, kb, ib, ab, lb, Nb, sb, xb, zb, Pb, gb, Jb, eb, Kb, pb, Mb, ob, jb, Ib, Eb, Ob, Bb, hb, tb, Cb, qb, ub = Qb(30),
+             cb = Qb(430),
+             yb = Qb(445),
+             Wb = Qb(40),
+             Db = Qb(67),
+             Ub = Qb(35),
```

#### 14. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L187-L194` → after: `L187-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L187-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L187-L194) · [Before (L187-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L187-L194)

```diff
-             EF = IF(83),
-             gF = IF(103),
-             WF = IF(120),
-             vF = IF(914),
-             Fc = IF(980),
-             cc = IF(986),
-             Ic = IF(988),
-             Kc = IF(1008),
+             nb = Qb(73),
+             vb = Qb(90),
+             Rb = Qb(111),
+             db = Qb(947),
+             bL = Qb(1005),
+             LL = Qb(1007),
+             QL = Qb(1014),
+             YL = Qb(1031),
```

#### 15. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L196-L200` → after: `L196-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L196-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L196-L198) · [Before (L196-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L196-L200)

```diff
-             Ac = IF(1018),
-             uc = IF(1032),
-             ic = IF(949),
-             bc = IF(1122),
-             oc = IF(1150),
+             HL = Qb(1043),
+             SL = Qb(1050),
+             rL = Qb(981),
```

#### 16. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L202-L203` → after: `L200-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L200-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L200-L203) · [Before (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L202-L203)

```diff
-             Gc = IF(1162),
-             kc = IF(1212);
+             mL = Qb(1204),
+             AL = Qb(1207),
+             FL = Qb(1214),
+             wL = Qb(1259);
```

#### 17. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L208-L215` → after: `L208-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L208-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L208-L215) · [Before (L208-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L208-L215)

```diff
-             if (!0 === ZF.g.getItem(sc.R)) return "old_intel_driver";
-             if (Ac.i && !0 === ZF.g.getItem(sc.Q)) return "intel_gen9";
-             if (uc.D && (0, Ac.c)(ZF.g.getItem(sc.M))) return "gpu_class_webgl";
-             if (uc.D && !0 === ZF.g.getItem(sc.V)) return "gpu_wasm_arm";
-             if (!uc.D && !0 === ZF.g.getItem(sc.J)) return sc.e;
-             if (!uc.D && (0, bc.i)()) return "ios_27";
-             const FF = uc.D ? null : (0, Ac.j)();
-             return 26 === FF && (0, Ac.l)((0, ic.d)()) ? "safari_26" : 27 === FF && (0, Ac.m)((0, ic.d)()) ? "safari_27" : (0, Ic.H)() ? "off_after_loss" : (0, Fc.h)() ? "few_wasm_memories" : null
+             if (!0 === Wb.j.getItem(VL.S)) return "old_intel_driver";
+             if (HL.j && !0 === Wb.j.getItem(VL.O)) return "intel_gen9";
+             if (SL.I && (0, HL.b)(Wb.j.getItem(VL.L))) return "gpu_class_webgl";
+             if (SL.I && !0 === Wb.j.getItem(VL.X)) return "gpu_wasm_arm";
+             if (!SL.I && !0 === Wb.j.getItem(VL.H)) return VL.c;
+             if (!SL.I && (0, fL.h)()) return "ios_27";
+             const bb = SL.I ? null : (0, HL.k)();
+             return 26 === bb && (0, HL.l)((0, rL.b)()) ? "safari_26" : 27 === bb && (0, HL.o)((0, rL.b)()) ? "safari_27" : (0, QL.H)() ? "off_after_loss" : (0, bL.f)() ? "few_wasm_memories" : null
```

#### 18. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L219` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L219) · [Before (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L219)

```diff
-             return Ac.q && null === Yc()
+             return HL.s && null === GL()
```

#### 19. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L222-L223` → after: `L222-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L222-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L222-L227) · [Before (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L222-L223)

```diff
-           const Jc = Ac.q && null === Bc;
-           let Sc = null === ZF.g.getItem(mF.tc);
+           const iL = HL.s && null === kL;
+           let aL = null === Wb.j.getItem(cb.qc);
+ 
+           function lL(bb) {
+             aL = null === bb, null === bb ? Wb.j.removeItem(cb.qc) : Wb.j.setItem(cb.qc, bb)
+           }
```

#### 20. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L236-L237` → after: `L240-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L240-L241) · [Before (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L236-L237)

```diff
-             soundVolume: (0, jF.d)(),
-             musicVolume: null !== (KF = ZF.g.getItem("musicVol")) && void 0 !== KF ? KF : .5,
+             soundVolume: (0, Db.e)(),
+             musicVolume: null !== (Yb = Wb.j.getItem("musicVol")) && void 0 !== Yb ? Yb : .5,
```

#### 21. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L255-L256` → after: `L259-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L259-L260) · [Before (L255-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L255-L256)

```diff
-               const FF = ZF.g.getItem("showDistantNametags");
-               return "boolean" === typeof FF ? FF : null
+               const bb = Wb.j.getItem("showDistantNametags");
+               return "boolean" === typeof bb ? bb : null
```

#### 22. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L270-L272` → after: `L274-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L274-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L274-L276) · [Before (L270-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L270-L272)

```diff
-             purchaseProtectionPrompt: (0, kc.d)(),
-             showDebugOverlay: null !== (sF = ZF.g.getItem("showDebugOverlay")) && void 0 !== sF && sF,
-             enabledDebugFeatures: null !== (AF = ZF.g.getItem("enabledDebugFeatures")) && void 0 !== AF ? AF : {},
+             purchaseProtectionPrompt: (0, wL.c)(),
+             showDebugOverlay: null !== (Vb = Wb.j.getItem("showDebugOverlay")) && void 0 !== Vb && Vb,
+             enabledDebugFeatures: null !== (Hb = Wb.j.getItem("enabledDebugFeatures")) && void 0 !== Hb ? Hb : {},
```

#### 23. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L278` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L282) · [Before (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L278)

```diff
-             bagBlockedByDeathScreen: !1,
+             deathScreenShown: !1,
```

#### 24. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L283-L286` → after: `L287-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L287-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L287-L290) · [Before (L283-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L283-L286)

```diff
-               useProfanityFilter: null === (uF = ZF.g.getItem("UseProfanityFilter")) || void 0 === uF || uF,
-               showChat: null === (iF = ZF.g.getItem("showChat")) || void 0 === iF || iF,
-               showNewItemIndicator: null === (bF = ZF.g.getItem("showNewItemIndicator")) || void 0 === bF || bF,
-               showFriendOnlineToasts: null === (oF = ZF.g.getItem("showFriendOnlineToasts")) || void 0 === oF || oF,
+               useProfanityFilter: null === (Sb = Wb.j.getItem("UseProfanityFilter")) || void 0 === Sb || Sb,
+               showChat: null === (rb = Wb.j.getItem("showChat")) || void 0 === rb || rb,
+               showNewItemIndicator: null === (fb = Wb.j.getItem("showNewItemIndicator")) || void 0 === fb || fb,
+               showFriendOnlineToasts: null === (mb = Wb.j.getItem("showFriendOnlineToasts")) || void 0 === mb || mb,
```

#### 25. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L289-L290` → after: `L293-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L293-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L293-L294) · [Before (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L289-L290)

```diff
-                 const cF = ZF.g.getItem("friendRequestNotifications");
-                 return null !== (FF = oc.e.find((FF => FF === cF))) && void 0 !== FF ? FF : "toastAndTray"
+                 const Lb = Wb.j.getItem("friendRequestNotifications");
+                 return null !== (bb = mL.e.find((bb => bb === Lb))) && void 0 !== bb ? bb : "toastAndTray"
```

#### 26. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L292-L312` → after: `L296-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L296-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L296-L316) · [Before (L292-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L292-L312)

```diff
-               touchscreenSensitivity: null !== (rF = ZF.g.getItem("touchscreenSensitivity")) && void 0 !== rF ? rF : 150,
-               mouseSensitivity: null !== (GF = ZF.g.getItem("mouseSensitivity")) && void 0 !== GF ? GF : 15,
-               showCoordinates: null !== (kF = ZF.g.getItem("showCoordinates")) && void 0 !== kF && kF,
-               showChunkCoordinates: null !== (QF = ZF.g.getItem("showChunkCoordinates")) && void 0 !== QF && QF,
-               showFPS: null !== (YF = ZF.g.getItem("showFPS")) && void 0 !== YF && YF,
-               disableBunnyHopping: null !== (zF = ZF.g.getItem("disableBunnyHopping")) && void 0 !== zF && zF,
-               disableTexAtlas: null !== (BF = ZF.g.getItem("disableTexAtlas")) && void 0 !== BF && BF,
-               disableFullscreen: null !== (JF = ZF.g.getItem("disableFullscreen")) && void 0 !== JF && JF,
-               ezBridging: null === (SF = ZF.g.getItem("ezBridging")) || void 0 === SF || SF,
-               ezTowering: null === (VF = ZF.g.getItem("ezTowering")) || void 0 === VF || VF,
-               crouchIsToggle: null !== (tF = ZF.g.getItem("crouchIsToggle")) && void 0 !== tF && tF,
-               vibration: null === (RF = ZF.g.getItem("vibration")) || void 0 === RF || RF,
-               hideUiIsToggle: null !== (pF = ZF.g.getItem("hideUiIsToggle")) && void 0 !== pF && pF,
-               enableLighting: null !== (fF = ZF.g.getItem("enableLighting")) && void 0 !== fF && fF,
-               showFog: null !== (MF = ZF.g.getItem("showFog")) && void 0 !== MF && MF,
-               fogChunkDistance: null !== (eF = ZF.g.getItem("fogChunkDistance")) && void 0 !== eF ? eF : 2,
- ... (5 more removed lines; see GitHub link above)
+               touchscreenSensitivity: null !== (Ab = Wb.j.getItem("touchscreenSensitivity")) && void 0 !== Ab ? Ab : 150,
+               mouseSensitivity: null !== (Fb = Wb.j.getItem("mouseSensitivity")) && void 0 !== Fb ? Fb : 15,
+               showCoordinates: null !== (wb = Wb.j.getItem("showCoordinates")) && void 0 !== wb && wb,
+               showChunkCoordinates: null !== (Xb = Wb.j.getItem("showChunkCoordinates")) && void 0 !== Xb && Xb,
+               showFPS: null !== (Gb = Wb.j.getItem("showFPS")) && void 0 !== Gb && Gb,
+               disableBunnyHopping: null !== (Tb = Wb.j.getItem("disableBunnyHopping")) && void 0 !== Tb && Tb,
+               disableTexAtlas: null !== (kb = Wb.j.getItem("disableTexAtlas")) && void 0 !== kb && kb,
+               disableFullscreen: null !== (ib = Wb.j.getItem("disableFullscreen")) && void 0 !== ib && ib,
+               ezBridging: null === (ab = Wb.j.getItem("ezBridging")) || void 0 === ab || ab,
+               ezTowering: null === (lb = Wb.j.getItem("ezTowering")) || void 0 === lb || lb,
+               crouchIsToggle: null !== (Nb = Wb.j.getItem("crouchIsToggle")) && void 0 !== Nb && Nb,
+               vibration: null === (sb = Wb.j.getItem("vibration")) || void 0 === sb || sb,
+               hideUiIsToggle: null !== (xb = Wb.j.getItem("hideUiIsToggle")) && void 0 !== xb && xb,
+               enableLighting: null !== (zb = Wb.j.getItem("enableLighting")) && void 0 !== zb && zb,
+               showFog: null !== (Pb = Wb.j.getItem("showFog")) && void 0 !== Pb && Pb,
+               fogChunkDistance: null !== (gb = Wb.j.getItem("fogChunkDistance")) && void 0 !== gb ? gb : 2,
+ ... (5 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L316-L325` → after: `L320-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L320-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L320-L329) · [Before (L316-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L316-L325)

```diff
-               useWebGpu: null !== (qF = ZF.g.getItem(mF.tc)) && void 0 !== qF ? qF : Jc,
-               pixelScale: null !== (PF = ZF.g.getItem("pixelScale")) && void 0 !== PF ? PF : (0, WF.getDeviceDefaultPixelScale)(),
-               pixelSmoothing: null === (TF = ZF.g.getItem("pixelSmoothing")) || void 0 === TF || TF,
-               showChunkBorders: null !== (dF = ZF.g.getItem("showChunkBorders")) && void 0 !== dF && dF,
-               showWeaponRaycasts: null !== (XF = ZF.g.getItem("showWeaponRaycasts")) && void 0 !== XF && XF,
-               chunkFadeIn: null === (yF = ZF.g.getItem("chunkFadeIn")) || void 0 === yF || yF,
-               enableClipping: null !== (lF = ZF.g.getItem("enableClipping")) && void 0 !== lF && lF,
-               clipDurationSeconds: null !== (HF = ZF.g.getItem("clipDurationSeconds")) && void 0 !== HF ? HF : rc.h,
-               showSoundDirections: null !== (OF = ZF.g.getItem("showSoundDirections")) && void 0 !== OF && OF,
-               showTeamSymbols: null !== (UF = ZF.g.getItem("showTeamSymbols")) && void 0 !== UF && UF,
+               useWebGpu: null !== (ob = Wb.j.getItem(cb.qc)) && void 0 !== ob ? ob : iL,
+               pixelScale: null !== (jb = Wb.j.getItem("pixelScale")) && void 0 !== jb ? jb : (0, Rb.getDeviceDefaultPixelScale)(),
+               pixelSmoothing: null === (Ib = Wb.j.getItem("pixelSmoothing")) || void 0 === Ib || Ib,
+               showChunkBorders: null !== (Eb = Wb.j.getItem("showChunkBorders")) && void 0 !== Eb && Eb,
+               showWeaponRaycasts: null !== (Ob = Wb.j.getItem("showWeaponRaycasts")) && void 0 !== Ob && Ob,
+               chunkFadeIn: null === (Bb = Wb.j.getItem("chunkFadeIn")) || void 0 === Bb || Bb,
+               enableClipping: null !== (hb = Wb.j.getItem("enableClipping")) && void 0 !== hb && hb,
+               clipDurationSeconds: null !== (tb = Wb.j.getItem("clipDurationSeconds")) && void 0 !== tb ? tb : AL.f,
+               showSoundDirections: null !== (Cb = Wb.j.getItem("showSoundDirections")) && void 0 !== Cb && Cb,
+               showTeamSymbols: null !== (qb = Wb.j.getItem("showTeamSymbols")) && void 0 !== qb && qb,
```

#### 28. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L333` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L337) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L333)

```diff
-             const IF = null !== (cF = ZF.g.getItem(cc.c)) && void 0 !== cF ? cF : (0, vF.g)();
+             const Qb = null !== (Lb = Wb.j.getItem(LL.e)) && void 0 !== Lb ? Lb : (0, db.k)();
```

#### 29. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L343` → after: `L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L347) · [Before (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L343)

```diff
-             return null !== ZF.g.getItem(cc.c)
+             return null !== Wb.j.getItem(LL.e)
```

#### 30. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L349` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L353) · [Before (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L349)

```diff
-               for (const cF in FF) hF.k.YG(`appManagerUpdated|${cF}`, FF[cF])
+               for (const Lb in bb) ub.i.YF(`appManagerUpdated|${Lb}`, bb[Lb])
```

#### 31. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L363` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L367) · [Before (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L363)

```diff
-               for (const AF in FF)(0, nF.Fe)(Vc[AF], FF[AF]) || (cF[AF] = FF[AF], IF = !0);
+               for (const Hb in bb)(0, yb.de)(NL[Hb], bb[Hb]) || (Lb[Hb] = bb[Hb], Qb = !0);
```

#### 32. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L370` → after: `L374-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L374-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L374-L377) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L370)

```diff
-                 ZF.g.setItem("UseProfanityFilter", FF.useProfanityFilter), ZF.g.setItem("showChat", FF.showChat), ZF.g.setItem("showNewItemIndicator", FF.showNewItemIndicator), ZF.g.setItem("showFriendOnlineToasts", FF.showFriendOnlineToasts), ZF.g.setItem("friendRequestNotificat … [truncated]
+                 if (Wb.j.setItem("UseProfanityFilter", bb.useProfanityFilter), Wb.j.setItem("showChat", bb.showChat), Wb.j.setItem("showNewItemIndicator", bb.showNewItemIndicator), Wb.j.setItem("showFriendOnlineToasts", bb.showFriendOnlineToasts), Wb.j.setItem("friendRequestNotif … [truncated]
+                   lL(bb.useWebGpu === HL.s && bb.useWebGpu === TL() ? null : bb.useWebGpu)
+                 }
+                 Wb.j.setItem("pixelScale", bb.pixelScale), Wb.j.setItem("pixelSmoothing", bb.pixelSmoothing), Wb.j.setItem("showChunkBorders", bb.showChunkBorders), Wb.j.setItem("showWeaponRaycasts", bb.showWeaponRaycasts), Wb.j.setItem("chunkFadeIn", bb.chunkFadeIn), Wb.j.setIte … [truncated]
```

#### 33. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L372` → after: `L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L379) · [Before (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L372)

```diff
-               void 0 !== cF.soundVolume && ZF.g.setItem("soundVol", cF.soundVolume), void 0 !== cF.musicVolume && ZF.g.setItem("musicVol", cF.musicVolume), void 0 !== cF.showDistantNametags && ZF.g.setItem("showDistantNametags", cF.showDistantNametags), void 0 !== cF.showDebugOve … [truncated]
+               void 0 !== Lb.soundVolume && Wb.j.setItem("soundVol", Lb.soundVolume), void 0 !== Lb.musicVolume && Wb.j.setItem("musicVol", Lb.musicVolume), void 0 !== Lb.showDistantNametags && Wb.j.setItem("showDistantNametags", Lb.showDistantNametags), void 0 !== Lb.showDebugOve … [truncated]
```

#### 34. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L384` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L391) · [Before (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L384)

```diff
-                 openEverythingMenuName: mF.q.SETTINGS,
+                 openEverythingMenuName: cb.p.SETTINGS,
```

#### 35. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L390` → after: `L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L397) · [Before (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L390)

```diff
-               return Rc() ? Vc.clientEscMenuOptions.antiAliasing : null !== (cF = (0, vF.d)(FF)) && void 0 !== cF ? cF : (0, vF.g)()
+               return xL() ? NL.clientEscMenuOptions.antiAliasing : null !== (Lb = (0, db.e)(bb)) && void 0 !== Lb ? Lb : (0, db.k)()
```

#### 36. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L393` → after: `L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L400) · [Before (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L393)

```diff
-               (0, vF.e)(FF);
+               (0, db.g)(bb);
```

#### 37. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L395` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L402) · [Before (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L395)

```diff
-               if (Rc() || (IF = null !== cF && void 0 !== cF ? cF : (0, vF.g)()), IF !== Vc.clientEscMenuOptions.antiAliasing) {
+               if (xL() || (Qb = null !== Lb && void 0 !== Lb ? Lb : (0, db.k)()), Qb !== NL.clientEscMenuOptions.antiAliasing) {
```

#### 38. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L418` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L425) · [Before (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L418)

```diff
-               let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Ic.m)(),
+               let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, QL.o)(),
```

#### 39. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L422` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L429) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L422)

```diff
-               return (0, Ic.H)() && !0 === ZF.g.getItem(mF.tc) && ZF.g.removeItem(mF.tc), KF
+               return (0, QL.H)() && !0 === Wb.j.getItem(cb.qc) && Wb.j.removeItem(cb.qc), Yb
```

#### 40. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L433` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L446) · [Before (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L433)

```diff
-               return (0, Ic.Q)() || !0 === ZF.g.getItem(sc.R) || (0, Fc.h)()
+               return (0, QL.O)() || !0 === Wb.j.getItem(VL.S) || (0, bL.f)()
```

#### 41. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L439` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L452) · [Before (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L439)

```diff
-               return Sc ? Bc : null
+               return aL ? kL : null
```

#### 42. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L442` → after: `L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L455) · [Before (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L442)

```diff
-               !0 === ZF.g.getItem(sc.R) && (0, WF.hasUsableWebGpuAdapter)()
+               !0 === Wb.j.getItem(VL.S) && (0, Rb.hasUsableWebGpuAdapter)()
```

#### 43. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L486` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L499) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L486)

```diff
-         }, , , , , , , , (FF, cF, IF) => {
+         }, , , , , , , (bb, Lb, Qb) => {
```

#### 44. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L489-L492` → after: `L502-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L502-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L502-L505) · [Before (L489-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L489-L492)

```diff
-             e: () => AF,
-             g: () => rF,
-             k: () => oF,
-             o: () => GF
+             d: () => Hb,
+             f: () => Ab,
+             i: () => mb,
+             j: () => Fb
```

#### 45. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L494` → after: `L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L507) · [Before (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L494)

```diff
-           var KF = IF(43),
+           var Yb = Qb(35),
```

#### 46. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L504` → after: `L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L517) · [Before (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L504)

```diff
-               super(...arguments), this.xJ = !1, this.qJ = [], this.PJ = {}
+               super(...arguments), this.iN = !1, this.lN = [], this.zN = {}
```

#### 47. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L508` → after: `L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L521) · [Before (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L508)

```diff
-               this.xJ || !IF ? this.emit(FF, cF) : this.qJ.push({
+               this.iN || !Qb ? this.emit(bb, Lb) : this.lN.push({
```

#### 48. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L515-L516` → after: `L528-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L528-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L528-L529) · [Before (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L515-L516)

```diff
-               const KF = this.dJ(FF, cF);
-               return this.on(FF, KF), this.PJ[FF] = (null !== (IF = this.PJ[FF]) && void 0 !== IF ? IF : 0) + 1, {
+               const Yb = this.pN(bb, Lb);
+               return this.on(bb, Yb), this.zN[bb] = (null !== (Qb = this.zN[bb]) && void 0 !== Qb ? Qb : 0) + 1, {
```

#### 49. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L525` → after: `L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L538) · [Before (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L525)

```diff
-               const IF = this.dJ(FF, cF);
+               const Qb = this.pN(bb, Lb);
```

#### 50. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L534-L535` → after: `L547-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L547-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L547-L548) · [Before (L534-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L534-L535)

```diff
-                 IF = this.PJ[cF];
-               IF > 1 ? this.PJ[cF] = IF - 1 : 1 === IF && delete this.PJ[cF]
+                 Qb = this.zN[Lb];
+               Qb > 1 ? this.zN[Lb] = Qb - 1 : 1 === Qb && delete this.zN[Lb]
```

#### 51. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L542` → after: `L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L555) · [Before (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L542)

```diff
-                   console.error(`Error in PubSub listener for event ${FF}:`, KF)
+                   console.error(`Error in PubSub listener for event ${bb}:`, Yb)
```

#### 52. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L547` → after: `L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L560) · [Before (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L547)

```diff
-               this.xJ = FF, FF && (this.qJ.forEach((FF => {
+               this.iN = bb, bb && (this.lN.forEach((bb => {
```

#### 53. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L552-L553` → after: `L565-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L565-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L565-L566) · [Before (L552-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L552-L553)

```diff
-                 this.YG(cF, IF)
-               })), this.qJ = [])
+                 this.YF(Lb, Qb)
+               })), this.lN = [])
```

#### 54. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L556` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L569) · [Before (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L556)

```diff
-               this.qJ = []
+               this.lN = []
```

#### 55. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L562` → after: `L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L575) · [Before (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L562)

```diff
-             oF.mJ(!0)
+             mb.hN(!0)
```

#### 56. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L571` → after: `L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L584) · [Before (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L571)

```diff
-         }, , , , , , , , , FF => {
+         }, , , , , bb => {
```

#### 57. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L578` → after: `L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L591) · [Before (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L578)

```diff
-             this.fG = FF, this.context = cF, this.once = IF || !1
+             this.AF = bb, this.context = Lb, this.once = Qb || !1
```

#### 58. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L584-L585` → after: `L597-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L597-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L597-L598) · [Before (L584-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L584-L585)

```diff
-               bF = IF ? IF + cF : cF;
-             return FF._events[bF] ? FF._events[bF].fG ? FF._events[bF] = [FF._events[bF], iF] : FF._events[bF].push(iF) : (FF._events[bF] = iF, FF._eventsCount++), FF
+               fb = Qb ? Qb + Lb : Lb;
+             return bb._events[fb] ? bb._events[fb].AF ? bb._events[fb] = [bb._events[fb], rb] : bb._events[fb].push(rb) : (bb._events[fb] = rb, bb._eventsCount++), bb
```

#### 59. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L589` → after: `L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L602) · [Before (L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L589)

```diff
-             0 === --FF._eventsCount ? FF._events = new KF : delete FF._events[cF]
+             0 === --bb._eventsCount ? bb._events = new Yb : delete bb._events[Lb]
```

#### 60. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L601` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L614) · [Before (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L601)

```diff
-             var cF = IF ? IF + FF : FF,
+             var Lb = Qb ? Qb + bb : bb,
```

#### 61. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L604-L605` → after: `L617-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L617-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L617-L618) · [Before (L604-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L604-L605)

```diff
-             if (KF.fG) return [KF.fG];
-             for (var sF = 0, AF = KF.length, uF = new Array(AF); sF < AF; sF++) uF[sF] = KF[sF].fG;
+             if (Yb.AF) return [Yb.AF];
+             for (var Vb = 0, Hb = Yb.length, Sb = new Array(Hb); Vb < Hb; Vb++) Sb[Vb] = Yb[Vb].AF;
```

#### 62. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L608` → after: `L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L621) · [Before (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L608)

```diff
-             var cF = IF ? IF + FF : FF,
+             var Lb = Qb ? Qb + bb : bb,
```

#### 63. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L610` → after: `L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L623) · [Before (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L610)

```diff
-             return KF ? KF.fG ? 1 : KF.length : 0
+             return Yb ? Yb.AF ? 1 : Yb.length : 0
```

#### 64. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L612` → after: `L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L625) · [Before (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L612)

```diff
-             var iF = IF ? IF + FF : FF;
+             var rb = Qb ? Qb + bb : bb;
```

#### 65. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L616-L617` → after: `L629-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L629-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L629-L630) · [Before (L616-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L616-L617)

```diff
-             if (rF.fG) {
-               switch (rF.once && this.removeListener(FF, rF.fG, void 0, !0), GF) {
+             if (Ab.AF) {
+               switch (Ab.once && this.removeListener(bb, Ab.AF, void 0, !0), Fb) {
```

#### 66. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L619` → after: `L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L632) · [Before (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L619)

```diff
-                   return rF.fG.call(rF.context), !0;
+                   return Ab.AF.call(Ab.context), !0;
```

#### 67. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L621` → after: `L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L634) · [Before (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L621)

```diff
-                   return rF.fG.call(rF.context, cF), !0;
+                   return Ab.AF.call(Ab.context, Lb), !0;
```

#### 68. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L623` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L636) · [Before (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L623)

```diff
-                   return rF.fG.call(rF.context, cF, KF), !0;
+                   return Ab.AF.call(Ab.context, Lb, Yb), !0;
```

#### 69. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L625` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L638) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L625)

```diff
-                   return rF.fG.call(rF.context, cF, KF, sF), !0;
+                   return Ab.AF.call(Ab.context, Lb, Yb, Vb), !0;
```

#### 70. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L627` → after: `L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L640) · [Before (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L627)

```diff
-                   return rF.fG.call(rF.context, cF, KF, sF, AF), !0;
+                   return Ab.AF.call(Ab.context, Lb, Yb, Vb, Hb), !0;
```

#### 71. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L629` → after: `L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L642) · [Before (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L629)

```diff
-                   return rF.fG.call(rF.context, cF, KF, sF, AF, uF), !0
+                   return Ab.AF.call(Ab.context, Lb, Yb, Vb, Hb, Sb), !0
```

#### 72. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L632` → after: `L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L645) · [Before (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L632)

```diff
-               rF.fG.apply(rF.context, bF)
+               Ab.AF.apply(Ab.context, fb)
```

#### 73. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L635` → after: `L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L648) · [Before (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L635)

```diff
-               for (oF = 0; oF < QF; oF++) switch (rF[oF].once && this.removeListener(FF, rF[oF].fG, void 0, !0), GF) {
+               for (mb = 0; mb < Xb; mb++) switch (Ab[mb].once && this.removeListener(bb, Ab[mb].AF, void 0, !0), Fb) {
```

#### 74. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L637` → after: `L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L650) · [Before (L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L637)

```diff
-                   rF[oF].fG.call(rF[oF].context);
+                   Ab[mb].AF.call(Ab[mb].context);
```

#### 75. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L640` → after: `L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L653) · [Before (L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L640)

```diff
-                   rF[oF].fG.call(rF[oF].context, cF);
+                   Ab[mb].AF.call(Ab[mb].context, Lb);
```

#### 76. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L643` → after: `L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L656) · [Before (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L643)

```diff
-                   rF[oF].fG.call(rF[oF].context, cF, KF);
+                   Ab[mb].AF.call(Ab[mb].context, Lb, Yb);
```

#### 77. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L646` → after: `L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L659) · [Before (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L646)

```diff
-                   rF[oF].fG.call(rF[oF].context, cF, KF, sF);
+                   Ab[mb].AF.call(Ab[mb].context, Lb, Yb, Vb);
```

#### 78. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L651` → after: `L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L664) · [Before (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L651)

```diff
-                   rF[oF].fG.apply(rF[oF].context, bF)
+                   Ab[mb].AF.apply(Ab[mb].context, fb)
```

#### 79. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L660` → after: `L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L673) · [Before (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L660)

```diff
-             var AF = IF ? IF + FF : FF;
+             var Hb = Qb ? Qb + bb : bb;
```

#### 80. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L664` → after: `L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L677) · [Before (L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L664)

```diff
-             if (iF.fG) iF.fG !== cF || sF && !iF.once || KF && iF.context !== KF || uF(this, AF);
+             if (rb.AF) rb.AF !== Lb || Vb && !rb.once || Yb && rb.context !== Yb || Sb(this, Hb);
```

#### 81. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L666-L667` → after: `L679-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L679-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L679-L680) · [Before (L666-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L666-L667)

```diff
-               for (var bF = 0, oF = [], rF = iF.length; bF < rF; bF++)(iF[bF].fG !== cF || sF && !iF[bF].once || KF && iF[bF].context !== KF) && oF.push(iF[bF]);
-               oF.length ? this._events[AF] = 1 === oF.length ? oF[0] : oF : uF(this, AF)
+               for (var fb = 0, mb = [], Ab = rb.length; fb < Ab; fb++)(rb[fb].AF !== Lb || Vb && !rb[fb].once || Yb && rb[fb].context !== Yb) && mb.push(rb[fb]);
+               mb.length ? this._events[Hb] = 1 === mb.length ? mb[0] : mb : Sb(this, Hb)
```

#### 82. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L670` → after: `L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L683) · [Before (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L670)

```diff
-           }, iF.prototype.FJ = function(FF) {
+           }, rb.prototype.yk = function(bb) {
```

#### 83. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L672` → after: `L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L685) · [Before (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L672)

```diff
-             return FF ? (cF = IF ? IF + FF : FF, this._events[cF] && uF(this, cF)) : (this._events = new KF, this._eventsCount = 0), this
+             return bb ? (Lb = Qb ? Qb + bb : bb, this._events[Lb] && Sb(this, Lb)) : (this._events = new Yb, this._eventsCount = 0), this
```

#### 84. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L674` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L687) · [Before (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L674)

```diff
-         }, , , , , , (FF, cF, IF) => {
+         }, , , , , (bb, Lb, Qb) => {
```

#### 85. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L676-L679` → after: `L689-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L689-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L689-L690) · [Before (L676-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L676-L679)

```diff
-             d: () => QF,
-             e: () => BF,
-             g: () => YF,
-             i: () => zF,
+             c: () => Xb,
+             f: () => kb,
```

#### 86. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L681-L682` → after: `L692-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L692-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L692-L695) · [Before (L681-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L681-L682)

```diff
-             k: () => JF,
-             n: () => kF
+             m: () => Tb,
+             o: () => ab,
+             q: () => ib,
+             t: () => wb
```

#### 87. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L684` → after: `L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L697) · [Before (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L684)

```diff
-           var KF, sF = IF(55),
+           var Yb, Vb = Qb(46),
```

#### 88. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L686` → after: `L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L699) · [Before (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L686)

```diff
-             uF = IF(62),
+             Sb = Qb(54),
```

#### 89. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L688` → after: `L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L701) · [Before (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L688)

```diff
-             bF = IF(67);
+             fb = Qb(63);
```

#### 90. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L691` → after: `L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L704) · [Before (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L691)

```diff
-               return `bloxd-${FF}`
+               return `bloxd-${bb}`
```

#### 91. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L719` → after: `L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L732) · [Before (L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L719)

```diff
-                   ...IF ? GF : rF,
+                   ...Qb ? Fb : Ab,
```

#### 92. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L731` → after: `L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L744) · [Before (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L731)

```diff
-                 return console.error("Caught error", IF, "when attempting to read from cookies. Some parts of bloxd may not work as intended. Please enable cookies in your browser settings."), null !== (cF = this._cachedVals[FF]) && void 0 !== cF ? cF : null
+                 return console.error("Caught error", Qb, "when attempting to read from cookies. Some parts of bloxd may not work as intended. Please enable cookies in your browser settings."), null !== (Lb = this._cachedVals[bb]) && void 0 !== Lb ? Lb : null
```

#### 93. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L740` → after: `L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L753) · [Before (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L740)

```diff
-                 iF().remove(FF, cF ? GF : rF)
+                 rb().remove(bb, Lb ? Fb : Ab)
```

#### 94. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L768` → after: `L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L781) · [Before (L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L768)

```diff
-                 return console.error("Caught error", IF, "when attempting to read from localStorage. Some parts of bloxd may not work as intended. Please use a browser that supports localStorage (some browsers such as Brave do not). Also try playing bloxd in a normal tab instead  … [truncated]
+                 return console.error("Caught error", Qb, "when attempting to read from localStorage. Some parts of bloxd may not work as intended. Please use a browser that supports localStorage (some browsers such as Brave do not). Also try playing bloxd in a normal tab instead  … [truncated]
```

#### 95. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L799` → after: `L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L812) · [Before (L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L799)

```diff
-                 return console.error("Caught error", IF, "when attempting to read from sessionStorage."), null !== (cF = this._cachedVals[FF]) && void 0 !== cF ? cF : null
+                 return console.error("Caught error", Qb, "when attempting to read from sessionStorage."), null !== (Lb = this._cachedVals[bb]) && void 0 !== Lb ? Lb : null
```

#### 96. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L826` → after: `L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L839) · [Before (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L826)

```diff
-                 return null !== (KF = this._cachedVals[FF]) && void 0 !== KF ? KF : null
+                 return null !== (Yb = this._cachedVals[bb]) && void 0 !== Yb ? Yb : null
```

#### 97. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L848` → after: `L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L861) · [Before (L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L848)

```diff
-                   for (let KF, sF, AF = 0, uF = 0; sF = FF.charAt(uF++); ~sF && (KF = AF % 4 ? 64 * KF + sF : sF, AF++ % 4) ? cF += String.fromCharCode(255 & KF >> (-2 * AF & 6)) : 0) sF = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(sF);
+                   for (let Yb, Vb, Hb = 0, Sb = 0; Vb = bb.charAt(Sb++); ~Vb && (Yb = Hb % 4 ? 64 * Yb + Vb : Vb, Hb++ % 4) ? Lb += String.fromCharCode(255 & Yb >> (-2 * Hb & 6)) : 0) Vb = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(Vb);
```

#### 98. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L855` → after: `L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L868) · [Before (L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L855)

```diff
-               return uF ? sF = uF : (sF = VF.FZAkcO(sF), FF[AF] = sF), sF
+               return Sb ? Vb = Sb : (Vb = lb.FZAkcO(Vb), bb[Hb] = Vb), Vb
```

#### 99. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L890` → after: `L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L903) · [Before (L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L890)

```diff
-                 AF && (oF = (0, bF.g)(oF), GF && (GF = (0, bF.g)(GF)));
+                 Hb && (mb = (0, fb.f)(mb), Fb && (Fb = (0, fb.f)(Fb)));
```

#### 100. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L1034` → after: `L1047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L1047) · [Before (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L1034)

```diff
-                 return FF instanceof this ? FF : AF.resolve(new this(sF), FF)
+                 return bb instanceof this ? bb : Hb.resolve(new this(Vb), bb)
```

#### 101. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L1083` → after: `L1096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R1096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L1096) · [Before (L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L1083)

```diff
-                 return this.state !== bF ? GF(IF, this.state === iF ? FF : cF, this.outcome) : this.queue.push(new rF(IF, FF, cF)), IF
+                 return this.state !== fb ? Fb(Qb, this.state === rb ? bb : Lb, this.outcome) : this.queue.push(new Ab(Qb, bb, Lb)), Qb
```

#### 102. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L1456` → after: `L1469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R1469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L1469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L1469) · [Before (L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L1456)

```diff
-                       return FF ? cF : aF(cF)
+                       return bb ? Lb : Mb(Lb)
```

#### 103. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L1732` → after: `L1745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R1745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L1745) · [Before (L1732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L1732)

```diff
-                   FF instanceof ArrayBuffer ? (KF = FF, sF += Ic) : (KF = FF.buffer, "[object Int8Array]" === IF ? sF += sc : "[object Uint8Array]" === IF ? sF += Ac : "[object Uint8ClampedArray]" === IF ? sF += uc : "[object Int16Array]" === IF ? sF += ic : "[object Uint16Array] … [truncated]
+                   bb instanceof ArrayBuffer ? (Yb = bb, Vb += QL) : (Yb = bb.buffer, "[object Int8Array]" === Qb ? Vb += VL : "[object Uint8Array]" === Qb ? Vb += HL : "[object Uint8ClampedArray]" === Qb ? Vb += SL : "[object Int16Array]" === Qb ? Vb += rL : "[object Uint16Array] … [truncated]
```

#### 104. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L1756` → after: `L1769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R1769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L1769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L1769) · [Before (L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L1756)

```diff
-                   case Ic:
+                   case QL:
```

#### 105. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L1758` → after: `L1771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R1771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L1771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L1771) · [Before (L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L1758)

```diff
-                   case Kc:
+                   case YL:
```

#### 106. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L1762` → after: `L1775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R1775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L1775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L1775) · [Before (L1762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L1762)

```diff
-                   case sc:
+                   case VL:
```

#### 107. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L1764` → after: `L1777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R1777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L1777) · [Before (L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L1764)

```diff
-                   case Ac:
+                   case HL:
```

#### 108. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L1766` → after: `L1779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R1779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L1779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L1779) · [Before (L1766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L1766)

```diff
-                   case uc:
+                   case SL:
```

#### 109. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L1768` → after: `L1781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R1781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L1781) · [Before (L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L1768)

```diff
-                   case ic:
+                   case rL:
```

#### 110. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L1770` → after: `L1783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R1783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L1783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L1783) · [Before (L1770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L1770)

```diff
-                   case oc:
+                   case mL:
```

#### 111. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L1772` → after: `L1785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R1785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L1785) · [Before (L1772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L1772)

```diff
-                   case bc:
+                   case fL:
```

#### 112. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L1774` → after: `L1787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R1787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L1787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L1787) · [Before (L1774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L1774)

```diff
-                   case rc:
+                   case AL:
```

#### 113. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L1776` → after: `L1789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R1789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L1789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L1789) · [Before (L1776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L1776)

```diff
-                   case Gc:
+                   case FL:
```

#### 114. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L1778` → after: `L1791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R1791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L1791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L1791) · [Before (L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L1778)

```diff
-                   case kc:
+                   case wL:
```

#### 115. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L1816` → after: `L1829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R1829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L1829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L1829) · [Before (L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L1816)

```diff
-                 return IF.WJ = Vc, sF
+                 return Qb.vx = lL, Vb
```

#### 116. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L1838` → after: `L1851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R1851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L1851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L1851) · [Before (L1838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L1838)

```diff
-                         KF && (KF = sF.WJ.deserialize(KF)), cF(KF)
+                         Yb && (Yb = Vb.vx.deserialize(Yb)), Lb(Yb)
```

#### 117. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L1858` → after: `L1871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R1871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L1871) · [Before (L1858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L1858)

```diff
-                             if (oF && (oF = sF.WJ.deserialize(oF)), void 0 !== (oF = FF(oF, bF.key, iF + 1))) return void cF(oF)
+                             if (mb && (mb = Vb.vx.deserialize(mb)), void 0 !== (mb = bb(mb, fb.key, rb + 1))) return void Lb(mb)
```

#### 118. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L1878` → after: `L1891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R1891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L1891) · [Before (L1878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L1878)

```diff
-                     bF.WJ.serialize(cF, (function(cF, oF) {
+                     fb.vx.serialize(Lb, (function(Lb, mb) {
```

#### 119. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L2089` → after: `L2102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R2102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L2102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L2102) · [Before (L2089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L2089)

```diff
-                 return IF.keyPrefix = yc(FF, cF._defaultConfig), Hc() ? (cF._dbInfo = IF, IF.WJ = Vc, oF.resolve()) : oF.reject()
+                 return Qb.keyPrefix = BL(bb, Lb._defaultConfig), tL() ? (Lb._dbInfo = Qb, Qb.vx = lL, mb.resolve()) : mb.reject()
```

#### 120. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L2109` → after: `L2122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R2122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L2122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L2122) · [Before (L2109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L2109)

```diff
-                   return KF && (KF = cF.WJ.deserialize(KF)), KF
+                   return Yb && (Yb = Lb.vx.deserialize(Yb)), Yb
```

#### 121. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L2121` → after: `L2134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R2134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L2134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L2134) · [Before (L2121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L2121)

```diff
-                         if (oF && (oF = cF.WJ.deserialize(oF)), void 0 !== (oF = FF(oF, bF.substring(sF), uF++))) return oF
+                         if (mb && (mb = Lb.vx.deserialize(mb)), void 0 !== (mb = bb(mb, fb.substring(Vb), Sb++))) return mb
```

#### 122. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L2179` → after: `L2192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R2192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L2192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L2192) · [Before (L2179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L2179)

```diff
-                     uF.WJ.serialize(cF, (function(cF, KF) {
+                     Sb.vx.serialize(Lb, (function(Lb, Yb) {
```

#### 123. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L2399` → after: `L2412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R2412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L2412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L2412) · [Before (L2399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L2399)

```diff
-         }, , , , , , , (FF, cF, IF) => {
+         }, , , , , , , , (bb, Lb, Qb) => {
```

#### 124. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L2468` → after: `L2481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R2481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L2481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L2481) · [Before (L2468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L2468)

```diff
-         }, , , , , (FF, cF, IF) => {
+         }, , , , , , , , , (bb, Lb, Qb) => {
```

#### 125. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L2470-L2471` → after: `L2483-L2484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R2483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L2483-L2484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L2483-L2484) · [Before (L2470-L2471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L2470-L2471)

```diff
-             d: () => sF,
-             g: () => bF
+             c: () => Vb,
+             f: () => fb
```

#### 126. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L2543` → after: `L2556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R2556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L2556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L2556) · [Before (L2543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L2543)

```diff
-             return IF ? sF : FF
+             return Qb ? Vb : bb
```

#### 127. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L2545` → after: `L2558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R2558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L2558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L2558) · [Before (L2545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L2545)

```diff
-         }, , , , , , , (FF, cF, IF) => {
+         }, , , , (bb, Lb, Qb) => {
```

#### 128. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L2547` → after: `L2560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R2560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L2560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L2560) · [Before (L2547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L2547)

```diff
-             d: () => sF
+             e: () => Vb
```

#### 129. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L2549` → after: `L2562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R2562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L2562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L2562) · [Before (L2549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L2549)

```diff
-           var KF = IF(49);
+           var Yb = Qb(40);
```

#### 130. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L2553` → after: `L2566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R2566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L2566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L2566) · [Before (L2553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L2553)

```diff
-             return null !== (FF = KF.g.getItem("soundVol")) && void 0 !== FF ? FF : .5
+             return null !== (bb = Yb.j.getItem("soundVol")) && void 0 !== bb ? bb : .5
```

#### 131. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L2555-L2558` → after: `L2568-L2571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R2568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L2568-L2571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L2568-L2571) · [Before (L2555-L2558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L2555-L2558)

```diff
-         }, , , , , , , , , (FF, cF, IF) => {
-           FF.exports = IF(87)
-         }, , , , (FF, cF, IF) => {
-           var KF = IF(94),
+         }, , , , , , (bb, Lb, Qb) => {
+           bb.exports = Qb(78)
+         }, , , , , (bb, Lb, Qb) => {
+           var Yb = Qb(87),
```

#### 132. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L2669-L2670` → after: `L2682-L2683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R2682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L2682-L2683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L2682-L2683) · [Before (L2669-L2670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L2669-L2670)

```diff
-                   case sF:
-                   case AF:
+                   case Vb:
+                   case Hb:
```

#### 133. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L2691` → after: `L2704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R2704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L2704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L2704) · [Before (L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L2691)

```diff
-                   return null === FF || "object" !== typeof FF ? null : "function" === typeof(FF = kF && FF[kF] || FF["@@iterator"]) ? FF : null
+                   return null === bb || "object" !== typeof bb ? null : "function" === typeof(bb = wb && bb[wb] || bb["@@iterator"]) ? bb : null
```

#### 134. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L2845` → after: `L2858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R2858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L2858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L2858) · [Before (L2845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L2845)

```diff
-         }, , , , , , , FF => {
+         }, , , , , , , , , bb => {
```

#### 135. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L2878` → after: `L2891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R2891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L2891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L2891) · [Before (L2878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L2878)

```diff
-         }, , , , , , , , , (FF, cF, IF) => {
+         }, , , (bb, Lb, Qb) => {
```

#### 136. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L2885-L2889` → after: `L2898-L2902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R2898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L2898-L2902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L2898-L2902) · [Before (L2885-L2889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L2885-L2889)

```diff
-           }(), FF.exports = IF(112)
-         }, , , , , , , , , (FF, cF, IF) => {
-           var KF = IF(83),
-             sF = IF(94),
-             AF = IF(114);
+           }(), bb.exports = Qb(98)
+         }, , , , , , , , (bb, Lb, Qb) => {
+           var Yb = Qb(73),
+             Vb = Qb(87),
+             Hb = Qb(105);
```

#### 137. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L2976` → after: `L2989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R2989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L2989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L2989) · [Before (L2976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L2976)

```diff
-             }(cF) && (null === IF ? FF.removeAttribute(cF) : FF.setAttribute(cF, "" + IF)) : sF.mustUseProperty ? FF[sF.propertyName] = null === IF ? 3 !== sF.type && "" : IF : (cF = sF.attributeName, KF = sF.attributeNamespace, null === IF ? FF.removeAttribute(cF) : (IF = 3 ===  … [truncated]
+             }(Lb) && (null === Qb ? bb.removeAttribute(Lb) : bb.setAttribute(Lb, "" + Qb)) : Vb.mustUseProperty ? bb[Vb.propertyName] = null === Qb ? 3 !== Vb.type && "" : Qb : (Lb = Vb.attributeName, Yb = Vb.attributeNamespace, null === Qb ? bb.removeAttribute(Lb) : (Qb = 3 ===  … [truncated]
```

#### 138. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3017` → after: `L3030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R3030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L3030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L3030) · [Before (L3017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L3017)

```diff
-             return null === FF || "object" !== typeof FF ? null : "function" === typeof(FF = hF && FF[hF] || FF["@@iterator"]) ? FF : null
+             return null === bb || "object" !== typeof bb ? null : "function" === typeof(bb = ub && bb[ub] || bb["@@iterator"]) ? bb : null
```

#### 139. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3115` → after: `L3128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R3128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L3128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L3128) · [Before (L3115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L3115)

```diff
-               case MF:
+               case Pb:
```

#### 140. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3117` → after: `L3130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R3130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L3130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L3130) · [Before (L3117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L3117)

```diff
-               case fF:
+               case zb:
```

#### 141. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3119` → after: `L3132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R3132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L3132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L3132) · [Before (L3119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L3119)

```diff
-               case DF:
+               case Jb:
```

#### 142. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3121` → after: `L3134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R3134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L3134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L3134) · [Before (L3121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L3121)

```diff
-               case eF:
+               case gb:
```

#### 143. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3123` → after: `L3136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R3136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L3136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L3136) · [Before (L3123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L3123)

```diff
-               case aF:
+               case Mb:
```

#### 144. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3125` → after: `L3138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R3138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L3138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L3138) · [Before (L3125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L3125)

```diff
-               case qF:
+               case ob:
```

#### 145. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3129` → after: `L3142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R3142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L3142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L3142) · [Before (L3129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L3129)

```diff
-               case CF:
+               case Kb:
```

#### 146. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3131` → after: `L3144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R3144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L3144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L3144) · [Before (L3131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L3131)

```diff
-               case LF:
+               case eb:
```

#### 147. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3133` → after: `L3146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R3146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L3146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L3146) · [Before (L3133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L3133)

```diff
-               case xF:
+               case pb:
```

#### 148. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3136` → after: `L3149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R3149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L3149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L3149) · [Before (L3136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L3136)

```diff
-               case PF:
+               case jb:
```

#### 149. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3138` → after: `L3151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R3151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L3151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L3151) · [Before (L3138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L3138)

```diff
-               case dF:
+               case Eb:
```

#### 150. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3140` → after: `L3153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R3153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L3153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L3153) · [Before (L3140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L3140)

```diff
-               case TF:
+               case Ib:
```

#### 151. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3224` → after: `L3237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R3237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L3237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L3237) · [Before (L3224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L3224)

```diff
-               checked: null != IF ? IF : FF._wrapperState.initialChecked
+               checked: null != Qb ? Qb : bb._wrapperState.initialChecked
```

#### 152. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3524` → after: `L3537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R3537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L3537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L3537) · [Before (L3524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L3524)

```diff
-             FF: switch (cF) {
+             bb: switch (Lb) {
```

#### 153. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3590` → after: `L3603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R3603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L3603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L3603) · [Before (L3590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L3590)

```diff
-             return 3 === cF.tag ? IF : null
+             return 3 === Lb.tag ? Qb : null
```

#### 154. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3662` → after: `L3675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R3675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L3675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L3675) · [Before (L3662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L3662)

```diff
-                 return IF.stateNode.current === IF ? FF : cF
+                 return Qb.stateNode.current === Qb ? bb : Lb
```

#### 155. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3874` → after: `L3887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R3887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L3887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L3887) · [Before (L3874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L3874)

```diff
-             return 0 !== (FF = -1073741825 & FF.pendingLanes) ? FF : 1073741824 & FF ? 1073741824 : 0
+             return 0 !== (bb = -1073741825 & bb.pendingLanes) ? bb : 1073741824 & bb ? 1073741824 : 0
```

#### 156. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L3998` → after: `L4011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R4011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L4011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L4011) · [Before (L3998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L3998)

```diff
-             return bK = sF.slice(FF, 1 < cF ? 1 - cF : void 0)
+             return fY = Vb.slice(bb, 1 < Lb ? 1 - Lb : void 0)
```

#### 157. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4003` → after: `L4016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R4016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L4016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L4016) · [Before (L4003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L4003)

```diff
-             return "charCode" in FF ? 0 === (FF = FF.charCode) && 13 === cF && (FF = 13) : FF = cF, 10 === FF && (FF = 13), 32 <= FF || 13 === FF ? FF : 0
+             return "charCode" in bb ? 0 === (bb = bb.charCode) && 13 === Lb && (bb = 13) : bb = Lb, 10 === bb && (bb = 13), 32 <= bb || 13 === bb ? bb : 0
```

#### 158. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4017` → after: `L4030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R4030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L4030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L4030) · [Before (L4017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L4017)

```diff
-               return this.isDefaultPrevented = (null != sF.defaultPrevented ? sF.defaultPrevented : !1 === sF.returnValue) ? GK : kK, this.isPropagationStopped = kK, this
+               return this.isDefaultPrevented = (null != Vb.defaultPrevented ? Vb.defaultPrevented : !1 === Vb.returnValue) ? FY : wY, this.isPropagationStopped = wY, this
```

#### 159. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4377` → after: `L4390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R4390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L4390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L4390) · [Before (L4377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L4377)

```diff
-               FF: {
+               bb: {
```

#### 160. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4416` → after: `L4429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R4429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L4429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L4429) · [Before (L4416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L4416)

```diff
-             as = !1;
+             pV = !1;
```

#### 161. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4419-L4420` → after: `L4432-L4433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R4432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L4432-L4433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L4432-L4433) · [Before (L4419-L4420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L4419-L4420)

```diff
-             var KF = IF.window === IF ? IF.document : 9 === IF.nodeType ? IF : IF.ownerDocument;
-             as || null == Ls || Ls !== Fc(KF) || ("selectionStart" in (KF = Ls) && es(KF) ? KF = {
+             var Yb = Qb.window === Qb ? Qb.document : 9 === Qb.nodeType ? Qb : Qb.ownerDocument;
+             pV || null == JV || JV !== bL(Yb) || ("selectionStart" in (Yb = JV) && PV(Yb) ? Yb = {
```

#### 162. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4457` → after: `L4470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R4470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L4470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L4470) · [Before (L4457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L4457)

```diff
-               FF: {
+               bb: {
```

#### 163. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4523` → after: `L4536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R4536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L4536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L4536) · [Before (L4523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L4523)

```diff
-             if (0 === (1 & cF) && 0 === (2 & cF) && null !== KF) FF: for (;;) {
+             if (0 === (1 & Lb) && 0 === (2 & Lb) && null !== Yb) bb: for (;;) {
```

#### 164. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4557` → after: `L4570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R4570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L4570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L4570) · [Before (L4557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L4557)

```diff
-               FF: {
+               bb: {
```

#### 165. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4607-L4609` → after: `L4620-L4622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R4620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L4620-L4622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L4620-L4622) · [Before (L4607-L4609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L4607-L4609)

```diff
-                     case PI:
-                     case TI:
-                     case dI:
+                     case jQ:
+                     case IQ:
+                     case EQ:
```

#### 166. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4612` → after: `L4625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R4625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L4625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L4625) · [Before (L4612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L4612)

```diff
-                     case XI:
+                     case OQ:
```

#### 167. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4652-L4653` → after: `L4665-L4666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R4665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L4665-L4666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L4665-L4666) · [Before (L4652-L4653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L4652-L4653)

```diff
-                 if (bF = "mouseout" === FF || "pointerout" === FF, (!(iF = "mouseover" === FF || "pointerover" === FF) || 0 !== (16 & cF) || !(oF = IF.relatedTarget || IF.fromElement) || !QA(oF) && !oF[GA]) && (bF || iF) && (iF = sF.window === sF ? sF : (iF = sF.ownerDocument) ?  … [truncated]
-                   if (rF = pK, zF = "onMouseLeave", kF = "onMouseEnter", YF = "mouse", "pointerout" !== FF && "pointerover" !== FF || (rF = yK, zF = "onPointerLeave", kF = "onPointerEnter", YF = "pointer"), GF = null == bF ? iF : zA(bF), QF = null == oF ? iF : zA(oF), (iF = new r … [truncated]
+                 if (fb = "mouseout" === bb || "pointerout" === bb, (!(rb = "mouseover" === bb || "pointerover" === bb) || 0 !== (16 & Lb) || !(mb = Qb.relatedTarget || Qb.fromElement) || !FH(mb) && !mb[mH]) && (fb || rb) && (rb = Vb.window === Vb ? Vb : (rb = Vb.ownerDocument) ?  … [truncated]
+                   if (Ab = xY, Tb = "onMouseLeave", wb = "onMouseEnter", Gb = "mouse", "pointerout" !== bb && "pointerover" !== bb || (Ab = BY, Tb = "onPointerLeave", wb = "onPointerEnter", Gb = "pointer"), Fb = null == fb ? rb : XH(fb), Xb = null == mb ? rb : XH(mb), (rb = new A … [truncated]
```

#### 168. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4685` → after: `L4698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R4698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L4698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L4698) · [Before (L4685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L4685)

```diff
-                     as = !0;
+                     pV = !0;
```

#### 169. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4690` → after: `L4703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R4703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L4703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L4703) · [Before (L4690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L4690)

```diff
-                     as = !1, qs(uF, IF, sF);
+                     pV = !1, MV(Sb, Qb, Vb);
```

#### 170. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4699` → after: `L4712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R4712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L4712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L4712) · [Before (L4699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L4699)

```diff
-                 if (mK) FF: {
+                 if (cY) bb: {
```

#### 171. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4717` → after: `L4730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R4730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L4730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L4730) · [Before (L4717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L4717)

```diff
-                 }), SF ? VF.data = SF : null !== (SF = gK(IF)) && (VF.data = SF))), (SF = ZK ? function(FF, cF) {
+                 }), ab ? lb.data = ab : null !== (ab = vY(Qb)) && (lb.data = ab))), (ab = WY ? function(bb, Lb) {
```

#### 172. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4955` → after: `L4968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R4968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L4968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L4968) · [Before (L4955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L4955)

```diff
-             gA = void 0 !== UA ? UA : function() {},
+             ZH = void 0 !== tH ? tH : function() {},
```

#### 173. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4960` → after: `L4973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R4973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L4973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L4973) · [Before (L4960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L4960)

```diff
-             Iu = 1e4 > cu ? hA : function() {
+             bS = 1e4 > dH ? CH : function() {
```

#### 174. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4966` → after: `L4979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R4979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L4979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L4979) · [Before (L4966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L4966)

```diff
-               case nA:
+               case uH:
```

#### 175. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4968` → after: `L4981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R4981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L4981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L4981) · [Before (L4968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L4968)

```diff
-               case ZA:
+               case cH:
```

#### 176. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4970` → after: `L4983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R4983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L4983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L4983) · [Before (L4970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L4970)

```diff
-               case jA:
+               case yH:
```

#### 177. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4972` → after: `L4985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R4985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L4985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L4985) · [Before (L4972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L4972)

```diff
-               case NA:
+               case WH:
```

#### 178. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L4974` → after: `L4987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R4987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L4987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L4987) · [Before (L4974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L4974)

```diff
-               case wA:
+               case DH:
```

#### 179. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5127` → after: `L5140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R5140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L5140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L5140) · [Before (L5127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L5127)

```diff
-               null === IF ? cF.next = cF : (cF.next = IF.next, IF.next = cF), FF.pending = cF
+               null === Qb ? Lb.next = Lb : (Lb.next = Qb.next, Qb.next = Lb), bb.pending = Lb
```

#### 180. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5147` → after: `L5160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R5160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L5160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L5160) · [Before (L5147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L5147)

```diff
-                   null === AF ? sF = AF = uF : AF = AF.next = uF, IF = IF.next
+                   null === Hb ? Vb = Hb = Sb : Hb = Hb.next = Sb, Qb = Qb.next
```

#### 181. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5149` → after: `L5162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R5162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L5162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L5162) · [Before (L5149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L5149)

```diff
-                 null === AF ? sF = AF = cF : AF = AF.next = cF
+                 null === Hb ? Vb = Hb = Lb : Hb = Hb.next = Lb
```

#### 182. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5159` → after: `L5172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R5172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L5172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L5172) · [Before (L5159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L5159)

```diff
-             null === (FF = IF.lastBaseUpdate) ? IF.firstBaseUpdate = cF : FF.next = cF, IF.lastBaseUpdate = cF
+             null === (bb = Qb.lastBaseUpdate) ? Qb.firstBaseUpdate = Lb : bb.next = Lb, Qb.lastBaseUpdate = Lb
```

#### 183. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5172` → after: `L5185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R5185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L5185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L5185) · [Before (L5172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L5172)

```diff
-               oF.next = null, null === iF ? uF = rF : iF.next = rF, iF = oF;
+               mb.next = null, null === rb ? Sb = Ab : rb.next = Ab, rb = mb;
```

#### 184. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5176` → after: `L5189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R5189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L5189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L5189) · [Before (L5176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L5176)

```diff
-                 kF !== iF && (null === kF ? GF.firstBaseUpdate = rF : kF.next = rF, GF.lastBaseUpdate = oF)
+                 wb !== rb && (null === wb ? Fb.firstBaseUpdate = Ab : wb.next = Ab, Fb.lastBaseUpdate = mb)
```

#### 185. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5192` → after: `L5205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R5205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L5205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L5205) · [Before (L5192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L5192)

```diff
-                   FF: {
+                   bb: {
```

#### 186. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5245` → after: `L5258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R5258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L5258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L5258) · [Before (L5245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L5245)

```diff
-             IF = null === (IF = IF(KF, cF = FF.memoizedState)) || void 0 === IF ? cF : sF({}, cF, IF), FF.memoizedState = IF, 0 === FF.lanes && (FF.updateQueue.baseState = IF)
+             Qb = null === (Qb = Qb(Yb, Lb = bb.memoizedState)) || void 0 === Qb ? Lb : Vb({}, Lb, Qb), bb.memoizedState = Qb, 0 === bb.lanes && (bb.updateQueue.baseState = Qb)
```

#### 187. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5282` → after: `L5295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R5295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L5295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L5295) · [Before (L5282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L5282)

```diff
-             return "object" === typeof AF && null !== AF ? AF = Vu(AF) : (sF = CA(cF) ? DA : MA.current, AF = (KF = null !== (KF = cF.contextTypes) && void 0 !== KF) ? LA(FF, sF) : fA), cF = new cF(IF, AF), FF.memoizedState = null !== cF.state && void 0 !== cF.state ? cF.state :  … [truncated]
+             return "object" === typeof Hb && null !== Hb ? Hb = iS(Hb) : (Vb = JH(Lb) ? PH : xH.current, Hb = (Yb = null !== (Yb = Lb.contextTypes) && void 0 !== Yb) ? gH(bb, Vb) : sH), Lb = new Lb(Qb, Hb), bb.memoizedState = null !== Lb.state && void 0 !== Lb.state ? Lb.state :  … [truncated]
```

#### 188. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5293` → after: `L5306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R5306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L5306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L5306) · [Before (L5293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L5293)

```diff
-             "object" === typeof AF && null !== AF ? sF.context = Vu(AF) : (AF = CA(cF) ? DA : MA.current, sF.context = LA(FF, AF)), Du(FF, IF, sF, KF), sF.state = FF.memoizedState, "function" === typeof(AF = cF.getDerivedStateFromProps) && (xu(FF, cF, AF, IF), sF.state = FF.memoi … [truncated]
+             "object" === typeof Hb && null !== Hb ? Vb.context = iS(Hb) : (Hb = JH(Lb) ? PH : xH.current, Vb.context = gH(bb, Hb)), PS(bb, Qb, Vb, Yb), Vb.state = bb.memoizedState, "function" === typeof(Hb = Lb.getDerivedStateFromProps) && (eS(bb, Lb, Hb, Qb), Vb.state = bb.memoi … [truncated]
```

#### 189. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5345` → after: `L5358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R5358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L5358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L5358) · [Before (L5345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L5345)

```diff
-               return cF.index = KF, FF ? null !== (KF = cF.alternate) ? (KF = KF.index) < IF ? (cF.flags = 2, IF) : KF : (cF.flags = 2, IF) : IF
+               return Lb.index = Yb, bb ? null !== (Yb = Lb.alternate) ? (Yb = Yb.index) < Qb ? (Lb.flags = 2, Qb) : Yb : (Lb.flags = 2, Qb) : Qb
```

#### 190. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5372` → after: `L5385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R5385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L5385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L5385) · [Before (L5372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L5372)

```diff
-                   case pF:
+                   case xb:
```

#### 191. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5374` → after: `L5387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R5387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L5387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L5387) · [Before (L5374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L5374)

```diff
-                   case fF:
+                   case zb:
```

#### 192. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5388` → after: `L5401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R5401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L5401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L5401) · [Before (L5388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L5388)

```diff
-                   case pF:
+                   case xb:
```

#### 193. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5390` → after: `L5403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R5403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L5403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L5403) · [Before (L5390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L5390)

```diff
-                   case fF:
+                   case zb:
```

#### 194. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5403-L5406` → after: `L5416-L5419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R5416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L5416-L5419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L5416-L5419) · [Before (L5403-L5406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L5403-L5406)

```diff
-                   case pF:
-                     return FF = FF.get(null === KF.key ? IF : KF.key) || null, KF.type === MF ? GF(cF, FF, KF.props.children, sF, KF.key) : oF(cF, FF, KF, sF);
-                   case fF:
-                     return rF(cF, FF = FF.get(null === KF.key ? IF : KF.key) || null, KF, sF)
+                   case xb:
+                     return bb = bb.get(null === Yb.key ? Qb : Yb.key) || null, Yb.type === Pb ? Fb(Lb, bb, Yb.props.children, Vb, Yb.key) : mb(Lb, bb, Yb, Vb);
+                   case zb:
+                     return Ab(Lb, bb = bb.get(null === Yb.key ? Qb : Yb.key) || null, Yb, Vb)
```

#### 195. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5422` → after: `L5435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R5435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L5435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L5435) · [Before (L5422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L5422)

```diff
-                 FF && GF && null === JF.alternate && cF(sF, GF), uF = AF(JF, uF, zF), null === rF ? oF = JF : rF.sibling = JF, rF = JF, GF = BF
+                 bb && Fb && null === ib.alternate && Lb(Vb, Fb), Sb = Hb(ib, Sb, Tb), null === Ab ? mb = ib : Ab.sibling = ib, Ab = ib, Fb = kb
```

#### 196. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5426` → after: `L5439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R5439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L5439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L5439) · [Before (L5426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L5426)

```diff
-                 for (; zF < iF.length; zF++) null !== (GF = kF(sF, iF[zF], bF)) && (uF = AF(GF, uF, zF), null === rF ? oF = GF : rF.sibling = GF, rF = GF);
+                 for (; Tb < rb.length; Tb++) null !== (Fb = wb(Vb, rb[Tb], fb)) && (Sb = Hb(Fb, Sb, Tb), null === Ab ? mb = Fb : Ab.sibling = Fb, Ab = Fb);
```

#### 197. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5429` → after: `L5442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R5442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L5442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L5442) · [Before (L5429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L5429)

```diff
-               for (GF = KF(sF, GF); zF < iF.length; zF++) null !== (BF = YF(GF, sF, zF, iF[zF], bF)) && (FF && null !== BF.alternate && GF.delete(null === BF.key ? zF : BF.key), uF = AF(BF, uF, zF), null === rF ? oF = BF : rF.sibling = BF, rF = BF);
+               for (Fb = Yb(Vb, Fb); Tb < rb.length; Tb++) null !== (kb = Gb(Fb, Vb, Tb, rb[Tb], fb)) && (bb && null !== kb.alternate && Fb.delete(null === kb.key ? Tb : kb.key), Sb = Hb(kb, Sb, Tb), null === Ab ? mb = kb : Ab.sibling = kb, Ab = kb);
```

#### 198. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5446` → after: `L5459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R5459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L5459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L5459) · [Before (L5446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L5446)

```diff
-                 FF && zF && null === VF.alternate && cF(sF, zF), iF = AF(VF, iF, BF), null === GF ? rF = VF : GF.sibling = VF, GF = VF, zF = JF
+                 bb && Tb && null === lb.alternate && Lb(Vb, Tb), rb = Hb(lb, rb, kb), null === Fb ? Ab = lb : Fb.sibling = lb, Fb = lb, Tb = ib
```

#### 199. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5450` → after: `L5463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R5463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L5463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L5463) · [Before (L5450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L5450)

```diff
-                 for (; !SF.done; BF++, SF = bF.next()) null !== (SF = kF(sF, SF.value, oF)) && (iF = AF(SF, iF, BF), null === GF ? rF = SF : GF.sibling = SF, GF = SF);
+                 for (; !ab.done; kb++, ab = fb.next()) null !== (ab = wb(Vb, ab.value, mb)) && (rb = Hb(ab, rb, kb), null === Fb ? Ab = ab : Fb.sibling = ab, Fb = ab);
```

#### 200. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5453` → after: `L5466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R5466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L5466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L5466) · [Before (L5453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L5453)

```diff
-               for (zF = KF(sF, zF); !SF.done; BF++, SF = bF.next()) null !== (SF = YF(zF, sF, BF, SF.value, oF)) && (FF && null !== SF.alternate && zF.delete(null === SF.key ? BF : SF.key), iF = AF(SF, iF, BF), null === GF ? rF = SF : GF.sibling = SF, GF = SF);
+               for (Tb = Yb(Vb, Tb); !ab.done; kb++, ab = fb.next()) null !== (ab = Gb(Tb, Vb, kb, ab.value, mb)) && (bb && null !== ab.alternate && Tb.delete(null === ab.key ? kb : ab.key), rb = Hb(ab, rb, kb), null === Fb ? Ab = ab : Fb.sibling = ab, Fb = ab);
```

#### 201. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5463-L5464` → after: `L5476-L5477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R5476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L5476-L5477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L5476-L5477) · [Before (L5463-L5464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L5463-L5464)

```diff
-                 case pF:
-                   FF: {
+                 case xb:
+                   bb: {
```

#### 202. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5484-L5485` → after: `L5497-L5498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R5497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L5497-L5498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L5497-L5498) · [Before (L5484-L5485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L5484-L5485)

```diff
-                 case fF:
-                   FF: {
+                 case zb:
+                   bb: {
```

#### 203. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5623` → after: `L5636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R5636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L5636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L5636) · [Before (L5623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L5623)

```diff
-               FF: {
+               bb: {
```

#### 204. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5673` → after: `L5686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R5686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L5686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L5686) · [Before (L5673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L5673)

```diff
-             if (Qi = AF, Yi = cF, cF.memoizedState = null, cF.updateQueue = null, cF.lanes = 0, Gi.current = null === FF || null === FF.memoizedState ? gi : Wi, FF = IF(KF, sF), Si) {
+             if (Fr = Hb, wr = Lb, Lb.memoizedState = null, Lb.updateQueue = null, Lb.lanes = 0, mr.current = null === bb || null === bb.memoizedState ? Dr : Ur, bb = Qb(Yb, Vb), kr) {
```

#### 205. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5692` → after: `L5705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R5705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L5705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L5705) · [Before (L5692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L5692)

```diff
-             return null === Bi ? Yi.memoizedState = Bi = FF : Bi = Bi.next = FF, Bi
+             return null === Gr ? wr.memoizedState = Gr = bb : Gr = Gr.next = bb, Gr
```

#### 206. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5710` → after: `L5723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R5723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L5723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L5723) · [Before (L5710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L5710)

```diff
-               }, null === Bi ? Yi.memoizedState = Bi = FF : Bi = Bi.next = FF
+               }, null === Gr ? wr.memoizedState = Gr = bb : Gr = Gr.next = bb
```

#### 207. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5759` → after: `L5772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R5772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L5772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L5772) · [Before (L5759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L5759)

```diff
-               null === bF ? AF = KF : bF.next = iF, Ss(KF, cF.memoizedState) || (cb = !0), cF.memoizedState = KF, cF.baseState = AF, cF.baseQueue = bF, IF.lastRenderedState = KF
+               null === fb ? Hb = Yb : fb.next = rb, iV(Yb, Lb.memoizedState) || (vr = !0), Lb.memoizedState = Yb, Lb.baseState = Hb, Lb.baseQueue = fb, Qb.lastRenderedState = Yb
```

#### 208. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5787` → after: `L5800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R5800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L5800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L5800) · [Before (L5787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L5787)

```diff
-             if (null !== sF ? FF = sF === KF : (FF = FF.mutableReadLanes, (FF = (Qi & FF) === FF) && (cF._workInProgressVersionPrimary = KF, oi.push(cF))), FF) return IF(cF._source);
+             if (null !== Vb ? bb = Vb === Yb : (bb = bb.mutableReadLanes, (bb = (Fr & bb) === bb) && (Lb._workInProgressVersionPrimary = Yb, rr.push(Lb))), bb) return Qb(Lb._source);
```

#### 209. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5869` → after: `L5882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R5882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L5882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L5882) · [Before (L5869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L5869)

```diff
-             }, Yi.updateQueue = cF, cF.lastEffect = FF.next = FF) : null === (IF = cF.lastEffect) ? cF.lastEffect = FF.next = FF : (KF = IF.next, IF.next = FF, FF.next = KF, cF.lastEffect = FF), FF
+             }, wr.updateQueue = Lb, Lb.lastEffect = bb.next = bb) : null === (Qb = Lb.lastEffect) ? Lb.lastEffect = bb.next = bb : (Yb = Qb.next, Qb.next = bb, bb.next = Yb, Lb.lastEffect = bb), bb
```

#### 210. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L5964` → after: `L5977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R5977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L5977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L5977) · [Before (L5964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L5964)

```diff
-             if (null === uF ? AF.next = AF : (AF.next = uF.next, uF.next = AF), cF.pending = AF, uF = FF.alternate, FF === Yi || null !== uF && uF === Yi) Si = Ji = !0;
+             if (null === Sb ? Hb.next = Hb : (Hb.next = Sb.next, Sb.next = Hb), Lb.pending = Hb, Sb = bb.alternate, bb === wr || null !== Sb && Sb === wr) kr = Tr = !0;
```

#### 211. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L6166` → after: `L6179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R6179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L6179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L6179) · [Before (L6166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L6166)

```diff
-             return uF = FF.child, 0 === (sF & AF) && (sF = uF.memoizedProps, (IF = null !== (IF = IF.compare) ? IF : ts)(sF, KF) && FF.ref === cF.ref) ? Mb(FF, cF, AF) : (cF.flags |= 1, (FF = Jr(uF, KF)).ref = cF.ref, FF.return = cF, cF.child = FF)
+             return Sb = bb.child, 0 === (Vb & Hb) && (Vb = Sb.memoizedProps, (Qb = null !== (Qb = Qb.compare) ? Qb : lV)(Vb, Yb) && bb.ref === Lb.ref) ? sf(bb, Lb, Hb) : (Lb.flags |= 1, (bb = GA(Sb, Yb)).ref = Lb.ref, bb.return = Lb, Lb.child = bb)
```

#### 212. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L6186` → after: `L6199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R6199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L6199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L6199) · [Before (L6186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L6186)

```diff
-                 if (0 === (1073741824 & IF)) return FF = null !== AF ? AF.baseLanes | IF : IF, cF.lanes = cF.childLanes = 1073741824, cF.memoizedState = {
+                 if (0 === (1073741824 & Qb)) return bb = null !== Hb ? Hb.baseLanes | Qb : Qb, Lb.lanes = Lb.childLanes = 1073741824, Lb.memoizedState = {
```

#### 213. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L6203` → after: `L6216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R6216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L6216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L6216) · [Before (L6203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L6203)

```diff
-             var AF = CA(IF) ? DA : MA.current;
+             var Hb = JH(Qb) ? PH : xH.current;
```

#### 214. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L6219` → after: `L6232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R6232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L6232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L6232) · [Before (L6219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L6219)

```diff
-               "object" === typeof oF && null !== oF ? oF = Vu(oF) : oF = LA(cF, oF = CA(IF) ? DA : MA.current);
+               "object" === typeof mb && null !== mb ? mb = iS(mb) : mb = gH(Lb, mb = JH(Qb) ? PH : xH.current);
```

#### 215. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L6226` → after: `L6239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R6239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L6239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L6239) · [Before (L6226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L6226)

```diff
-               uF = cF.stateNode, pu(FF, cF), iF = cF.memoizedProps, oF = cF.type === cF.elementType ? iF : ru(cF.type, iF), uF.props = oF, GF = cF.pendingProps, kF = uF.context, "object" === typeof(bF = IF.contextType) && null !== bF ? bF = Vu(bF) : bF = LA(cF, bF = CA(IF) ? DA : … [truncated]
+               Sb = Lb.stateNode, NS(bb, Lb), rb = Lb.memoizedProps, mb = Lb.type === Lb.elementType ? rb : fS(Lb.type, rb), Sb.props = mb, Fb = Lb.pendingProps, wb = Sb.context, "object" === typeof(fb = Qb.contextType) && null !== fb ? fb = iS(fb) : fb = gH(Lb, fb = JH(Qb) ? PH : … [truncated]
```

#### 216. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L6309` → after: `L6322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R6322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L6322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L6322) · [Before (L6309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L6309)

```diff
-               UG: null,
+               eF: null,
```

#### 217. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L6315` → after: `L6328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R6328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L6328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L6328) · [Before (L6315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L6315)

```diff
-             } : (uF.isBackwards = cF, uF.UG = null, uF.renderingStartTime = 0, uF.last = KF, uF.tail = IF, uF.tailMode = sF, uF.lastEffect = AF)
+             } : (Sb.isBackwards = Lb, Sb.eF = null, Sb.renderingStartTime = 0, Sb.last = Yb, Sb.tail = Qb, Sb.tailMode = Vb, Sb.lastEffect = Hb)
```

#### 218. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L6324` → after: `L6337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R6337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L6337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L6337) · [Before (L6324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L6324)

```diff
-               if (null !== FF && 0 !== (64 & FF.flags)) FF: for (FF = cF.child; null !== FF;) {
+               if (null !== bb && 0 !== (64 & bb.flags)) bb: for (bb = Lb.child; null !== bb;) {
```

#### 219. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L6473` → after: `L6486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R6486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L6486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L6486) · [Before (L6473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L6473)

```diff
-                     switch (oF = 9 === AF.nodeType ? AF : AF.ownerDocument, FF === Qc && (FF = zc(IF)), FF === Qc ? "script" === IF ? ((FF = oF.createElement("div")).innerHTML = "<script><\/script>", FF = FF.removeChild(FF.firstChild)) : "string" === typeof KF.is ? FF = oF.create … [truncated]
+                     switch (mb = 9 === Hb.nodeType ? Hb : Hb.ownerDocument, bb === XL && (bb = TL(Qb)), bb === XL ? "script" === Qb ? ((bb = mb.createElement("div")).innerHTML = "<script><\/script>", bb = bb.removeChild(bb.firstChild)) : "string" === typeof Yb.is ? bb = mb.create … [truncated]
```

#### 220. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L6550` → after: `L6563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R6563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L6563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L6563) · [Before (L6550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L6550)

```diff
-                   IF = ju(Zu.current), ju(mu.current), ii(cF) ? (KF = cF.stateNode, IF = cF.memoizedProps, KF[oA] = cF, KF.nodeValue !== IF && (cF.flags |= 4)) : ((KF = (9 === IF.nodeType ? IF : IF.ownerDocument).createTextNode(KF))[oA] = cF, cF.stateNode = KF)
+                   Qb = yS(cS.current), yS(qS.current), Hr(Lb) ? (Yb = Lb.stateNode, Qb = Lb.memoizedProps, Yb[rH] = Lb, Yb.nodeValue !== Qb && (Lb.flags |= 4)) : ((Yb = (9 === Qb.nodeType ? Qb : Qb.ownerDocument).createTextNode(Yb))[rH] = Lb, Lb.stateNode = Yb)
```

#### 221. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L6561` → after: `L6574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R6574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L6574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L6574) · [Before (L6561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L6561)

```diff
-                 if (iF = 0 !== (64 & cF.flags), null === (oF = KF.UG))
+                 if (rb = 0 !== (64 & Lb.flags), null === (mb = Yb.eF))
```

#### 222. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L6582` → after: `L6595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R6595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L6595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L6595) · [Before (L6582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L6582)

```diff
-                   KF.isBackwards ? (oF.sibling = cF.child, cF.child = oF) : (null !== (IF = KF.last) ? IF.sibling = oF : cF.child = oF, KF.last = oF)
+                   Yb.isBackwards ? (mb.sibling = Lb.child, Lb.child = mb) : (null !== (Qb = Yb.last) ? Qb.sibling = mb : Lb.child = mb, Yb.last = mb)
```

#### 223. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L6584` → after: `L6597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R6597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L6597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L6597) · [Before (L6584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L6584)

```diff
-                 return null !== KF.tail ? (IF = KF.tail, KF.UG = IF, KF.tail = IF.sibling, KF.lastEffect = cF.lastEffect, KF.renderingStartTime = Iu(), IF.sibling = null, cF = Wu.current, pA(Wu, iF ? 1 & cF | 2 : 1 & cF), IF) : null;
+                 return null !== Yb.tail ? (Qb = Yb.tail, Yb.eF = Qb, Yb.tail = Qb.sibling, Yb.lastEffect = Lb.lastEffect, Yb.renderingStartTime = bS(), Qb.sibling = null, Lb = nS.current, NH(nS, rb ? 1 & Lb | 2 : 1 & Lb), Qb) : null;
```

#### 224. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L6734` → after: `L6747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R6747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L6747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L6747) · [Before (L6734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L6734)

```diff
-                 componentStack: null !== FF ? FF : ""
+                 componentStack: null !== bb ? bb : ""
```

#### 225. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L6740` → after: `L6753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R6753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L6753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L6753) · [Before (L6740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L6740)

```diff
-           function db(FF) {
+           function of(bb) {
```

#### 226. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L6765` → after: `L6778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R6778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L6778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L6778) · [Before (L6765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L6765)

```diff
-                   cF = (FF = cF.stateNode).getSnapshotBeforeUpdate(cF.elementType === cF.type ? IF : ru(cF.type, IF), KF), FF.__reactInternalSnapshotBeforeUpdate = cF
+                   Lb = (bb = Lb.stateNode).getSnapshotBeforeUpdate(Lb.elementType === Lb.type ? Qb : fS(Lb.type, Qb), Yb), bb.__reactInternalSnapshotBeforeUpdate = Lb
```

#### 227. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L6881` → after: `L6894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R6894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L6894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L6894) · [Before (L6881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L6881)

```diff
-                 if (db(cF), "function" === typeof(FF = cF.stateNode).componentWillUnmount) try {
+                 if (of(Lb), "function" === typeof(bb = Lb.stateNode).componentWillUnmount) try {
```

#### 228. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L6888` → after: `L6901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R6901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L6901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L6901) · [Before (L6888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L6888)

```diff
-                 db(cF);
+                 of(Lb);
```

#### 229. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L6904` → after: `L6917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R6917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L6917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L6917) · [Before (L6904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L6904)

```diff
-             FF: {
+             bb: {
```

#### 230. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L6923` → after: `L6936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R6936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L6936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L6936) · [Before (L6923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L6923)

```diff
-             16 & IF.flags && (tc(cF, ""), IF.flags &= -17);FF: cF: for (IF = FF;;) {
+             16 & Qb.flags && (NL(Lb, ""), Qb.flags &= -17);bb: Lb: for (Qb = bb;;) {
```

#### 231. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L6964` → after: `L6977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R6977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L6977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L6977) · [Before (L6964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L6964)

```diff
-                 FF: for (;;) {
+                 bb: for (;;) {
```

#### 232. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L6980` → after: `L6993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R6993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L6993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L6993) · [Before (L6980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L6980)

```diff
-                 FF: for (var iF = FF, bF = sF, oF = bF;;)
+                 bb: for (var rb = bb, fb = Vb, mb = fb;;)
```

#### 233. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7125` → after: `L7138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R7138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L7138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L7138) · [Before (L7125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L7125)

```diff
-             return 0 !== (48 & vb) ? Iu() : -1 !== Co ? Co : Co = Iu()
+             return 0 !== (48 & vf) ? bS() : -1 !== Jm ? Jm : Jm = bS()
```

#### 234. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7182` → after: `L7195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R7195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L7195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L7195) · [Before (L7182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L7182)

```diff
-             if (KF = mI(FF, FF === Fo ? Io : 0), cF = UI, 0 === KF) null !== IF && (IF !== EA && HA(IF), FF.callbackNode = null, FF.callbackPriority = 0);
+             if (Yb = cQ(bb, bb === Rf ? bm : 0), Lb = qQ, 0 === Yb) null !== Qb && (Qb !== UH && BH(Qb), bb.callbackNode = null, bb.callbackPriority = 0);
```

#### 235. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7222` → after: `L7235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R7235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L7235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L7235) · [Before (L7222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L7222)

```diff
-             var IF = mI(FF, FF === Fo ? Io : 0);
+             var Qb = cQ(bb, bb === Rf ? bm : 0);
```

#### 236. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7373` → after: `L7386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R7386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L7386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L7386) · [Before (L7373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L7373)

```diff
-                 FF: {
+                 bb: {
```

#### 237. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7455` → after: `L7468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R7468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L7468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L7468) · [Before (L7455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L7455)

```diff
-             return gb.current = Ei, null === FF ? Ei : FF
+             return Zf.current = Wr, null === bb ? Wr : bb
```

#### 238. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7495` → after: `L7508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R7508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L7508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L7508) · [Before (L7495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L7495)

```diff
-                 null !== FF && 0 === (2048 & FF.flags) && (null === FF.firstEffect && (FF.firstEffect = cF.firstEffect), null !== cF.lastEffect && (null !== FF.lastEffect && (FF.lastEffect.nextEffect = cF.firstEffect), FF.lastEffect = cF.lastEffect), 1 < cF.flags && (null !== FF. … [truncated]
+                 null !== bb && 0 === (2048 & bb.flags) && (null === bb.firstEffect && (bb.firstEffect = Lb.firstEffect), null !== Lb.lastEffect && (null !== bb.lastEffect && (bb.lastEffect.nextEffect = Lb.firstEffect), bb.lastEffect = Lb.lastEffect), 1 < Lb.flags && (null !== bb. … [truncated]
```

#### 239. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7529` → after: `L7542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R7542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L7542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L7542) · [Before (L7529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L7529)

```diff
-             if (null !== eo && 0 === (24 & KF) && eo.has(FF) && eo.delete(FF), FF === Fo && (co = Fo = null, Io = 0), 1 < IF.flags ? null !== IF.lastEffect ? (IF.lastEffect.nextEffect = IF, KF = IF.firstEffect) : KF = IF : KF = IF.firstEffect, null !== KF) {
+             if (null !== zm && 0 === (24 & Yb) && zm.has(bb) && zm.delete(bb), bb === Rf && (df = Rf = null, bm = 0), 1 < Qb.flags ? null !== Qb.lastEffect ? (Qb.lastEffect.nextEffect = Qb, Yb = Qb.firstEffect) : Yb = Qb : Yb = Qb.firstEffect, null !== Yb) {
```

#### 240. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7535` → after: `L7548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R7548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L7548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L7548) · [Before (L7535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L7535)

```diff
-                 else FF: if (bF = (bF = iF.ownerDocument) && bF.defaultView || window, (rF = bF.getSelection && bF.getSelection()) && 0 !== rF.rangeCount) {
+                 else bb: if (fb = (fb = rb.ownerDocument) && fb.defaultView || window, (Ab = fb.getSelection && fb.getSelection()) && 0 !== Ab.rangeCount) {
```

#### 241. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7550` → after: `L7563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R7563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L7563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L7563) · [Before (L7550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L7550)

```diff
-                   cF: for (;;) {
+                   Lb: for (;;) {
```

#### 242. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7622` → after: `L7635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R7635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L7635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L7635) · [Before (L7622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L7622)

```diff
-                 null !== iF && es(VF) && (tF = iF.start, void 0 === (RF = iF.end) && (RF = tF), "selectionStart" in VF ? (VF.selectionStart = tF, VF.selectionEnd = Math.min(RF, VF.value.length)) : (RF = (tF = VF.ownerDocument || document) && tF.defaultView || window).getSelection … [truncated]
+                 null !== rb && PV(lb) && (Nb = rb.start, void 0 === (sb = rb.end) && (sb = Nb), "selectionStart" in lb ? (lb.selectionStart = Nb, lb.selectionEnd = Math.min(sb, lb.value.length)) : (sb = (Nb = lb.ownerDocument || document) && Nb.defaultView || window).getSelection … [truncated]
```

#### 243. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7787-L7788` → after: `L7800-L7801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R7800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L7800-L7801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L7800-L7801) · [Before (L7787-L7788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L7787-L7788)

```diff
-             else FF: switch (FF) {
-               case MF:
+             else bb: switch (bb) {
+               case Pb:
```

#### 244. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7790` → after: `L7803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R7803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L7803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L7803) · [Before (L7790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L7790)

```diff
-               case yF:
+               case Bb:
```

#### 245. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7793` → after: `L7806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R7806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L7806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L7806) · [Before (L7793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L7793)

```diff
-               case eF:
+               case gb:
```

#### 246. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7796` → after: `L7809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R7809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L7809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L7809) · [Before (L7796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L7796)

```diff
-               case DF:
+               case Jb:
```

#### 247. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7798` → after: `L7811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R7811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L7811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L7811) · [Before (L7798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L7798)

```diff
-               case aF:
+               case Mb:
```

#### 248. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7800` → after: `L7813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R7813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L7813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L7813) · [Before (L7800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L7800)

```diff
-               case qF:
+               case ob:
```

#### 249. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7802` → after: `L7815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R7815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L7815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L7815) · [Before (L7802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L7802)

```diff
-               case lF:
+               case hb:
```

#### 250. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7804` → after: `L7817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R7817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L7817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L7817) · [Before (L7804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L7804)

```diff
-               case HF:
+               case tb:
```

#### 251. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7808` → after: `L7821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R7821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L7821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L7821) · [Before (L7808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L7808)

```diff
-                   case LF:
+                   case eb:
```

#### 252. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7811` → after: `L7824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R7824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L7824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L7824) · [Before (L7811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L7811)

```diff
-                   case CF:
+                   case Kb:
```

#### 253. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7814` → after: `L7827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R7827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L7827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L7827) · [Before (L7814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L7814)

```diff
-                   case xF:
+                   case pb:
```

#### 254. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7817` → after: `L7830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R7830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L7830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L7830) · [Before (L7817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L7817)

```diff
-                   case PF:
+                   case jb:
```

#### 255. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7820` → after: `L7833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R7833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L7833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L7833) · [Before (L7820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L7820)

```diff
-                   case TF:
+                   case Ib:
```

#### 256. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7823` → after: `L7836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R7836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L7836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L7836) · [Before (L7823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L7823)

```diff
-                   case dF:
+                   case Eb:
```

#### 257. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7827` → after: `L7840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R7840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L7840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L7840) · [Before (L7827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L7827)

```diff
-                 throw Error(uF(130, null == FF ? FF : typeof FF, ""))
+                 throw Error(Sb(130, null == bb ? bb : typeof bb, ""))
```

#### 258. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7860-L7861` → after: `L7873-L7874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R7873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L7873-L7874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L7873-L7874) · [Before (L7860-L7861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L7860-L7861)

```diff
-             FF: if (IF) {
-               cF: {
+             bb: if (Qb) {
+               Lb: {
```

#### 259. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7888` → after: `L7901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R7901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L7901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L7901) · [Before (L7888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L7888)

```diff
-             return null === cF.context ? cF.context = IF : cF.pendingContext = IF, (cF = fu(AF, iF)).payload = {
+             return null === Lb.context ? Lb.context = Qb : Lb.pendingContext = Qb, (Lb = sS(Hb, rb)).payload = {
```

#### 260. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L7900` → after: `L7913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R7913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L7913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L7913) · [Before (L7900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L7900)

```diff
-               FF.retryLane = 0 !== IF && IF < cF ? IF : cF
+               bb.retryLane = 0 !== Qb && Qb < Lb ? Qb : Lb
```

#### 261. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8002` → after: `L8015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L8015) · [Before (L8002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L8002)

```diff
-                       if (null !== (sF = cF.memoizedState) && (sF.UG = null, sF.tail = null, sF.lastEffect = null), pA(Wu, Wu.current), KF) break;
+                       if (null !== (Vb = Lb.memoizedState) && (Vb.eF = null, Vb.tail = null, Vb.lastEffect = null), NH(nS, nS.current), Yb) break;
```

#### 262. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8027` → after: `L8040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L8040) · [Before (L8027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L8027)

```diff
-                 FF: {
+                 bb: {
```

#### 263. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8053` → after: `L8066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L8066) · [Before (L8053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L8053)

```diff
-                 return KF = cF.type, sF = cF.pendingProps, bb(FF, cF, KF, sF = cF.elementType === KF ? sF : ru(KF, sF), IF);
+                 return Yb = Lb.type, Vb = Lb.pendingProps, Vf(bb, Lb, Yb, Vb = Lb.elementType === Yb ? Vb : fS(Yb, Vb), Qb);
```

#### 264. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8055` → after: `L8068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L8068) · [Before (L8055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L8055)

```diff
-                 return KF = cF.type, sF = cF.pendingProps, ob(FF, cF, KF, sF = cF.elementType === KF ? sF : ru(KF, sF), IF);
+                 return Yb = Lb.type, Vb = Lb.pendingProps, Hf(bb, Lb, Yb, Vb = Lb.elementType === Yb ? Vb : fS(Yb, Vb), Qb);
```

#### 265. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8077` → after: `L8090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L8090) · [Before (L8077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L8077)

```diff
-                 return KF = cF.type, sF = cF.pendingProps, Kb(FF, cF, KF, sF = cF.elementType === KF ? sF : ru(KF, sF), IF);
+                 return Yb = Lb.type, Vb = Lb.pendingProps, dr(bb, Lb, Yb, Vb = Lb.elementType === Yb ? Vb : fS(Yb, Vb), Qb);
```

#### 266. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8084` → after: `L8097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L8097) · [Before (L8084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L8084)

```diff
-                 FF: {
+                 bb: {
```

#### 267. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8135` → after: `L8148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L8148) · [Before (L8135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L8135)

```diff
-                 return KF = cF.type, sF = cF.pendingProps, sF = cF.elementType === KF ? sF : ru(KF, sF), null !== FF && (FF.alternate = null, cF.alternate = null, cF.flags |= 2), cF.tag = 1, CA(KF) ? (FF = !0, PA(cF)) : FF = !1, Su(cF, IF), Pu(cF, KF, sF), du(cF, KF, sF, IF), rb( … [truncated]
+                 return Yb = Lb.type, Vb = Lb.pendingProps, Vb = Lb.elementType === Yb ? Vb : fS(Yb, Vb), null !== bb && (bb.alternate = null, Lb.alternate = null, Lb.flags |= 2), Lb.tag = 1, JH(Yb) ? (bb = !0, MH(Lb)) : bb = !1, kS(Lb, Qb), MS(Lb, Yb, Vb), jS(Lb, Yb, Vb, Qb), Sf( … [truncated]
```

#### 268. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8292-L8294` → after: `L8305-L8307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8305-L8307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L8305-L8307) · [Before (L8292-L8294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L8292-L8294)

```diff
-         }, , (FF, cF, IF) => {
-           FF.exports = IF(116)
-         }, , (FF, cF) => {
+         }, , , , , , , (bb, Lb, Qb) => {
+           bb.exports = Qb(109)
+         }, , , , (bb, Lb) => {
```

#### 269. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8371` → after: `L8384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L8384) · [Before (L8371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L8371)

```diff
-             FF: for (;;) {
+             bb: for (;;) {
```

#### 270. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8389` → after: `L8402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L8402) · [Before (L8389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L8389)

```diff
-                 FF: for (var KF = 0, sF = FF.length; KF < sF;) {
+                 bb: for (var Yb = 0, Vb = bb.length; Yb < Vb;) {
```

#### 271. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8408` → after: `L8421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L8421) · [Before (L8408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L8408)

```diff
-             return 0 !== IF ? IF : FF.id - cF.id
+             return 0 !== Qb ? Qb : bb.id - Lb.id
```

#### 272. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8448` → after: `L8461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L8461) · [Before (L8448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L8448)

```diff
-                   IF = cF.unstable_now(), "function" === typeof iF ? xF.callback = iF : xF === fF(DF) && MF(DF), dF(IF)
+                   Qb = Lb.unstable_now(), "function" === typeof rb ? pb.callback = rb : pb === zb(Jb) && Pb(Jb), Eb(Qb)
```

#### 273. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8508` → after: `L8521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L8521) · [Before (L8508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L8508)

```diff
-             switch ("object" === typeof uF && null !== uF ? uF = "number" === typeof(uF = uF.delay) && 0 < uF ? iF + uF : iF : uF = iF, FF) {
+             switch ("object" === typeof Sb && null !== Sb ? Sb = "number" === typeof(Sb = Sb.delay) && 0 < Sb ? rb + Sb : rb : Sb = rb, bb) {
```

#### 274. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8544` → after: `L8557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L8557) · [Before (L8544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L8544)

```diff
-         }, , , , (FF, cF, IF) => {
+         }, , (bb, Lb, Qb) => {
```

#### 275. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8584-L8586` → after: `L8597-L8599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8597-L8599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L8597-L8599) · [Before (L8584-L8586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L8584-L8586)

```diff
-           var KF = IF(859),
-             sF = IF(879),
-             AF = IF(122),
+           var Yb = Qb(877),
+             Vb = Qb(901),
+             Hb = Qb(114),
```

#### 276. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8588-L8589` → after: `L8601-L8602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8601-L8602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L8601-L8602) · [Before (L8588-L8589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L8588-L8589)

```diff
-             iF = IF(128),
-             bF = IF(785),
+             rb = Qb(116),
+             fb = Qb(787),
```

#### 277. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8591` → after: `L8604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L8604) · [Before (L8591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L8591)

```diff
-             rF = IF(49),
+             Ab = Qb(40),
```

#### 278. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8593-L8596` → after: `L8606-L8609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8606-L8609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L8606-L8609) · [Before (L8593-L8596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L8593-L8596)

```diff
-             kF = IF(841),
-             QF = IF(848),
-             YF = IF(804);
-           GF.subsiteUsed && !GF.subsiteUsedData[GF.subsiteUsed].enabled && console.error(`Selected subsiteUsed ${GF.subsiteUsed} but it is not enabled`);
+             wb = Qb(861),
+             Xb = Qb(863),
+             Gb = Qb(802);
+           Fb.subsiteUsed && !Fb.subsiteUsedData[Fb.subsiteUsed].enabled && console.error(`Selected subsiteUsed ${Fb.subsiteUsed} but it is not enabled`);
```

#### 279. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8604` → after: `L8617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L8617) · [Before (L8604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L8604)

```diff
-             return [`Browser: ${SF()}`, `Version: ${VF()}`, `Platform: ${navigator.platform}`, `Platform Type: ${eF()}`, `Input Type: ${(0,bF.d)()}`].join(FF)
+             return [`Browser: ${ab()}`, `Version: ${lb()}`, `Platform: ${navigator.platform}`, `Platform Type: ${gb()}`, `Input Type: ${(0,fb.b)()}`].join(bb)
```

#### 280. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8632` → after: `L8645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L8645) · [Before (L8632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L8632)

```diff
-             return BF().getPlatformType() || ("touchOnly" === (0, bF.d)() ? "tablet" : "desktop")
+             return kb().getPlatformType() || ("touchOnly" === (0, fb.b)() ? "tablet" : "desktop")
```

#### 281. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8646` → after: `L8659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L8659) · [Before (L8646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L8646)

```diff
-             return "macos" === FF && navigator.maxTouchPoints > 1 ? "ios" : "linux" !== FF || "Linux armv81" !== navigator.platform && "touchOnly" !== (0, bF.d)() ? KF.B.includes(FF) ? FF : "other" : "android"
+             return "macos" === bb && navigator.maxTouchPoints > 1 ? "ios" : "linux" !== bb || "Linux armv81" !== navigator.platform && "touchOnly" !== (0, fb.b)() ? Yb.F.includes(bb) ? bb : "other" : "android"
```

#### 282. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8659` → after: `L8672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L8672) · [Before (L8659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L8659)

```diff
-             return KF.O.includes(FF) ? FF : "other"
+             return Yb.Q.includes(bb) ? bb : "other"
```

#### 283. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8664` → after: `L8677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L8677) · [Before (L8664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L8664)

```diff
-             return !dF() && ("mobile" === FF || "tablet" === FF || "touchOnly" === (0, bF.d)() || iF.currentUrl.hasSearchParam("mobile"))
+             return !Eb() && ("mobile" === bb || "tablet" === bb || "touchOnly" === (0, fb.b)() || rb.currentUrl.hasSearchParam("mobile"))
```

#### 284. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8676` → after: `L8689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L8689) · [Before (L8676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L8676)

```diff
-             return (0, KF.s)(GF.siteUsed)
+             return (0, Yb.u)(Fb.siteUsed)
```

#### 285. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8680` → after: `L8693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L8693) · [Before (L8680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L8680)

```diff
-             return xF() || "mouseOnly" !== (0, bF.d)() || navigator.maxTouchPoints > 0
+             return pb() || "mouseOnly" !== (0, fb.b)() || navigator.maxTouchPoints > 0
```

#### 286. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8700-L8701` → after: `L8713-L8714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8713-L8714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L8713-L8714) · [Before (L8700-L8701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L8700-L8701)

```diff
-               useRecaptcha: !sF.g.recaptchaDisabled && !(0, GF.isDiscordClient)(),
-               useTurnstile: !sF.g.turnstileDisabled && !(0, GF.isDiscordClient)() && "mobileIos" !== GF.siteUsed && !kF.b,
+               useRecaptcha: !Vb.f.recaptchaDisabled && !(0, Fb.isDiscordClient)(),
+               useTurnstile: !Vb.f.turnstileDisabled && !(0, Fb.isDiscordClient)() && "mobileIos" !== Fb.siteUsed && !wb.d,
```

#### 287. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8753` → after: `L8766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L8766) · [Before (L8753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L8753)

```diff
-               const FF = (0, YF.r)();
+               const bb = (0, Gb.w)();
```

#### 288. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8756` → after: `L8769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L8769) · [Before (L8756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L8756)

```diff
-             return WF ??= (0, QF.d)((0, YF.y)()), WF
+             return Rb ??= (0, Xb.d)((0, Gb.C)()), Rb
```

#### 289. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8785` → after: `L8798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L8798) · [Before (L8785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L8785)

```diff
-             const KF = null !== (FF = null !== (cF = hF) && void 0 !== cF ? cF : null === (IF = (0, YF.y)()) || void 0 === IF ? void 0 : IF.vendor) && void 0 !== FF ? FF : null;
+             const Yb = null !== (bb = null !== (Lb = ub) && void 0 !== Lb ? Lb : null === (Qb = (0, Gb.C)()) || void 0 === Qb ? void 0 : Qb.vendor) && void 0 !== bb ? bb : null;
```

#### 290. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8792` → after: `L8805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L8805) · [Before (L8792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L8792)

```diff
-               const KF = null !== (FF = null !== (cF = hF) && void 0 !== cF ? cF : null === (IF = (0, YF.r)()) || void 0 === IF ? void 0 : IF.vendor) && void 0 !== FF ? FF : null;
+               const Yb = null !== (bb = null !== (Lb = ub) && void 0 !== Lb ? Lb : null === (Qb = (0, Gb.w)()) || void 0 === Qb ? void 0 : Qb.vendor) && void 0 !== bb ? bb : null;
```

#### 291. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8824` → after: `L8837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L8837) · [Before (L8824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L8824)

```diff
-               const KF = await (0, oF.G)(IF);
+               const Yb = await (0, mb.F)(Qb);
```

#### 292. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8829` → after: `L8842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L8842) · [Before (L8829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L8829)

```diff
-               return rF.g.setItem(oF.R, (0, oF.m)(sF)), rF.g.setItem(oF.Q, (0, oF.z)(sF)), rF.g.setItem(oF.J, (0, oF.q)(null !== (FF = sF.info) && void 0 !== FF ? FF : {}, null !== (cF = LF()) && void 0 !== cF ? cF : "other")), "usable"
+               return Ab.j.setItem(mb.S, (0, mb.k)(Vb)), Ab.j.setItem(mb.O, (0, mb.r)(Vb)), Ab.j.setItem(mb.H, (0, mb.m)(null !== (bb = Vb.info) && void 0 !== bb ? bb : {}, null !== (Lb = eb()) && void 0 !== Lb ? Lb : "other")), "usable"
```

#### 293. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8843` → after: `L8856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L8856) · [Before (L8843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L8843)

```diff
-                     for (let KF, sF, AF = 0, uF = 0; sF = FF.charAt(uF++); ~sF && (KF = AF % 4 ? 64 * KF + sF : sF, AF++ % 4) ? cF += String.fromCharCode(255 & KF >> (-2 * AF & 6)) : 0) sF = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(sF);
+                     for (let Yb, Vb, Hb = 0, Sb = 0; Vb = bb.charAt(Sb++); ~Vb && (Yb = Hb % 4 ? 64 * Yb + Vb : Vb, Hb++ % 4) ? Lb += String.fromCharCode(255 & Yb >> (-2 * Hb & 6)) : 0) Vb = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(Vb);
```

#### 294. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8850` → after: `L8863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L8863) · [Before (L8850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L8850)

```diff
-                 return uF ? sF = uF : (sF = kc.kGdYVv(sF), FF[AF] = sF), sF
+                 return Sb ? Vb = Sb : (Vb = wL.kGdYVv(Vb), bb[Hb] = Vb), Vb
```

#### 295. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8871` → after: `L8884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L8884) · [Before (L8871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L8871)

```diff
-                 FF = null !== (cF = FF) && void 0 !== cF ? cF : "";
+                 bb = null !== (Lb = bb) && void 0 !== Lb ? Lb : "";
```

#### 296. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8875` → after: `L8888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L8888) · [Before (L8875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L8875)

```diff
-                   IF += (null !== (KF = FF[sF]) && void 0 !== KF ? KF : sF.toString()).charCodeAt(0).toString(32)
+                   Qb += (null !== (Yb = bb[Vb]) && void 0 !== Yb ? Yb : Vb.toString()).charCodeAt(0).toString(32)
```

#### 297. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8879` → after: `L8892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L8892) · [Before (L8879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L8879)

```diff
-               zc = IF(887).shouldUseUkPrivacyPolicy;
+               TL = Qb(907).shouldUseUkPrivacyPolicy;
```

#### 298. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L8882` → after: `L8895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R8895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L8895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L8895) · [Before (L8882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L8882)

```diff
-         }, , function(FF) {
+         }, , , function(bb) {
```

#### 299. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L9164` → after: `L9177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R9177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L9177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L9177) · [Before (L9164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L9164)

```diff
-               var KF, sF = (KF = IF(91)) && KF.__esModule ? KF : {
+               var Yb, Vb = (Yb = Qb(91)) && Yb.__esModule ? Yb : {
```

#### 300. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L9216` → after: `L9229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R9229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L9229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L9229) · [Before (L9216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L9216)

```diff
-                 return FF && FF.__esModule ? FF : {
+                 return bb && bb.__esModule ? bb : {
```

#### 301. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L9282` → after: `L9295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R9295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L9295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L9295) · [Before (L9282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L9282)

```diff
-                 }, cF.gY = function() {
+                 }, Lb.MG = function() {
```

#### 302. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L9285` → after: `L9298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R9298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L9298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L9298) · [Before (L9285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L9285)

```diff
-                   return FF ? String(this.gY().name).toLowerCase() || "" : this.gY().name || ""
+                   return bb ? String(this.MG().name).toLowerCase() || "" : this.MG().name || ""
```

#### 303. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L9365` → after: `L9378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R9378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L9378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L9378) · [Before (L9365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L9365)

```diff
-               var KF, sF = (KF = IF(17)) && KF.__esModule ? KF : {
+               var Yb, Vb = (Yb = Qb(17)) && Yb.__esModule ? Yb : {
```

#### 304. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L9765` → after: `L9778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R9778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L9778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/main.js#L9778) · [Before (L9765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/main.js#L9765)

```diff
-               var KF, sF = (KF = IF(17)) && KF.__esModule ? KF : {
+               var Yb, Vb = (Yb = Qb(17)) && Yb.__esModule ? Yb : {
```
