# Changed — Bundle Modifications Report (Part 075 / 082)

- **Updated at**: `2026-12-08T00:22 JST`
- **Part**: `75 / 82` (**392** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 074](part-074.md) · [Part 076 →](part-076.md)

## `bloxd.io` · `bundles/bloxd.io/main.css` (g2svyd.62c6887b → c6caxy.bad429cd · continued)

- **File**: `bundles/bloxd.io/main.css` (1567 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1)

#### 735. `bundles/bloxd.io/main.css` (Changed code · before: `L13397-L13402` → after: `L13290-L13298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13290-L13298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13290-L13298) · [Before (L13397-L13402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13397-L13402)

```diff
- @media(pointer:coarse) {
-   .GiftMessageChip {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .SeasonPassRewardTile .SeasonPassRewardTileOwnedGems {
+   font-size: .6rem;
+   left: 50%;
+   pointer-events: none;
+   position: absolute;
+   top: 50%;
+   transform: translate(-50%, -50%);
+   white-space: nowrap;
+   z-index: 1
```

#### 736. `bundles/bloxd.io/main.css` (Changed code · before: `L13405-L13409` → after: `L13301-L13303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13301-L13303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13301-L13303) · [Before (L13405-L13409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13405-L13409)

```diff
- .GiftMessageChip .GiftMessageChipText {
-   min-width: 0;
-   overflow-x: hidden;
-   text-overflow: ellipsis;
-   white-space: nowrap
+ .SeasonPassRewardTile.SeasonPassRewardTile-large .SeasonPassRewardTileOwnedGems {
+   font-size: 1.4rem;
+   top: calc(50% - 1.55rem)
```

#### 737. `bundles/bloxd.io/main.css` (Changed code · before: `L13412-L13416` → after: `L13306-L13319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13306-L13319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13306-L13319) · [Before (L13412-L13416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13412-L13416)

```diff
- .GiftMessageChip.GiftMessageChipPicked {
-   background: #394980;
-   border-color: #ffb914;
-   flex-shrink: 0;
-   max-width: calc(100% - 10rem)
+ .SeasonPassRewardTile .SeasonPassRewardTilePadlock {
+   align-items: center;
+   background-color: #ffb914;
+   border: 1px solid #0f0f0f;
+   color: #1a1f2e;
+   display: flex;
+   font-size: .7rem;
+   height: 1.4rem;
+   justify-content: center;
+   position: absolute;
+   right: -.5rem;
+   top: -.5rem;
+   width: 1.4rem;
+   z-index: 1
```

#### 738. `bundles/bloxd.io/main.css` (Changed code · before: `L13419-L13421` → after: `L13322-L13327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13322-L13327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13322-L13327) · [Before (L13419-L13421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13419-L13421)

```diff
- .GiftMessageChip.GiftMessageChipMore {
-   flex-shrink: 0;
-   padding-right: 2.8rem
+ .SeasonPassRewardTile.SeasonPassRewardTile-small .SeasonPassRewardTilePadlock {
+   font-size: .55rem;
+   height: 1.1rem;
+   right: -.4rem;
+   top: -.4rem;
+   width: 1.1rem
```

#### 739. `bundles/bloxd.io/main.css` (Changed code · before: `L13424-L13431` → after: `L13330-L13331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13330-L13331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13330-L13331) · [Before (L13424-L13431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13424-L13431)

```diff
- .GiftMessageChip.GiftMessageChipMore:after {
-   border: .45rem solid transparent;
-   border-top-color: #f2f2f2;
-   content: "";
-   position: absolute;
-   right: 1rem;
-   top: 50%;
-   transform: translateY(-25%)
+ .SeasonPassRewardTile.SeasonPassRewardTile-small.SeasonPassRewardTile-needsHyper {
+   border: 2px solid #fcd373
```

#### 740. `bundles/bloxd.io/main.css` (Changed code · before: `L13434-L13437` → after: `L13334-L13336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13334-L13336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13334-L13336) · [Before (L13434-L13437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13434-L13437)

```diff
- .GiftMessageChip.GiftMessageChipMore.GiftMessageChipOpen:after {
-   border-bottom-color: #f2f2f2;
-   border-top-color: transparent;
-   transform: translateY(-75%)
+ .SeasonPassRewardTile.SeasonPassRewardTile-small.SeasonPassRewardTile-claimable {
+   outline: 3px solid #ffb914;
+   outline-offset: 1px
```

#### 741. `bundles/bloxd.io/main.css` (Changed code · before: `L13440-L13445` → after: `L13339-L13341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13339-L13341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13339-L13341) · [Before (L13440-L13445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13440-L13445)

```diff
- @media(orientation:portrait)and (max-width:600px) {
- 
-   .GiftMessageChip.GiftMessageChipMore,
-   .GiftMessageChip.GiftMessageChipQuick {
-     display: none
-   }
+ .SeasonPassRewardTile.SeasonPassRewardTile-pressable {
+   cursor: pointer
+ }
```

#### 742. `bundles/bloxd.io/main.css` (Changed code · before: `L13447-L13451` → after: `L13343-L13345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13343-L13345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13343-L13345) · [Before (L13447-L13451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13447-L13451)

```diff
-   .GiftMessageChip.GiftMessageChipPicked {
-     max-width: 100%;
-     min-height: 4.4rem;
-     padding-right: 3rem;
-     width: 100%
+ @media(hover:hover) {
+   .SeasonPassRewardTile.SeasonPassRewardTile-pressable:hover {
+     background-color: #394980
```

#### 743. `bundles/bloxd.io/main.css` (Changed code · before: `L13454-L13462` → after: `L13349-L13351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13349-L13351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13349-L13351) · [Before (L13454-L13462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13454-L13462)

```diff
-   .GiftMessageChip.GiftMessageChipPicked:after {
-     border: .5rem solid transparent;
-     border-top-color: #f2f2f2;
-     content: "";
-     position: absolute;
-     right: 1.2rem;
-     top: 50%;
-     transform: translateY(-25%)
-   }
+ .SeasonPassRewardTile.SeasonPassRewardTile-pressable.pad-focused {
+   background-color: #394980
+ }
```

#### 744. `bundles/bloxd.io/main.css` (Changed code · before: `L13464-L13467` → after: `L13353-L13355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13353-L13355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13353-L13355) · [Before (L13464-L13467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13464-L13467)

```diff
-   .GiftMessageChip.GiftMessageChipPicked.GiftMessageChipOpen:after {
-     border-bottom-color: #f2f2f2;
-     border-top-color: transparent;
-     transform: translateY(-75%)
+ @media(hover:none) {
+   .SeasonPassRewardTile.SeasonPassRewardTile-pressable:active {
+     background-color: #394980
```

#### 745. `bundles/bloxd.io/main.css` (Changed code · before: `L13471-L13481` → after: `L13359-L13360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13359-L13360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13359-L13360) · [Before (L13471-L13481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13471-L13481)

```diff
- .GiftMessagePanel {
-   animation-duration: .3s;
-   animation-fill-mode: backwards;
-   animation-iteration-count: 1;
-   animation-name: fadeIn;
-   background: #3c4b68;
-   display: flex;
-   flex-direction: column;
-   gap: .6rem;
-   isolation: isolate;
-   padding: .6rem
+ .SeasonPassRewardTile.SeasonPassRewardTile-pressable:disabled {
+   cursor: default
```

#### 746. `bundles/bloxd.io/main.css` (Changed code · before: `L13484-L13485` → after: `L13363-L13364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13363-L13364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13363-L13364) · [Before (L13484-L13485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13484-L13485)

```diff
- .GiftMessagePanel .GiftMessageTabs {
-   font-size: 1.5rem
+ .SeasonPassRewardIcon.SeasonPassRewardIcon-xpBoost {
+   color: #85baff
```

#### 747. `bundles/bloxd.io/main.css` (Changed code · before: `L13488` → after: `L13367-L13368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13367-L13368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13367-L13368) · [Before (L13488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13488)

```diff
- .GiftMessagePanel .GiftMessageList {
+ .SeasonPassRewardIcon .SeasonPassRewardIconMultiplier {
+   align-items: center;
```

#### 748. `bundles/bloxd.io/main.css` (Changed code · before: `L13491-L13493` → after: `L13371-L13374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13371-L13374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13371-L13374) · [Before (L13491-L13493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13491-L13493)

```diff
-   gap: .4rem;
-   max-height: 26rem;
-   overflow-y: auto
+   font-size: .85em;
+   font-weight: 900;
+   line-height: 1;
+   white-space: nowrap
```

#### 749. `bundles/bloxd.io/main.css` (Changed code · before: `L13496-L13517` → after: `L13377-L13378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13377-L13378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13377-L13378) · [Before (L13496-L13517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13496-L13517)

```diff
- .GiftMessagePanel .GiftMessageOption {
-   align-items: center;
-   background: #394980;
-   border: .2rem solid transparent;
-   box-sizing: border-box;
-   color: #fff;
-   cursor: pointer;
-   display: flex;
-   font-size: 1.5rem;
-   gap: .8rem;
-   justify-content: space-between;
-   min-height: 4rem;
-   padding: .4rem 1.2rem;
-   text-align: left
- }
- 
- ... (6 more removed lines; see GitHub link above)
+ .SeasonPassRewardIcon .SeasonPassRewardIconMultiplier .SeasonPassRewardIconMultiplierXp {
+   font-size: .5em
```

#### 750. `bundles/bloxd.io/main.css` (Changed code · before: `L13520-L13521` → after: `L13381-L13382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13381-L13382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13381-L13382) · [Before (L13520-L13521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13520-L13521)

```diff
- .GiftMessagePanel .GiftMessageOption.GiftMessageOptionPicked {
-   border-color: #ffb914
+ .SeasonPassRewardIcon.SeasonPassRewardIcon-cosmetic {
+   color: #fcd373
```

#### 751. `bundles/bloxd.io/main.css` (Changed code · before: `L13524-L13526` → after: `L13385-L13386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13385-L13386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13385-L13386) · [Before (L13524-L13526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13524-L13526)

```diff
- .GiftMessagePanel .GiftMessageOption.GiftMessageOptionLocked {
-   color: #a4a4a4;
-   cursor: default
+ .SeasonPassRewardIcon.SeasonPassRewardIcon-gameCurrency {
+   color: #ffb914
```

#### 752. `bundles/bloxd.io/main.css` (Changed code · before: `L13529-L13535` → after: `L13389-L13393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13389-L13393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13389-L13393) · [Before (L13529-L13535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13529-L13535)

```diff
- .GiftMessagePanel .GiftMessageOptionLevel {
-   align-items: center;
-   color: #cfcfcf;
-   display: flex;
-   flex-shrink: 0;
-   font-weight: 800;
-   gap: .4rem
+ .SeasonPassRewardIcon .SeasonPassRewardIconEffect {
+   border-radius: 0;
+   display: block;
+   overflow: hidden;
+   position: relative
```

#### 753. `bundles/bloxd.io/main.css` (Changed code · before: `L13538-L13543` → after: `L13396-L13397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13396-L13397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13396-L13397) · [Before (L13538-L13543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13538-L13543)

```diff
- .GiftLevelStrip {
-   background: #1a1f2e;
-   display: flex;
-   flex-direction: column;
-   gap: .6rem;
-   padding: 1rem 1.4rem
+ .SeasonPassRewardIcon .SeasonPassRewardIconEffect .PackBackground {
+   font-size: .25em
```

#### 754. `bundles/bloxd.io/main.css` (Changed code · before: `L13546-L13551` → after: `L13400-L13402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13400-L13402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13400-L13402) · [Before (L13546-L13551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13546-L13551)

```diff
- .GiftLevelStrip .GiftLevelStripTop {
-   align-items: baseline;
-   display: flex;
-   flex-wrap: wrap;
-   gap: .2rem .8rem;
-   justify-content: space-between
+ .SeasonPassRewardIcon .SeasonPassRewardIconCharacter {
+   display: block;
+   position: relative
```

#### 755. `bundles/bloxd.io/main.css` (Changed code · before: `L13554-L13557` → after: `L13405-L13410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13405-L13410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13405-L13410) · [Before (L13554-L13557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13554-L13557)

```diff
- .GiftLevelStrip .GiftLevelStripLevel {
-   color: #fff;
-   font-size: 1.6rem;
-   font-weight: 800
+ .SeasonPassRewardIcon .SeasonPassRewardIconCharacter img {
+   height: 100%;
+   inset: 0;
+   object-fit: contain;
+   position: absolute;
+   width: 100%
```

#### 756. `bundles/bloxd.io/main.css` (Changed code · before: `L13560-L13563` → after: `L13413-L13418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13413-L13418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13413-L13418) · [Before (L13560-L13563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13560-L13563)

```diff
- .GiftLevelStrip .GiftLevelStripGift {
-   color: #cfcfcf;
-   font-size: 1.4rem;
-   white-space: nowrap
+ .SeasonPassRewardTile .SeasonPassRewardTileConfetti {
+   font-size: 4rem;
+   inset: 0;
+   pointer-events: none;
+   position: absolute;
+   z-index: 1
```

#### 757. `bundles/bloxd.io/main.css` (Changed code · before: `L13566-L13567` → after: `L13421-L13422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13421-L13422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13421-L13422) · [Before (L13566-L13567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13566-L13567)

```diff
- .GiftLevelStrip .GiftLevelStripGift b {
-   color: #ffb914
+ .SeasonPassRewardTile.SeasonPassRewardTile-small .SeasonPassRewardTileConfetti {
+   font-size: 2.5rem
```

#### 758. `bundles/bloxd.io/main.css` (Changed code · before: `L13570-L13574` → after: `L13425-L13436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13425-L13436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13425-L13436) · [Before (L13570-L13574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13570-L13574)

```diff
- .GiftLevelStrip .GiftLevelStripBar {
-   background: rgba(182, 131, 14, .45);
-   height: 1rem;
-   overflow: hidden;
-   position: relative
+ .SeasonPassRewardTile .SeasonPassRewardTileClaimFlash {
+   animation: SeasonPassRewardTileClaimFlash .65s ease-out;
+   background-color: hsla(42, 96%, 72%, .35);
+   border: 3px solid #fcd373;
+   border-radius: inherit;
+   box-shadow: 0 0 1rem .3rem rgba(255, 185, 20, .7);
+   box-sizing: border-box;
+   inset: 0;
+   opacity: 0;
+   pointer-events: none;
+   position: absolute;
+   z-index: 1
```

#### 759. `bundles/bloxd.io/main.css` (Changed code · before: `L13577-L13581` → after: `L13439-L13442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13439-L13442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13439-L13442) · [Before (L13577-L13581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13577-L13581)

```diff
- .GiftLevelStrip .GiftLevelStripAdd,
- .GiftLevelStrip .GiftLevelStripFill {
-   bottom: 0;
-   position: absolute;
-   top: 0
+ @media(prefers-reduced-motion:reduce) {
+   .SeasonPassRewardTile .SeasonPassRewardTileClaimFlash {
+     animation-name: SeasonPassRewardTileClaimFade
+   }
```

#### 760. `bundles/bloxd.io/main.css` (Changed code · before: `L13584-L13586` → after: `L13445-L13446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13445-L13446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13445-L13446) · [Before (L13584-L13586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13584-L13586)

```diff
- .GiftLevelStrip .GiftLevelStripFill {
-   background: #ffb914;
-   left: 0
+ .SeasonPassRewardTile.SeasonPassRewardTile-justClaimed .SeasonPassRewardIcon {
+   animation: SeasonPassRewardTilePop .6s ease-out
```

#### 761. `bundles/bloxd.io/main.css` (Changed code · before: `L13589-L13591` → after: `L13449-L13450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13449-L13450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13449-L13450) · [Before (L13589-L13591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13589-L13591)

```diff
- .GiftLevelStrip .GiftLevelStripAdd {
-   animation: GiftLevelStripAdd 1.4s ease-in-out infinite;
-   background: #fcd373
+ .SeasonPassRewardTile.SeasonPassRewardTile-justClaimed .SeasonPassRewardTileStateMark {
+   animation: SeasonPassRewardTileMarkPop .45s ease-out .2s backwards
```

#### 762. `bundles/bloxd.io/main.css` (Changed code · before: `L13595-L13597` → after: `L13454-L13457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13454-L13457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13454-L13457) · [Before (L13595-L13597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13595-L13597)

```diff
-   .GiftLevelStrip .GiftLevelStripAdd {
-     animation: none;
-     opacity: .7
+ 
+   .SeasonPassRewardTile.SeasonPassRewardTile-justClaimed .SeasonPassRewardIcon,
+   .SeasonPassRewardTile.SeasonPassRewardTile-justClaimed .SeasonPassRewardTileStateMark {
+     animation: none
```

#### 763. `bundles/bloxd.io/main.css` (Changed code · before: `L13601-L13606` → after: `L13461-L13470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13461-L13470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13461-L13470) · [Before (L13601-L13606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13601-L13606)

```diff
- .GiftLevelStrip .GiftLevelStripNote {
-   color: #cfcfcf;
-   font-size: 1.4rem;
-   overflow-x: hidden;
-   text-overflow: ellipsis;
-   white-space: nowrap
+ @keyframes SeasonPassRewardTileClaimFlash {
+   0% {
+     opacity: 1;
+     transform: scale(1)
+   }
+ 
+   to {
+     opacity: 0;
+     transform: scale(1.5)
+   }
```

#### 764. `bundles/bloxd.io/main.css` (Changed code · before: `L13609` → after: `L13473-L13476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13473-L13476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13473-L13476) · [Before (L13609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13609)

```diff
- @keyframes GiftLevelStripAdd {
+ @keyframes SeasonPassRewardTileClaimFade {
+   0% {
+     opacity: 1
+   }
```

#### 765. `bundles/bloxd.io/main.css` (Changed code · before: `L13613` → after: `L13479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13479) · [Before (L13613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13613)

```diff
-     opacity: .35
+     opacity: 0
```

#### 766. `bundles/bloxd.io/main.css` (Changed code · before: `L13616-L13617` → after: `L13483-L13485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13483-L13485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13483-L13485) · [Before (L13616-L13617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13616-L13617)

```diff
-   50% {
-     opacity: .85
+ @keyframes SeasonPassRewardTilePop {
+   0% {
+     transform: scale(1)
```

#### 767. `bundles/bloxd.io/main.css` (Changed code · before: `L13621-L13628` → after: `L13488-L13491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13488-L13491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13488-L13491) · [Before (L13621-L13628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13621-L13628)

```diff
- .SegmentedToggle {
-   background-color: #3c4b68;
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
-   display: flex;
-   flex-shrink: 0
- }
+   35% {
+     filter: brightness(1.7);
+     transform: scale(1.3)
+   }
```

#### 768. `bundles/bloxd.io/main.css` (Changed code · before: `L13630-L13639` → after: `L13493-L13495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13493-L13495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13493-L13495) · [Before (L13630-L13639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13630-L13639)

```diff
- .SegmentedToggle .SegmentedToggleOption {
-   background: none;
-   border: none;
-   color: #cfcfcf;
-   cursor: pointer;
-   font: inherit;
-   min-width: 5.5em;
-   padding: .4em 1em;
-   position: relative
- }
+   70% {
+     transform: scale(.95)
+   }
```

#### 769. `bundles/bloxd.io/main.css` (Changed code · before: `L13641-L13645` → after: `L13497-L13498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13497-L13498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13497-L13498) · [Before (L13641-L13645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13641-L13645)

```diff
- @media(pointer:coarse) {
-   .SegmentedToggle .SegmentedToggleOption:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
-     position: absolute
+   to {
+     transform: scale(1)
```

#### 770. `bundles/bloxd.io/main.css` (Changed code · before: `L13649-L13650` → after: `L13502-L13513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13502-L13513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13502-L13513) · [Before (L13649-L13650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13649-L13650)

```diff
- .SegmentedToggle .SegmentedToggleOption:before {
-   inset-inline: 0
+ @keyframes SeasonPassRewardTileMarkPop {
+   0% {
+     transform: scale(0)
+   }
+ 
+   60% {
+     transform: scale(1.4)
+   }
+ 
+   to {
+     transform: scale(1)
+   }
```

#### 771. `bundles/bloxd.io/main.css` (Changed code · before: `L13653-L13654` → after: `L13516-L13527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13516-L13527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13516-L13527) · [Before (L13653-L13654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13653-L13654)

```diff
- .SegmentedToggle .SegmentedToggleOption:not(:first-child) {
-   border-left: 1px solid #0f0f0f
+ .TextLinkButton.HyperRankOneOff {
+   align-items: center;
+   color: #a4a4a4;
+   display: inline-flex;
+   flex-wrap: wrap;
+   font-size: max(1.15rem, 12px);
+   font-weight: 400;
+   gap: 0 .4rem;
+   justify-content: center;
+   max-width: 100%;
+   text-align: center;
+   text-decoration: none
```

#### 772. `bundles/bloxd.io/main.css` (Changed code · before: `L13658-L13660` → after: `L13531-L13533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13531-L13533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13531-L13533) · [Before (L13658-L13660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13658-L13660)

```diff
-   .SegmentedToggle .SegmentedToggleOption:hover {
-     background-color: #394980;
-     color: #fff
+   .TextLinkButton.HyperRankOneOff:hover {
+     color: #cfcfcf;
+     text-decoration: underline
```

#### 773. `bundles/bloxd.io/main.css` (Changed code · before: `L13664-L13666` → after: `L13537-L13539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13537-L13539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13537-L13539) · [Before (L13664-L13666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13664-L13666)

```diff
- .SegmentedToggle .SegmentedToggleOption.pad-focused {
-   background-color: #394980;
-   color: #fff
+ .TextLinkButton.HyperRankOneOff.pad-focused {
+   color: #cfcfcf;
+   text-decoration: underline
```

#### 774. `bundles/bloxd.io/main.css` (Changed code · before: `L13670-L13672` → after: `L13543-L13545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13543-L13545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13543-L13545) · [Before (L13670-L13672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13670-L13672)

```diff
-   .SegmentedToggle .SegmentedToggleOption:active {
-     background-color: #394980;
-     color: #fff
+   .TextLinkButton.HyperRankOneOff:active {
+     color: #cfcfcf;
+     text-decoration: underline
```

#### 775. `bundles/bloxd.io/main.css` (Changed code · before: `L13676-L13678` → after: `L13549-L13551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13549-L13551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13549-L13551) · [Before (L13676-L13678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13676-L13678)

```diff
- .SegmentedToggle .SegmentedToggleOption:focus-visible {
-   outline: 2px solid #ffb914;
-   outline-offset: -2px
+ .TextLinkButton.HyperRankOneOff:disabled {
+   color: #a4a4a4;
+   text-decoration: none
```

#### 776. `bundles/bloxd.io/main.css` (Changed code · before: `L13681-L13684` → after: `L13554-L13558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13554-L13558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13554-L13558) · [Before (L13681-L13684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13681-L13684)

```diff
- .SegmentedToggle .SegmentedToggleOption.SegmentedToggleOptionSelected {
-   background-color: #2e80ee;
-   color: #fff;
-   cursor: default
+ .TextLinkButton.HyperRankOneOff .HyperRankOneOffPrice {
+   align-items: center;
+   display: inline-flex;
+   gap: .4rem;
+   white-space: nowrap
```

#### 777. `bundles/bloxd.io/main.css` (Changed code · before: `L13687-L13690` → after: `L13561-L13566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13561-L13566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13561-L13566) · [Before (L13687-L13690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13687-L13690)

```diff
- .SegmentedToggle .SegmentedToggleOption:disabled:not(.SegmentedToggleOptionSelected) {
-   background: none;
-   color: #a4a4a4;
-   cursor: default
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits {
+   align-items: stretch;
+   display: flex;
+   flex-direction: column;
+   gap: .5rem;
+   grid-column: 1/-1
```

#### 778. `bundles/bloxd.io/main.css` (Changed code · before: `L13693-L13697` → after: `L13569-L13571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13569-L13571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13569-L13571) · [Before (L13693-L13697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13693-L13697)

```diff
- .GiftWrapLook_classic {
-   --gift-paper: repeating-linear-gradient(45deg, #e63946 0 0.1em, #fff4f0 0.1em 0.2em);
-   --gift-ribbon: #ffd166;
-   --gift-ribbon-solid: #ffd166;
-   --gift-glow: #ffd84a
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitsTitle {
+   font-size: 1.5rem;
+   font-weight: 900
```

#### 779. `bundles/bloxd.io/main.css` (Changed code · before: `L13700-L13705` → after: `L13574-L13578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13574-L13578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13574-L13578) · [Before (L13700-L13705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13700-L13705)

```diff
- .GiftWrapLook_blocks {
-   --gift-paper: radial-gradient(#6d4426 18%, transparent 20%) 0 0 /0.2em 0.2em, linear-gradient(#6abe30 0 24%, #8a5a33 24%);
-   --gift-lid-paper: radial-gradient(#4f9a20 20%, transparent 22%) 0 0 /0.18em 0.18em, #6abe30;
-   --gift-ribbon: #7ff3f0;
-   --gift-ribbon-solid: #7ff3f0;
-   --gift-glow: #b6f27a
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitGroups {
+   grid-gap: .6rem 1.2rem;
+   display: grid;
+   gap: .6rem 1.2rem;
+   grid-template-columns: repeat(2, minmax(0, 1fr))
```

#### 780. `bundles/bloxd.io/main.css` (Changed code · before: `L13708-L13712` → after: `L13581-L13585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13581-L13585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13581-L13585) · [Before (L13708-L13712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13708-L13712)

```diff
- .GiftWrapLook_gems {
-   --gift-paper: linear-gradient(45deg, #7b3fb5 25%, transparent 25% 75%, #7b3fb5 75%) 0 0 /0.25em 0.25em, linear-gradient(-45deg, #7b3fb5 25%, transparent 25% 75%, #7b3fb5 75%) 0 0 /0.25em 0.25em, #4a1f73;
-   --gift-ribbon: #ff7ad9;
-   --gift-ribbon-solid: #ff7ad9;
-   --gift-glow: #c9a8ff
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitGroup {
+   display: flex;
+   flex-direction: column;
+   gap: .2rem;
+   min-width: 0
```

#### 781. `bundles/bloxd.io/main.css` (Changed code · before: `L13715-L13719` → after: `L13588-L13595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13588-L13595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13588-L13595) · [Before (L13715-L13719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13715-L13719)

```diff
- .GiftWrapLook_stars {
-   --gift-paper: radial-gradient(circle at 20% 30%, #fff 0.015em, transparent 0.025em) 0 0 /0.33em 0.33em, radial-gradient(circle at 70% 70%, #fff6b0 0.02em, transparent 0.03em) 0 0 /0.45em 0.45em, linear-gradient(#141a45, #2b2f7a);
-   --gift-ribbon: #d9e2ff;
-   --gift-ribbon-solid: #d9e2ff;
-   --gift-glow: #ffe9a8
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitGroup ul {
+   grid-gap: .4rem 1.2rem;
+   display: grid;
+   gap: .4rem 1.2rem;
+   grid-template-columns: minmax(0, 1fr);
+   list-style: none;
+   margin: 0;
+   padding: 0
```

#### 782. `bundles/bloxd.io/main.css` (Changed code · before: `L13722-L13726` → after: `L13598-L13601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13598-L13601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13598-L13601) · [Before (L13722-L13726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13722-L13726)

```diff
- .GiftWrapLook_legend {
-   --gift-paper: url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M0 12 12 0l12 12-12 12Z' fill='none' stroke='%23fff4c8' stroke-opacity='.7' stroke-width='.8'/%3E%3Cpath d='m7.2 15.2.7-5.6 2.2 2.5L12 8.6l1.9 3.5 2.2- … [truncated]
-   --gift-ribbon: linear-gradient(90deg, #f7c843 0 12%, #5b21b6 12% 30%, #7c3aed 50%, #5b21b6 70% 88%, #f7c843 88%);
-   --gift-ribbon-solid: #6d28d9;
-   --gift-glow: #fff1a8
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitGroup.HyperRankGameBenefitGroupWide {
+   border-top: .1rem solid hsla(0, 0%, 95%, .1);
+   grid-column: 1/-1;
+   padding-top: .4rem
```

#### 783. `bundles/bloxd.io/main.css` (Changed code · before: `L13729-L13733` → after: `L13604-L13605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13604-L13605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13604-L13605) · [Before (L13729-L13733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13729-L13733)

```diff
- .GiftWrapLook_sweater {
-   --gift-paper: repeating-linear-gradient(90deg, transparent 0 0.06em, rgba(0, 0, 0, .08) 0.06em 0.07em), linear-gradient(#c1121f 0 30%, #fff 30% 36%, #2d6a4f 36% 64%, #fff 64% 70%, #c1121f 70%);
-   --gift-ribbon: #f8f9fa;
-   --gift-ribbon-solid: #f8f9fa;
-   --gift-glow: #dff3ff
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitGroup.HyperRankGameBenefitGroupWide ul {
+   grid-template-columns: repeat(2, minmax(0, 1fr))
```

#### 784. `bundles/bloxd.io/main.css` (Changed code · before: `L13736-L13740` → after: `L13608-L13612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13608-L13612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13608-L13612) · [Before (L13736-L13740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13736-L13740)

```diff
- .GiftWrapLook_festive {
-   --gift-paper: radial-gradient(circle, #2fa155 20%, transparent 22%) 0 0 /0.2em 0.2em, #1f7a3a;
-   --gift-ribbon: #e63946;
-   --gift-ribbon-solid: #e63946;
-   --gift-glow: #fff1b0
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitGroupTitle {
+   font-size: 1.15rem;
+   font-weight: 900;
+   margin: 0;
+   padding: 0 .3rem
```

#### 785. `bundles/bloxd.io/main.css` (Changed code · before: `L13743-L13749` → after: `L13615-L13619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13615-L13619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13615-L13619) · [Before (L13743-L13749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13743-L13749)

```diff
- .GiftWrapSheen {
-   animation: GiftWrapSheen 3.2s ease-in-out infinite;
-   background: linear-gradient(105deg, transparent 35%, hsla(0, 0%, 100%, .75) 48%, hsla(0, 0%, 100%, .15) 56%, transparent 64%) no-repeat;
-   background-size: 250% 100%;
-   inset: 0;
-   pointer-events: none;
-   position: absolute
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitGroupTitle small {
+   color: #cfcfcf;
+   font-size: 1rem;
+   font-weight: 800;
+   margin-left: .5em
```

#### 786. `bundles/bloxd.io/main.css` (Changed code · before: `L13752-L13756` → after: `L13622-L13628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13622-L13628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13622-L13628) · [Before (L13752-L13756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13752-L13756)

```diff
- @media(prefers-reduced-motion:reduce) {
-   .GiftWrapSheen {
-     animation: none;
-     opacity: 0
-   }
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefit {
+   grid-gap: .6rem;
+   align-items: center;
+   display: grid;
+   gap: .6rem;
+   grid-template-columns: auto minmax(0, 1fr) auto auto auto;
+   padding: .3rem .5rem .3rem .3rem
```

#### 787. `bundles/bloxd.io/main.css` (Changed code · before: `L13759-L13764` → after: `L13631-L13635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13631-L13635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13631-L13635) · [Before (L13759-L13764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13759-L13764)

```diff
- @keyframes GiftWrapSheen {
- 
-   0%,
-   55% {
-     background-position: 130% 0
-   }
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankPerkIcon {
+   font-size: 1.15rem;
+   height: 2.4rem;
+   width: 2.4rem
+ }
```

#### 788. `bundles/bloxd.io/main.css` (Changed code · before: `L13766-L13768` → after: `L13637-L13638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13637-L13638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13637-L13638) · [Before (L13766-L13768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13766-L13768)

```diff
-   to {
-     background-position: -30% 0
-   }
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitText {
+   min-width: 0
```

#### 789. `bundles/bloxd.io/main.css` (Changed code · before: `L13771-L13772` → after: `L13641-L13642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13641-L13642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13641-L13642) · [Before (L13771-L13772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13771-L13772)

```diff
- .GiftWrapSwatch {
-   background: var(--gift-paper);
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitText b,
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitText small {
```

#### 790. `bundles/bloxd.io/main.css` (Changed code · before: `L13776-L13777` → after: `L13645-L13646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13645-L13646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13645-L13646) · [Before (L13776-L13777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13776-L13777)

```diff
-   position: relative;
-   width: 100%
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 791. `bundles/bloxd.io/main.css` (Changed code · before: `L13780-L13788` → after: `L13649-L13651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13649-L13651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13649-L13651) · [Before (L13780-L13788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13780-L13788)

```diff
- .GiftWrapSwatch:after {
-   background: var(--gift-ribbon);
-   bottom: 0;
-   content: "";
-   left: 50%;
-   position: absolute;
-   top: 0;
-   transform: translateX(-50%);
-   width: .16em
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitText b {
+   font-size: 1.3rem;
+   font-weight: 900
```

#### 792. `bundles/bloxd.io/main.css` (Changed code · before: `L13791-L13795` → after: `L13654-L13658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13654-L13658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13654-L13658) · [Before (L13791-L13795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13791-L13795)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.GiftLevelUpPopup {
-   box-sizing: border-box;
-   max-height: 100%;
-   overflow-x: hidden;
-   overflow-y: auto
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitText small {
+   color: #cfcfcf;
+   font-size: 1.05rem;
+   font-weight: 800;
+   white-space: normal
```

#### 793. `bundles/bloxd.io/main.css` (Changed code · before: `L13798-L13803` → after: `L13661-L13667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13661-L13667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13661-L13667) · [Before (L13798-L13803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13798-L13803)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   .MiddleScreenPopupBackground .MiddleScreenPopup.GiftLevelUpPopup {
-     box-sizing: border-box;
-     max-width: none;
-     width: calc(100vw - 2rem)
-   }
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitFree {
+   color: #cfcfcf;
+   font-size: 1.2rem;
+   font-weight: 800;
+   text-align: right;
+   white-space: nowrap;
+   width: 2.2em
```

#### 794. `bundles/bloxd.io/main.css` (Changed code · before: `L13806-L13815` → after: `L13670-L13672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13670-L13672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13670-L13672) · [Before (L13806-L13815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13806-L13815)

```diff
- .GiftLevelUp {
-   align-items: center;
-   display: flex;
-   flex-direction: column;
-   gap: 1rem;
-   isolation: isolate;
-   max-width: 100%;
-   padding: .6rem 0 .2rem;
-   position: relative;
-   width: 36rem
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitArrow {
+   color: #cfcfcf;
+   font-size: .9rem
```

#### 795. `bundles/bloxd.io/main.css` (Changed code · before: `L13818-L13822` → after: `L13675-L13681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13675-L13681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13675-L13681) · [Before (L13818-L13822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13818-L13822)

```diff
- .GiftLevelUp .GiftLevelUpTitle {
-   animation: GiftLevelUpTitle .45s cubic-bezier(.34, 1.56, .64, 1);
-   color: #fcd373;
-   font-size: 2.6rem;
-   font-weight: 900
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitHyper {
+   color: #3fd2f2;
+   font-size: 1.6rem;
+   font-weight: 900;
+   text-align: right;
+   white-space: nowrap;
+   width: 2.4em
```

#### 796. `bundles/bloxd.io/main.css` (Changed code · before: `L13825-L13838` → after: `L13684-L13687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13684-L13687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13684-L13687) · [Before (L13825-L13838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13825-L13838)

```diff
- .GiftLevelUp .GiftLevelUpRays {
-   animation: GiftLevelUpRays 9s linear infinite;
-   background: repeating-conic-gradient(rgba(255, 185, 20, .22) 0 10deg, transparent 10deg 30deg);
-   height: 26rem;
-   left: 50%;
-   margin-left: -13rem;
-   -webkit-mask-image: radial-gradient(closest-side, #000 30%, transparent);
-   mask-image: radial-gradient(closest-side, #000 30%, transparent);
-   opacity: .5;
-   position: absolute;
-   top: 1rem;
-   transition: opacity .4s;
-   width: 26rem;
-   z-index: -1
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitFocused {
+   animation: HyperRankGameBenefitPulse .9s ease-in-out 2;
+   background-color: rgba(255, 185, 20, .15);
+   box-shadow: inset 0 0 0 .15rem #ffb914
```

#### 797. `bundles/bloxd.io/main.css` (Changed code · before: `L13842` → after: `L13691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13691) · [Before (L13842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13842)

```diff
-   .GiftLevelUp .GiftLevelUpRays {
+   .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitFocused {
```

#### 798. `bundles/bloxd.io/main.css` (Changed code · before: `L13847-L13848` → after: `L13696-L13699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13696-L13699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13696-L13699) · [Before (L13847-L13848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13847-L13848)

```diff
- .GiftLevelUp.GiftLevelUpRevealed .GiftLevelUpRays {
-   opacity: 1
+ @keyframes HyperRankGameBenefitPulse {
+   50% {
+     background-color: transparent
+   }
```

#### 799. `bundles/bloxd.io/main.css` (Changed code · before: `L13851-L13852` → after: `L13702-L13704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13702-L13704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13702-L13704) · [Before (L13851-L13852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13851-L13852)

```diff
- .GiftLevelUp.GiftLevelUpMax .GiftLevelUpRays {
-   background: repeating-conic-gradient(rgba(243, 138, 182, .2) 0 8deg, rgba(255, 185, 20, .25) 8deg 16deg, transparent 16deg 30deg)
+ .StorePortrait .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitGroup.HyperRankGameBenefitGroupWide ul,
+ .StorePortrait .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitGroups {
+   grid-template-columns: minmax(0, 1fr)
```

#### 800. `bundles/bloxd.io/main.css` (Changed code · before: `L13855-L13860` → after: `L13707-L13709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13707-L13709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13707-L13709) · [Before (L13855-L13860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13855-L13860)

```diff
- .GiftLevelUp .GiftLevelUpTitleHolder {
-   align-items: center;
-   display: flex;
-   justify-content: center;
-   min-height: 4.4rem;
-   position: relative
+ .StorePortrait .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitGroup+.HyperRankGameBenefitGroup {
+   border-top: .1rem solid hsla(0, 0%, 95%, .1);
+   padding-top: .4rem
```

#### 801. `bundles/bloxd.io/main.css` (Changed code · before: `L13863-L13864` → after: `L13712-L13715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13712-L13715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13712-L13715) · [Before (L13863-L13864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13863-L13864)

```diff
- .GiftLevelUp .GiftLevelUpTitle.GiftLevelUpTitleTick {
-   animation: GiftLevelUpTick .22s cubic-bezier(.34, 1.56, .64, 1)
+ .StorePortrait .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankPerkIcon {
+   font-size: 1.1rem;
+   height: 2.2rem;
+   width: 2.2rem
```

#### 802. `bundles/bloxd.io/main.css` (Changed code · before: `L13867-L13868` → after: `L13718-L13719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13718-L13719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13718-L13719) · [Before (L13867-L13868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13867-L13868)

```diff
- .GiftLevelUp.GiftLevelUpRevealed .GiftLevelUpTitle {
-   animation: GiftLevelUpLand .45s cubic-bezier(.34, 1.56, .64, 1)
+ .StoreCta.StoreSubscribeCta .NewButton .ButtonBody {
+   height: auto
```

#### 803. `bundles/bloxd.io/main.css` (Changed code · before: `L13871` → after: `L13722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13722) · [Before (L13871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13871)

```diff
- .GiftLevelUp .GiftLevelUpHero {
+ .StoreSubscribeLabel {
```

#### 804. `bundles/bloxd.io/main.css` (Changed code · before: `L13874-L13876` → after: `L13725-L13728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13725-L13728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13725-L13728) · [Before (L13874-L13876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13874-L13876)

```diff
-   height: 9rem;
-   justify-content: center;
-   position: relative
+   flex-direction: column;
+   line-height: 1.15;
+   max-width: 100%;
+   min-width: 0
```

#### 805. `bundles/bloxd.io/main.css` (Changed code · before: `L13879-L13883` → after: `L13731-L13735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13731-L13735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13731-L13735) · [Before (L13879-L13883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13879-L13883)

```diff
- .GiftLevelUp .GiftLevelUpHeroArt {
-   animation: GiftLevelUpLand .5s cubic-bezier(.34, 1.56, .64, 1);
-   display: block;
-   font-size: 6.4rem;
-   line-height: 1
+ .StoreSubscribeLabel .StoreCtaLabel {
+   max-width: 100%;
+   overflow: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 806. `bundles/bloxd.io/main.css` (Changed code · before: `L13886-L13891` → after: `L13738-L13741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13738-L13741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13738-L13741) · [Before (L13886-L13891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13886-L13891)

```diff
- .GiftLevelUp .GiftLevelUpHeroArt.GiftLevelUpHeroWrap {
-   border: .3rem solid #ffb914;
-   box-sizing: border-box;
-   font-size: 7.8rem;
-   height: 8.4rem;
-   width: 8.4rem
+ .StoreSubscribeRecurring {
+   color: #cfcfcf;
+   font-size: max(.6em, 11px);
+   font-weight: 400
```

#### 807. `bundles/bloxd.io/main.css` (Changed code · before: `L13894-L13899` → after: `L13744-L13745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13744-L13745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13744-L13745) · [Before (L13894-L13899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13894-L13899)

```diff
- .GiftLevelUp .GiftLevelUpUnlocked {
-   color: #fff;
-   font-size: 1.7rem;
-   font-weight: 800;
-   min-height: 2rem;
-   text-align: center
+ .RestorePurchases {
+   margin-top: 1rem
```

#### 808. `bundles/bloxd.io/main.css` (Changed code · before: `L13902-L13903` → after: `L13748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13748) · [Before (L13902-L13903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13902-L13903)

```diff
- .GiftLevelUp .GiftLevelUpNext {
-   color: #cfcfcf;
+ .RestorePurchases .RestorePurchasesButton {
```

#### 809. `bundles/bloxd.io/main.css` (Changed code · before: `L13905-L13906` → after: `L13750-L13751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13750-L13751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13750-L13751) · [Before (L13905-L13906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13905-L13906)

```diff
-   min-height: 1.8rem;
-   text-align: center
+   width: -moz-fit-content;
+   width: fit-content
```

#### 810. `bundles/bloxd.io/main.css` (Changed code · before: `L13909-L13913` → after: `L13754-L13755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13754-L13755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13754-L13755) · [Before (L13909-L13913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13909-L13913)

```diff
- .GiftLevelUp .GiftLevelUpBurst {
-   left: 50%;
-   pointer-events: none;
-   position: absolute;
-   top: 50%
+ .RestorePurchases .RestorePurchasesNotice {
+   margin-top: .5rem
```

#### 811. `bundles/bloxd.io/main.css` (Changed code · before: `L13916-L13926` → after: `L13758-L13759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13758-L13759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13758-L13759) · [Before (L13916-L13926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13916-L13926)

```diff
- .GiftLevelUp .GiftLevelUpBurst i {
-   --burst-angle: calc(var(--burst-index)*30deg);
-   --burst-distance: 5rem;
-   animation: GiftLevelUpSpark .5s ease-out;
-   background: #fcd373;
-   height: .7rem;
-   left: -.35rem;
-   opacity: 0;
-   position: absolute;
-   top: -.35rem;
-   width: .7rem
+ .RestorePurchases .RestorePurchasesNotice .RestorePurchasesFailed {
+   color: #ff8a80
```

#### 812. `bundles/bloxd.io/main.css` (Changed code · before: `L13929-L13930` → after: `L13762-L13763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13762-L13763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13762-L13763) · [Before (L13929-L13930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13929-L13930)

```diff
- .GiftLevelUp .GiftLevelUpBurst i:nth-child(3n) {
-   background: #f2f2f2
+ .RestorePurchases .RestorePurchasesNotice .RestorePurchasesInfo {
+   color: #85baff
```

#### 813. `bundles/bloxd.io/main.css` (Changed code · before: `L13933-L13934` → after: `L13766-L13767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13766-L13767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13766-L13767) · [Before (L13933-L13934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13933-L13934)

```diff
- .GiftLevelUp .GiftLevelUpBurst i:nth-child(3n+1) {
-   background: #36e785
+ .RestorePurchases .RestorePurchasesNotice .RestorePurchasesLoginBelow {
+   display: block
```

#### 814. `bundles/bloxd.io/main.css` (Changed code · before: `L13937-L13941` → after: `L13770-L13775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13770-L13775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13770-L13775) · [Before (L13937-L13941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13937-L13941)

```diff
- .GiftLevelUp .GiftLevelUpBurst.GiftLevelUpBurstFinal i {
-   --burst-distance: 5.5rem;
-   animation-duration: .8s;
-   height: 1rem;
-   width: 1rem
+ @media(orientation:portrait)and (max-width:600px) {
+   .MiddleScreenPopupBackground .MiddleScreenPopup.AppLegalDocumentPopup {
+     box-sizing: border-box;
+     max-width: none;
+     width: calc(100vw - 2rem)
+   }
```

#### 815. `bundles/bloxd.io/main.css` (Changed code · before: `L13944-L13947` → after: `L13778-L13784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13778-L13784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13778-L13784) · [Before (L13944-L13947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13944-L13947)

```diff
- @media(prefers-reduced-motion:reduce) {
-   .GiftLevelUp .GiftLevelUpBurst {
-     display: none
-   }
+ .MiddleScreenPopupBackground .MiddleScreenPopup.AppLegalDocumentPopup .AppLegalDocument {
+   margin-top: 3rem;
+   max-height: 75vh;
+   max-height: 75dvh;
+   max-width: 60rem;
+   overflow-wrap: break-word;
+   overflow-y: auto
```

#### 816. `bundles/bloxd.io/main.css` (Changed code · before: `L13950-L13954` → after: `L13787-L13788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13787-L13788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13787-L13788) · [Before (L13950-L13954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13950-L13954)

```diff
- .GiftLevelUp .GiftLevelUpRange {
-   color: #fff;
-   font-size: 1.7rem;
-   font-weight: 800;
-   min-height: 2rem
+ .MiddleScreenPopupBackground .MiddleScreenPopup.AppLegalDocumentPopup .AppLegalDocument table {
+   font-size: .8em
```

#### 817. `bundles/bloxd.io/main.css` (Changed code · before: `L13957-L13960` → after: `L13791-L13796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13791-L13796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13791-L13796) · [Before (L13957-L13960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13957-L13960)

```diff
- .GiftLevelUp .GiftLevelUpBar {
-   background: #1a1f2e;
-   height: 1rem;
-   overflow: hidden;
+ .SocialBarContainer {
+   --collapsed-width: 5rem;
+   --docked-width: 19rem;
+   --social-bar-opacity: 0.45;
+   box-sizing: border-box;
+   height: 100%;
```

#### 818. `bundles/bloxd.io/main.css` (Changed code · before: `L13962` → after: `L13798-L13799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13798-L13799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13798-L13799) · [Before (L13962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13962)

```diff
-   width: 80%
+   width: var(--collapsed-width);
+   z-index: 15
```

#### 819. `bundles/bloxd.io/main.css` (Changed code · before: `L13965-L13968` → after: `L13802-L13808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13802-L13808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13802-L13808) · [Before (L13965-L13968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13965-L13968)

```diff
- .GiftLevelUp .GiftLevelUpBar .GiftLevelUpBarFill {
-   animation: GiftLevelUpBar var(--bar-ms) ease-out;
-   background: linear-gradient(90deg, #b6830e, #fcd373);
-   bottom: 0;
+ .SocialBarContainer .SocialBarOuter {
+   height: 100%
+ }
+ 
+ .SocialBarContainer .SocialBarOuter .SocialBar {
+   box-sizing: border-box;
+   height: 100%;
```

#### 820. `bundles/bloxd.io/main.css` (Changed code · before: `L13971-L13972` → after: `L13811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13811) · [Before (L13971-L13972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13971-L13972)

```diff
-   top: 0;
-   width: var(--bar-to)
+   width: var(--collapsed-width)
```

#### 821. `bundles/bloxd.io/main.css` (Changed code · before: `L13975` → after: `L13814-L13815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13814-L13815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13814-L13815) · [Before (L13975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13975)

```diff
- .GiftLevelUp .GiftLevelUpButtons {
+ .SocialBarContainer .SocialBarOuter .SocialBar .CondensedSocialBarInner {
+   cursor: pointer;
```

#### 822. `bundles/bloxd.io/main.css` (Changed code · before: `L13977-L13980` → after: `L13817-L13818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13817-L13818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13817-L13818) · [Before (L13977-L13980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13977-L13980)

```diff
-   font-size: 1.8rem;
-   justify-content: center;
-   margin-top: .4rem;
-   width: 100%
+   justify-content: flex-end;
+   pointer-events: auto
```

#### 823. `bundles/bloxd.io/main.css` (Changed code · before: `L13983-L13984` → after: `L13821-L13822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13821-L13822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13821-L13822) · [Before (L13983-L13984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13983-L13984)

```diff
- .GiftLevelUp .GiftLevelUpButtons>* {
-   min-width: 14rem
+ .SocialBarContainer .SocialBarOuter .SocialBar .CondensedSocialBarInner .SocialBarDividerContainer {
+   background-color: rgba(57, 73, 128, .4)
```

#### 824. `bundles/bloxd.io/main.css` (Changed code · before: `L13987` → after: `L13825-L13831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13825-L13831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13825-L13831) · [Before (L13987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13987)

```diff
- @media(prefers-reduced-motion:reduce) {
+ .SocialBarContainer .SocialBarOuter .SocialBar .CondensedSocialBarInner .SocialBarDividerContainer .SocialBarDivider {
+   background-color: #a4a4a4;
+   height: .2rem;
+   margin-left: 10%;
+   opacity: .4;
+   width: 80%
+ }
```

#### 825. `bundles/bloxd.io/main.css` (Changed code · before: `L13989-L13992` → after: `L13833-L13837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13833-L13837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13833-L13837) · [Before (L13989-L13992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13989-L13992)

```diff
-   .GiftLevelUp .GiftLevelUpHeroArt,
-   .GiftLevelUp .GiftLevelUpTitle {
-     animation: none !important
-   }
+ .SocialBarContainer .SocialBarOuter .SocialBar .CondensedSocialBarInner .CondensedSectionsContainer {
+   align-items: center;
+   display: flex;
+   flex-direction: column;
+   width: var(--collapsed-width)
```

#### 826. `bundles/bloxd.io/main.css` (Changed code · before: `L13995-L13999` → after: `L13840-L13845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13840-L13845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13840-L13845) · [Before (L13995-L13999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L13995-L13999)

```diff
- @keyframes GiftLevelUpTitle {
-   0% {
-     opacity: 0;
-     transform: scale(.6)
-   }
+ .SocialBarContainer .SocialBarOuter .SocialBar .CondensedSocialBarInner .CondensedSectionsContainer .CondensedSections {
+   align-items: stretch;
+   display: flex;
+   flex-direction: column;
+   max-width: var(--collapsed-width)
+ }
```

#### 827. `bundles/bloxd.io/main.css` (Changed code · before: `L14001-L14004` → after: `L13847-L13854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13847-L13854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13847-L13854) · [Before (L14001-L14004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14001-L14004)

```diff
-   to {
-     opacity: 1;
-     transform: scale(1)
-   }
+ .SocialBarContainer .SocialBarOuter .SocialBar .CondensedSocialBarInner .CondensedSectionsContainer .CondensedSections .CondensedSection {
+   align-items: center;
+   box-sizing: border-box;
+   display: flex;
+   flex-direction: row;
+   gap: .3rem;
+   justify-content: center;
+   padding: .2rem .5rem
```

#### 828. `bundles/bloxd.io/main.css` (Changed code · before: `L14007-L14010` → after: `L13857-L13862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13857-L13862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13857-L13862) · [Before (L14007-L14010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14007-L14010)

```diff
- @keyframes GiftLevelUpRays {
-   to {
-     transform: rotate(1turn)
-   }
+ .SocialBarContainer .SocialBarOuter .SocialBar .CondensedSocialBarInner .CondensedSectionsContainer .CondensedSections .CondensedSection .CondensedSectionValue {
+   align-items: flex-end;
+   display: flex;
+   font-size: 1.5rem;
+   font-weight: 700;
+   justify-content: center
```

#### 829. `bundles/bloxd.io/main.css` (Changed code · before: `L14013-L14016` → after: `L13865-L13873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13865-L13873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13865-L13873) · [Before (L14013-L14016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14013-L14016)

```diff
- @keyframes GiftLevelUpTick {
-   0% {
-     transform: scale(.8)
-   }
+ .SocialBarContainer .SocialBarOuter .SocialBar .CondensedSocialBarInner .CondensedSectionsContainer .CondensedSections .CondensedSection .CondensedSectionIcon {
+   align-items: flex-end;
+   display: flex;
+   font-size: 1.2rem;
+   justify-content: flex-start;
+   opacity: .6;
+   padding-top: .3rem;
+   width: 50%
+ }
```

#### 830. `bundles/bloxd.io/main.css` (Changed code · before: `L14018-L14020` → after: `L13875-L13877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13875-L13877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13875-L13877) · [Before (L14018-L14020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14018-L14020)

```diff
-   60% {
-     transform: scale(1.12)
-   }
+ .SocialBarContainer .SocialBarOuter .SocialBar .CondensedSocialBarInner .CondensedSectionsContainer .CondensedSections .CondensedSection:first-of-type {
+   border-radius: 0 0 0 0
+ }
```

#### 831. `bundles/bloxd.io/main.css` (Changed code · before: `L14022-L14024` → after: `L13879-L13881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13879-L13881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13879-L13881) · [Before (L14022-L14024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14022-L14024)

```diff
-   to {
-     transform: scale(1)
-   }
+ .SocialBarContainer .SocialBarOuter .SocialBar .CondensedSocialBarInner .CondensedSectionsContainer .CondensedSections .CondensedSection:last-of-type {
+   border-radius: 0 0 0 0;
+   padding-bottom: .5rem
```

#### 832. `bundles/bloxd.io/main.css` (Changed code · before: `L14027-L14030` → after: `L13884-L13886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13884-L13886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13884-L13886) · [Before (L14027-L14030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14027-L14030)

```diff
- @keyframes GiftLevelUpLand {
-   0% {
-     transform: scale(1)
-   }
+ .SocialBarContainer .SocialBarOuter .SocialBar .CondensedSocialBarInner .CondensedSectionsContainer .CondensedSections .CondensedSection.CondensedSectionParty {
+   background-color: rgba(155, 57, 213, var(--social-bar-opacity))
+ }
```

#### 833. `bundles/bloxd.io/main.css` (Changed code · before: `L14032-L14038` → after: `L13888-L13890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13888-L13890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13888-L13890) · [Before (L14032-L14038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14032-L14038)

```diff
-   35% {
-     transform: scale(1.25) rotate(-4deg)
-   }
- 
-   to {
-     transform: scale(1) rotate(0)
-   }
+ .SocialBarContainer .SocialBarOuter .SocialBar .CondensedSocialBarInner .CondensedSectionsContainer .CondensedSections .CondensedSection.CondensedSectionFriendRequests,
+ .SocialBarContainer .SocialBarOuter .SocialBar .CondensedSocialBarInner .CondensedSectionsContainer .CondensedSections .CondensedSection.CondensedSectionOnlineFriends {
+   background-color: rgba(57, 73, 128, .4)
```

#### 834. `bundles/bloxd.io/main.css` (Changed code · before: `L14041-L14050` → after: `L13893-L13894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13893-L13894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13893-L13894) · [Before (L14041-L14050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14041-L14050)

```diff
- @keyframes GiftLevelUpSpark {
-   0% {
-     opacity: 1;
-     transform: rotate(var(--burst-angle)) translateY(-3rem) scale(1)
-   }
- 
-   to {
-     opacity: 0;
-     transform: rotate(var(--burst-angle)) translateY(calc(var(--burst-distance, 6.5rem)*-1)) scale(.4)
-   }
+ .SocialBarContainer.Docked {
+   width: calc(var(--docked-width) + var(--notchLeft))
```

#### 835. `bundles/bloxd.io/main.css` (Changed code · before: `L14053-L14060` → after: `L13897-L13899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13897-L13899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13897-L13899) · [Before (L14053-L14060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14053-L14060)

```diff
- @keyframes GiftLevelUpBar {
-   0% {
-     width: var(--bar-from)
-   }
- 
-   to {
-     width: var(--bar-to)
-   }
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar {
+   position: relative;
+   width: 100%
```

#### 836. `bundles/bloxd.io/main.css` (Changed code · before: `L14063` → after: `L13902-L13905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13902-L13905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13902-L13905) · [Before (L14063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14063)

```diff
- .PackPerkChips {
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner {
+   background-color: #22283b;
+   border-radius: 0;
+   box-sizing: border-box;
```

#### 837. `bundles/bloxd.io/main.css` (Changed code · before: `L14065-L14084` → after: `L13907-L13916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13907-L13916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13907-L13916) · [Before (L14065-L14084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14065-L14084)

```diff
-   flex-wrap: wrap;
-   gap: .5rem;
-   justify-content: center
- }
- 
- .PackPerkChips .PackPerkChip {
-   align-items: center;
-   background-color: #394980;
-   border: .2rem solid #0f0f0f;
-   color: #f2f2f2;
-   display: inline-flex;
-   font-size: 1.3rem;
-   font-weight: 800;
-   gap: .4rem;
-   padding: .3rem .7rem;
-   white-space: nowrap
- ... (4 more removed lines; see GitHub link above)
+   flex-direction: column;
+   height: 100%;
+   overflow-x: hidden;
+   overflow-y: auto;
+   padding-left: var(--notchLeft);
+   pointer-events: auto;
+   position: relative;
+   scrollbar-color: #3c4b68 #22283b;
+   scrollbar-width: thin;
+   z-index: 2
```

#### 838. `bundles/bloxd.io/main.css` (Changed code · before: `L14087-L14089` → after: `L13919-L13921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13919-L13921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13919-L13921) · [Before (L14087-L14089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14087-L14089)

```diff
- .PackPerkChips.PackPerkChips-uncommon .PackPerkChipTop {
-   background-color: rgba(54, 231, 133, .15);
-   border-color: #36e785
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner::-webkit-scrollbar {
+   height: 6px;
+   width: 6px
```

#### 839. `bundles/bloxd.io/main.css` (Changed code · before: `L14092-L14094` → after: `L13924-L13925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13924-L13925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13924-L13925) · [Before (L14092-L14094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14092-L14094)

```diff
- .PackPerkChips.PackPerkChips-rare .PackPerkChipTop {
-   background-color: rgba(133, 186, 255, .15);
-   border-color: #85baff
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner::-webkit-scrollbar-track {
+   background-color: #22283b
```

#### 840. `bundles/bloxd.io/main.css` (Changed code · before: `L14097-L14099` → after: `L13928-L13930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13928-L13930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13928-L13930) · [Before (L14097-L14099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14097-L14099)

```diff
- .PackPerkChips.PackPerkChips-epic .PackPerkChipTop {
-   background-color: rgba(212, 156, 249, .15);
-   border-color: #d49cf9
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner::-webkit-scrollbar-thumb {
+   background-color: #3c4b68;
+   border-radius: 0
```

#### 841. `bundles/bloxd.io/main.css` (Changed code · before: `L14102-L14104` → after: `L13933-L13936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13933-L13936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13933-L13936) · [Before (L14102-L14104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14102-L14104)

```diff
- .PackPerkChips.PackPerkChips-legendary .PackPerkChipTop {
-   background-color: hsla(42, 96%, 72%, .15);
-   border-color: #fcd373
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .PartyInformationMembers .ProfilePreview,
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .PlayerRows .ProfilePreview,
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriendsPlaceholderRow {
+   background-color: rgba(57, 73, 128, .4)
```

#### 842. `bundles/bloxd.io/main.css` (Changed code · before: `L14107-L14109` → after: `L13939-L13943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13939-L13943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13939-L13943) · [Before (L14107-L14109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14107-L14109)

```diff
- .PackPerkChips.PackPerkChips-mythic .PackPerkChipTop {
-   background-color: rgba(243, 138, 182, .15);
-   border-color: #f38ab6
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends,
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPeople,
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarSection {
+   box-sizing: border-box;
+   width: 100%
```

#### 843. `bundles/bloxd.io/main.css` (Changed code · before: `L14112-L14114` → after: `L13946-L13952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13946-L13952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13946-L13952) · [Before (L14112-L14114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14112-L14114)

```diff
- .PackPerkChips.PackPerkChips-ultra .PackPerkChipTop {
-   background-color: hsla(5, 100%, 75%, .15);
-   border-color: #ff8a80
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends+.SocialBarPeople,
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends+.SocialBarSection,
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPeople+.SocialBarPeople,
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPeople+.SocialBarSection,
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarSection+.SocialBarPeople,
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarSection+.SocialBarSection {
+   border-top: .1rem solid hsla(0, 0%, 95%, .1)
```

#### 844. `bundles/bloxd.io/main.css` (Changed code · before: `L14117-L14121` → after: `L13955-L13961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13955-L13961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13955-L13961) · [Before (L14117-L14121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14117-L14121)

```diff
- .PackPerkChips.CosmeticShopDetailPerks {
-   background-color: rgba(57, 73, 128, .4);
-   flex-shrink: 0;
-   padding: .5rem 1rem;
-   position: relative
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends+.SocialBarPeople>.SocialBarSection:first-child,
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends+.SocialBarSection,
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPeople+.SocialBarPeople>.SocialBarSection:first-child,
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPeople+.SocialBarSection,
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarSection+.SocialBarPeople>.SocialBarSection:first-child,
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarSection+.SocialBarSection {
+   padding-top: .9rem
```

#### 845. `bundles/bloxd.io/main.css` (Changed code · before: `L14124-L14133` → after: `L13964-L13972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13964-L13972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13964-L13972) · [Before (L14124-L14133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14124-L14133)

```diff
- @media(orientation:landscape)and (max-height:500px) {
-   .PackPerkChips.CosmeticShopDetailPerks {
-     gap: .3rem;
-     padding: .3rem 1rem
-   }
- 
-   .PackPerkChips.CosmeticShopDetailPerks .PackPerkChip {
-     font-size: 1.1rem;
-     padding: .1rem .5rem
-   }
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPeople {
+   display: flex;
+   flex: 1 1;
+   flex-direction: column;
+   min-height: 13.1rem;
+   overflow-x: hidden;
+   overflow-y: auto;
+   scrollbar-color: #3c4b68 #22283b;
+   scrollbar-width: thin
```

#### 846. `bundles/bloxd.io/main.css` (Changed code · before: `L14136-L14153` → after: `L13975-L13977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13975-L13977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13975-L13977) · [Before (L14136-L14153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14136-L14153)

```diff
- .PackAnimatedBadge {
-   align-items: center;
-   background-color: #b6830e;
-   border: .15rem solid #0f0f0f;
-   color: #fff;
-   display: inline-flex;
-   font-size: 1rem;
-   font-weight: 900;
-   gap: .3rem;
-   line-height: 1;
-   padding: .2rem .4rem;
-   pointer-events: none;
-   position: absolute;
-   right: .4rem;
-   text-shadow: -1px -1px 0 #0f0f0f, -1px 0 0 #0f0f0f, -1px 1px 0 #0f0f0f, 0 -1px 0 #0f0f0f, 0 0 0 #0f0f0f, 0 1px 0 #0f0f0f, 1px -1px 0 #0f0f0f, 1px 0 0 #0f0f0f, 1px 1px 0 #0f0f0f;
-   text-transform: uppercase;
- ... (2 more removed lines; see GitHub link above)
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPeople::-webkit-scrollbar {
+   height: 6px;
+   width: 6px
```

#### 847. `bundles/bloxd.io/main.css` (Changed code · before: `L14156-L14158` → after: `L13980-L13981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13980-L13981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13980-L13981) · [Before (L14156-L14158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14156-L14158)

```diff
- .PackAnimatedBadge .svg-inline--fa,
- .PackAnimatedBadge.svg-inline--fa {
-   paint-order: stroke fill
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPeople::-webkit-scrollbar-track {
+   background-color: #22283b
```

#### 848. `bundles/bloxd.io/main.css` (Changed code · before: `L14161-L14166` → after: `L13984-L13986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13984-L13986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13984-L13986) · [Before (L14161-L14166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14161-L14166)

```diff
- .PackAnimatedBadge .svg-inline--fa path:only-of-type,
- .PackAnimatedBadge.svg-inline--fa path:only-of-type {
-   stroke: #0f0f0f;
-   vector-effect: non-scaling-stroke;
-   stroke-width: 2px;
-   stroke-linejoin: round
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPeople::-webkit-scrollbar-thumb {
+   background-color: #3c4b68;
+   border-radius: 0
```

#### 849. `bundles/bloxd.io/main.css` (Changed code · before: `L14169-L14170` → after: `L13989-L13991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13989-L13991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13989-L13991) · [Before (L14169-L14170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14169-L14170)

```diff
- .PackAnimatedBadge.PackAnimatedBadgeBesideRibbon {
-   right: 4.8rem
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarSection {
+   flex: 0 0 auto;
+   padding-bottom: .9rem
```

#### 850. `bundles/bloxd.io/main.css` (Changed code · before: `L14173-L14179` → after: `L13994-L13995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13994-L13995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13994-L13995) · [Before (L14173-L14179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14173-L14179)

```diff
- .PackAnimatedBadge.PackAnimatedBadgeIcon {
-   box-sizing: border-box;
-   font-size: 1.3rem;
-   height: 2.4rem;
-   justify-content: center;
-   padding: 0;
-   width: 2.4rem
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarSection.SocialBarFooter {
+   margin-top: auto
```

#### 851. `bundles/bloxd.io/main.css` (Changed code · before: `L14182-L14185` → after: `L13998-L14000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R13998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L13998-L14000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L13998-L14000) · [Before (L14182-L14185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14182-L14185)

```diff
- @media(hover:hover) {
-   .PackAnimatedBadge.PackAnimatedBadgeIcon {
-     pointer-events: auto
-   }
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarSection.SocialBarSameNetwork {
+   background-color: rgba(29, 208, 109, .1);
+   border-left: .2rem solid #1dd06d
```

#### 852. `bundles/bloxd.io/main.css` (Changed code · before: `L14188-L14189` → after: `L14003-L14004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14003-L14004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14003-L14004) · [Before (L14188-L14189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14188-L14189)

```diff
- .PackAnimatedBadge.PackAnimatedBadgeBelowOwned {
-   top: 3.2rem
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarSection.SocialBarSameNetwork .SocialSectionTitle {
+   color: #36e785
```

#### 853. `bundles/bloxd.io/main.css` (Changed code · before: `L14192-L14194` → after: `L14007-L14008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14007-L14008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14007-L14008) · [Before (L14192-L14194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14192-L14194)

```diff
- .CharCustomProfileEffect {
-   align-items: center;
-   display: flex
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarSection.SocialBarSameNetwork .SocialSectionTitleLabel .svg-inline--fa {
+   margin-right: .3rem
```

#### 854. `bundles/bloxd.io/main.css` (Changed code · before: `L14197-L14199` → after: `L14011-L14013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14011-L14013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14011-L14013) · [Before (L14197-L14199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14197-L14199)

```diff
- .CharCustomProfileEffect .ProfilePreview {
-   height: 100%;
-   width: 100%
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarSection.SocialBarRecentPlayers .PlayerRows {
+   box-sizing: border-box;
+   padding: 0 .5rem
```

#### 855. `bundles/bloxd.io/main.css` (Changed code · before: `L14202-L14203` → after: `L14016-L14021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14016-L14021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14016-L14021) · [Before (L14202-L14203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14202-L14203)

```diff
- .CharCustomProfileEffect .ProfilePreview .ProfilePreviewBackground {
-   opacity: 1
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .TitleContainer {
+   align-items: flex-start;
+   box-sizing: border-box;
+   flex: 0 0 auto;
+   font-size: 2.6rem;
+   padding: calc(1rem + var(--notchTop)) .5rem .3rem .5rem
```

#### 856. `bundles/bloxd.io/main.css` (Changed code · before: `L14206-L14214` → after: `L14024-L14028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14024-L14028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14024-L14028) · [Before (L14206-L14214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14206-L14214)

```diff
- .StoreTierLabel {
-   color: #cfcfcf;
-   font-size: 1.1rem;
-   font-weight: 900;
-   letter-spacing: .06em;
-   line-height: 1;
-   text-shadow: -1px -1px 0 #22283b, -1px 0 0 #22283b, -1px 1px 0 #22283b, 0 -1px 0 #22283b, 0 0 0 #22283b, 0 1px 0 #22283b, 1px -1px 0 #22283b, 1px 0 0 #22283b, 1px 1px 0 #22283b;
-   text-transform: uppercase;
-   white-space: nowrap
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarIdentityTop {
+   align-items: flex-start;
+   display: flex;
+   gap: .5rem;
+   justify-content: space-between
```

#### 857. `bundles/bloxd.io/main.css` (Changed code · before: `L14217-L14219` → after: `L14031-L14034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14031-L14034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14031-L14034) · [Before (L14217-L14219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14217-L14219)

```diff
- .StoreTierLabel .svg-inline--fa,
- .StoreTierLabel.svg-inline--fa {
-   paint-order: stroke fill
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarIdentityTop .TitleContainer {
+   flex: 0 1 auto;
+   min-width: 0;
+   padding-right: .4rem
```

#### 858. `bundles/bloxd.io/main.css` (Changed code · before: `L14222-L14227` → after: `L14037-L14038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14037-L14038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14037-L14038) · [Before (L14222-L14227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14222-L14227)

```diff
- .StoreTierLabel .svg-inline--fa path:only-of-type,
- .StoreTierLabel.svg-inline--fa path:only-of-type {
-   stroke: #22283b;
-   vector-effect: non-scaling-stroke;
-   stroke-width: 2px;
-   stroke-linejoin: round
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarIdentityTop .NotificationBellContainer {
+   padding: calc(1.3rem + var(--notchTop)) .5rem 0 0
```

#### 859. `bundles/bloxd.io/main.css` (Changed code · before: `L14230-L14231` → after: `L14041-L14042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14041-L14042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14041-L14042) · [Before (L14230-L14231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14230-L14231)

```diff
- .StoreTierLabel.StoreTierLabelUncommon {
-   color: #36e785
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialSectionTitle {
+   padding: 0 .5rem .4rem
```

#### 860. `bundles/bloxd.io/main.css` (Changed code · before: `L14234-L14235` → after: `L14045-L14046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14045-L14046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14045-L14046) · [Before (L14234-L14235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14234-L14235)

```diff
- .StoreTierLabel.StoreTierLabelRare {
-   color: #85baff
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .OwnProfilePreview {
+   flex: 0 0 auto
```

#### 861. `bundles/bloxd.io/main.css` (Changed code · before: `L14238-L14239` → after: `L14049-L14050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14049-L14050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14049-L14050) · [Before (L14238-L14239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14238-L14239)

```diff
- .StoreTierLabel.StoreTierLabelEpic {
-   color: #d49cf9
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .OwnProfilePreview:has(+.SocialBarWallet) {
+   padding-bottom: 0
```

#### 862. `bundles/bloxd.io/main.css` (Changed code · before: `L14242-L14256` → after: `L14053-L14071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14053-L14071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14053-L14071) · [Before (L14242-L14256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14242-L14256)

```diff
- .StoreTierLabel.StoreTierLabelLegendary {
-   color: #fcd373
- }
- 
- .StoreTierLabel.StoreTierLabelMythic {
-   color: #f38ab6
- }
- 
- .StoreTierLabel.StoreTierLabelUltra {
-   -webkit-text-fill-color: transparent;
-   background: linear-gradient(90deg, #ff6b9d, #ffa64d, gold, #7dd87d, #6bb5ff, #c084fc, #ff6b9d);
-   background-clip: text;
-   -webkit-background-clip: text;
-   filter: drop-shadow(0 0 .1rem #22283b);
-   text-shadow: none
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarWallet {
+   background: none;
+   background-color: rgba(57, 73, 128, .4);
+   border: none;
+   border-radius: 0;
+   box-sizing: content-box;
+   box-sizing: border-box;
+   color: inherit;
+   cursor: pointer;
+   display: flex;
+   font: inherit;
+   letter-spacing: inherit;
+   line-height: inherit;
+   margin: 0 .5rem .8rem;
+   padding: 0 .8rem;
+   text-align: inherit;
+ ... (3 more added lines; see GitHub link above)
```

#### 863. `bundles/bloxd.io/main.css` (Changed code · before: `L14259-L14262` → after: `L14074-L14077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14074-L14077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14074-L14077) · [Before (L14259-L14262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14259-L14262)

```diff
- .CharCustomPart {
-   background-position: 50%;
-   background-repeat: no-repeat;
-   background-size: contain
+ @media(hover:hover) {
+   .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarWallet:hover {
+     background-color: rgba(57, 73, 128, .6)
+   }
```

#### 864. `bundles/bloxd.io/main.css` (Changed code · before: `L14265-L14268` → after: `L14080-L14081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14080-L14081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14080-L14081) · [Before (L14265-L14268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14265-L14268)

```diff
- .CharCustomPart.CharCustomPartWithPlaceholder {
-   align-items: center;
-   display: flex;
-   justify-content: center
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarWallet.pad-focused {
+   background-color: rgba(57, 73, 128, .6)
```

#### 865. `bundles/bloxd.io/main.css` (Changed code · before: `L14271-L14274` → after: `L14084-L14087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14084-L14087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14084-L14087) · [Before (L14271-L14274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14271-L14274)

```diff
- .CharCustomPart.CharCustomPartWithPlaceholder .CharCustomPartPlaceholder {
-   color: #cfcfcf;
-   height: 50%;
-   width: 50%
+ @media(hover:none) {
+   .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarWallet:active {
+     background-color: rgba(57, 73, 128, .6)
+   }
```

#### 866. `bundles/bloxd.io/main.css` (Changed code · before: `L14277-L14279` → after: `L14090-L14092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14090-L14092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14090-L14092) · [Before (L14277-L14279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14277-L14279)

```diff
- .SuperRankPerksTable {
-   border-spacing: 0;
-   width: 100%
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarWallet[data-pressing] {
+   background-color: #3c4b68;
+   transition: none
```

#### 867. `bundles/bloxd.io/main.css` (Changed code · before: `L14282-L14284` → after: `L14095-L14097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14095-L14097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14095-L14097) · [Before (L14282-L14284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14282-L14284)

```diff
- .SuperRankPerksTable tr th {
-   min-width: 18em;
-   text-align: left
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarWallet .StoreWallet {
+   flex: 1 1;
+   justify-content: space-between
```

#### 868. `bundles/bloxd.io/main.css` (Changed code · before: `L14287-L14290` → after: `L14100-L14101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14100-L14101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14100-L14101) · [Before (L14287-L14290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14287-L14290)

```diff
- .SuperRankPerksTable tr th .TableTitle {
-   align-items: flex-end;
-   display: flex;
-   height: 4.5em
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarIdentity {
+   padding-bottom: 0
```

#### 869. `bundles/bloxd.io/main.css` (Changed code · before: `L14293-L14296` → after: `L14104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14104) · [Before (L14293-L14296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14293-L14296)

```diff
- .SuperRankPerksTable tr th .TableTitle .FreeTableTitle {
-   align-items: center;
-   background-color: hsla(0, 0%, 51%, .6);
-   border-radius: 0 0 0 0;
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPartySection {
```

#### 870. `bundles/bloxd.io/main.css` (Changed code · before: `L14298-L14299` → after: `L14106-L14107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14106-L14107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14106-L14107) · [Before (L14298-L14299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14298-L14299)

```diff
-   height: 80%;
-   padding: 0 1em;
+   flex: 0 0 auto;
+   flex-direction: column;
```

#### 871. `bundles/bloxd.io/main.css` (Changed code · before: `L14303-L14315` → after: `L14111-L14112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14111-L14112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14111-L14112) · [Before (L14303-L14315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14303-L14315)

```diff
- .SuperRankPerksTable tr th .TableTitle .TableTitleText {
-   font-size: 1.7em
- }
- 
- .SuperRankPerksTable tr th .TableTitle .SuperRankTableTitle {
-   align-items: flex-end;
-   background: linear-gradient(140deg, #ffb914 40%, #fcd373);
-   border-radius: 0 0 0 0;
-   display: flex;
-   font-weight: 800;
-   height: 100%;
-   padding: 0 1em;
-   width: 100%
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPartySection .PartyBar {
+   padding: 0 .5rem
```

#### 872. `bundles/bloxd.io/main.css` (Changed code · before: `L14318-L14321` → after: `L14115-L14117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14115-L14117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14115-L14117) · [Before (L14318-L14321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14318-L14321)

```diff
- .SuperRankPerksTable tr th .TableTitle .SuperRankTableTitle .SuperRankTableTitleInner {
-   align-items: center;
-   display: flex;
-   height: 80%
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPartySection:has(.PartyInformation) {
+   background-color: rgba(155, 57, 213, .1);
+   border-left: .2rem solid #9b39d5
```

#### 873. `bundles/bloxd.io/main.css` (Changed code · before: `L14324-L14325` → after: `L14120-L14121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14120-L14121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14120-L14121) · [Before (L14324-L14325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14324-L14325)

```diff
- .SuperRankPerksTable tr th:first-child {
-   width: 40%
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPartySection:has(.PartyInformation) .SocialSectionTitle {
+   color: #d49cf9
```

#### 874. `bundles/bloxd.io/main.css` (Changed code · before: `L14328-L14329` → after: `L14124-L14125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14124-L14125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14124-L14125) · [Before (L14328-L14329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14328-L14329)

```diff
- .SuperRankPerksTable tr th:nth-child(2) {
-   width: 60%
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarPartySection:has(.PartyInformation) .PartyInformationMembers {
+   max-height: none
```

#### 875. `bundles/bloxd.io/main.css` (Changed code · before: `L14332` → after: `L14128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14128) · [Before (L14332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14332)

```diff
- .SuperRankPerksTable tr td .PerkContainer {
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarBody {
```

#### 876. `bundles/bloxd.io/main.css` (Changed code · before: `L14335` → after: `L14132-L14133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14132-L14133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14132-L14133) · [Before (L14335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14335)

```diff
-   height: 100%;
+   flex: 0 0 auto;
+   flex-direction: column;
```

#### 877. `bundles/bloxd.io/main.css` (Changed code · before: `L14339-L14342` → after: `L14137-L14141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14137-L14141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14137-L14141) · [Before (L14339-L14342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14339-L14342)

```diff
- .SuperRankPerksTable tr td .PerkContainer .Perk {
-   background-color: hsla(0, 0%, 100%, .5);
-   height: 100%;
-   padding: .4em 1em;
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarBody .SocialBarHiddenLocationWarningContainer {
+   align-items: center;
+   display: flex;
+   justify-content: center;
+   padding-bottom: .5rem;
```

#### 878. `bundles/bloxd.io/main.css` (Changed code · before: `L14346-L14348` → after: `L14145-L14151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14145-L14151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14145-L14151) · [Before (L14346-L14348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14346-L14348)

```diff
- .SuperRankPerksTable tr td .PerkContainer .Perk:not(.Enabled) {
-   background-color: hsla(0, 0%, 81%, .4);
-   opacity: .5
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarBody .SocialBarHiddenLocationWarningContainer .SocialBarHiddenLocationWarning {
+   align-items: stretch;
+   background-color: rgba(255, 185, 20, .4);
+   border-radius: 0;
+   display: flex;
+   justify-content: center;
+   max-width: 100%
```

#### 879. `bundles/bloxd.io/main.css` (Changed code · before: `L14351` → after: `L14154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14154) · [Before (L14351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14351)

```diff
- .SuperRankPerksTable tr td .PerkContainer .Perk .PerkInner {
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarBody .SocialBarHiddenLocationWarningContainer .SocialBarHiddenLocationWarning .SocialBarHiddenLocationWarningIcon {
```

#### 880. `bundles/bloxd.io/main.css` (Changed code · before: `L14354-L14355` → after: `L14159-L14160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14159-L14160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14159-L14160) · [Before (L14354-L14355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14354-L14355)

```diff
-   gap: .6em;
-   width: 100%
+   justify-content: center;
+   padding: .5rem 1rem
```

#### 881. `bundles/bloxd.io/main.css` (Changed code · before: `L14358-L14360` → after: `L14163-L14165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14163-L14165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14163-L14165) · [Before (L14358-L14360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14358-L14360)

```diff
- .SuperRankPerksTable tr td .PerkContainer .Perk .PerkInner .fa-x {
-   font-size: 1.2em;
-   padding-top: .3em
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarBody .SocialBarHiddenLocationWarningContainer .SocialBarHiddenLocationWarning .SocialBarHiddenLocationWarningText {
+   min-width: 0;
+   padding: .3rem .5rem
```

#### 882. `bundles/bloxd.io/main.css` (Changed code · before: `L14363-L14366` → after: `L14168-L14174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14168-L14174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14168-L14174) · [Before (L14363-L14366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14363-L14366)

```diff
- .SuperRankPerksTable tr td .PerkContainer .Perk .PerkInner .fa-check {
-   color: #1dd06d;
-   font-size: 1.4em;
-   padding-top: .2em
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarBody .SocialBarLoadingContainer {
+   align-items: center;
+   display: flex;
+   font-size: 2rem;
+   justify-content: center;
+   padding: 1rem 0;
+   width: 100%
```

#### 883. `bundles/bloxd.io/main.css` (Changed code · before: `L14369-L14370` → after: `L14177-L14180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14177-L14180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14177-L14180) · [Before (L14369-L14370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14369-L14370)

```diff
- .SuperRankPerksTable tr td .PerkContainer .Perk .PerkInner .PerkText {
-   font-size: 1.4em
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarBody .SocialBarEmpty {
+   font-size: 1.1rem;
+   opacity: .5;
+   padding: .3rem .5rem
```

#### 884. `bundles/bloxd.io/main.css` (Changed code · before: `L14373-L14374` → after: `L14183-L14187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14183-L14187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14183-L14187) · [Before (L14373-L14374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14373-L14374)

```diff
- .SuperRankPerksTable tr td .PerkContainer .Perk .PerkInner .PerkRainbowText {
-   text-shadow: -2px -2px 0 #303a59, -2px -1px 0 #303a59, -2px 0 0 #303a59, -2px 1px 0 #303a59, -2px 2px 0 #303a59, -1px -2px 0 #303a59, -1px -1px 0 #303a59, -1px 0 0 #303a59, -1px 1px 0 #303a59, -1px 2px 0 #303a59, 0 -2px 0 #303a59, 0 -1px 0 #303a59, 0 0 0 #303a59, 0 1px 0 #303a5 … [truncated]
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarBody .SocialBarNetworkPlayers {
+   box-sizing: border-box;
+   flex: 0 0 auto;
+   padding: 0 .5rem;
+   width: 100%
```

#### 885. `bundles/bloxd.io/main.css` (Changed code · before: `L14377-L14379` → after: `L14190-L14191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14190-L14191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14190-L14191) · [Before (L14377-L14379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14377-L14379)

```diff
- .SuperRankPerksTable tr td .PerkContainer .Perk .PerkInner .PerkRainbowText .svg-inline--fa,
- .SuperRankPerksTable tr td .PerkContainer .Perk .PerkInner .PerkRainbowText.svg-inline--fa {
-   paint-order: stroke fill
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriendsHeader {
+   padding-bottom: 0
```

#### 886. `bundles/bloxd.io/main.css` (Changed code · before: `L14382-L14387` → after: `L14194-L14195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14194-L14195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14194-L14195) · [Before (L14382-L14387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14382-L14387)

```diff
- .SuperRankPerksTable tr td .PerkContainer .Perk .PerkInner .PerkRainbowText .svg-inline--fa path:only-of-type,
- .SuperRankPerksTable tr td .PerkContainer .Perk .PerkInner .PerkRainbowText.svg-inline--fa path:only-of-type {
-   stroke: #303a59;
-   vector-effect: non-scaling-stroke;
-   stroke-width: 4px;
-   stroke-linejoin: round
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriendsHeader.SocialBarFriendsHeaderAlone {
+   padding-bottom: .9rem
```

#### 887. `bundles/bloxd.io/main.css` (Changed code · before: `L14390-L14391` → after: `L14198-L14201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14198-L14201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14198-L14201) · [Before (L14390-L14391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14390-L14391)

```diff
- .SuperRankPerksTable tr:last-of-type .PerkContainer {
-   height: 4.5em
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends {
+   flex: 0 0 auto;
+   overflow: hidden;
+   padding: .5rem
```

#### 888. `bundles/bloxd.io/main.css` (Changed code · before: `L14394-L14395` → after: `L14204-L14209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14204-L14209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14204-L14209) · [Before (L14394-L14395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14394-L14395)

```diff
- .SuperRankPerksTable tr:last-of-type .PerkContainer .Perk {
-   align-items: flex-start
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends .SocialBarFriendsEmptyButton {
+   align-items: center;
+   display: flex;
+   font-size: 1rem;
+   gap: .4rem;
+   padding: .4rem 1rem
```

#### 889. `bundles/bloxd.io/main.css` (Changed code · before: `L14398-L14400` → after: `L14212-L14214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14212-L14214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14212-L14214) · [Before (L14398-L14400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14398-L14400)

```diff
- .SuperRankPerksTable tr:last-of-type .PerkContainer .Perk.FreePerk {
-   border-radius: 0 0 0 0;
-   height: 75%
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends.SocialBarFriendsAddOnly {
+   display: flex;
+   justify-content: center
```

#### 890. `bundles/bloxd.io/main.css` (Changed code · before: `L14403-L14405` → after: `L14217-L14221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14217-L14221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14217-L14221) · [Before (L14403-L14405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14403-L14405)

```diff
- .SuperRankPerksTable tr:last-of-type .PerkContainer .Perk.SuperRankPerk {
-   border-radius: 0 0 0 0;
-   height: 100%
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends.SocialBarFriendsAddOnly .SocialBarFriendsAddButtons {
+   align-items: stretch;
+   display: flex;
+   flex-direction: column;
+   gap: .6rem
```

#### 891. `bundles/bloxd.io/main.css` (Changed code · before: `L14408-L14409` → after: `L14224-L14226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14224-L14226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14224-L14226) · [Before (L14408-L14409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14408-L14409)

```diff
- .SuperRankPerksTable.SuperRankPerksTableHyper {
-   height: 1px
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends.SocialBarFriendsEmpty {
+   align-content: start;
+   display: grid
```

#### 892. `bundles/bloxd.io/main.css` (Changed code · before: `L14412-L14414` → after: `L14229-L14231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14229-L14231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14229-L14231) · [Before (L14412-L14414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14412-L14414)

```diff
- .SuperRankPerksTable.SuperRankPerksTableHyper tr,
- .SuperRankPerksTable.SuperRankPerksTableHyper tr td {
-   height: 100%
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends.SocialBarFriendsEmpty .SocialBarFriendsEmptyMessage,
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends.SocialBarFriendsEmpty .SocialBarFriendsPlaceholderRows {
+   grid-area: 1/1
```

#### 893. `bundles/bloxd.io/main.css` (Changed code · before: `L14417` → after: `L14234-L14242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14234-L14242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14234-L14242) · [Before (L14417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14417)

```diff
- .SuperRankPerksTable.SuperRankPerksTableHyper tr td .PerkContainer .Perk {
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends.SocialBarFriendsEmpty .SocialBarFriendsPlaceholderRows {
+   display: flex;
+   flex-direction: column;
+   gap: .5rem;
+   -webkit-mask-image: linear-gradient(180deg, rgba(0, 0, 0, .6), transparent);
+   mask-image: linear-gradient(180deg, rgba(0, 0, 0, .6), transparent)
+ }
+ 
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends.SocialBarFriendsEmpty .SocialBarFriendsPlaceholderRows .SocialBarFriendsPlaceholderRow {
```

#### 894. `bundles/bloxd.io/main.css` (Changed code · before: `L14420` → after: `L14246-L14249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14246-L14249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14246-L14249) · [Before (L14420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14420)

```diff
-   display: flex
+   display: flex;
+   gap: .6rem;
+   height: 2.7rem;
+   padding: 0 .5rem
```

#### 895. `bundles/bloxd.io/main.css` (Changed code · before: `L14423-L14425` → after: `L14252-L14256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14252-L14256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14252-L14256) · [Before (L14423-L14425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14423-L14425)

```diff
- .SuperRankPerksTable.SuperRankPerksTableHyper tr:last-of-type .PerkContainer,
- .SuperRankPerksTable.SuperRankPerksTableHyper tr:last-of-type .PerkContainer .Perk.FreePerk {
-   height: 100%
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends.SocialBarFriendsEmpty .SocialBarFriendsPlaceholderRows .SocialBarFriendsPlaceholderRow .SocialBarFriendsPlaceholderAvatar {
+   background-color: hsla(0, 0%, 95%, .12);
+   flex: 0 0 auto;
+   height: 1.8rem;
+   width: 1.8rem
```

#### 896. `bundles/bloxd.io/main.css` (Changed code · before: `L14428-L14429` → after: `L14259-L14263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14259-L14263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14259-L14263) · [Before (L14428-L14429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14428-L14429)

```diff
- .SdkPrivacyLinks {
-   display: contents
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends.SocialBarFriendsEmpty .SocialBarFriendsPlaceholderRows .SocialBarFriendsPlaceholderRow .SocialBarFriendsPlaceholderLines {
+   display: flex;
+   flex: 1 1 auto;
+   flex-direction: column;
+   gap: .35rem
```

#### 897. `bundles/bloxd.io/main.css` (Changed code · before: `L14432-L14452` → after: `L14266-L14269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14266-L14269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14266-L14269) · [Before (L14432-L14452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14432-L14452)

```diff
- .SdkPrivacyLinks>:empty {
-   display: none
- }
- 
- .SdkPrivacyLinks button {
-   background: none;
-   border: none;
-   color: inherit;
-   cursor: pointer;
-   font: inherit;
-   padding: 0
- }
- 
- @media(hover:hover) {
-   .SdkPrivacyLinks button:hover {
-     text-decoration: underline
- ... (5 more removed lines; see GitHub link above)
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends.SocialBarFriendsEmpty .SocialBarFriendsPlaceholderRows .SocialBarFriendsPlaceholderRow .SocialBarFriendsPlaceholderLines .SocialBarFriendsPlaceholderLine {
+   background-color: hsla(0, 0%, 95%, .12);
+   height: .5rem;
+   width: 55%
```

#### 898. `bundles/bloxd.io/main.css` (Changed code · before: `L14455-L14458` → after: `L14272-L14273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14272-L14273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14272-L14273) · [Before (L14455-L14458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14455-L14458)

```diff
- @media(hover:none) {
-   .SdkPrivacyLinks button:active {
-     text-decoration: underline
-   }
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends.SocialBarFriendsEmpty .SocialBarFriendsPlaceholderRows .SocialBarFriendsPlaceholderRow .SocialBarFriendsPlaceholderLines .SocialBarFriendsPlaceholderLine+.SocialBarFriendsPlaceholderLine {
+   width: 35%
```

#### 899. `bundles/bloxd.io/main.css` (Changed code · before: `L14461-L14462` → after: `L14276-L14278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14276-L14278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14276-L14278) · [Before (L14461-L14462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14461-L14462)

```diff
- .SdkPrivacyLinks.PrivacyPolicyLinks {
-   column-gap: 2rem;
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends.SocialBarFriendsEmpty .SocialBarFriendsEmptyMessage {
+   align-items: stretch;
+   align-self: center;
```

#### 900. `bundles/bloxd.io/main.css` (Changed code · before: `L14464-L14465` → after: `L14280-L14284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14280-L14284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14280-L14284) · [Before (L14464-L14465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14464-L14465)

```diff
-   flex-wrap: wrap;
-   justify-content: center
+   flex-direction: column;
+   gap: .6rem;
+   padding: .5rem;
+   position: relative;
+   text-align: center
```

#### 901. `bundles/bloxd.io/main.css` (Changed code · before: `L14468-L14469` → after: `L14287-L14289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14287-L14289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14287-L14289) · [Before (L14468-L14469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14468-L14469)

```diff
- .SdkPrivacyLinks.PrivacyPolicyLinks>* {
-   margin-bottom: 1rem
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFriends.SocialBarFriendsEmpty .SocialBarFriendsEmptyMessage .SocialBarFriendsEmptyText {
+   color: #cfcfcf;
+   font-size: 1rem
```

#### 902. `bundles/bloxd.io/main.css` (Changed code · before: `L14472-L14476` → after: `L14292-L14293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14292-L14293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14292-L14293) · [Before (L14472-L14476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14472-L14476)

```diff
- .ClassicSocialStrip {
-   --classic-strip-width: max(5rem, 44px);
-   --classic-strip-inset-top: max(var(--notchTop), 1rem);
-   --classic-strip-inset-right: max(var(--notchRight), 1rem);
-   --classic-strip-inset-bottom: max(var(--notchBottom), 1rem);
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter {
+   box-sizing: border-box;
```

#### 903. `bundles/bloxd.io/main.css` (Changed code · before: `L14478-L14481` → after: `L14295-L14296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14295-L14296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14295-L14296) · [Before (L14478-L14481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14478-L14481)

```diff
-   padding: var(--classic-strip-inset-top) var(--classic-strip-inset-right) var(--classic-strip-inset-bottom) 1rem;
-   position: relative;
-   width: var(--classic-strip-width);
-   z-index: 15
+   padding-bottom: calc(.8rem + var(--notchBottom));
+   width: 100%
```

#### 904. `bundles/bloxd.io/main.css` (Changed code · before: `L14484-L14486` → after: `L14299-L14301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14299-L14301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14299-L14301) · [Before (L14484-L14486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14484-L14486)

```diff
- .ClassicSocialStrip .ClassicSocialStripBackdrop {
-   inset: 0;
-   position: fixed
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions {
+   flex: 0 0 auto;
+   width: 100%
```

#### 905. `bundles/bloxd.io/main.css` (Changed code · before: `L14489-L14492` → after: `L14304-L14305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14304-L14305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14304-L14305) · [Before (L14489-L14492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14489-L14492)

```diff
- .ClassicSocialStrip .ClassicSocialStripBox {
-   background-color: rgba(57, 73, 128, .45);
-   border-radius: 0;
-   bottom: var(--classic-strip-inset-bottom);
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner {
+   align-items: stretch;
```

#### 906. `bundles/bloxd.io/main.css` (Changed code · before: `L14496-L14502` → after: `L14309-L14311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14309-L14311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14309-L14311) · [Before (L14496-L14502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14496-L14502)

```diff
-   max-width: calc(100vw - 2rem - var(--notchLeft) - var(--notchRight));
-   overflow: hidden;
-   position: absolute;
-   right: var(--classic-strip-inset-right);
-   top: var(--classic-strip-inset-top);
-   transition: width .3s, background-color .3s;
-   width: var(--classic-strip-width)
+   gap: .5rem;
+   padding: 0 .5rem .6rem;
+   width: 100%
```

#### 907. `bundles/bloxd.io/main.css` (Changed code · before: `L14505-L14507` → after: `L14314-L14316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14314-L14316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14314-L14316) · [Before (L14505-L14507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14505-L14507)

```diff
- .ClassicSocialStrip.ClassicSocialStripExpanded .ClassicSocialStripBox {
-   background-color: rgba(48, 58, 89, .9);
-   width: 30rem
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner.SocialBarActionsDisabled {
+   filter: brightness(50%);
+   pointer-events: none
```

#### 908. `bundles/bloxd.io/main.css` (Changed code · before: `L14510-L14511` → after: `L14319-L14324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14319-L14324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14319-L14324) · [Before (L14510-L14511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14510-L14511)

```diff
- .ClassicSocialStrip.ClassicSocialStripHidden .ClassicSocialStripBox {
-   visibility: hidden
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarActionsRow {
+   align-items: stretch;
+   display: flex;
+   gap: .5rem;
+   min-width: 0;
+   position: relative
```

#### 909. `bundles/bloxd.io/main.css` (Changed code · before: `L14514-L14517` → after: `L14327-L14332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14327-L14332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14327-L14332) · [Before (L14514-L14517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14514-L14517)

```diff
- .ClassicSocialStrip .ClassicSocialStripSectionValue {
-   font-size: 1.5rem;
-   font-weight: 700;
-   line-height: 1.2
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarActionsRow .SocialBarShopDealTag {
+   bottom: calc(100% - .6rem);
+   pointer-events: none;
+   position: absolute;
+   right: 0;
+   z-index: 2
```

#### 910. `bundles/bloxd.io/main.css` (Changed code · before: `L14520-L14522` → after: `L14335-L14340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14335-L14340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14335-L14340) · [Before (L14520-L14522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14520-L14522)

```diff
- .ClassicSocialStrip .ClassicSocialStripSectionLabel {
-   color: #cfcfcf;
-   font-size: .8rem
+ @supports(overflow-x:clip) {
+   @media(pointer:coarse) {
+     .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarActionsRow:not(:empty) {
+       margin-bottom: max(0px, (44px - 2.4rem)/2 - .5rem)
+     }
+   }
```

#### 911. `bundles/bloxd.io/main.css` (Changed code · before: `L14525-L14541` → after: `L14343-L14345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14343-L14345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14343-L14345) · [Before (L14525-L14541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14525-L14541)

```diff
- .ClassicSocialStrip .ClassicSocialStripButton {
-   align-items: center;
-   background: none;
-   border: none;
-   box-sizing: content-box;
-   box-sizing: border-box;
-   color: inherit;
-   cursor: pointer;
-   display: flex;
-   flex: 1 1 auto;
-   flex-direction: column;
-   font: inherit;
-   gap: .6rem;
-   letter-spacing: inherit;
-   line-height: inherit;
-   margin: 0;
- ... (1 more removed lines; see GitHub link above)
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarActionsRow .SocialBarActionButton {
+   flex: 1 1;
+   font-size: 1rem;
```

#### 912. `bundles/bloxd.io/main.css` (Changed code · before: `L14543-L14548` → after: `L14347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14347) · [Before (L14543-L14548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14543-L14548)

```diff
-   overflow: hidden;
-   padding: .6rem 0 0;
-   text-align: inherit;
-   text-shadow: inherit;
-   text-transform: inherit;
-   transition: background-color .2s
+   position: relative
```

#### 913. `bundles/bloxd.io/main.css` (Changed code · before: `L14551-L14554` → after: `L14350-L14356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14350-L14356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14350-L14356) · [Before (L14551-L14554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14551-L14554)

```diff
- .ClassicSocialStrip .ClassicSocialStripButton[data-pressing] {
-   background-color: rgba(57, 73, 128, .6);
-   transition: none
- }
+ @supports(overflow-x:clip) {
+   @media(pointer:coarse) {
+     .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarActionsRow .SocialBarActionButton:before {
+       content: "";
+       inset: min(0px, (100% - 44px)/2) max(.5rem/-2, min(0px, (100% - 44px)/2)) min(0px, (100% - 44px)/2);
+       position: absolute
+     }
```

#### 914. `bundles/bloxd.io/main.css` (Changed code · before: `L14556-L14557` → after: `L14358-L14361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14358-L14361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14358-L14361) · [Before (L14556-L14557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14556-L14557)

```diff
- .ClassicSocialStrip .ClassicSocialStripButton:focus-visible {
-   outline-offset: -2px
+     .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarActionsRow .SocialBarActionButton {
+       overflow-x: clip
+     }
+   }
```

#### 915. `bundles/bloxd.io/main.css` (Changed code · before: `L14560` → after: `L14364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14364) · [Before (L14560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14560)

```diff
- .ClassicSocialStrip .ClassicSocialStripButton .ClassicSocialStripSection {
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarActionButton {
```

#### 916. `bundles/bloxd.io/main.css` (Changed code · before: `L14563-L14565` → after: `L14369-L14375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14369-L14375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14369-L14375) · [Before (L14563-L14565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14563-L14565)

```diff
-   flex: 0 0 auto;
-   flex-direction: column;
-   width: 100%
+   font-size: 1.2rem;
+   gap: .5rem;
+   height: 2.4rem;
+   justify-content: center;
+   overflow-x: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 917. `bundles/bloxd.io/main.css` (Changed code · before: `L14568-L14569` → after: `L14378-L14385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14378-L14385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14378-L14385) · [Before (L14568-L14569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14568-L14569)

```diff
- .ClassicSocialStrip .ClassicSocialStripButton .ClassicSocialStripSection.ClassicSocialStripNetwork .ClassicSocialStripSectionValue {
-   color: #36e785
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarShopButton .SocialBarShopDot {
+   background-color: #e34f4f;
+   height: .6rem;
+   pointer-events: none;
+   position: absolute;
+   right: .3rem;
+   top: .3rem;
+   width: .6rem
```

#### 918. `bundles/bloxd.io/main.css` (Changed code · before: `L14572-L14580` → after: `L14388-L14390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14388-L14390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14388-L14390) · [Before (L14572-L14580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14572-L14580)

```diff
- .ClassicSocialStrip .ClassicSocialStripButton .ClassicSocialStripFaces {
-   align-content: flex-start;
-   display: flex;
-   flex: 1 1;
-   flex-flow: column wrap;
-   gap: .4rem;
-   min-height: 0;
-   overflow: hidden;
-   width: 100%
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarShopButton .SocialBarShopDot.SocialBarShopDotLow {
+   bottom: .3rem;
+   top: auto
```

#### 919. `bundles/bloxd.io/main.css` (Changed code · before: `L14583-L14589` → after: `L14393-L14395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14393-L14395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14393-L14395) · [Before (L14583-L14589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14583-L14589)

```diff
- .ClassicSocialStrip .ClassicSocialStripButton .ClassicSocialStripFace {
-   display: flex;
-   flex: 0 0 auto;
-   font-size: calc(var(--classic-strip-width)*.4);
-   justify-content: center;
-   padding-bottom: .34em;
-   width: 100%
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarActionsRow.SocialBarActionsRowDeal .SocialBarActionButton {
+   height: auto;
+   min-height: 3.1rem
```

#### 920. `bundles/bloxd.io/main.css` (Changed code · before: `L14592-L14596` → after: `L14398-L14404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14398-L14404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14398-L14404) · [Before (L14592-L14596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14592-L14596)

```diff
- .ClassicSocialStrip .ClassicSocialStripButton .ClassicSocialStripDivider {
-   background-color: hsla(0, 0%, 64%, .4);
-   flex: 0 0 auto;
-   height: .2rem;
-   width: 80%
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarShopButton .SocialBarShopLabel {
+   align-items: center;
+   display: flex;
+   flex-direction: column;
+   gap: .1rem;
+   line-height: 1.1;
+   min-width: 0
```

#### 921. `bundles/bloxd.io/main.css` (Changed code · before: `L14599` → after: `L14407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14407) · [Before (L14599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14599)

```diff
- .ClassicSocialStrip .ClassicSocialStripButton .ClassicSocialStripAdd {
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarShopButton .SocialBarShopLabel .SocialBarShopLine {
```

#### 922. `bundles/bloxd.io/main.css` (Changed code · before: `L14602-L14604` → after: `L14410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14410) · [Before (L14602-L14604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14602-L14604)

```diff
-   flex: 0 0 3.5rem;
-   font-size: 1.2rem;
-   justify-content: center
+   gap: .5rem
```

#### 923. `bundles/bloxd.io/main.css` (Changed code · before: `L14607` → after: `L14413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14413) · [Before (L14607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14607)

```diff
- .ClassicSocialStrip .ClassicSocialStripPanel {
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarDealChipRow {
```

#### 924. `bundles/bloxd.io/main.css` (Changed code · before: `L14609-L14613` → after: `L14415-L14416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14415-L14416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14415-L14416) · [Before (L14609-L14613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14609-L14613)

```diff
-   flex: 1 1 auto;
-   flex-direction: column;
-   max-width: 100%;
-   min-height: 0;
-   width: 30rem
+   justify-content: flex-end;
+   margin-top: .3rem
```

#### 925. `bundles/bloxd.io/main.css` (Changed code · before: `L14616-L14617` → after: `L14419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14419) · [Before (L14616-L14617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14616-L14617)

```diff
- .ClassicSocialStrip .ClassicSocialStripPanel .ClassicSocialStripOpenMenu {
-   align-items: center;
+ .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarDealChipRow .SocialBarDealChipButton {
```

#### 926. `bundles/bloxd.io/main.css` (Changed code · before: `L14625-L14638` → after: `L14423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14423) · [Before (L14625-L14638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14625-L14638)

```diff
-   display: flex;
-   flex: 0 0 auto;
-   font: inherit;
-   font-size: 1.3rem;
-   font-weight: 700;
-   gap: .6rem;
-   height: 3.5rem;
-   letter-spacing: inherit;
-   line-height: inherit;
-   margin: 0;
-   padding: 0 1rem;
-   text-align: inherit;
-   text-shadow: inherit;
-   text-transform: inherit
+   padding: 0
```

#### 927. `bundles/bloxd.io/main.css` (Changed code · before: `L14642` → after: `L14427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14427) · [Before (L14642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14642)

```diff
-   .ClassicSocialStrip .ClassicSocialStripPanel .ClassicSocialStripOpenMenu {
+   .SocialBarContainer.Docked .SocialBarOuter .SocialBar .SocialBarInner .SocialBarFooter .SocialBarActions .SocialBarActionsInner .SocialBarDealChipRow .SocialBarDealChipButton {
```

#### 928. `bundles/bloxd.io/main.css` (Changed code · before: `L14650-L14651` → after: `L14462-L14467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14462-L14467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14462-L14467) · [Before (L14650-L14651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14650-L14651)

```diff
-   .ClassicSocialStrip .ClassicSocialStripPanel .ClassicSocialStripOpenMenu:hover {
-     background-color: #394980
+   .OwnProfilePreview .OwnProfilePreviewCard:hover {
+     background-color: rgba(57, 73, 128, .6)
+   }
+ 
+   .OwnProfilePreview .OwnProfilePreviewCard:hover .OwnProfilePreviewSettings {
+     color: #f2f2f2
```

#### 929. `bundles/bloxd.io/main.css` (Changed code · before: `L14655-L14656` → after: `L14471-L14476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14471-L14476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14471-L14476) · [Before (L14655-L14656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14655-L14656)

```diff
- .ClassicSocialStrip .ClassicSocialStripPanel .ClassicSocialStripOpenMenu.pad-focused {
-   background-color: #394980
+ .OwnProfilePreview .OwnProfilePreviewCard.pad-focused {
+   background-color: rgba(57, 73, 128, .6)
+ }
+ 
+ .OwnProfilePreview .OwnProfilePreviewCard.pad-focused .OwnProfilePreviewSettings {
+   color: #f2f2f2
```

#### 930. `bundles/bloxd.io/main.css` (Changed code · before: `L14660-L14661` → after: `L14480-L14485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14480-L14485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14480-L14485) · [Before (L14660-L14661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14660-L14661)

```diff
-   .ClassicSocialStrip .ClassicSocialStripPanel .ClassicSocialStripOpenMenu:active {
-     background-color: #394980
+   .OwnProfilePreview .OwnProfilePreviewCard:active {
+     background-color: rgba(57, 73, 128, .6)
+   }
+ 
+   .OwnProfilePreview .OwnProfilePreviewCard:active .OwnProfilePreviewSettings {
+     color: #f2f2f2
```

#### 931. `bundles/bloxd.io/main.css` (Changed code · before: `L14665-L14666` → after: `L14489-L14491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14489-L14491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14489-L14491) · [Before (L14665-L14666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14665-L14666)

```diff
- .ClassicSocialStrip .ClassicSocialStripPanel .ClassicSocialStripOpenMenu:focus-visible {
-   outline-offset: -2px
+ .OwnProfilePreview .OwnProfilePreviewCard[data-pressing] {
+   border-color: #ffb914;
+   transition: none
```

#### 932. `bundles/bloxd.io/main.css` (Changed code · before: `L14669-L14674` → after: `L14494-L14496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14494-L14496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14494-L14496) · [Before (L14669-L14674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14669-L14674)

```diff
- .ClassicSocialStrip .ClassicSocialStripPanel .ClassicSocialStripOpenMenu .ClassicSocialStripOpenMenuLabel {
-   flex: 1 1 auto;
-   min-width: 0;
-   overflow-x: hidden;
-   text-overflow: ellipsis;
-   white-space: nowrap
+ .OwnProfilePreview .OwnProfilePreviewCard[data-pressing] .ProfilePreview .OwnProfilePreviewSettings {
+   color: #ffb914;
+   transition: none
```

#### 933. `bundles/bloxd.io/main.css` (Changed code · before: `L14677-L14680` → after: `L14499-L14503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14499-L14503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14499-L14503) · [Before (L14677-L14680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14677-L14680)

```diff
- .ClassicSocialStrip .ClassicSocialStripPanel .ClassicSocialStripOpenMenu .ClassicSocialStripOpenMenuView {
-   color: #cfcfcf;
-   flex: 0 0 auto;
-   font-size: 1rem
+ .OwnProfilePreview .OwnProfilePreviewCard .ProfilePreview {
+   background-color: transparent;
+   cursor: inherit;
+   font-size: 1.2rem;
+   min-width: 0
```

#### 934. `bundles/bloxd.io/main.css` (Changed code · before: `L14683-L14693` → after: `L14506-L14509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14506-L14509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14506-L14509) · [Before (L14683-L14693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14683-L14693)

```diff
- .ClassicSocialStrip .ClassicSocialStripPanel .ClassicSocialStripPanelBody {
-   display: flex;
-   flex: 1 1;
-   flex-direction: column;
-   gap: 1rem;
-   min-height: 0;
-   overflow-x: hidden;
-   overflow-y: auto;
-   padding: .8rem 1rem;
-   scrollbar-color: #3c4b68 #303a59;
-   scrollbar-width: thin
+ @media(hover:hover) {
+   .OwnProfilePreview .OwnProfilePreviewCard .ProfilePreview:hover {
+     background-color: transparent
+   }
```

#### 935. `bundles/bloxd.io/main.css` (Changed code · before: `L14696-L14698` → after: `L14512-L14513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14512-L14513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14512-L14513) · [Before (L14696-L14698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14696-L14698)

```diff
- .ClassicSocialStrip .ClassicSocialStripPanel .ClassicSocialStripPanelBody::-webkit-scrollbar {
-   height: 6px;
-   width: 6px
+ .OwnProfilePreview .OwnProfilePreviewCard .ProfilePreview.pad-focused {
+   background-color: transparent
```

#### 936. `bundles/bloxd.io/main.css` (Changed code · before: `L14701-L14702` → after: `L14516-L14519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14516-L14519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14516-L14519) · [Before (L14701-L14702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14701-L14702)

```diff
- .ClassicSocialStrip .ClassicSocialStripPanel .ClassicSocialStripPanelBody::-webkit-scrollbar-track {
-   background-color: #303a59
+ @media(hover:none) {
+   .OwnProfilePreview .OwnProfilePreviewCard .ProfilePreview:active {
+     background-color: transparent
+   }
```

#### 937. `bundles/bloxd.io/main.css` (Changed code · before: `L14705-L14707` → after: `L14522-L14523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14522-L14523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14522-L14523) · [Before (L14705-L14707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14705-L14707)

```diff
- .ClassicSocialStrip .ClassicSocialStripPanel .ClassicSocialStripPanelBody::-webkit-scrollbar-thumb {
-   background-color: #3c4b68;
-   border-radius: 0
+ .OwnProfilePreview .OwnProfilePreviewCard .ProfilePreview .ProfilePreviewStatusDot {
+   display: none
```

#### 938. `bundles/bloxd.io/main.css` (Changed code · before: `L14710` → after: `L14526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14526) · [Before (L14710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14710)

```diff
- .ClassicSocialStrip .ClassicSocialStripPanel .ClassicSocialStripHiddenLocationWarning {
+ .OwnProfilePreview .OwnProfilePreviewCard .ProfilePreview .OwnProfilePreviewSettings {
```

#### 939. `bundles/bloxd.io/main.css` (Changed code · before: `L14712` → after: `L14528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14528) · [Before (L14712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14712)

```diff
-   background-color: rgba(255, 185, 20, .3);
+   color: #a4a4a4;
```

#### 940. `bundles/bloxd.io/main.css` (Changed code · before: `L14714-L14716` → after: `L14530-L14533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14530-L14533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14530-L14533) · [Before (L14714-L14716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14714-L14716)

```diff
-   flex: 0 0 auto;
-   gap: .6rem;
-   padding: .5rem .8rem
+   font-size: 1.3rem;
+   justify-content: center;
+   padding: 0 .7rem;
+   transition: color .2s
```

#### 941. `bundles/bloxd.io/main.css` (Changed code · before: `L14719-L14720` → after: `L14536-L14541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14536-L14541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14536-L14541) · [Before (L14719-L14720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14719-L14720)

```diff
- .ClassicSocialStrip .ClassicSocialStripPanel .ClassicSocialStripHiddenLocationWarning .svg-inline--fa {
-   color: #fcd373
+ .OwnProfilePreview .OwnProfilePreviewCard .OwnProfilePreviewLoginWarning {
+   align-items: center;
+   background-color: rgba(255, 185, 20, .3);
+   border-top: .2rem solid hsla(0, 0%, 95%, .2);
+   display: flex;
+   min-width: 0
```

#### 942. `bundles/bloxd.io/main.css` (Changed code · before: `L14723` → after: `L14544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14544) · [Before (L14723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14723)

```diff
- .ClassicSocialStrip .ClassicSocialStripPanel .ClassicSocialStripLoading {
+ .OwnProfilePreview .OwnProfilePreviewCard .OwnProfilePreviewLoginWarning .OwnProfilePreviewLoginWarningIcon {
```

#### 943. `bundles/bloxd.io/main.css` (Changed code · before: `L14726-L14728` → after: `L14548-L14551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14548-L14551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14548-L14551) · [Before (L14726-L14728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14726-L14728)

```diff
-   flex: 1 1 auto;
-   font-size: 2rem;
-   justify-content: center
+   flex-shrink: 0;
+   font-size: 1.1rem;
+   justify-content: center;
+   padding: .4rem .6rem
```

#### 944. `bundles/bloxd.io/main.css` (Changed code · before: `L14731-L14735` → after: `L14554-L14558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14554-L14558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14554-L14558) · [Before (L14731-L14735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14731-L14735)

```diff
- .ClassicSocialStrip .ClassicSocialStripPanel .ClassicSocialStripPanelSection {
-   display: flex;
-   flex: 0 0 auto;
-   flex-direction: column;
-   gap: .5rem
+ .OwnProfilePreview .OwnProfilePreviewCard .OwnProfilePreviewLoginWarning .OwnProfilePreviewLoginWarningText {
+   font-size: 1rem;
+   line-height: 1.2;
+   min-width: 0;
+   padding: .4rem .6rem .4rem 0
```

#### 945. `bundles/bloxd.io/main.css` (Changed code · before: `L14738-L14739` → after: `L14561-L14570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14561-L14570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14561-L14570) · [Before (L14738-L14739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14738-L14739)

```diff
- .ClassicSocialStrip .ClassicSocialStripPanel .ClassicSocialStripPanelSection .ClassicSocialStripPanelTitle {
-   align-items: baseline;
+ .OwnProfilePreview.OwnProfilePreviewLoading {
+   pointer-events: none
+ }
+ 
+ .OwnProfilePreview.OwnProfilePreviewLoading .OwnProfilePreviewCard {
+   cursor: default
+ }
+ 
+ .OwnProfilePreview.OwnProfilePreviewLoading .OwnProfilePreviewSkeletonRow {
+   align-items: center;
```

#### 946. `bundles/bloxd.io/main.css` (Changed code · before: `L14741` → after: `L14572-L14574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14572-L14574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14572-L14574) · [Before (L14741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14741)

```diff
-   gap: .4rem
+   gap: .6rem;
+   min-height: 3.24rem;
+   padding: 0 .7rem
```

#### 947. `bundles/bloxd.io/main.css` (Changed code · before: `L14744-L14745` → after: `L14577-L14582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14577-L14582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14577-L14582) · [Before (L14744-L14745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14744-L14745)

```diff
- .ClassicSocialStrip .ClassicSocialStripPanel .ClassicSocialStripPanelSection.ClassicSocialStripPanelNetwork .ClassicSocialStripSectionValue {
-   color: #36e785
+ .OwnProfilePreview.OwnProfilePreviewLoading .OwnProfilePreviewSkeletonAvatar,
+ .OwnProfilePreview.OwnProfilePreviewLoading .OwnProfilePreviewSkeletonName,
+ .OwnProfilePreview.OwnProfilePreviewLoading .OwnProfilePreviewSkeletonSettings {
+   animation: ownProfilePreviewSkeletonPulse 1.5s ease-in-out infinite alternate;
+   background-color: hsla(0, 0%, 95%, .15);
+   border-radius: 0
```

#### 948. `bundles/bloxd.io/main.css` (Changed code · before: `L14748-L14749` → after: `L14585-L14591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14585-L14591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14585-L14591) · [Before (L14748-L14749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14748-L14749)

```diff
- .ClassicSocialStrip .ClassicSocialStripPanel .ClassicSocialStripPanelSection .FriendRequestButton {
-   font-size: .9rem
+ @media(prefers-reduced-motion:reduce) {
+ 
+   .OwnProfilePreview.OwnProfilePreviewLoading .OwnProfilePreviewSkeletonAvatar,
+   .OwnProfilePreview.OwnProfilePreviewLoading .OwnProfilePreviewSkeletonName,
+   .OwnProfilePreview.OwnProfilePreviewLoading .OwnProfilePreviewSkeletonSettings {
+     animation: none
+   }
```

#### 949. `bundles/bloxd.io/main.css` (Changed code · before: `L14752-L14753` → after: `L14594-L14596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14594-L14596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14594-L14596) · [Before (L14752-L14753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14752-L14753)

```diff
- .ClassicSocialStrip .ClassicSocialStripPanel .ClassicSocialStripPanelSection .JoinFriendButton {
-   font-size: 1.1rem
+ .OwnProfilePreview.OwnProfilePreviewLoading .OwnProfilePreviewSkeletonAvatar {
+   flex: 0 0 2.4rem;
+   height: 2.4rem
```

#### 950. `bundles/bloxd.io/main.css` (Changed code · before: `L14756-L14757` → after: `L14599-L14601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14599-L14601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14599-L14601) · [Before (L14756-L14757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14756-L14757)

```diff
- .ClassicSocialStrip .ClassicSocialStripPanel .ClassicSocialStripEmpty {
-   color: #a4a4a4
+ .OwnProfilePreview.OwnProfilePreviewLoading .OwnProfilePreviewSkeletonName {
+   height: 1rem;
+   width: 45%
```

#### 951. `bundles/bloxd.io/main.css` (Changed code · before: `L14760-L14762` → after: `L14604-L14622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14604-L14622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14604-L14622) · [Before (L14760-L14762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14760-L14762)

```diff
- .ClassicSocialStrip .ClassicSocialStripPanel .ClassicSocialStripAddFriend {
-   align-items: center;
-   background-color: rgba(57, 73, 128, .6);
+ .OwnProfilePreview.OwnProfilePreviewLoading .OwnProfilePreviewSkeletonSettings {
+   flex: 0 0 1.3rem;
+   height: 1.3rem;
+   margin-left: auto
+ }
+ 
+ @keyframes ownProfilePreviewSkeletonPulse {
+   0% {
+     opacity: .45
+   }
+ 
+   to {
+     opacity: 1
+   }
+ }
+ 
+ ... (3 more added lines; see GitHub link above)
```

#### 952. `bundles/bloxd.io/main.css` (Changed code · before: `L14764-L14767` → after: `L14624-L14628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14624-L14628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14624-L14628) · [Before (L14764-L14767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14764-L14767)

```diff
-   flex: 0 0 auto;
-   font-size: 1.2rem;
-   padding: .8rem 1rem;
-   position: relative
+   flex-direction: column;
+   gap: .6rem;
+   min-width: 0;
+   position: relative;
+   width: 100%
```

#### 953. `bundles/bloxd.io/main.css` (Changed code · before: `L14770` → after: `L14631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14631) · [Before (L14770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14770)

```diff
- .ClassicSocialStrip .ClassicSocialStripPanel .ClassicSocialStripAddFriend .AddFriendBodyOverlay {
+ .PartyBar .PartyBarOverlay {
```

#### 954. `bundles/bloxd.io/main.css` (Changed code · before: `L14781` → after: `L14642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14642) · [Before (L14781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14781)

```diff
-   transition: opacity .2s;
+   transition: opacity .3s;
```

#### 955. `bundles/bloxd.io/main.css` (Changed code · before: `L14786` → after: `L14647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14647) · [Before (L14786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14786)

```diff
- .ClassicSocialStrip .ClassicSocialStripPanel .ClassicSocialStripAddFriend .AddFriendBodyOverlay.AddFriendBodyOverlayEnter {
+ .PartyBar .PartyBarOverlay.PartyBarOverlayJoinOrCreate {
```

#### 956. `bundles/bloxd.io/main.css` (Changed code · before: `L14791-L14797` → after: `L14652-L14653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14652-L14653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14652-L14653) · [Before (L14791-L14797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14791-L14797)

```diff
- .ClassicSocialStrip .ClassicSocialStripPanel .ClassicSocialStripAddFriend .AddFriendBodyOverlay.AddFriendBodyOverlayLoading {
-   font-size: 2rem
- }
- 
- .ClassicSocialStrip .ClassicSocialStripPanel .ClassicSocialStripAddFriend .AddFriendBodyOverlay.AddFriendBodyOverlaySuccess {
-   color: #1dd06d;
-   font-size: 2rem
+ .PartyBar .PartyBarOverlay.PartyBarOverlayLoading {
+   font-size: 1rem
```

#### 957. `bundles/bloxd.io/main.css` (Changed code · before: `L14800-L14803` → after: `L14656-L14659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14656-L14659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14656-L14659) · [Before (L14800-L14803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14800-L14803)

```diff
- .ClassicSocialStrip .ClassicSocialStripPanel .ClassicSocialStripAddFriend .AddFriendBodyOverlay.AddFriendBodyOverlayBecameFriends,
- .ClassicSocialStrip .ClassicSocialStripPanel .ClassicSocialStripAddFriend .AddFriendBodyOverlay.AddFriendBodyOverlayError {
-   background-color: rgba(0, 0, 0, .92);
-   font-size: 1.05rem;
+ .PartyBar .PartyBarOverlay.PartyBarOverlayError {
+   align-items: center;
+   color: #ff8a80;
+   font-size: 1.2rem;
```

#### 958. `bundles/bloxd.io/main.css` (Changed code · before: `L14805-L14806` → after: `L14661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14661) · [Before (L14805-L14806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14805-L14806)

```diff
-   line-height: 1.15;
-   padding: 0 .5rem
+   gap: .5rem
```

#### 959. `bundles/bloxd.io/main.css` (Changed code · before: `L14809-L14810` → after: `L14664-L14666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14664-L14666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14664-L14666) · [Before (L14809-L14810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14809-L14810)

```diff
- .ClassicSocialStrip .ClassicSocialStripPanel .ClassicSocialStripAddFriend .AddFriendBodyOverlay.AddFriendBodyOverlayBecameFriends {
-   color: #1dd06d
+ .PartyBar .PartyBarOverlay.PartyBarOverlayShowParty {
+   opacity: 0;
+   pointer-events: none
```

#### 960. `bundles/bloxd.io/main.css` (Changed code · before: `L14813-L14814` → after: `L14669-L14670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14669-L14670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14669-L14670) · [Before (L14813-L14814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14813-L14814)

```diff
- .ClassicSocialStrip .ClassicSocialStripPanel .ClassicSocialStripAddFriend .AddFriendBodyOverlay.AddFriendBodyOverlayError {
-   color: #ff8a80
+ .PartyBar .PartyJoinCreate {
+   flex-direction: column
```

#### 961. `bundles/bloxd.io/main.css` (Changed code · before: `L14817-L14818` → after: `L14673-L14675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14673-L14675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14673-L14675) · [Before (L14817-L14818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14817-L14818)

```diff
- .ClassicSocialStrip .ClassicSocialStripPanel .ClassicSocialStripAddFriend .PlayerSearch {
-   align-items: stretch;
+ .PartyBar .PartyJoinCreate,
+ .PartyBar .PartyJoinCreate .PartyCodeEntryRow {
+   align-items: stretch;
```

#### 962. `bundles/bloxd.io/main.css` (Changed code · before: `L14820` → after: `L14677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14677) · [Before (L14820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14820)

```diff
-   flex-grow: 1;
+   gap: .5rem;
```

#### 963. `bundles/bloxd.io/main.css` (Changed code · before: `L14824-L14827` → after: `L14681-L14683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14681-L14683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14681-L14683) · [Before (L14824-L14827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14824-L14827)

```diff
- .ClassicSocialStrip .ClassicSocialStripPanel .ClassicSocialStripAddFriend .PlayerSearch .PlayerSearchInput {
-   border-bottom-right-radius: 0;
-   border-top-right-radius: 0;
-   box-shadow: none;
+ .PartyBar .PartyJoinCreate .PartyCodeEntryRow .PartyCodeEntry {
+   align-items: stretch;
+   display: flex;
```

#### 964. `bundles/bloxd.io/main.css` (Changed code · before: `L14829` → after: `L14685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14685) · [Before (L14829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14829)

```diff
-   font-size: 1.2rem;
+   height: 2.4rem;
```

#### 965. `bundles/bloxd.io/main.css` (Changed code · before: `L14834` → after: `L14690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14690) · [Before (L14834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14834)

```diff
-   .ClassicSocialStrip .ClassicSocialStripPanel .ClassicSocialStripAddFriend .PlayerSearch .PlayerSearchInput {
+   .PartyBar .PartyJoinCreate .PartyCodeEntryRow .PartyCodeEntry {
```

#### 966. `bundles/bloxd.io/main.css` (Changed code · before: `L14841` → after: `L14697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14697) · [Before (L14841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14841)

```diff
- .ClassicSocialStrip .ClassicSocialStripPanel .ClassicSocialStripAddFriend .PlayerSearch .PlayerSearchInputButton {
+ .PartyBar .PartyJoinCreate .PartyCodeEntryRow .PartyCodeEntry .JoinPartyHashtag {
```

#### 967. `bundles/bloxd.io/main.css` (Changed code · before: `L14847` → after: `L14727-L14728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14727-L14728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14727-L14728) · [Before (L14847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14847)

```diff
-   flex: 0 1 auto;
+   flex: 0 0 auto;
+   font-size: 1.2rem;
```

#### 968. `bundles/bloxd.io/main.css` (Changed code · before: `L14850` → after: `L14731-L14734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14731-L14734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14731-L14734) · [Before (L14850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14850)

```diff
-   min-width: 0
+   min-width: 0;
+   overflow-x: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 969. `bundles/bloxd.io/main.css` (Changed code · before: `L14854` → after: `L14738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14738) · [Before (L14854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14854)

```diff
-   .ClassicSocialStrip .ClassicSocialStripPanel .ClassicSocialStripAddFriend .PlayerSearch .PlayerSearchInputButton {
+   .PartyBar .PartyJoinCreate .PartyCodeEntryRow .JoinPartyButton {
```

#### 970. `bundles/bloxd.io/main.css` (Changed code · before: `L14861` → after: `L14745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14745) · [Before (L14861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14861)

```diff
- .ClassicSocialStrip .ClassicSocialStripPanel .ClassicSocialStripAddFriend .PlayerSearch .PlayerSearchInputButton .ButtonBody {
+ .PartyBar .PartyJoinCreate .CreatePartyButton {
```

#### 971. `bundles/bloxd.io/main.css` (Changed code · before: `L14864` → after: `L14750-L14753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14750-L14753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14750-L14753) · [Before (L14864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14864)

```diff
-   gap: .4rem;
+   font-size: 1.2rem;
+   height: 2.4rem;
+   justify-content: center;
+   min-width: 0;
```

#### 972. `bundles/bloxd.io/main.css` (Changed code · before: `L14868-L14881` → after: `L14756-L14757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14756-L14757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14756-L14757) · [Before (L14868-L14881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14868-L14881)

```diff
-   white-space: nowrap
- }
- 
- .Dropdown-control {
-   background-color: #fff;
-   border: 1px solid #ccc;
-   border-radius: 2px;
-   box-sizing: border-box;
-   color: #333;
-   cursor: default;
-   outline: none;
-   padding: 8px 52px 8px 10px;
-   position: relative;
-   transition: all .2s ease
+   white-space: nowrap;
+   width: 100%
```

#### 973. `bundles/bloxd.io/main.css` (Changed code · before: `L14884-L14885` → after: `L14760-L14765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14760-L14765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14760-L14765) · [Before (L14884-L14885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14884-L14885)

```diff
- .Dropdown-control:hover {
-   box-shadow: 0 1px 0 rgba(0, 0, 0, .06)
+ @media(pointer:coarse) {
+   .PartyBar .PartyJoinCreate .CreatePartyButton {
+     box-sizing: border-box;
+     min-height: 44px;
+     min-width: 44px
+   }
```

#### 974. `bundles/bloxd.io/main.css` (Changed code · before: `L14888-L14899` → after: `L14768-L14773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14768-L14773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14768-L14773) · [Before (L14888-L14899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14888-L14899)

```diff
- .Dropdown-arrow {
-   border-color: #999 transparent transparent;
-   border-style: solid;
-   border-width: 5px 5px 0;
-   content: " ";
-   display: block;
-   height: 0;
-   margin-top: -ceil(2.5);
-   position: absolute;
-   right: 10px;
-   top: 14px;
-   width: 0
+ .PartyBar .PartyInformation {
+   align-items: stretch;
+   display: flex;
+   flex-direction: column;
+   gap: .6rem;
+   min-width: 0
```

#### 975. `bundles/bloxd.io/main.css` (Changed code · before: `L14902-L14904` → after: `L14776-L14781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14776-L14781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14776-L14781) · [Before (L14902-L14904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14902-L14904)

```diff
- .is-open .Dropdown-arrow {
-   border-color: transparent transparent #999;
-   border-width: 0 5px 5px
+ .PartyBar .PartyInformation .PartyInformationHeader {
+   align-items: center;
+   display: flex;
+   flex-shrink: 0;
+   gap: .5rem;
+   min-width: 0
```

#### 976. `bundles/bloxd.io/main.css` (Changed code · before: `L14907-L14919` → after: `L14784-L14788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14784-L14788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14784-L14788) · [Before (L14907-L14919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14907-L14919)

```diff
- .Dropdown-menu {
-   -webkit-overflow-scrolling: touch;
-   background-color: #fff;
-   border: 1px solid #ccc;
-   box-shadow: 0 1px 0 rgba(0, 0, 0, .06);
-   box-sizing: border-box;
-   margin-top: -1px;
-   max-height: 200px;
-   overflow-y: auto;
-   position: absolute;
-   top: 100%;
-   width: 100%;
-   z-index: 1000
+ .PartyBar .PartyInformation .PartyInformationHeader .PartyInformationIcon {
+   align-items: center;
+   display: flex;
+   font-size: 1.4rem;
+   gap: .5rem
```

#### 977. `bundles/bloxd.io/main.css` (Changed code · before: `L14922-L14926` → after: `L14791-L14795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14791-L14795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14791-L14795) · [Before (L14922-L14926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14922-L14926)

```diff
- .Dropdown-menu .Dropdown-group>.Dropdown-title {
-   color: #333;
-   font-weight: 700;
-   padding: 8px 10px;
-   text-transform: capitalize
+ .PartyBar .PartyInformation .PartyInformationHeader .CopyPartyCode {
+   align-items: center;
+   cursor: pointer;
+   display: flex;
+   font-size: 1.4rem
```

#### 978. `bundles/bloxd.io/main.css` (Changed code · before: `L14929-L14934` → after: `L14798-L14801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14798-L14801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14798-L14801) · [Before (L14929-L14934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14929-L14934)

```diff
- .Dropdown-option {
-   box-sizing: border-box;
-   color: rgba(51, 51, 51, .8);
-   cursor: pointer;
-   display: block;
-   padding: 8px 10px
+ @media(hover:hover) {
+   .PartyBar .PartyInformation .PartyInformationHeader .CopyPartyCode:hover .PartyCode {
+     color: #ffb914
+   }
```

#### 979. `bundles/bloxd.io/main.css` (Changed code · before: `L14937-L14939` → after: `L14804-L14805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14804-L14805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14804-L14805) · [Before (L14937-L14939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14937-L14939)

```diff
- .Dropdown-option:last-child {
-   border-bottom-left-radius: 2px;
-   border-bottom-right-radius: 2px
+ .PartyBar .PartyInformation .PartyInformationHeader .CopyPartyCode.pad-focused .PartyCode {
+   color: #ffb914
```

#### 980. `bundles/bloxd.io/main.css` (Changed code · before: `L14942-L14945` → after: `L14808-L14811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14808-L14811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14808-L14811) · [Before (L14942-L14945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14942-L14945)

```diff
- .Dropdown-option.is-selected,
- .Dropdown-option:hover {
-   background-color: #f2f9fc;
-   color: #333
+ @media(hover:none) {
+   .PartyBar .PartyInformation .PartyInformationHeader .CopyPartyCode:active .PartyCode {
+     color: #ffb914
+   }
```

#### 981. `bundles/bloxd.io/main.css` (Changed code · before: `L14948-L14953` → after: `L14814-L14815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14814-L14815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14814-L14815) · [Before (L14948-L14953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14948-L14953)

```diff
- .Dropdown-noresults {
-   box-sizing: border-box;
-   color: #ccc;
-   cursor: default;
-   display: block;
-   padding: 8px 10px
+ .PartyBar .PartyInformation .PartyInformationHeader .CopyPartyCode .PartyCodeHashtag {
+   opacity: .8
```

#### 982. `bundles/bloxd.io/main.css` (Changed code · before: `L14956-L14959` → after: `L14818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14818) · [Before (L14956-L14959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14956-L14959)

```diff
- .BloxdDropdownControl {
-   background-color: #3c4b68;
-   border-color: #0f0f0f;
-   border-radius: 0;
+ .PartyBar .PartyInformation .PartyInformationHeader .CopyPartyCode .PartyCode {
```

#### 983. `bundles/bloxd.io/main.css` (Changed code · before: `L14961-L14962` → after: `L14820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14820) · [Before (L14961-L14962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14961-L14962)

```diff
-   font-size: 1em;
-   padding-right: 6em
+   transition: color .2s
```

#### 984. `bundles/bloxd.io/main.css` (Changed code · before: `L14965-L14968` → after: `L14823-L14825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14823-L14825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14823-L14825) · [Before (L14965-L14968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14965-L14968)

```diff
- .BloxdDropdownControl.Dropdown-disabled {
-   color: #838383;
-   cursor: not-allowed;
-   opacity: .6
+ .PartyBar .PartyInformation .PartyInformationHeader .CopyPartyCodeTooltip {
+   text-align: center;
+   width: 9rem
```

#### 985. `bundles/bloxd.io/main.css` (Changed code · before: `L14971-L14974` → after: `L14828-L14844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14828-L14844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14828-L14844) · [Before (L14971-L14974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14971-L14974)

```diff
- .BloxdDropdownArrow {
-   border-color: #f2f2f2 transparent transparent;
-   top: 50%;
-   transform: translateY(-50%)
+ .PartyBar .PartyInformation .PartyInformationHeader .LeavePartyButton {
+   align-items: center;
+   box-shadow: none;
+   box-sizing: border-box;
+   cursor: pointer;
+   display: flex;
+   flex-shrink: 1;
+   font-size: 1.2rem;
+   gap: .4rem;
+   height: 2.4rem;
+   justify-content: center;
+   margin-left: auto;
+   min-width: 0;
+   opacity: 1;
+   overflow-x: hidden;
+   text-overflow: ellipsis;
+ ... (1 more added lines; see GitHub link above)
```

#### 986. `bundles/bloxd.io/main.css` (Changed code · before: `L14977-L14978` → after: `L14847-L14854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14847-L14854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14847-L14854) · [Before (L14977-L14978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14977-L14978)

```diff
- .is-open .BloxdDropdownArrow {
-   border-color: transparent transparent #f2f2f2
+ .PartyBar .PartyInformation .PartyInformationMembers {
+   display: flex;
+   flex-direction: column;
+   gap: .5rem;
+   max-height: 14rem;
+   min-width: 0;
+   overflow-y: auto;
+   scrollbar-width: thin
```

#### 987. `bundles/bloxd.io/main.css` (Changed code · before: `L14981-L14983` → after: `L14857-L14858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14857-L14858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14857-L14858) · [Before (L14981-L14983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14981-L14983)

```diff
- .Dropdown-root {
-   position: relative;
-   white-space: nowrap
+ .PartyBar .PartyInformation .PartyInformationMembers .PartyLeader {
+   position: relative
```

#### 988. `bundles/bloxd.io/main.css` (Changed code · before: `L14986-L14990` → after: `L14861-L14863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14861-L14863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14861-L14863) · [Before (L14986-L14990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14986-L14990)

```diff
- .Dropdown-control {
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
-   overflow: hidden
+ .PartyBar .PartyInformation .PartyInformationMembers .PartyLeader .ProfilePreviewLeft .ProfilePreviewPFPHat {
+   color: #ffb914;
+   font-size: 1rem
```

#### 989. `bundles/bloxd.io/main.css` (Changed code · before: `L14993-L14994` → after: `L14866-L14868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14866-L14868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14866-L14868) · [Before (L14993-L14994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14993-L14994)

```diff
- .Dropdown-menu {
-   margin-top: .1rem
+ .PartyBar .PartyInformation .PartyInformationMembers .ProfilePreview {
+   background-color: rgba(57, 73, 128, .4);
+   flex-grow: 1
```

#### 990. `bundles/bloxd.io/main.css` (Changed code · before: `L14997-L15003` → after: `L14871-L14874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14871-L14874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14871-L14874) · [Before (L14997-L15003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L14997-L15003)

```diff
- .BloxdDropdownMenu {
-   background-color: #3c4b68;
-   border-color: #0f0f0f;
-   border-radius: 0;
-   color: #fff;
-   font-size: 1em;
-   max-height: 20rem
+ @media(hover:hover) {
+   .PartyBar .PartyInformation .PartyInformationMembers .ProfilePreview:hover {
+     background-color: rgba(57, 73, 128, .6)
+   }
```

#### 991. `bundles/bloxd.io/main.css` (Changed code · before: `L15006-L15009` → after: `L14877-L14878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14877-L14878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14877-L14878) · [Before (L15006-L15009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15006-L15009)

```diff
- .Dropdown-option {
-   overflow-x: hidden;
-   text-overflow: ellipsis;
-   white-space: nowrap
+ .PartyBar .PartyInformation .PartyInformationMembers .ProfilePreview.pad-focused {
+   background-color: rgba(57, 73, 128, .6)
```

#### 992. `bundles/bloxd.io/main.css` (Changed code · before: `L15012-L15014` → after: `L14881-L14884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14881-L14884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14881-L14884) · [Before (L15012-L15014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15012-L15014)

```diff
- .Dropdown-option,
- .Dropdown-option:hover {
-   color: #fff
+ @media(hover:none) {
+   .PartyBar .PartyInformation .PartyInformationMembers .ProfilePreview:active {
+     background-color: rgba(57, 73, 128, .6)
+   }
```

#### 993. `bundles/bloxd.io/main.css` (Changed code · before: `L15017-L15018` → after: `L14887-L14889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14887-L14889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14887-L14889) · [Before (L15017-L15018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15017-L15018)

```diff
- .Dropdown-option:hover {
-   background-color: transparent
+ .PartyBar .PartyInformation .PartyInformationMembers .PlayerRow {
+   display: flex;
+   min-width: 0
```

#### 994. `bundles/bloxd.io/main.css` (Changed code · before: `L15021-L15024` → after: `L14892-L14897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14892-L14897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14892-L14897) · [Before (L15021-L15024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15021-L15024)

```diff
- @media(hover:hover) {
-   .Dropdown-option:hover {
-     background-color: rgba(57, 73, 128, .6)
-   }
+ .PartyJoinLocation {
+   align-items: stretch;
+   border-radius: 0;
+   box-sizing: border-box;
+   display: flex;
+   justify-content: center
```

#### 995. `bundles/bloxd.io/main.css` (Changed code · before: `L15027-L15028` → after: `L14900-L14910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14900-L14910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14900-L14910) · [Before (L15027-L15028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15027-L15028)

```diff
- .Dropdown-option.pad-focused {
-   background-color: rgba(57, 73, 128, .6)
+ .PartyJoinLocation .PartyJoinLocationText {
+   align-items: center;
+   background-color: rgba(155, 57, 213, .45);
+   border-bottom-left-radius: 0;
+   border-right: none;
+   border-top-left-radius: 0;
+   display: flex;
+   overflow-x: hidden;
+   padding: .4rem .8rem;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 996. `bundles/bloxd.io/main.css` (Changed code · before: `L15031-L15034` → after: `L14913-L14920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14913-L14920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14913-L14920) · [Before (L15031-L15034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15031-L15034)

```diff
- @media(hover:none) {
-   .Dropdown-option:active {
-     background-color: rgba(57, 73, 128, .6)
-   }
+ .PartyJoinLocation .PartyJoinLocationButton {
+   align-items: center;
+   border: none;
+   border-bottom-left-radius: 0;
+   border-top-left-radius: 0;
+   box-shadow: none;
+   display: flex;
+   justify-content: center
```

#### 997. `bundles/bloxd.io/main.css` (Changed code · before: `L15037-L15039` → after: `L14923-L14924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14923-L14924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14923-L14924) · [Before (L15037-L15039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15037-L15039)

```diff
- .Dropdown-option.is-selected {
-   background-color: #394980;
-   color: #85baff
+ .PartyJoinLocation .PartyJoinLocationButton .ButtonBody {
+   padding: 0 1rem
```

#### 998. `bundles/bloxd.io/main.css` (Changed code · before: `L15042-L15043` → after: `L14927-L14928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14927-L14928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14927-L14928) · [Before (L15042-L15043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15042-L15043)

```diff
- .Dropdown-placeholder {
-   width: 5rem
+ .PartyJoinLocation.InGame .PartyJoinLocationText {
+   color: #1dd06d
```

#### 999. `bundles/bloxd.io/main.css` (Changed code · before: `L15046-L15051` → after: `L14931-L14935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14931-L14935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14931-L14935) · [Before (L15046-L15051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15046-L15051)

```diff
- .BloxdDropdownControl.BloxdDropdownCompact {
-   color: #cfcfcf;
-   cursor: pointer;
-   font-size: .75rem;
-   overflow: visible;
-   padding: .15rem 1.5rem .15rem .5rem
+ .PlayerRows {
+   min-width: 0;
+   position: relative;
+   width: 100%;
+   z-index: 0
```

#### 1000. `bundles/bloxd.io/main.css` (Changed code · before: `L15054-L15059` → after: `L14938-L14945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14938-L14945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14938-L14945) · [Before (L15054-L15059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15054-L15059)

```diff
- @media(pointer:coarse) {
-   .BloxdDropdownControl.BloxdDropdownCompact:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) max(.5rem/-2, min(0px, (100% - 44px)/2)) min(0px, (100% - 44px)/2);
-     position: absolute
-   }
+ .PlayerRows,
+ .PlayerRows .SocialBarFriendsLazy,
+ .PlayerRows .SocialMenuFriendsLazy,
+ .PlayerRows .SocialMenuRecentPlayersLazy,
+ .PlayerRows .SocialMenuRequestsLazy {
+   display: flex;
+   flex-direction: column;
+   gap: .5rem
```

#### 1001. `bundles/bloxd.io/main.css` (Changed code · before: `L15062-L15063` → after: `L14948-L14954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14948-L14954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14948-L14954) · [Before (L15062-L15063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15062-L15063)

```diff
- .BloxdDropdownControl.BloxdDropdownCompact .Dropdown-placeholder {
-   width: auto
+ .PlayerRows .SocialBarFriendsLazy .LazyLoadedItemWrapper,
+ .PlayerRows .SocialMenuFriendsLazy .LazyLoadedItemWrapper,
+ .PlayerRows .SocialMenuRecentPlayersLazy .LazyLoadedItemWrapper,
+ .PlayerRows .SocialMenuRequestsLazy .LazyLoadedItemWrapper {
+   display: flex;
+   flex-shrink: 0;
+   min-height: 2.7rem
```

#### 1002. `bundles/bloxd.io/main.css` (Changed code · before: `L15066-L15068` → after: `L14957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14957) · [Before (L15066-L15068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15066-L15068)

```diff
- .BloxdDropdownControl.BloxdDropdownCompact .Dropdown-arrow {
-   right: .5rem
- }
+ @media(pointer:coarse) {
```

#### 1003. `bundles/bloxd.io/main.css` (Changed code · before: `L15070-L15074` → after: `L14959-L14964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14959-L14964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14959-L14964) · [Before (L15070-L15074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15070-L15074)

```diff
- .BloxdDropdownMenu.BloxdDropdownCompactMenu {
-   font-size: .75rem;
-   min-width: 100%;
-   right: 0;
-   width: max-content
+   .PlayerRows .SocialBarFriendsLazy .LazyLoadedItemWrapper,
+   .PlayerRows .SocialMenuFriendsLazy .LazyLoadedItemWrapper,
+   .PlayerRows .SocialMenuRecentPlayersLazy .LazyLoadedItemWrapper,
+   .PlayerRows .SocialMenuRequestsLazy .LazyLoadedItemWrapper {
+     min-height: 44px
+   }
```

#### 1004. `bundles/bloxd.io/main.css` (Changed code · before: `L15077` → after: `L14967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14967) · [Before (L15077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15077)

```diff
- .BloxdDropdownMenu.BloxdDropdownCompactMenu .Dropdown-option {
+ .PlayerRows .PlayerRow {
```

#### 1005. `bundles/bloxd.io/main.css` (Changed code · before: `L15080` → after: `L14970-L14972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14970-L14972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14970-L14972) · [Before (L15080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15080)

```diff
-   padding: .3rem .5rem
+   justify-content: flex-start;
+   min-width: 0;
+   width: 100%
```

#### 1006. `bundles/bloxd.io/main.css` (Changed code · before: `L15084` → after: `L14976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14976) · [Before (L15084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15084)

```diff
-   .BloxdDropdownMenu.BloxdDropdownCompactMenu .Dropdown-option {
+   .PlayerRows .PlayerRow {
```

#### 1007. `bundles/bloxd.io/main.css` (Changed code · before: `L15091-L15097` → after: `L14983-L14985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14983-L14985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14983-L14985) · [Before (L15091-L15097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15091-L15097)

```diff
- .BloxdDropdownWrapper {
-   display: contents
- }
- 
- .BloxdDropdownWrapper .Dropdown-control:focus-visible {
-   outline: 2px solid #ffb914;
-   outline-offset: -2px
+ .PlayerRows .PlayerRow .ProfilePreview {
+   flex-grow: 1;
+   min-width: 0
```

#### 1008. `bundles/bloxd.io/main.css` (Changed code · before: `L15100-L15101` → after: `L14988-L14994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14988-L14994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14988-L14994) · [Before (L15100-L15101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15100-L15101)

```diff
- .BloxdDropdownWrapper .Dropdown-option.KeyboardActiveOption {
-   background-color: rgba(57, 73, 128, .6)
+ .PlayerRows .PlayerRow .PlayerRowActions {
+   align-items: center;
+   align-self: stretch;
+   display: flex;
+   flex-shrink: 0;
+   gap: .4rem;
+   justify-content: flex-end
```

#### 1009. `bundles/bloxd.io/main.css` (Changed code · before: `L15104-L15105` → after: `L14997-L15000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R14997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L14997-L15000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L14997-L15000) · [Before (L15104-L15105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15104-L15105)

```diff
- .BloxdDropdownWrapper.RevealsOnOpen .Dropdown-menu {
-   scroll-margin-bottom: calc(var(--notchBottom) + .5rem)
+ @media(pointer:coarse) {
+   .PlayerRows .PlayerRow .PlayerRowActions {
+     gap: 8px
+   }
```

#### 1010. `bundles/bloxd.io/main.css` (Changed code · before: `L15108-L15116` → after: `L15003-L15004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15003-L15004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15003-L15004) · [Before (L15108-L15116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15108-L15116)

```diff
- .BloxdDropdownWrapper.RevealsOnOpen .Dropdown-root.is-open:after {
-   content: "";
-   height: calc(20.6rem + var(--notchBottom));
-   left: 0;
-   pointer-events: none;
-   position: absolute;
-   top: 100%;
-   visibility: hidden;
-   width: 1px
+ .PlayerRows .PlayerRow .PlayerRowActions .FriendRequestButton {
+   font-size: 1.1rem
```

#### 1011. `bundles/bloxd.io/main.css` (Changed code · before: `L15119-L15127` → after: `L15007-L15012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15007-L15012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15007-L15012) · [Before (L15119-L15127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15119-L15127)

```diff
- .WholeAppWrapper {
-   height: 100vh;
-   height: 100dvh;
-   left: 0;
-   pointer-events: none;
-   position: fixed;
-   top: 0;
-   width: 100vw;
-   z-index: 1
+ @media(pointer:coarse) {
+   .PlayerRows .PlayerRow .PlayerRowActions .FriendRequestButton {
+     box-sizing: border-box;
+     min-height: 44px;
+     min-width: 44px
+   }
```

#### 1012. `bundles/bloxd.io/main.css` (Changed code · before: `L15130-L15131` → after: `L15015-L15021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15015-L15021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15015-L15021) · [Before (L15130-L15131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15130-L15131)

```diff
- html[data-app-covered=skipped] .WholeAppWrapper {
-   content-visibility: hidden
+ .PlayerRows .PlayerRow .PlayerRowActions .FriendRequestButton .ButtonBody {
+   align-items: center;
+   box-sizing: border-box;
+   display: flex;
+   justify-content: center;
+   min-width: 1.8em;
+   padding: .4em
```

#### 1013. `bundles/bloxd.io/main.css` (Changed code · before: `L15134-L15135` → after: `L15024-L15027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15024-L15027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15024-L15027) · [Before (L15134-L15135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15134-L15135)

```diff
- .WholeAppWrapper .WholeAppWrapperInner {
-   pointer-events: auto
+ .PlayerRows .PlayerRow .PlayerRowActions .JoinFriendButton {
+   align-self: stretch;
+   box-shadow: none;
+   font-size: 1.1rem
```

#### 1014. `bundles/bloxd.io/main.css` (Changed code · before: `L15138-L15146` → after: `L15030-L15035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15030-L15035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15030-L15035) · [Before (L15138-L15146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15138-L15146)

```diff
- .WholeAppWrapper .WholeAppWrapperInner .tooltip-container {
-   --tooltipBackground: #303a59;
-   --tooltipColor: #fff;
-   --tooltipBorder: #0f0f0f;
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
-   white-space: pre-line;
-   z-index: 3999
+ @media(pointer:coarse) {
+   .PlayerRows .PlayerRow .PlayerRowActions .JoinFriendButton {
+     box-sizing: border-box;
+     min-height: 44px;
+     min-width: 44px
+   }
```

#### 1015. `bundles/bloxd.io/main.css` (Changed code · before: `L15149-L15158` → after: `L15038-L15051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15038-L15051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15038-L15051) · [Before (L15149-L15158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15149-L15158)

```diff
- .WholeAppBackground {
-   background-color: #22283b;
-   height: 200vh;
-   height: 200dvh;
-   left: -50vw;
-   pointer-events: none;
-   position: fixed;
-   top: -50vh;
-   top: -50dvh;
-   width: 200vw
+ .SocialSectionTitle {
+   align-items: baseline;
+   box-sizing: border-box;
+   color: #a4a4a4;
+   display: flex;
+   flex: 0 0 auto;
+   font-size: 1rem;
+   font-weight: 700;
+   gap: .5rem;
+   letter-spacing: .06em;
+   position: relative;
+   text-transform: uppercase;
+   width: 100%;
+   z-index: 1
```

#### 1016. `bundles/bloxd.io/main.css` (Changed code · before: `L15161-L15164` → after: `L15054-L15055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15054-L15055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15054-L15055) · [Before (L15161-L15164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15161-L15164)

```diff
- .BorderedIcon {
-   color: #fff;
-   cursor: pointer;
-   text-shadow: 0 0 6px #000
+ .SocialSectionTitle.SocialSectionTitleClickable {
+   cursor: pointer
```

#### 1017. `bundles/bloxd.io/main.css` (Changed code · before: `L15168-L15169` → after: `L15059-L15060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15059-L15060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15059-L15060) · [Before (L15168-L15169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15168-L15169)

```diff
-   .BorderedIcon:hover {
-     transform: scale(1.1)
+   .SocialSectionTitle.SocialSectionTitleClickable:hover {
+     color: #f2f2f2
```

#### 1018. `bundles/bloxd.io/main.css` (Changed code · before: `L15173-L15174` → after: `L15064-L15065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15064-L15065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15064-L15065) · [Before (L15173-L15174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15173-L15174)

```diff
- .BorderedIcon.pad-focused {
-   transform: scale(1.1)
+ .SocialSectionTitle.SocialSectionTitleClickable.pad-focused {
+   color: #f2f2f2
```

#### 1019. `bundles/bloxd.io/main.css` (Changed code · before: `L15178-L15179` → after: `L15069-L15070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15069-L15070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15069-L15070) · [Before (L15178-L15179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15178-L15179)

```diff
-   .BorderedIcon:active {
-     transform: scale(1.1)
+   .SocialSectionTitle.SocialSectionTitleClickable:active {
+     color: #f2f2f2
```

#### 1020. `bundles/bloxd.io/main.css` (Changed code · before: `L15183-L15187` → after: `L15074-L15076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15074-L15076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15074-L15076) · [Before (L15183-L15187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15183-L15187)

```diff
- .ErrorPopup {
-   align-items: center;
-   display: flex;
-   flex-direction: column;
-   gap: .5rem
+ .SocialSectionTitle.SocialSectionTitleClickable[data-pressing] {
+   color: #ffb914;
+   transition: none
```

#### 1021. `bundles/bloxd.io/main.css` (Changed code · before: `L15190-L15192` → after: `L15079-L15083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15079-L15083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15079-L15083) · [Before (L15190-L15192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15190-L15192)

```diff
- .ErrorPopup .ErrorPopupTitle {
-   color: #ff8a80;
-   font-size: 3rem
+ .SocialSectionTitle .SocialSectionTitleLabel {
+   min-width: 0;
+   overflow-x: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 1022. `bundles/bloxd.io/main.css` (Changed code · before: `L15195-L15196` → after: `L15086-L15087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15086-L15087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15086-L15087) · [Before (L15195-L15196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15195-L15196)

```diff
- .ErrorPopup .ErrorPopupTitleBody {
-   font-size: 1.5rem
+ .SocialSectionTitle:has(.SocialSectionTitlePills) {
+   align-items: center
```

#### 1023. `bundles/bloxd.io/main.css` (Changed code · before: `L15199` → after: `L15090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15090) · [Before (L15199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15199)

```diff
- .ErrorPopup .LogoLoaderLoadingContainer {
+ .SocialSectionTitle .SocialSectionTitlePills {
```

#### 1024. `bundles/bloxd.io/main.css` (Changed code · before: `L15202-L15206` → after: `L15093-L15095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15093-L15095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15093-L15095) · [Before (L15202-L15206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15202-L15206)

```diff
-   font-size: 10rem;
-   height: 10rem;
-   justify-content: center;
-   margin-top: 1rem;
-   width: 10rem
+   flex-shrink: 0;
+   gap: .4rem;
+   min-height: 1.6rem
```

#### 1025. `bundles/bloxd.io/main.css` (Changed code · before: `L15209-L15210` → after: `L15098-L15100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15098-L15100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15098-L15100) · [Before (L15209-L15210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15209-L15210)

```diff
- .ErrorPopup .LogoLoaderLoadingContainer .LogoLoader {
-   --border-size: 0.5rem
+ .SocialSectionTitle .SocialSectionTitleMeta {
+   flex-shrink: 0;
+   margin-left: auto
```

#### 1026. `bundles/bloxd.io/main.css` (Changed code · before: `L15213-L15215` → after: `L15103-L15106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15103-L15106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15103-L15106) · [Before (L15213-L15215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15213-L15215)

```diff
- .ErrorPopup .ErrorPopupAutomaticReconnectMessage {
-   font-size: 1.25rem;
-   padding-top: 1rem
+ .SocialSectionTitle .SocialSectionTitleMeta .svg-inline--fa {
+   font-size: .8em;
+   margin-left: .2rem;
+   transform: rotate(90deg)
```

#### 1027. `bundles/bloxd.io/main.css` (Changed code · before: `L15218-L15222` → after: `L15109-L15111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15109-L15111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15109-L15111) · [Before (L15218-L15222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15218-L15222)

```diff
- .ErrorPopup .ErrorPopupReconnectButton,
- .ErrorPopup .ErrorPopupRefreshButton {
-   display: inline-block;
-   font-size: 1.5rem;
-   margin-top: 1rem
+ .SocialSectionTitle .SocialSectionTitleMeta .SocialSectionTitleLimit {
+   color: #fcd373;
+   margin-left: .4rem
```

#### 1028. `bundles/bloxd.io/main.css` (Changed code · before: `L15225-L15230` → after: `L15114-L15119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15114-L15119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15114-L15119) · [Before (L15225-L15230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15225-L15230)

```diff
- .ErrorPopup .ErrorPopupFooter {
-   font-size: .85rem;
-   margin-top: 1.5rem;
-   opacity: .6;
-   text-align: center;
-   width: 100%
+ .CopyFriendLink {
+   align-items: stretch;
+   display: flex;
+   flex-direction: column;
+   gap: .5rem;
+   min-width: 0
```

#### 1029. `bundles/bloxd.io/main.css` (Changed code · before: `L15233-L15252` → after: `L15122-L15129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15122-L15129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15122-L15129) · [Before (L15233-L15252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15233-L15252)

```diff
- @keyframes SplashPageFade {
-   0% {
-     opacity: 1;
-     visibility: visible
-   }
- 
-   80% {
-     opacity: 1;
-     visibility: visible
-   }
- 
-   99% {
-     opacity: 0;
-     visibility: visible
-   }
- 
- ... (4 more removed lines; see GitHub link above)
+ .CopyFriendLink .CopyFriendLinkButton {
+   color: #fff;
+   font-size: 1rem;
+   min-width: 0;
+   overflow-x: hidden;
+   padding: .4rem 1rem;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 1030. `bundles/bloxd.io/main.css` (Changed code · before: `L15255-L15259` → after: `L15132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15132) · [Before (L15255-L15259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15255-L15259)

```diff
- .SplashPage {
-   align-items: center;
-   animation-duration: 1.5s;
-   animation-iteration-count: 1;
-   animation-name: SplashPageFade;
+ .CopyFriendLink .CopyFriendLinkFallback {
```

#### 1031. `bundles/bloxd.io/main.css` (Changed code · before: `L15261-L15275` → after: `L15134-L15136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15134-L15136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15134-L15136) · [Before (L15261-L15275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15261-L15275)

```diff
-   height: 100vh;
-   height: 100dvh;
-   justify-content: center;
-   left: 0;
-   opacity: 0;
-   position: absolute;
-   top: 0;
-   visibility: hidden;
-   width: 100vw;
-   z-index: 22
- }
- 
- .SplashPage img {
-   max-height: 40%;
-   max-width: 40%
+   flex-direction: column;
+   gap: .3rem;
+   text-align: left
```

#### 1032. `bundles/bloxd.io/main.css` (Changed code · before: `L15278-L15281` → after: `L15139-L15141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15139-L15141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15139-L15141) · [Before (L15278-L15281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15278-L15281)

```diff
- .PrivacyChoicesButton {
-   cursor: pointer;
-   font-size: 2rem;
-   margin: 0 1rem 2rem
+ .CopyFriendLink .CopyFriendLinkFallback .CopyFriendLinkFallbackText {
+   color: #cfcfcf;
+   font-size: .9rem
```

#### 1033. `bundles/bloxd.io/main.css` (Changed code · before: `L15284-L15286` → after: `L15144-L15154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15144-L15154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15144-L15154) · [Before (L15284-L15286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15284-L15286)

```diff
- .LegalText {
-   overflow: auto;
-   text-align: start
+ .CopyFriendLink .CopyFriendLinkFallback .CopyFriendLinkField {
+   background-color: #22283b;
+   border: 1px solid #0f0f0f;
+   border-radius: 0;
+   box-sizing: border-box;
+   color: #fff;
+   font-size: .9rem;
+   padding: .3rem .5rem;
+   -webkit-user-select: all;
+   user-select: all;
+   width: 100%
```

#### 1034. `bundles/bloxd.io/main.css` (Changed code · before: `L15289-L15291` → after: `L15157-L15161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15157-L15161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15157-L15161) · [Before (L15289-L15291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15289-L15291)

```diff
- .LegalText .BloxdInformationHeader {
-   font-size: 3rem;
-   padding-bottom: 1rem
+ .PromptGenericPopup.FriendLinkPopup {
+   align-items: center;
+   display: flex;
+   flex-direction: column;
+   max-width: min(90vw, 36rem)
```

#### 1035. `bundles/bloxd.io/main.css` (Changed code · before: `L15294-L15298` → after: `L15164-L15170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15164-L15170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15164-L15170) · [Before (L15294-L15298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15294-L15298)

```diff
- .LegalText table,
- .LegalText td,
- .LegalText th {
-   border: 2px solid #fff;
-   border-collapse: collapse
+ .PromptGenericPopup.FriendLinkPopup .FriendLinkPopupPlayer {
+   align-items: center;
+   display: flex;
+   justify-content: center;
+   margin-bottom: 1rem;
+   max-width: 100%;
+   min-height: 5rem
```

#### 1036. `bundles/bloxd.io/main.css` (Changed code · before: `L15301-L15302` → after: `L15173-L15177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15173-L15177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15173-L15177) · [Before (L15301-L15302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15301-L15302)

```diff
- .LegalText table {
-   width: 100%
+ .PromptGenericPopup.FriendLinkPopup .FriendLinkPopupPlayer .ProfilePreview {
+   cursor: default;
+   font-size: 2rem;
+   max-width: 100%;
+   padding: .4em .5em .2em
```

#### 1037. `bundles/bloxd.io/main.css` (Changed code · before: `L15305-L15306` → after: `L15180-L15183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15180-L15183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15180-L15183) · [Before (L15305-L15306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15305-L15306)

```diff
- .LegalText td {
-   padding: .7rem
+ @media(hover:hover) {
+   .PromptGenericPopup.FriendLinkPopup .FriendLinkPopupPlayer .ProfilePreview:hover {
+     background-color: transparent
+   }
```

#### 1038. `bundles/bloxd.io/main.css` (Changed code · before: `L15309-L15310` → after: `L15186-L15187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15186-L15187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15186-L15187) · [Before (L15309-L15310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15309-L15310)

```diff
- .LegalText td p {
-   margin: 0
+ .PromptGenericPopup.FriendLinkPopup .FriendLinkPopupPlayer .ProfilePreview.pad-focused {
+   background-color: transparent
```

#### 1039. `bundles/bloxd.io/main.css` (Changed code · before: `L15313-L15314` → after: `L15190-L15193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15190-L15193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15190-L15193) · [Before (L15313-L15314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15313-L15314)

```diff
- .LegalText a {
-   color: #85baff
+ @media(hover:none) {
+   .PromptGenericPopup.FriendLinkPopup .FriendLinkPopupPlayer .ProfilePreview:active {
+     background-color: transparent
+   }
```

#### 1040. `bundles/bloxd.io/main.css` (Changed code · before: `L15317-L15318` → after: `L15196-L15197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15196-L15197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15196-L15197) · [Before (L15317-L15318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15317-L15318)

```diff
- .LegalText a:hover {
-   color: #f2f2f2
+ .PromptGenericPopup.FriendLinkPopup .FriendLinkPopupPlayer .ProfilePreviewStatusDot {
+   display: none
```

#### 1041. `bundles/bloxd.io/main.css` (Changed code · before: `L15321-L15322` → after: `L15200-L15206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15200-L15206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15200-L15206) · [Before (L15321-L15322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15321-L15322)

```diff
- .LegalText [id] {
-   scroll-margin-top: max(4rem, 60px)
+ .LeftGamePromptCard {
+   background-color: rgba(255, 185, 20, .1);
+   border-left: .2rem solid #ffb914;
+   box-sizing: border-box;
+   display: flex;
+   flex-direction: column;
+   gap: .5rem
```

#### 1042. `bundles/bloxd.io/main.css` (Changed code · before: `L15325-L15326` → after: `L15209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15209) · [Before (L15325-L15326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15325-L15326)

```diff
- .SwitchTargetElementContainer {
-   --transition-time: 1s;
+ .LeftGamePromptCard .LeftGamePromptCardHeader {
```

#### 1043. `bundles/bloxd.io/main.css` (Changed code · before: `L15329-L15331` → after: `L15212-L15214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15212-L15214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15212-L15214) · [Before (L15329-L15331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15329-L15331)

```diff
-   justify-content: center;
-   position: absolute;
-   z-index: 19
+   gap: .5rem;
+   justify-content: space-between;
+   padding: 0 .5rem
```

#### 1044. `bundles/bloxd.io/main.css` (Changed code · before: `L15334-L15335` → after: `L15217-L15221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15217-L15221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15217-L15221) · [Before (L15334-L15335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15334-L15335)

```diff
- .LogoLoaderContainer {
-   z-index: 19
+ .LeftGamePromptCard .LeftGamePromptCardHeader .LeftGamePromptCardTitle {
+   color: #fcd373;
+   font-size: 1.1rem;
+   font-weight: 700;
+   min-width: 0
```

#### 1045. `bundles/bloxd.io/main.css` (Changed code · before: `L15338-L15347` → after: `L15224-L15233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15224-L15233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15224-L15233) · [Before (L15338-L15347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15338-L15347)

```diff
- .ThumbnailBadgesContainer {
-   --tag-size: 2.4rem;
-   font-size: calc(var(--tag-size)/3);
-   gap: .2rem;
-   height: 100%;
-   left: calc(var(--tag-size)/10*-1);
-   position: absolute;
-   top: calc(var(--tag-size)/10*-1);
-   width: calc(100% - 2.5rem);
-   z-index: 3
+ .LeftGamePromptCard .LeftGamePromptCardHeader .LeftGamePromptCardDismiss {
+   align-items: center;
+   cursor: pointer;
+   display: flex;
+   flex-shrink: 0;
+   font-size: 1.1rem;
+   height: 1.6rem;
+   justify-content: center;
+   opacity: .6;
+   width: 1.6rem
```

#### 1046. `bundles/bloxd.io/main.css` (Changed code · before: `L15350-L15353` → after: `L15236-L15239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15236-L15239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15236-L15239) · [Before (L15350-L15353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15350-L15353)

```diff
- .ThumbnailBadgesContainer,
- .ThumbnailBadgesContainer .ThumbnailBadgeContainer {
-   display: flex;
-   flex-direction: column
+ @media(hover:hover) {
+   .LeftGamePromptCard .LeftGamePromptCardHeader .LeftGamePromptCardDismiss:hover {
+     opacity: 1
+   }
```

#### 1047. `bundles/bloxd.io/main.css` (Changed code · before: `L15356-L15359` → after: `L15242-L15243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15242-L15243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15242-L15243) · [Before (L15356-L15359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15356-L15359)

```diff
- .ThumbnailBadgesContainer .ThumbnailBadgeContainer.newMap,
- .ThumbnailBadgesContainer .ThumbnailBadgeContainer.newMaps,
- .ThumbnailBadgesContainer .ThumbnailBadgeContainer.updated {
-   color: #fff
+ .LeftGamePromptCard .LeftGamePromptCardHeader .LeftGamePromptCardDismiss.pad-focused {
+   opacity: 1
```

#### 1048. `bundles/bloxd.io/main.css` (Changed code · before: `L15362-L15365` → after: `L15246-L15249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15246-L15249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15246-L15249) · [Before (L15362-L15365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15362-L15365)

```diff
- .ThumbnailBadgesContainer .ThumbnailBadgeContainer.newMap .ThumbnailBadgeMain,
- .ThumbnailBadgesContainer .ThumbnailBadgeContainer.newMaps .ThumbnailBadgeMain,
- .ThumbnailBadgesContainer .ThumbnailBadgeContainer.updated .ThumbnailBadgeMain {
-   background: linear-gradient(125deg, #07940e, #1dd06d)
+ @media(hover:none) {
+   .LeftGamePromptCard .LeftGamePromptCardHeader .LeftGamePromptCardDismiss:active {
+     opacity: 1
+   }
```

#### 1049. `bundles/bloxd.io/main.css` (Changed code · before: `L15368-L15370` → after: `L15252-L15254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15252-L15254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15252-L15254) · [Before (L15368-L15370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15368-L15370)

```diff
- .ThumbnailBadgesContainer .ThumbnailBadgeContainer.limitedTimeGame,
- .ThumbnailBadgesContainer .ThumbnailBadgeContainer.new {
-   color: #fff
+ .LeftGamePromptCard .PlayerRows {
+   box-sizing: border-box;
+   padding: 0 .5rem
```

#### 1050. `bundles/bloxd.io/main.css` (Changed code · before: `L15373-L15375` → after: `L15257-L15258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15257-L15258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15257-L15258) · [Before (L15373-L15375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15373-L15375)

```diff
- .ThumbnailBadgesContainer .ThumbnailBadgeContainer.limitedTimeGame .ThumbnailBadgeMain,
- .ThumbnailBadgesContainer .ThumbnailBadgeContainer.new .ThumbnailBadgeMain {
-   background: linear-gradient(125deg, #cc1414, #e34f4f)
+ .LeftGamePromptCard .PlayerRows .ProfilePreview {
+   background-color: rgba(57, 73, 128, .35)
```

#### 1051. `bundles/bloxd.io/main.css` (Changed code · before: `L15378-L15379` → after: `L15261-L15266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15261-L15266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15261-L15266) · [Before (L15378-L15379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15378-L15379)

```diff
- .ThumbnailBadgesContainer .ThumbnailBadgeContainer.ranked {
-   color: #fff
+ .LeftGamePromptCard.LeftGamePromptCardInFlow {
+   background-color: #22283b;
+   border-radius: 0;
+   margin-bottom: 1rem;
+   padding: .6rem 0;
+   width: 100%
```

#### 1052. `bundles/bloxd.io/main.css` (Changed code · before: `L15382-L15383` → after: `L15269-L15271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15269-L15271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15269-L15271) · [Before (L15382-L15383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15382-L15383)

```diff
- .ThumbnailBadgesContainer .ThumbnailBadgeContainer.ranked .ThumbnailBadgeMain {
-   background: linear-gradient(125deg, #9b39d5, #ad50e3)
+ .LeftGamePromptCard.LeftGamePromptCardInFlow .PlayerRows {
+   display: grid;
+   grid-template-columns: repeat(auto-fill, minmax(14rem, 1fr))
```

#### 1053. `bundles/bloxd.io/main.css` (Changed code · before: `L15386-L15388` → after: `L15274-L15276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15274-L15276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15274-L15276) · [Before (L15386-L15388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15386-L15388)

```diff
- .ThumbnailBadgesContainer .ThumbnailBadgeContainer.custom,
- .ThumbnailBadgesContainer .ThumbnailBadgeContainer.popular {
-   color: #000
+ .GameBackgroundScreen.ReportBackgroundScreen {
+   background-color: rgba(26, 31, 46, .6);
+   z-index: 17
```

#### 1054. `bundles/bloxd.io/main.css` (Changed code · before: `L15391-L15393` → after: `L15279-L15287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15279-L15287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15279-L15287) · [Before (L15391-L15393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15391-L15393)

```diff
- .ThumbnailBadgesContainer .ThumbnailBadgeContainer.custom .ThumbnailBadgeMain,
- .ThumbnailBadgesContainer .ThumbnailBadgeContainer.popular .ThumbnailBadgeMain {
-   background: linear-gradient(125deg, #ffb914, #fcd373)
+ .GameBackgroundScreen.ReportBackgroundScreen .ReportPanel {
+   background-color: #303a59;
+   border: 1px solid #0f0f0f;
+   border-radius: 0;
+   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
+   color: #fff;
+   max-width: 80vw;
+   padding: 1.5rem;
+   text-align: center
```

#### 1055. `bundles/bloxd.io/main.css` (Changed code · before: `L15396-L15397` → after: `L15290-L15297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15290-L15297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15290-L15297) · [Before (L15396-L15397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15396-L15397)

```diff
- .ThumbnailBadgesContainer .ThumbnailBadgeContainer.playerCrafted {
-   color: #fff
+ .PromptGenericPopup.ReportCard {
+   display: flex;
+   flex-direction: column;
+   font-size: 1.25rem;
+   max-height: calc(100vh - 5rem);
+   max-height: calc(100dvh - 5rem);
+   max-width: none;
+   width: min(50rem, 80vw)
```

#### 1056. `bundles/bloxd.io/main.css` (Changed code · before: `L15400-L15401` → after: `L15300-L15301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15300-L15301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15300-L15301) · [Before (L15400-L15401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15400-L15401)

```diff
- .ThumbnailBadgesContainer .ThumbnailBadgeContainer.playerCrafted .ThumbnailBadgeMain {
-   background: linear-gradient(125deg, #463bd9, #545efa)
+ .PromptGenericPopup.ReportCard>* {
+   flex-shrink: 0
```

#### 1057. `bundles/bloxd.io/main.css` (Changed code · before: `L15404-L15405` → after: `L15304-L15311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15304-L15311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15304-L15311) · [Before (L15404-L15405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15404-L15405)

```diff
- .ThumbnailBadgesContainer .ThumbnailBadgeContainer.event {
-   color: #fff
+ .PromptGenericPopup.ReportCard .PromptGenericPopupSubtitle {
+   -webkit-box-orient: vertical;
+   -webkit-line-clamp: 2;
+   display: -webkit-box;
+   margin-bottom: 1rem;
+   overflow: hidden;
+   overflow-wrap: anywhere;
+   padding-bottom: 0
```

#### 1058. `bundles/bloxd.io/main.css` (Changed code · before: `L15408-L15409` → after: `L15314-L15317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15314-L15317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15314-L15317) · [Before (L15408-L15409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15408-L15409)

```diff
- .ThumbnailBadgesContainer .ThumbnailBadgeContainer.event .ThumbnailBadgeMain {
-   background: linear-gradient(125deg, #e8590c, #ff922b)
+ .PromptGenericPopup.ReportCard .ReportCardReasons {
+   flex-shrink: 1;
+   min-height: 0;
+   overflow-y: auto
```

#### 1059. `bundles/bloxd.io/main.css` (Changed code · before: `L15412-L15425` → after: `L15320-L15327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15320-L15327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15320-L15327) · [Before (L15412-L15425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15412-L15425)

```diff
- .ThumbnailBadgesContainer .ThumbnailBadgeContainer .ThumbnailBadgeMain {
-   align-items: center;
-   box-shadow: 2.4px 2.4px 3.2px rgba(0, 0, 0, .15);
-   display: flex;
-   font-size: .8rem;
-   font-weight: 800;
-   justify-content: center;
-   min-height: calc(var(--tag-size)*.6);
-   overflow: hidden;
-   padding-left: calc(var(--tag-size)/5);
-   padding-right: calc(var(--tag-size)/4);
-   text-shadow: none;
-   white-space: nowrap;
-   width: min-content
+ .PromptGenericPopup.ReportCard .ReportCardReasons .ReportCardReasonColumns {
+   column-count: 2;
+   column-gap: 1.5rem;
+   margin: 0 auto;
+   max-width: 100%;
+   text-align: left;
+   width: -moz-fit-content;
+   width: fit-content
```

#### 1060. `bundles/bloxd.io/main.css` (Changed code · before: `L15428-L15429` → after: `L15330-L15331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15330-L15331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15330-L15331) · [Before (L15428-L15429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15428-L15429)

```diff
- .ThumbnailBadgesContainer .ThumbnailBadgeContainer .ThumbnailBadgeMain .IndividualText {
-   display: block
+ .PromptGenericPopup.ReportCard .ReportCardReasons .ReportCardReasonColumns.OneColumn {
+   columns: auto
```

#### 1061. `bundles/bloxd.io/main.css` (Changed code · before: `L15432-L15438` → after: `L15334-L15337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15334-L15337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15334-L15337) · [Before (L15432-L15438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15432-L15438)

```diff
- .ForceRotateWrapper {
-   height: 500vh;
-   height: 500dvh;
-   overflow-y: auto;
-   pointer-events: none;
-   position: relative;
-   width: 100vw
+ @media(orientation:portrait)and (max-width:600px) {
+   .PromptGenericPopup.ReportCard .ReportCardReasons .ReportCardReasonColumns {
+     columns: auto
+   }
```

#### 1062. `bundles/bloxd.io/main.css` (Changed code · before: `L15441-L15459` → after: `L15340-L15348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15340-L15348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15340-L15348) · [Before (L15441-L15459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15441-L15459)

```diff
- .ForceRotatePrompt {
-   -webkit-backdrop-filter: blur(.3rem);
-   backdrop-filter: blur(.3rem);
-   background-color: rgba(34, 40, 59, .9);
-   display: grid;
-   font-size: 10rem;
-   grid-template-columns: fit-content(60%);
-   height: 140vh;
-   height: 140dvh;
-   left: -20vw;
-   place-content: center center;
-   place-items: center center;
-   pointer-events: all;
-   position: fixed;
-   text-align: center;
-   top: -20vh;
- ... (3 more removed lines; see GitHub link above)
+ .PromptGenericPopup.ReportCard .ReportCardReasons .ReportCardReason {
+   align-items: flex-start;
+   break-inside: avoid;
+   cursor: pointer;
+   display: flex;
+   gap: .75rem;
+   line-height: 1.3;
+   padding: .375rem 0;
+   page-break-inside: avoid
```

#### 1063. `bundles/bloxd.io/main.css` (Changed code · before: `L15462-L15465` → after: `L15351-L15360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15351-L15360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15351-L15360) · [Before (L15462-L15465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15462-L15465)

```diff
- .ForceRotateUprightPrompt {
-   -webkit-backdrop-filter: none;
-   backdrop-filter: none;
-   background-color: #22283b;
+ .PromptGenericPopup.ReportCard .ReportCardReasons .ReportCardReason input {
+   accent-color: #ffb914;
+   flex-shrink: 0;
+   font-size: inherit;
+   height: 1em;
+   margin: .15em 0 0;
+   width: 1em
+ }
+ 
+ .PromptGenericPopup.ReportCard .ReportCardDetails {
```

#### 1064. `bundles/bloxd.io/main.css` (Changed code · before: `L15467-L15470` → after: `L15362-L15369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15362-L15369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15362-L15369) · [Before (L15467-L15470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15467-L15470)

```diff
-   grid-template-columns: fit-content(84%);
-   padding: calc(20vh + var(--notchTop)) calc(20vw + var(--notchRight)) calc(20vh + var(--notchBottom)) calc(20vw + var(--notchLeft));
-   padding-bottom: calc(20dvh + var(--notchBottom));
-   padding-top: calc(20dvh + var(--notchTop))
+   font-size: inherit;
+   height: calc(4.5em + 1rem + 2px);
+   line-height: 1.5;
+   margin-top: 1rem;
+   padding: .5rem;
+   resize: none;
+   text-align: left;
+   width: 100%
```

#### 1065. `bundles/bloxd.io/main.css` (Changed code · before: `L15473-L15474` → after: `L15372-L15375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15372-L15375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15372-L15375) · [Before (L15473-L15474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15473-L15474)

```diff
- .ForceRotatePromptEntering>* {
-   visibility: hidden
+ @media(orientation:landscape)and (max-height:500px) {
+   .PromptGenericPopup.ReportCard .ReportCardDetails {
+     height: calc(3em + 1rem + 2px)
+   }
```

#### 1066. `bundles/bloxd.io/main.css` (Changed code · before: `L15477-L15480` → after: `L15378-L15383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15378-L15383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15378-L15383) · [Before (L15477-L15480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15477-L15480)

```diff
- .ForceRotatePromptOpaque {
-   -webkit-backdrop-filter: none;
-   backdrop-filter: none;
-   background-color: #22283b
+ .PromptGenericPopup.ReportCard .ReportCardDetailsNeeded {
+   color: #cfcfcf;
+   display: flex;
+   gap: 1rem;
+   justify-content: space-between;
+   padding-top: .25rem
```

#### 1067. `bundles/bloxd.io/main.css` (Changed code · before: `L15483-L15491` → after: `L15386-L15388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15386-L15388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15386-L15388) · [Before (L15483-L15491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15483-L15491)

```diff
- .ForceRotateGameStill {
-   height: 100vh;
-   height: 100dvh;
-   inset: 0;
-   object-fit: cover;
-   pointer-events: none;
-   position: fixed;
-   width: 100vw;
-   z-index: 17
+ .PromptGenericPopup.ReportCard .ReportCardDetailsNeeded .ReportCardDetailsCount {
+   flex-shrink: 0;
+   font-size: .85em
```

#### 1068. `bundles/bloxd.io/main.css` (Changed code · before: `L15494-L15495` → after: `L15391-L15394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15391-L15394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15391-L15394) · [Before (L15494-L15495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15494-L15495)

```diff
- .RotateScreenPrompt {
-   font-size: min(10rem, 13vw)
+ .PromptGenericPopup.ReportCard .ReportCardNote,
+ .PromptGenericPopup.ReportKeyBox .ReportCardNote {
+   color: #fcd373;
+   padding-top: 1rem
```

#### 1069. `bundles/bloxd.io/main.css` (Changed code · before: `L15498-L15500` → after: `L15397-L15402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15397-L15402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15397-L15402) · [Before (L15498-L15500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15498-L15500)

```diff
- .RotateScreenPrompt .ForceRotateIcon {
-   font-size: min(15rem, 20vw);
-   padding-bottom: min(5rem, 6.5vw)
+ .PromptGenericPopup.ReportKeyBox .ReportKeyRow {
+   align-items: center;
+   display: flex;
+   font-size: 1.25rem;
+   gap: 1.5rem;
+   justify-content: center
```

#### 1070. `bundles/bloxd.io/main.css` (Changed code · before: `L15503-L15505` → after: `L15405-L15413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15405-L15413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15405-L15413) · [Before (L15503-L15505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15503-L15505)

```diff
- .ForceRotateIcon {
-   font-size: 15rem;
-   padding-bottom: 5rem
+ .PromptGenericPopup.ReportKeyBox .ReportKeyRow .ReportKeyInner {
+   background-color: #303a59;
+   border: 1px solid #0f0f0f;
+   border-radius: 0;
+   overflow-x: auto;
+   padding: .5rem;
+   -webkit-user-select: all;
+   user-select: all;
+   white-space: nowrap
```

#### 1071. `bundles/bloxd.io/main.css` (Changed code · before: `L15508-L15513` → after: `L15416-L15417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15416-L15417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15416-L15417) · [Before (L15508-L15513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15508-L15513)

```diff
- .ForceRotateScrollIcon {
-   display: flex;
-   filter: invert(100%);
-   height: 17rem;
-   padding-bottom: 3rem;
-   position: relative
+ .PromptGenericPopup.ReportKeyBox .ReportKeyRow .ReportKeyCopyButton .ButtonBody {
+   padding: .75rem 1.5rem
```

#### 1072. `bundles/bloxd.io/main.css` (Changed code · before: `L15516-L15517` → after: `L15420-L15421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15420-L15421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15420-L15421) · [Before (L15516-L15517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15516-L15517)

```diff
- .ForceRotateEnterFullscreenButton {
-   font-size: 5rem
+ .PurchaseProtectionPopupScreen>.MiddleScreenPopupBackground {
+   container: purchaseProtectionScreen/size
```

#### 1073. `bundles/bloxd.io/main.css` (Changed code · before: `L15520-L15521` → after: `L15424-L15426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15424-L15426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15424-L15426) · [Before (L15520-L15521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15520-L15521)

```diff
- .ForceRotateEnterFullscreenButton.NewButton {
-   transition: none
+ .PurchaseProtectionPopup {
+   max-width: calc(100vw - 2rem);
+   width: 30rem
```

#### 1074. `bundles/bloxd.io/main.css` (Changed code · before: `L15524-L15525` → after: `L15429-L15435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15429-L15435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15429-L15435) · [Before (L15524-L15525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15524-L15525)

```diff
- .ForceRotateEnterFullscreenButton .ButtonBody {
-   padding: 2rem
+ .PurchaseProtectionPopup .PurchaseProtectionPopupInner {
+   --columnGap: 1.25rem;
+   align-items: stretch;
+   display: flex;
+   flex-direction: column;
+   gap: var(--columnGap);
+   text-align: center
```

#### 1075. `bundles/bloxd.io/main.css` (Changed code · before: `L15528-L15529` → after: `L15438-L15445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15438-L15445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15438-L15445) · [Before (L15528-L15529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15528-L15529)

```diff
- .ForceRotateScrollScreenText {
-   font-size: 8rem
+ @container purchaseProtectionScreen (max-height: 50rem) {
+   .PurchaseProtectionPopup .PurchaseProtectionPopupInner {
+     --columnGap: 0.75rem
+   }
+ 
+   .PurchaseProtectionPopup .PurchaseProtectionPopupInner .PurchasedItemTile {
+     --pictureHeight: 5rem
+   }
```

#### 1076. `bundles/bloxd.io/main.css` (Changed code · before: `L15532-L15533` → after: `L15448-L15451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15448-L15451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15448-L15451) · [Before (L15532-L15533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15532-L15533)

```diff
- .ForceBackgroundExitRotateWrapper {
-   margin-top: 2rem
+ @container purchaseProtectionScreen (max-height: 45rem) {
+   .PurchaseProtectionPopup .PurchaseProtectionPopupInner .PurchasedItemTile {
+     display: none
+   }
```

#### 1077. `bundles/bloxd.io/main.css` (Changed code · before: `L15536-L15541` → after: `L15454-L15463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15454-L15463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15454-L15463) · [Before (L15536-L15541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15536-L15541)

```diff
- .ForceRotateBackgroundExit {
-   -webkit-text-stroke: initial;
-   display: inline;
-   font-size: 1.5rem;
-   margin-top: 1rem;
-   padding: 2rem
+ @supports not (container-type:size) {
+   @media(max-height:700px) {
+     .PurchaseProtectionPopup .PurchaseProtectionPopupInner {
+       --columnGap: 0.75rem
+     }
+ 
+     .PurchaseProtectionPopup .PurchaseProtectionPopupInner .PurchasedItemTile {
+       --pictureHeight: 5rem
+     }
+   }
```

#### 1078. `bundles/bloxd.io/main.css` (Changed code · before: `L15544-L15545` → after: `L15466-L15467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15466-L15467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15466-L15467) · [Before (L15544-L15545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15544-L15545)

```diff
- .TurnPhonePrompt {
-   gap: min(2rem, 4vw)
+ .PurchaseProtectionPopup .PurchaseProtectionPopupInner .PurchaseProtectionPopupTitle {
+   font-size: 2rem
```

#### 1079. `bundles/bloxd.io/main.css` (Changed code · before: `L15548-L15553` → after: `L15470-L15471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15470-L15471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15470-L15471) · [Before (L15548-L15553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15548-L15553)

```diff
- .TurnPhonePrompt .TurningPhone {
-   aspect-ratio: 1;
-   display: grid;
-   padding-bottom: min(2rem, 3vw);
-   place-items: center;
-   width: min(36vw, 14rem)
+ .PurchaseProtectionPopup .PurchaseProtectionPopupInner .PurchaseProtectionPopupBody {
+   font-size: 1.25rem
```

#### 1080. `bundles/bloxd.io/main.css` (Changed code · before: `L15556-L15563` → after: `L15474-L15479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15474-L15479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15474-L15479) · [Before (L15556-L15563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15556-L15563)

```diff
- .TurnPhonePrompt .TurningPhone .TurningPhoneBody {
-   animation: TurningPhoneTurn 2.8s ease-in-out infinite;
-   background-color: #333;
-   border: max(4px, 1.1vw) solid #f2f2f2;
-   box-sizing: border-box;
-   height: 92%;
-   padding: 10% 8%;
-   width: 50%
+ @media(pointer:coarse) {
+   .PurchaseProtectionPopup .PurchaseProtectionPopupInner>.TextLinkButton:before {
+     content: "";
+     inset: max(-1*var(--columnGap), min(0px, (100% - 44px)/2)) min(0px, (100% - 44px)/2) max(-1*1rem, min(min(0px, (100% - 44px)/2), 100% - 44px - max(-1 * var(--columnGap), min(0px, (100% - 44px)/2))));
+     position: absolute
+   }
```

#### 1081. `bundles/bloxd.io/main.css` (Changed code · before: `L15566-L15569` → after: `L15482-L15484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15482-L15484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15482-L15484) · [Before (L15566-L15569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15566-L15569)

```diff
- .TurnPhonePrompt .TurningPhone .TurningPhoneBody .TurningPhoneScreen {
-   background: linear-gradient(270deg, #85baff 0 58%, #1dd06d 58% 72%, #e8590c 72%);
-   height: 100%;
-   width: 100%
+ .PurchaseProtectionPopup .PurchaseProtectionPopupInner .PurchaseProtectionPopupRefused {
+   color: #ff8a80;
+   font-size: 1.2rem
```

#### 1082. `bundles/bloxd.io/main.css` (Changed code · before: `L15572-L15576` → after: `L15487-L15491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15487-L15491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15487-L15491) · [Before (L15572-L15576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15572-L15576)

```diff
- @media(prefers-reduced-motion:reduce) {
-   .TurnPhonePrompt .TurningPhone .TurningPhoneBody {
-     animation: none;
-     transform: rotate(-90deg)
-   }
+ .PurchasedItemTile {
+   --pictureHeight: 8rem;
+   align-self: center;
+   box-sizing: border-box;
+   width: min(100%, 14rem)
```

#### 1083. `bundles/bloxd.io/main.css` (Changed code · before: `L15579-L15581` → after: `L15494-L15495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15494-L15495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15494-L15495) · [Before (L15579-L15581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15579-L15581)

```diff
- .TurnPhonePrompt .TurnPhoneTitle {
-   font-size: min(10rem, 9vw);
-   line-height: 1.15
+ .PurchasedItemTile.PremiumCurrencyBundle .PremiumCurrencyBundlePile {
+   height: var(--pictureHeight)
```

#### 1084. `bundles/bloxd.io/main.css` (Changed code · before: `L15584-L15591` → after: `L15498-L15507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15498-L15507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15498-L15507) · [Before (L15584-L15591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15584-L15591)

```diff
- .TurnPhonePrompt .TurnPhoneLockLink {
-   color: #cfcfcf;
-   display: grid;
-   font-size: max(13px, 3.3vw);
-   min-height: 44px;
-   padding: 0 1rem;
-   place-items: center;
-   text-decoration: underline
+ .PurchasedItemTile.PurchasedItemTileHyperRank {
+   align-items: center;
+   background: radial-gradient(circle at 78% 42%, #2e80ee, transparent 50%), linear-gradient(135deg, #1a1f2e, #222a9f 58%, #2671d7);
+   border: 1px solid #4f94f1;
+   border-radius: 0;
+   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
+   display: flex;
+   flex-direction: column;
+   gap: .6rem;
+   padding: .8rem .6rem .6rem
```

#### 1085. `bundles/bloxd.io/main.css` (Changed code · before: `L15594-L15595` → after: `L15510-L15514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15510-L15514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15510-L15514) · [Before (L15594-L15595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15594-L15595)

```diff
- .TurnPhonePrompt .TurnPhoneLockLink.TurnPhoneLockLinkWaiting {
-   visibility: hidden
+ .PurchasedItemTile.PurchasedItemTileHyperRank .PurchasedItemTileRankName {
+   color: #fff;
+   font-size: 1.4rem;
+   font-weight: 900;
+   text-shadow: -2px -2px 0 #1a1f2e, -2px -1px 0 #1a1f2e, -2px 0 0 #1a1f2e, -2px 1px 0 #1a1f2e, -2px 2px 0 #1a1f2e, -1px -2px 0 #1a1f2e, -1px -1px 0 #1a1f2e, -1px 0 0 #1a1f2e, -1px 1px 0 #1a1f2e, -1px 2px 0 #1a1f2e, 0 -2px 0 #1a1f2e, 0 -1px 0 #1a1f2e, 0 0 0 #1a1f2e, 0 1px 0 #1a1f2 … [truncated]
```

#### 1086. `bundles/bloxd.io/main.css` (Changed code · before: `L15598-L15602` → after: `L15517-L15519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15517-L15519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15517-L15519) · [Before (L15598-L15602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15598-L15602)

```diff
- .TurnPhonePrompt .TurnPhoneLockHelp {
-   grid-gap: min(1rem, 2vw);
-   display: grid;
-   gap: min(1rem, 2vw);
-   justify-items: center
+ .PurchasedItemTile.PurchasedItemTileHyperRank .PurchasedItemTileRankName .svg-inline--fa,
+ .PurchasedItemTile.PurchasedItemTileHyperRank .PurchasedItemTileRankName.svg-inline--fa {
+   paint-order: stroke fill
```

#### 1087. `bundles/bloxd.io/main.css` (Changed code · before: `L15605-L15612` → after: `L15522-L15527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15522-L15527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15522-L15527) · [Before (L15605-L15612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15605-L15612)

```diff
- .TurnPhonePrompt .RotationLockPicture {
-   aspect-ratio: 1;
-   background-color: #303a59;
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   display: grid;
-   place-items: center;
-   width: max(52px, 13vw)
+ .PurchasedItemTile.PurchasedItemTileHyperRank .PurchasedItemTileRankName .svg-inline--fa path:only-of-type,
+ .PurchasedItemTile.PurchasedItemTileHyperRank .PurchasedItemTileRankName.svg-inline--fa path:only-of-type {
+   stroke: #1a1f2e;
+   vector-effect: non-scaling-stroke;
+   stroke-width: 4px;
+   stroke-linejoin: round
```

#### 1088. `bundles/bloxd.io/main.css` (Changed code · before: `L15615-L15616` → after: `L15530-L15532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15530-L15532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15530-L15532) · [Before (L15615-L15616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15615-L15616)

```diff
- .TurnPhonePrompt .RotationLockPicture>* {
-   grid-area: 1/1
+ .PurchasedItemTile.PurchasedItemTileHyperRank .PurchasedItemTileStage {
+   height: var(--pictureHeight);
+   width: 100%
```

#### 1089. `bundles/bloxd.io/main.css` (Changed code · before: `L15619-L15621` → after: `L15535-L15541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15535-L15541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15535-L15541) · [Before (L15619-L15621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15619-L15621)

```diff
- .TurnPhonePrompt .RotationLockPicture .RotationLockArrow {
-   color: #cfcfcf;
-   font-size: max(34px, 8.5vw)
+ .HyperRankStage {
+   align-items: center;
+   display: flex;
+   flex-direction: column;
+   justify-content: flex-end;
+   min-height: 0;
+   position: relative
```

#### 1090. `bundles/bloxd.io/main.css` (Changed code · before: `L15624-L15626` → after: `L15544-L15548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15544-L15548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15544-L15548) · [Before (L15624-L15626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15624-L15626)

```diff
- .TurnPhonePrompt .RotationLockPicture .RotationLockLock {
-   color: #ff8a80;
-   font-size: max(14px, 3.4vw)
+ .HyperRankStage .HyperRankStageGlow {
+   background: radial-gradient(ellipse at 50% 80%, #2671d7, transparent 60%);
+   inset: 0;
+   pointer-events: none;
+   position: absolute
```

#### 1091. `bundles/bloxd.io/main.css` (Changed code · before: `L15629-L15633` → after: `L15551-L15558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15551-L15558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15551-L15558) · [Before (L15629-L15633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15629-L15633)

```diff
- .TurnPhonePrompt .TurnPhoneHint {
-   color: #cfcfcf;
-   font-size: max(14px, 3.6vw);
-   line-height: 1.35;
-   max-width: 80vw
+ .HyperRankStage .HyperRankStageStandIn {
+   filter: drop-shadow(0 .4rem .4rem rgba(26, 31, 46, .6));
+   height: 62%;
+   left: 50%;
+   position: absolute;
+   top: 12%;
+   transition: opacity .2s;
+   translate: -50% 0
```

#### 1092. `bundles/bloxd.io/main.css` (Changed code · before: `L15636-L15639` → after: `L15561-L15565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15561-L15565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15561-L15565) · [Before (L15636-L15639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15636-L15639)

```diff
- .TurnPhonePrompt .TurnPhonePlayUpright {
-   font-size: max(15px, 4vw);
-   margin-top: min(3rem, 5vw);
-   min-height: 44px
+ .HyperRankStage .HyperRankStageLive {
+   inset: 0;
+   pointer-events: none;
+   position: absolute;
+   visibility: hidden
```

#### 1093. `bundles/bloxd.io/main.css` (Changed code · before: `L15642` → after: `L15568-L15573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15568-L15573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15568-L15573) · [Before (L15642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15642)

```diff
- @keyframes TurningPhoneTurn {
+ .HyperRankStage .HyperRankStageLive .CharCustomisationPreview,
+ .HyperRankStage .HyperRankStageLive .CharCustomisationPreviewCanvas {
+   height: 100%;
+   outline: none;
+   width: 100%
+ }
```

#### 1094. `bundles/bloxd.io/main.css` (Changed code · before: `L15644-L15647` → after: `L15575-L15579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15575-L15579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15575-L15579) · [Before (L15644-L15647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15644-L15647)

```diff
-   0%,
-   18% {
-     transform: rotate(0deg)
-   }
+ .HyperRankStage .HyperRankStageLive.HyperRankStageTurnable {
+   cursor: grab;
+   pointer-events: auto;
+   touch-action: pan-y
+ }
```

#### 1095. `bundles/bloxd.io/main.css` (Changed code · before: `L15649-L15652` → after: `L15581-L15583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15581-L15583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15581-L15583) · [Before (L15649-L15652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15649-L15652)

```diff
-   42%,
-   78% {
-     transform: rotate(-90deg)
-   }
+ .HyperRankStage .HyperRankStageLive.HyperRankStageTurnable:active {
+   cursor: grabbing
+ }
```

#### 1096. `bundles/bloxd.io/main.css` (Changed code · before: `L15654-L15656` → after: `L15585-L15586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15585-L15586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15585-L15586) · [Before (L15654-L15656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15654-L15656)

```diff
-   to {
-     transform: rotate(0deg)
-   }
+ .HyperRankStage .HyperRankStageLive.HyperRankStageTurnable .CharCustomisationPreview {
+   pointer-events: none
```

#### 1097. `bundles/bloxd.io/main.css` (Changed code · before: `L15659-L15664` → after: `L15589-L15590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15589-L15590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15589-L15590) · [Before (L15659-L15664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15659-L15664)

```diff
- .ForceRotateRefused {
-   grid-gap: .75rem;
-   display: grid;
-   gap: .75rem;
-   justify-items: center;
-   margin-top: 2.5rem
+ .HyperRankStage.HyperRankStageDrawn .HyperRankStageLive {
+   visibility: visible
```

#### 1098. `bundles/bloxd.io/main.css` (Changed code · before: `L15667-L15672` → after: `L15593-L15594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15593-L15594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15593-L15594) · [Before (L15667-L15672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15667-L15672)

```diff
- .ForceRotateRefused .ForceRotatePlayWindowed {
-   -webkit-text-stroke: initial;
-   font-size: max(13px, 1.6rem);
-   font-weight: 600;
-   min-height: 44px;
-   text-shadow: none
+ .HyperRankStage.HyperRankStageDrawn .HyperRankStageStandIn {
+   opacity: 0
```

#### 1099. `bundles/bloxd.io/main.css` (Changed code · before: `L15675-L15678` → after: `L15597-L15601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15597-L15601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15597-L15601) · [Before (L15675-L15678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15675-L15678)

```diff
- .ForceRotateRefused .ForceRotateRefusedNote {
-   -webkit-text-stroke: initial;
-   color: #cfcfcf;
-   font-size: max(11px, 1.2rem)
+ .HyperRankStage .HyperRankStageFloor {
+   background: radial-gradient(ellipse at 50% 50%, rgba(26, 31, 46, .6), transparent 70%);
+   height: 1.2rem;
+   position: relative;
+   width: 70%
```

#### 1100. `bundles/bloxd.io/main.css` (Changed code · before: `L15681` → after: `L15604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15604) · [Before (L15681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15681)

```diff
- .PopupsBlockedHelp {
+ .LiveStreamPromotion {
```

#### 1101. `bundles/bloxd.io/main.css` (Changed code · before: `L15683-L15687` → after: `L15606-L15610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15606-L15610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15606-L15610) · [Before (L15683-L15687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15683-L15687)

```diff
-   -webkit-backdrop-filter: blur(4px);
-   backdrop-filter: blur(4px);
-   background-color: rgba(26, 31, 46, .85);
-   box-sizing: border-box;
-   color: #fff;
+   background: #22283b;
+   border: 1px solid #0f0f0f;
+   border-radius: 0;
+   bottom: max(var(--notchBottom), 1rem);
+   cursor: pointer;
```

#### 1102. `bundles/bloxd.io/main.css` (Changed code · before: `L15689-L15694` → after: `L15612-L15614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15612-L15614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15612-L15614) · [Before (L15689-L15694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15689-L15694)

```diff
-   flex-direction: column;
-   gap: min(3vh, 18px);
-   inset: 0;
-   justify-content: center;
-   padding: max(12px, env(safe-area-inset-top)) max(16px, env(safe-area-inset-right)) max(12px, env(safe-area-inset-bottom)) max(16px, env(safe-area-inset-left));
-   pointer-events: all;
+   gap: 1rem;
+   left: max(var(--notchLeft), 1rem);
+   padding: .9rem 1.5rem;
```

#### 1103. `bundles/bloxd.io/main.css` (Changed code · before: `L15696-L15697` → after: `L15616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15616) · [Before (L15696-L15697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15696-L15697)

```diff
-   text-align: center;
-   z-index: 22
+   z-index: 5
```

#### 1104. `bundles/bloxd.io/main.css` (Changed code · before: `L15700-L15701` → after: `L15619-L15622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15619-L15622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15619-L15622) · [Before (L15700-L15701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15700-L15701)

```diff
- .PopupsBlockedHelp .PopupsBlockedHelpTitle {
-   font-size: clamp(22px, 6vmin, 36px)
+ @media(hover:hover) {
+   .LiveStreamPromotion:hover {
+     background: #303a59
+   }
```

#### 1105. `bundles/bloxd.io/main.css` (Changed code · before: `L15704-L15708` → after: `L15625-L15626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15625-L15626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15625-L15626) · [Before (L15704-L15708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15704-L15708)

```diff
- .PopupsBlockedHelp .PopupsBlockedHelpStep {
-   color: #f2f2f2;
-   font-size: clamp(15px, 4vmin, 20px);
-   font-weight: 800;
-   max-width: min(92vw, 460px)
+ .LiveStreamPromotion.pad-focused {
+   background: #303a59
```

#### 1106. `bundles/bloxd.io/main.css` (Changed code · before: `L15711-L15714` → after: `L15629-L15632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15629-L15632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15629-L15632) · [Before (L15711-L15714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15711-L15714)

```diff
- .PopupsBlockedHelp .PopupsBlockedHelpOk {
-   font-size: clamp(16px, 4.5vmin, 22px);
-   min-height: 44px;
-   min-width: 140px
+ @media(hover:none) {
+   .LiveStreamPromotion:active {
+     background: #303a59
+   }
```

#### 1107. `bundles/bloxd.io/main.css` (Changed code · before: `L15717-L15720` → after: `L15635-L15638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15635-L15638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15635-L15638) · [Before (L15717-L15720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15717-L15720)

```diff
- .PopupsBlockedHelp .PopupsBlockedPicture {
-   display: flex;
-   justify-content: center;
-   width: min(88vw, 400px)
+ .LiveStreamPromotion .LiveStreamPromotionIcon {
+   border-radius: 0;
+   height: 5.25rem;
+   width: 5.25rem
```

#### 1108. `bundles/bloxd.io/main.css` (Changed code · before: `L15723-L15725` → after: `L15641-L15643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15641-L15643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15641-L15643) · [Before (L15723-L15725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15723-L15725)

```diff
- .PopupsBlockedHelp .PopupsBlockedPicture svg {
-   max-height: min(34vh, 180px);
-   width: 100%
+ .LiveStreamPromotion .LiveStreamPromotionInfo {
+   display: flex;
+   flex-direction: column
```

#### 1109. `bundles/bloxd.io/main.css` (Changed code · before: `L15728-L15729` → after: `L15646-L15647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15646-L15647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15646-L15647) · [Before (L15728-L15729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15728-L15729)

```diff
- .PopupsBlockedHelp .PopupsBlockedPicture .PopupsBlockedBar {
-   fill: #3c4b68
+ .LiveStreamPromotion .LiveStreamPromotionTitle {
+   font-size: 1.4rem
```

#### 1110. `bundles/bloxd.io/main.css` (Changed code · before: `L15732-L15733` → after: `L15650-L15652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15650-L15652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15650-L15652) · [Before (L15732-L15733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15732-L15733)

```diff
- .PopupsBlockedHelp .PopupsBlockedPicture .PopupsBlockedRow {
-   fill: #303a59
+ .LiveStreamPromotion .LiveStreamPromotionChannel {
+   color: #f2f2f2;
+   font-size: 1.3rem
```

#### 1111. `bundles/bloxd.io/main.css` (Changed code · before: `L15736-L15741` → after: `L15655-L15657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15655-L15657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15655-L15657) · [Before (L15736-L15741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15736-L15741)

```diff
- .PopupsBlockedHelp .PopupsBlockedPicture .PopupsBlockedAction,
- .PopupsBlockedHelp .PopupsBlockedPicture .PopupsBlockedHeading,
- .PopupsBlockedHelp .PopupsBlockedPicture .PopupsBlockedLabel {
-   fill: #fff;
-   font-family: system-ui, -apple-system, sans-serif;
-   font-size: 15px
+ .LiveStreamPromotion .LiveStreamPromotionTime {
+   color: #f2f2f2;
+   font-size: 1.85rem
```

#### 1112. `bundles/bloxd.io/main.css` (Changed code · before: `L15744-L15745` → after: `L15660-L15666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15660-L15666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15660-L15666) · [Before (L15744-L15745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15744-L15745)

```diff
- .PopupsBlockedHelp .PopupsBlockedPicture .PopupsBlockedHeading {
-   font-weight: 800
+ .LiveStreamPromotion .LiveStreamPromotionLiveBadge {
+   background: #e34f4f;
+   color: #fff;
+   font-size: 1.5rem;
+   font-weight: 700;
+   margin-left: .35rem;
+   padding: .15rem .6rem
```

#### 1113. `bundles/bloxd.io/main.css` (Changed code · before: `L15748-L15750` → after: `L15669-L15671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15669-L15671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15669-L15671) · [Before (L15748-L15750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15748-L15750)

```diff
- .PopupsBlockedHelp .PopupsBlockedPicture .PopupsBlockedAction {
-   fill: #85baff;
-   font-weight: 800
+ .UnstyledA {
+   color: #fff;
+   text-decoration: none
```

#### 1114. `bundles/bloxd.io/main.css` (Changed code · before: `L15753-L15754` → after: `L15674-L15677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15674-L15677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15674-L15677) · [Before (L15753-L15754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15753-L15754)

```diff
- .PopupsBlockedHelp .PopupsBlockedPicture .PopupsBlockedSwitchOn {
-   fill: #1dd06d
+ .AdBannerContainer {
+   display: flex;
+   pointer-events: none;
+   position: relative
```

#### 1115. `bundles/bloxd.io/main.css` (Changed code · before: `L15757-L15758` → after: `L15680-L15681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15680-L15681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15680-L15681) · [Before (L15757-L15758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15757-L15758)

```diff
- .PopupsBlockedHelp .PopupsBlockedPicture .PopupsBlockedSwitchKnob {
-   fill: #fff
+ .AdBannerContainer.AdBannerContainerHoldsFrame {
+   padding: calc(var(--contrast-border-top)*var(--ad-banner-scale, 0)) calc(var(--contrast-border-right)*var(--ad-banner-scale, 0)) calc(var(--contrast-border-bottom)*var(--ad-banner-scale, 0)) calc(var(--contrast-border-left)*var(--ad-banner-scale, 0))
```

#### 1116. `bundles/bloxd.io/main.css` (Changed code · before: `L15761-L15764` → after: `L15684-L15685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15684-L15685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15684-L15685) · [Before (L15761-L15764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15761-L15764)

```diff
- .PopupsBlockedHelp .PopupsBlockedPicture .PopupsBlockedIconFrame {
-   fill: none;
-   stroke: #f2f2f2;
-   stroke-width: 2.5
+ .AdBannerContainer.AdBannerContainerHoldsFrame .AdBannerSlot>.AdBanner.AdBannerExtraContrast {
+   margin: calc(var(--contrast-border-top)*-1) calc(var(--contrast-border-right)*-1) calc(var(--contrast-border-bottom)*-1) calc(var(--contrast-border-left)*-1) !important
```

#### 1117. `bundles/bloxd.io/main.css` (Changed code · before: `L15767-L15770` → after: `L15688-L15689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15688-L15689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15688-L15689) · [Before (L15767-L15770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15767-L15770)

```diff
- .PopupsBlockedHelp .PopupsBlockedPicture .PopupsBlockedIconSlash {
-   stroke: #fc6464;
-   stroke-width: 3;
-   stroke-linecap: round
+ .AdBannerContainer.AdBannerContainerHoldsFrame .AdBannerSlot>.AdBanner.AdBannerExtraContrast.AdBannerAwaitingAd {
+   margin: 0 !important
```

#### 1118. `bundles/bloxd.io/main.css` (Changed code · before: `L15773-L15779` → after: `L15692-L15697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15692-L15697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15692-L15697) · [Before (L15773-L15779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15773-L15779)

```diff
- .PopupsBlockedHelp .PopupsBlockedPicture .PopupsBlockedTarget {
-   fill: none;
-   stroke: #ffb914;
-   stroke-width: 4;
-   animation: PopupsBlockedPulse 1.2s ease-in-out infinite;
-   transform-box: fill-box;
-   transform-origin: center
+ .AdBannerContainer .AdBannerExtraContrastAnchorBottom,
+ .AdBannerContainer.AdBannerExtraContrastAnchorBottom {
+   --contrast-border-top: 1rem;
+   --contrast-border-right: 1.5rem;
+   --contrast-border-bottom: 0.5rem;
+   --contrast-border-left: 1.5rem
```

#### 1119. `bundles/bloxd.io/main.css` (Changed code · before: `L15782-L15785` → after: `L15700-L15705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15700-L15705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15700-L15705) · [Before (L15782-L15785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15782-L15785)

```diff
- @media(prefers-reduced-motion:reduce) {
-   .PopupsBlockedHelp .PopupsBlockedPicture .PopupsBlockedTarget {
-     animation: none
-   }
+ .AdBannerContainer .AdBannerExtraContrastAnchorTop,
+ .AdBannerContainer.AdBannerExtraContrastAnchorTop {
+   --contrast-border-top: 0.5rem;
+   --contrast-border-right: 1.5rem;
+   --contrast-border-bottom: 1rem;
+   --contrast-border-left: 1.5rem
```

#### 1120. `bundles/bloxd.io/main.css` (Changed code · before: `L15788` → after: `L15708-L15714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15708-L15714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15708-L15714) · [Before (L15788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15788)

```diff
- @keyframes PopupsBlockedPulse {
+ .AdBannerContainer .AdBannerExtraContrastAnchorLeft,
+ .AdBannerContainer.AdBannerExtraContrastAnchorLeft {
+   --contrast-border-top: 1rem;
+   --contrast-border-right: 1.5rem;
+   --contrast-border-bottom: 1.5rem;
+   --contrast-border-left: 0.5rem
+ }
```

#### 1121. `bundles/bloxd.io/main.css` (Changed code · before: `L15790-L15794` → after: `L15716-L15722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15716-L15722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15716-L15722) · [Before (L15790-L15794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15790-L15794)

```diff
-   0%,
-   to {
-     opacity: 1;
-     transform: scale(1)
-   }
+ .AdBannerContainer .AdBannerExtraContrastAnchorRight,
+ .AdBannerContainer.AdBannerExtraContrastAnchorRight {
+   --contrast-border-top: 1rem;
+   --contrast-border-right: 0.5rem;
+   --contrast-border-bottom: 1.5rem;
+   --contrast-border-left: 1.5rem
+ }
```

#### 1122. `bundles/bloxd.io/main.css` (Changed code · before: `L15796-L15799` → after: `L15724-L15725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15724-L15725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15724-L15725) · [Before (L15796-L15799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15796-L15799)

```diff
-   50% {
-     opacity: .55;
-     transform: scale(1.1)
-   }
+ .AdBannerContainer .AdBannerSlot {
+   contain: layout
```

#### 1123. `bundles/bloxd.io/main.css` (Changed code · before: `L15802-L15803` → after: `L15728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15728) · [Before (L15802-L15803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15802-L15803)

```diff
- .GenericVideoWrapper {
-   align-items: center;
+ .AdBannerContainer .VisibilityTimer {
```

#### 1124. `bundles/bloxd.io/main.css` (Changed code · before: `L15809-L15813` → after: `L15744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15744) · [Before (L15809-L15813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15809-L15813)

```diff
-   left: 0;
-   position: fixed;
-   top: 0;
-   width: 100vw;
-   z-index: 99
+   position: absolute
```

#### 1125. `bundles/bloxd.io/main.css` (Changed code · before: `L15816-L15822` → after: `L15747-L15749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15747-L15749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15747-L15749) · [Before (L15816-L15822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15816-L15822)

```diff
- .GenericVideoWrapper .LogoLoader {
-   font-size: 3rem;
-   left: 50%;
-   position: absolute;
-   top: 50%;
-   transform: translate(-50%, -50%);
-   z-index: 1
+ .AdBannerContainer .AdBannerLoader {
+   font-size: 2rem;
+   z-index: 3
```

#### 1126. `bundles/bloxd.io/main.css` (Changed code · before: `L15825-L15829` → after: `L15752-L15755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R15752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L15752-L15755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.css#L15752-L15755) · [Before (L15825-L15829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.css#L15825-L15829)

```diff
- .GenericVideoWrapper .GenericVideo {
-   height: 600px;
-   position: relative;
-   width: 900px;
-   z-index: 2
+ .AdBannerContainer .AdBannerLoader.AdBannerLoaderExtraContrast {
+   background-color: #f2f2f2;
+   outline: 1px solid #000;
+   padding: var(--contrast-border-top) var(--contrast-border-right) var(--contrast-border-bottom) var(--contrast-border-left)
```
