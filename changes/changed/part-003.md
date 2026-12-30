# Changed — Bundle Modifications Report (Part 003 / 092)

- **Updated at**: `2026-12-31T00:15 JST`
- **Part**: `3 / 92` (**373** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 002](part-002.md) · [Part 004 →](part-004.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/183.css` (vzkonn.8dead62b → f61kqq.249dffbe · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/css/183.css` (114 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149)

#### 88. `bundles/preprod.bloxd.io/chunks/css/183.css` (Changed code · before: `L535-L537` → after: `L584-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149) · [After (L584-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/183.css#L584-L586) · [Before (L535-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/183.css#L535-L537)

```diff
- .MetaInventoryGiftPopup .MetaInventoryGiftPopupError {
-   color: #f39898;
-   font-size: 1.1rem
+ .PlayerProfileLogin.PlayerProfileLoginQuiet .PlayerProfileLoginRow .PlayerProfileLoginRowText .PlayerProfileLoginRowSubtitle {
+   color: #d2d2d2;
+   font-size: .85rem
```

#### 89. `bundles/preprod.bloxd.io/chunks/css/183.css` (Changed code · before: `L540` → after: `L589-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149) · [After (L589-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/183.css#L589-L606) · [Before (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/183.css#L540)

```diff
- .MetaInventoryOwnedTag {
+ .PlayerProfileLogin.PlayerProfileLoginQuiet .PlayerProfileLoginRow .PlayerProfileLoginRowArrow {
+   color: #d2d2d2;
+   flex-shrink: 0;
+   transition: transform .15s
+ }
+ 
+ .PlayerProfileLogin.PlayerProfileLoginQuiet .PlayerProfileLoginRow[aria-expanded=true] .PlayerProfileLoginRowArrow {
+   transform: rotate(180deg)
+ }
+ 
+ .PlayerProfileLogin.PlayerProfileLoginQuiet .PlayerProfileLoginOptions {
+   display: flex;
+   flex-direction: column;
+   gap: .75rem;
+   padding: 0 .25rem
+ }
+ ... (2 more added lines; see GitHub link above)
```

#### 90. `bundles/preprod.bloxd.io/chunks/css/183.css` (Changed code · before: `L542-L548` → after: `L608-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149) · [After (L608-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/183.css#L608-L612) · [Before (L542-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/183.css#L542-L548)

```diff
-   background: #2e80ee;
-   color: #fff;
-   display: inline-flex;
-   font-size: .75rem;
-   gap: .25rem;
-   padding: .05rem .35rem;
-   white-space: nowrap
+   align-self: center;
+   display: flex;
+   font-size: 1.1rem;
+   gap: .5rem;
+   justify-content: center
```

#### 91. `bundles/preprod.bloxd.io/chunks/css/183.css` (Changed code · before: `L551-L552` → after: `L615-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149) · [After (L615-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/183.css#L615-L623) · [Before (L551-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/183.css#L551-L552)

```diff
- .MetaInventoryAddedLine,
- .MetaInventoryOwnedLine {
+ @media(pointer:coarse) {
+   .PlayerProfileLogin .PlayerProfileLoginSignOut {
+     box-sizing: border-box;
+     min-height: 44px;
+     min-width: 44px
+   }
+ }
+ 
+ .MetaInventoryItemArt {
```

#### 92. `bundles/preprod.bloxd.io/chunks/css/183.css` (Changed code · before: `L554` → after: `L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149) · [After (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/183.css#L625) · [Before (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/183.css#L554)

```diff
-   color: #82b3f5;
+   background-color: #2e3a66;
```

#### 93. `bundles/preprod.bloxd.io/chunks/css/183.css` (Changed code · before: `L556-L557` → after: `L627-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149) · [After (L627-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/183.css#L627-L632) · [Before (L556-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/183.css#L556-L557)

```diff
-   font-size: .9rem;
-   gap: .4rem
+   flex-shrink: 0;
+   font-size: 2.6rem;
+   height: 4.5rem;
+   justify-content: center;
+   position: relative;
+   width: 4.5rem
```

#### 94. `bundles/preprod.bloxd.io/chunks/css/183.css` (Changed code · before: `L560-L561` → after: `L635-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149) · [After (L635-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/183.css#L635-L642) · [Before (L560-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/183.css#L560-L561)

```diff
- .MetaInventoryTutorialText {
-   align-items: flex-start;
+ .MetaInventoryItemArt .MetaInventoryItemArtPicture {
+   height: 85%;
+   object-fit: contain;
+   width: 85%
+ }
+ 
+ .MetaInventoryItemArt .SeasonPassRewardIcon {
+   align-items: center;
```

#### 95. `bundles/preprod.bloxd.io/chunks/css/183.css` (Changed code · before: `L563` → after: `L644-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149) · [After (L644-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/183.css#L644-L646) · [Before (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/183.css#L563)

```diff
-   gap: .5rem
+   height: 100%;
+   justify-content: center;
+   width: 100%
```

#### 96. `bundles/preprod.bloxd.io/chunks/css/183.css` (Changed code · before: `L566-L568` → after: `L649-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149) · [After (L649-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/183.css#L649-L657) · [Before (L566-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/183.css#L566-L568)

```diff
- .MetaInventoryTutorialText .ItemsIcon {
-   height: 1.5rem;
-   width: 1.5rem
+ .MetaInventoryItemArt .MetaInventoryItemCount {
+   background-color: #2e3a66;
+   border: 1px solid #101010;
+   bottom: -.4rem;
+   font-size: .95rem;
+   line-height: 1.4;
+   padding: 0 .3rem;
+   position: absolute;
+   right: -.4rem
```

#### 97. `bundles/preprod.bloxd.io/chunks/css/183.css` (Changed code · before: `L571-L574` → after: `L660-L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149) · [After (L660-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/183.css#L660-L712) · [Before (L571-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/183.css#L571-L574)

```diff
- .MetaInventoryTutorialIcon {
-   height: 4rem;
-   margin: 0 auto;
-   width: 4rem
+ .MetaInventoryPage {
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
+ }
+ 
+ .MetaInventoryPage .MetaInventoryPageBackground {
+   background-color: #1d2540;
+   inset: 0;
+ ... (37 more added lines; see GitHub link above)
```

#### 98. `bundles/preprod.bloxd.io/chunks/css/183.css` (Changed code · before: `L577` → after: `L715-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149R715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149) · [After (L715-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/183.css#L715-L716) · [Before (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/183.css#L577)

```diff
- .tooltip-container.TutorialStep {
+ .MetaInventoryPage .MetaInventoryPageBody {
+   box-sizing: border-box;
```

#### 99. `bundles/preprod.bloxd.io/chunks/css/183.css` (Changed code · before: `L580` → after: `L719-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149) · [After (L719-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/183.css#L719-L734) · [Before (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/183.css#L580)

```diff
-   font-size: 1rem;
+   gap: 1.5rem;
+   padding: 0 1.5rem 2rem;
+   width: 100%
+ }
+ 
+ @media(orientation:portrait)and (max-width:600px) {
+   .MetaInventoryPage .MetaInventoryPageBody {
+     padding: 0 .75rem 1.5rem
+   }
+ }
+ 
+ .MetaInventoryPage .MetaInventoryPageBody .MetaInventoryPageTitle {
+   align-items: center;
+   display: flex;
+   font-size: 2rem;
+   font-weight: inherit;
```

#### 100. `bundles/preprod.bloxd.io/chunks/css/183.css` (Changed code · before: `L582-L583` → after: `L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149R736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149) · [After (L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/183.css#L736) · [Before (L582-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/183.css#L582-L583)

```diff
-   max-width: 18rem;
-   padding: .6rem .75rem
+   margin: 0
```

#### 101. `bundles/preprod.bloxd.io/chunks/css/183.css` (Changed code · before: `L586` → after: `L739-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149) · [After (L739-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/183.css#L739-L746) · [Before (L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/183.css#L586)

```diff
- .tooltip-container.TutorialStep .TutorialStepText {
+ .MetaInventoryPage .MetaInventoryPageMessage {
+   align-items: center;
+   display: flex;
+   flex-direction: column;
+   font-size: 2rem;
+   gap: .75rem;
+   justify-content: center;
+   min-height: 50vh;
```

#### 102. `bundles/preprod.bloxd.io/chunks/css/183.css` (Changed code · before: `L590-L593` → after: `L750-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149) · [After (L750-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/183.css#L750-L752) · [Before (L590-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/183.css#L590-L593)

```diff
- .tooltip-container.TutorialStep .TutorialStepText .TutorialStepList {
-   margin: .4rem 0;
-   padding-left: 1.4rem;
-   text-align: left
+ .MetaInventoryPage .MetaInventoryPageMessage .svg-inline--fa {
+   color: #ffb914;
+   font-size: 3rem
```

#### 103. `bundles/preprod.bloxd.io/chunks/css/183.css` (Changed code · before: `L596-L597` → after: `L755-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149) · [After (L755-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/183.css#L755-L757) · [Before (L596-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/183.css#L596-L597)

```diff
- .tooltip-container.TutorialStep .TutorialStepText p {
-   margin: 0 0 .4rem
+ .MetaInventoryPage .MetaInventoryPageMessage .MetaInventoryPageEmptyIcon {
+   height: 6rem;
+   width: 6rem
```

#### 104. `bundles/preprod.bloxd.io/chunks/css/183.css` (Changed code · before: `L600-L601` → after: `L760-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149R760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149) · [After (L760-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/183.css#L760-L767) · [Before (L600-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/183.css#L600-L601)

```diff
- .tooltip-container.TutorialStep .TutorialStepText p:last-child {
-   margin-bottom: 0
+ .MetaInventoryPage .MetaInventoryPageMessage .MetaInventoryPageMessageText {
+   font-size: 1.25rem
+ }
+ 
+ .MetaInventoryPage .MetaInventoryPageMessage .MetaInventoryPageMessageNote {
+   color: #d2d2d2;
+   font-size: 1.1rem;
+   max-width: 30rem
```

#### 105. `bundles/preprod.bloxd.io/chunks/css/183.css` (Changed code · before: `L604` → after: `L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149) · [After (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/183.css#L770) · [Before (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/183.css#L604)

```diff
- .tooltip-container.TutorialStep .TutorialStepButtons {
+ .MetaInventoryPage .MetaInventorySections {
```

#### 106. `bundles/preprod.bloxd.io/chunks/css/183.css` (Changed code · before: `L606-L607` → after: `L772-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149R772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149) · [After (L772-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/183.css#L772-L773) · [Before (L606-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/183.css#L606-L607)

```diff
-   gap: .5rem;
-   justify-content: center
+   flex-direction: column;
+   gap: 1.5rem
```

#### 107. `bundles/preprod.bloxd.io/chunks/css/183.css` (Changed code · before: `L610-L611` → after: `L776-L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149R776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149) · [After (L776-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/183.css#L776-L788) · [Before (L610-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/183.css#L610-L611)

```diff
- .tooltip-container.TutorialStep .TutorialStepButtons .TutorialStepButton {
-   font-size: .9rem
+ .MetaInventoryPage .MetaInventorySection {
+   display: flex;
+   flex-direction: column;
+   gap: .75rem
+ }
+ 
+ .MetaInventoryPage .MetaInventorySection .MetaInventorySectionTitle {
+   align-items: baseline;
+   display: flex;
+   flex-wrap: wrap;
+   font-size: 1.25rem;
+   gap: .25rem 1rem;
+   margin: 0
```

#### 108. `bundles/preprod.bloxd.io/chunks/css/183.css` (Changed code · before: `L614-L615` → after: `L791-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149R791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149) · [After (L791-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/183.css#L791-L793) · [Before (L614-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/183.css#L614-L615)

```diff
- .tooltip-container.TutorialStep .TutorialStepButtons .TutorialStepButton .ButtonBody {
-   padding: .35rem .8rem
+ .MetaInventoryPage .MetaInventorySection .MetaInventorySectionTitle .MetaInventorySectionNote {
+   color: #1dd06d;
+   font-size: 1rem
```

#### 109. `bundles/preprod.bloxd.io/chunks/css/183.css` (Changed code · before: `L618-L622` → after: `L796-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149R796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149) · [After (L796-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/183.css#L796-L800) · [Before (L618-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/183.css#L618-L622)

```diff
- .TutorialCentreBackdrop,
- .TutorialSpotlightBackdrop {
-   background-color: rgba(23, 29, 51, .6);
-   position: fixed;
-   z-index: 3999
+ .MetaInventoryPage .MetaInventorySection .MetaInventoryGrid {
+   grid-gap: 1rem;
+   display: grid;
+   gap: 1rem;
+   grid-template-columns: repeat(auto-fill, minmax(min(100%, 24rem), 1fr))
```

#### 110. `bundles/preprod.bloxd.io/chunks/css/183.css` (Changed code · before: `L625` → after: `L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149R803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149) · [After (L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/183.css#L803) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/183.css#L625)

```diff
- .TutorialCentreBackdrop {
+ .MetaInventoryItem {
```

#### 111. `bundles/preprod.bloxd.io/chunks/css/183.css` (Changed code · before: `L628-L629` → after: `L808-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149) · [After (L808-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/183.css#L808-L809) · [Before (L628-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/183.css#L628-L629)

```diff
-   inset: 0;
-   justify-content: center
+   gap: 1.2rem;
+   padding: 1rem
```

#### 112. `bundles/preprod.bloxd.io/chunks/css/183.css` (Changed code · before: `L632-L640` → after: `L812-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149R812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149) · [After (L812-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/183.css#L812-L815) · [Before (L632-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/183.css#L632-L640)

```diff
- .TutorialCentreBackdrop .tooltip-container.TutorialStep.TutorialCentreStep {
-   box-sizing: border-box;
-   font-size: 1.3rem;
-   gap: 1rem;
-   max-height: 90vh;
-   max-width: none;
-   overflow-y: auto;
-   padding: 1.25rem 1.5rem;
-   width: min(32rem, 90vw)
+ @media(orientation:portrait)and (max-width:600px) {
+   .MetaInventoryItem {
+     flex-wrap: wrap
+   }
```

#### 113. `bundles/preprod.bloxd.io/chunks/css/183.css` (Changed code · before: `L643-L644` → after: `L818-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149R818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149) · [After (L818-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/183.css#L818-L820) · [Before (L643-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/183.css#L643-L644)

```diff
- .TutorialCentreBackdrop .tooltip-container.TutorialStep.TutorialCentreStep .TutorialStepButtons .TutorialStepButton {
-   font-size: 1.1rem
+ .MetaInventoryItem {
+   cursor: pointer;
+   position: relative
```

#### 114. `bundles/preprod.bloxd.io/chunks/css/183.css` (Changed code · before: `L647-L648` → after: `L823-L2586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149) · [After (L823-L2586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/183.css#L823-L2586) · [Before (L647-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/183.css#L647-L648)

```diff
- .TutorialCentreBackdrop .tooltip-container.TutorialStep.TutorialCentreStep .TutorialStepButtons .TutorialStepButton .ButtonBody {
-   padding: .5rem 1.2rem
+ .MetaInventoryItem .MetaInventoryItemNew {
+   background: linear-gradient(125deg, #14924c, #1dd06d);
+   font-size: .95rem;
+   font-weight: 700;
+   left: -.6rem;
+   padding: .05rem .5rem;
+   position: absolute;
+   top: -.6rem;
+   white-space: nowrap;
+   z-index: 1
+ }
+ 
+ .MetaInventoryItem .MetaInventoryItemText {
+   display: flex;
+   flex: 1 1 8rem;
+   flex-direction: column;
+ ... (1748 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/187.css` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/css/187.css` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-debad1e1f06fc3565513367866a296a2043f5515c1d543f528f13e3fb41cb7c7)

#### 1. `bundles/preprod.bloxd.io/chunks/css/187.css` (Changed code · before: `L100` → after: `L203-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-debad1e1f06fc3565513367866a296a2043f5515c1d543f528f13e3fb41cb7c7R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-debad1e1f06fc3565513367866a296a2043f5515c1d543f528f13e3fb41cb7c7) · [After (L203-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/187.css#L203-L221) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/187.css#L100)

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

#### 2. `bundles/preprod.bloxd.io/chunks/css/187.css` (Changed code · before: `L104-L115` → after: `L239-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-debad1e1f06fc3565513367866a296a2043f5515c1d543f528f13e3fb41cb7c7R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-debad1e1f06fc3565513367866a296a2043f5515c1d543f528f13e3fb41cb7c7) · [After (L239-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/187.css#L239-L277) · [Before (L104-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/187.css#L104-L115)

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

#### 3. `bundles/preprod.bloxd.io/chunks/css/187.css` (Changed code · before: `L117-L177` → after: `L279-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-debad1e1f06fc3565513367866a296a2043f5515c1d543f528f13e3fb41cb7c7R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-debad1e1f06fc3565513367866a296a2043f5515c1d543f528f13e3fb41cb7c7) · [After (L279-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/187.css#L279-L286) · [Before (L117-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/187.css#L117-L177)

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

#### 4. `bundles/preprod.bloxd.io/chunks/css/187.css` (Changed code · before: `L179-L228` → after: `L288-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-debad1e1f06fc3565513367866a296a2043f5515c1d543f528f13e3fb41cb7c7R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-debad1e1f06fc3565513367866a296a2043f5515c1d543f528f13e3fb41cb7c7) · [After (L288-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/187.css#L288-L312) · [Before (L179-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/187.css#L179-L228)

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

#### 5. `bundles/preprod.bloxd.io/chunks/css/187.css` (Changed code · before: `L233` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-debad1e1f06fc3565513367866a296a2043f5515c1d543f528f13e3fb41cb7c7R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-debad1e1f06fc3565513367866a296a2043f5515c1d543f528f13e3fb41cb7c7) · [After (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/187.css#L317) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/187.css#L233)

```diff
- .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow .PlayerProfileFriendsFeedRowKind.PlayerProfileFriendsFeedRowKind-played {
+ .FriendsFeedFilter .FriendsFeedFilterMenu .FriendsFeedFilterEntry .FriendsFeedFilterKind.FriendsFeedFilterKind-played {
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/187.css` (Changed code · before: `L237` → after: `L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-debad1e1f06fc3565513367866a296a2043f5515c1d543f528f13e3fb41cb7c7R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-debad1e1f06fc3565513367866a296a2043f5515c1d543f528f13e3fb41cb7c7) · [After (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/187.css#L321) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/187.css#L237)

```diff
- .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow .PlayerProfileFriendsFeedRowKind.PlayerProfileFriendsFeedRowKind-achievements {
+ .FriendsFeedFilter .FriendsFeedFilterMenu .FriendsFeedFilterEntry .FriendsFeedFilterKind.FriendsFeedFilterKind-achievements {
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/187.css` (Changed code · before: `L241` → after: `L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-debad1e1f06fc3565513367866a296a2043f5515c1d543f528f13e3fb41cb7c7R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-debad1e1f06fc3565513367866a296a2043f5515c1d543f528f13e3fb41cb7c7) · [After (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/187.css#L325) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/187.css#L241)

```diff
- .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow .PlayerProfileFriendsFeedRowKind.PlayerProfileFriendsFeedRowKind-published {
+ .FriendsFeedFilter .FriendsFeedFilterMenu .FriendsFeedFilterEntry .FriendsFeedFilterKind.FriendsFeedFilterKind-published {
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/187.css` (Changed code · before: `L245` → after: `L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-debad1e1f06fc3565513367866a296a2043f5515c1d543f528f13e3fb41cb7c7R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-debad1e1f06fc3565513367866a296a2043f5515c1d543f528f13e3fb41cb7c7) · [After (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/187.css#L329) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/187.css#L245)

```diff
- .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow .PlayerProfileFriendsFeedRowKind.PlayerProfileFriendsFeedRowKind-streakMilestone {
+ .FriendsFeedFilter .FriendsFeedFilterMenu .FriendsFeedFilterEntry .FriendsFeedFilterKind.FriendsFeedFilterKind-streakMilestone {
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/187.css` (Changed code · before: `L249` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-debad1e1f06fc3565513367866a296a2043f5515c1d543f528f13e3fb41cb7c7R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-debad1e1f06fc3565513367866a296a2043f5515c1d543f528f13e3fb41cb7c7) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/187.css#L333) · [Before (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/187.css#L249)

```diff
- .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow .PlayerProfileFriendsFeedRowKind.PlayerProfileFriendsFeedRowKind-streakLost {
+ .FriendsFeedFilter .FriendsFeedFilterMenu .FriendsFeedFilterEntry .FriendsFeedFilterKind.FriendsFeedFilterKind-streakLost {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/188.css` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/css/188.css` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-18d8d67628ad6ea26059592e2bb11ab5a490e7042cb0236493ca3f941deefc34)

#### 1. `bundles/preprod.bloxd.io/chunks/css/188.css` (Changed code · before: `L1` → after: `L1-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-18d8d67628ad6ea26059592e2bb11ab5a490e7042cb0236493ca3f941deefc34R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-18d8d67628ad6ea26059592e2bb11ab5a490e7042cb0236493ca3f941deefc34) · [After (L1-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/188.css#L1-L100) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/188.css#L1)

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

#### 2. `bundles/preprod.bloxd.io/chunks/css/188.css` (Changed code · before: `L8-L12` → after: `L107-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-18d8d67628ad6ea26059592e2bb11ab5a490e7042cb0236493ca3f941deefc34R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-18d8d67628ad6ea26059592e2bb11ab5a490e7042cb0236493ca3f941deefc34) · [After (L107-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/188.css#L107-L111) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/188.css#L8-L12)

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

#### 3. `bundles/preprod.bloxd.io/chunks/css/188.css` (Changed code · before: `L21-L847` → after: `L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-18d8d67628ad6ea26059592e2bb11ab5a490e7042cb0236493ca3f941deefc34R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-18d8d67628ad6ea26059592e2bb11ab5a490e7042cb0236493ca3f941deefc34) · [After (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/188.css#L312) · [Before (L21-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/188.css#L21-L847)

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
- ... (811 more removed lines; see GitHub link above)
+   font-weight: 800;
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/188.css` (Changed code · before: `L854-L855` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-18d8d67628ad6ea26059592e2bb11ab5a490e7042cb0236493ca3f941deefc34R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-18d8d67628ad6ea26059592e2bb11ab5a490e7042cb0236493ca3f941deefc34) · [After (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/188.css#L319) · [Before (L854-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/188.css#L854-L855)

```diff
-   -webkit-text-decoration: underline dotted;
-   text-decoration: underline dotted;
+   text-decoration: underline;
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/188.css` (Changed code · before: `L857-L862` → after: `L321-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-18d8d67628ad6ea26059592e2bb11ab5a490e7042cb0236493ca3f941deefc34R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-18d8d67628ad6ea26059592e2bb11ab5a490e7042cb0236493ca3f941deefc34) · [After (L321-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/188.css#L321-L325) · [Before (L857-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/188.css#L857-L862)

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

#### 6. `bundles/preprod.bloxd.io/chunks/css/188.css` (Changed code · before: `L864` → after: `L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-18d8d67628ad6ea26059592e2bb11ab5a490e7042cb0236493ca3f941deefc34R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-18d8d67628ad6ea26059592e2bb11ab5a490e7042cb0236493ca3f941deefc34) · [After (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/188.css#L327) · [Before (L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/188.css#L864)

```diff
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     inset: max(-1*0.75rem, min(0px, (100% - 44px)/2)) max(.5em/-2, min(0px, (100% - 44px)/2)) max(-1*0.75rem, min(min(0px, (100% - 44px)/2), 100% - 44px - max(-1 * .75rem, min(0px, (100% - 44px)/2))));
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/188.css` (Changed code · before: `L869-L979` → after: `L332-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-18d8d67628ad6ea26059592e2bb11ab5a490e7042cb0236493ca3f941deefc34R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-18d8d67628ad6ea26059592e2bb11ab5a490e7042cb0236493ca3f941deefc34) · [After (L332-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/188.css#L332-L368) · [Before (L869-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/188.css#L869-L979)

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

#### 8. `bundles/preprod.bloxd.io/chunks/css/188.css` (Changed code · before: `L982-L1008` → after: `L371-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-18d8d67628ad6ea26059592e2bb11ab5a490e7042cb0236493ca3f941deefc34R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-18d8d67628ad6ea26059592e2bb11ab5a490e7042cb0236493ca3f941deefc34) · [After (L371-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/188.css#L371-L376) · [Before (L982-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/188.css#L982-L1008)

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

#### 9. `bundles/preprod.bloxd.io/chunks/css/188.css` (Changed code · before: `L1011-L1021` → after: `L379-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-18d8d67628ad6ea26059592e2bb11ab5a490e7042cb0236493ca3f941deefc34R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-18d8d67628ad6ea26059592e2bb11ab5a490e7042cb0236493ca3f941deefc34) · [After (L379-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/188.css#L379-L430) · [Before (L1011-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/188.css#L1011-L1021)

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

#### 10. `bundles/preprod.bloxd.io/chunks/css/188.css` (Changed code · before: `L1023` → after: `L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-18d8d67628ad6ea26059592e2bb11ab5a490e7042cb0236493ca3f941deefc34R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-18d8d67628ad6ea26059592e2bb11ab5a490e7042cb0236493ca3f941deefc34) · [After (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/188.css#L432) · [Before (L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/188.css#L1023)

```diff
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     inset: max(-1*1rem, min(0px, (100% - 44px)/2)) min(0px, (100% - 44px)/2) max(-1*0.75rem, min(min(0px, (100% - 44px)/2), 100% - 44px - max(-1 * 1rem, min(0px, (100% - 44px)/2))));
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/188.css` (Changed code · before: `L1028-L1067` → after: `L437-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-18d8d67628ad6ea26059592e2bb11ab5a490e7042cb0236493ca3f941deefc34R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-18d8d67628ad6ea26059592e2bb11ab5a490e7042cb0236493ca3f941deefc34) · [After (L437-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/188.css#L437-L473) · [Before (L1028-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/188.css#L1028-L1067)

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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/197.css` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/css/197.css` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1bfc58f2a9d40de20c75a0901059d31fb080175779f6cd40d0f42398a11fb799)

#### 1. `bundles/preprod.bloxd.io/chunks/css/197.css` (Changed code · before: `L1-L243` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1bfc58f2a9d40de20c75a0901059d31fb080175779f6cd40d0f42398a11fb799R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1bfc58f2a9d40de20c75a0901059d31fb080175779f6cd40d0f42398a11fb799) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/197.css#L1) · [Before (L1-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/197.css#L1-L243)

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

#### 2. `bundles/preprod.bloxd.io/chunks/css/197.css` (Changed code · before: `L247-L249` → after: `L5-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1bfc58f2a9d40de20c75a0901059d31fb080175779f6cd40d0f42398a11fb799R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1bfc58f2a9d40de20c75a0901059d31fb080175779f6cd40d0f42398a11fb799) · [After (L5-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/197.css#L5-L8) · [Before (L247-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/197.css#L247-L249)

```diff
-   margin-top: .5rem;
-   transition: opacity .15s;
-   width: 100%
+   height: 100vh;
+   height: 100dvh;
+   justify-content: center;
+   width: 100vw
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/197.css` (Changed code · before: `L252-L260` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1bfc58f2a9d40de20c75a0901059d31fb080175779f6cd40d0f42398a11fb799R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1bfc58f2a9d40de20c75a0901059d31fb080175779f6cd40d0f42398a11fb799) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/197.css#L11-L12) · [Before (L252-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/197.css#L252-L260)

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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/212.css` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/css/212.css` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1371230c0e8e37939dbb9eb25816c3d0e043365d42074c90538bda1c351bab17)

#### 1. `bundles/preprod.bloxd.io/chunks/css/212.css` (Changed code · before: `L1-L7` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1371230c0e8e37939dbb9eb25816c3d0e043365d42074c90538bda1c351bab17R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1371230c0e8e37939dbb9eb25816c3d0e043365d42074c90538bda1c351bab17) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/212.css#L1) · [Before (L1-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/212.css#L1-L7)

```diff
- .ControlsContainer {
-   margin-bottom: 2rem;
-   margin-top: 2rem
- }
- 
- .ControlsContainer,
- .ControlsContainer .ControlsSection {
+ .ShaderPackInformation {
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/212.css` (Changed code · before: `L13-L19` → after: `L87-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1371230c0e8e37939dbb9eb25816c3d0e043365d42074c90538bda1c351bab17R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1371230c0e8e37939dbb9eb25816c3d0e043365d42074c90538bda1c351bab17) · [After (L87-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/212.css#L87-L338) · [Before (L13-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/212.css#L13-L19)

```diff
- .ControlsContainer .ControlsSection .ControlsSectionHeader {
-   align-items: center;
-   cursor: pointer;
-   display: flex;
-   justify-content: space-between;
-   margin-top: 1rem;
-   padding: .4rem .2rem;
+ .ShaderPackInformation .ShaderPackInformationActions .ShaderPackInformationLike {
+   box-sizing: border-box;
+   height: 2.6rem;
+   padding: 0 .6rem
+ }
+ 
+ .ShaderPackInformation .ShaderPackInformationActions .ShaderPackUse {
+   align-items: flex-end;
+   display: flex;
+   flex-direction: column;
+   font-size: 1.2rem;
+   gap: .3rem
+ }
+ 
+ .ShaderPackInformation .ShaderPackInformationActions .ShaderPackUse .ShaderPackUseNote {
+   color: #adadad;
+ ... (236 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/212.css` (Changed code · before: `L24-L73` → after: `L343-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1371230c0e8e37939dbb9eb25816c3d0e043365d42074c90538bda1c351bab17R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1371230c0e8e37939dbb9eb25816c3d0e043365d42074c90538bda1c351bab17) · [After (L343-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/212.css#L343-L371) · [Before (L24-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/212.css#L24-L73)

```diff
- @media(hover:hover) {
-   .ControlsContainer .ControlsSection .ControlsSectionHeader:hover .ControlsSectionTitle {
-     color: #ffb914
-   }
- }
- 
- .ControlsContainer .ControlsSection .ControlsSectionHeader.pad-focused .ControlsSectionTitle {
-   color: #ffb914
- }
- 
- @media(hover:none) {
-   .ControlsContainer .ControlsSection .ControlsSectionHeader:active .ControlsSectionTitle {
-     color: #ffb914
-   }
- }
- 
- ... (34 more removed lines; see GitHub link above)
+ .ShaderPackPreviews .ShaderPackCompare .ShaderPackCompareLine,
+ .ShaderPackPreviews .ShaderPackCompare .ShaderPackComparePack {
+   left: 0;
+   position: absolute;
+   top: 0
+ }
+ 
+ .ShaderPackPreviews .ShaderPackCompare .ShaderPackCompareLine {
+   background: linear-gradient(90deg, #ff6b9d, #ffa64d, gold, #7dd87d, #6bb5ff, #c084fc, #ff6b9d) 0 0/33.3333333333% 100% repeat-x;
+   clip-path: inset(0 calc(100% - var(--split) - var(--line)/2) 0 0);
+   height: 100%;
+   pointer-events: none;
+   width: 100%
+ }
+ 
+ .ShaderPackPreviews .ShaderPackCompare .ShaderPackCompareBaseline {
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/212.css` (Changed code · before: `L77-L338` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1371230c0e8e37939dbb9eb25816c3d0e043365d42074c90538bda1c351bab17R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1371230c0e8e37939dbb9eb25816c3d0e043365d42074c90538bda1c351bab17) · [After (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/212.css#L375) · [Before (L77-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/212.css#L77-L338)

```diff
- .ControlsContainer .ControlRow .ControlRowInner .ControlName {
-   align-items: center;
-   display: flex;
-   justify-self: flex-start;
-   margin-top: .2rem;
-   padding-right: 2rem
- }
- 
- .ControlsContainer .ControlRow .ControlRowInner .ControlName .ControlPadGlyph {
-   color: #f6f6f6;
-   flex-shrink: 0;
-   margin-left: .5rem
- }
- 
- .ControlsContainer .ControlRow .ControlRowInner .ControlBindingsContainer {
-   align-items: flex-end;
- ... (246 more removed lines; see GitHub link above)
+ .ShaderPackPreviews .ShaderPackPreviewStage .ShaderPackStageButton {
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/212.css` (Changed code · before: `L341` → after: `L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1371230c0e8e37939dbb9eb25816c3d0e043365d42074c90538bda1c351bab17R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1371230c0e8e37939dbb9eb25816c3d0e043365d42074c90538bda1c351bab17) · [After (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/212.css#L378) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/212.css#L341)

```diff
-   box-sizing: content-box;
+   bottom: 0;
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/212.css` (Changed code · before: `L344-L493` → after: `L463-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1371230c0e8e37939dbb9eb25816c3d0e043365d42074c90538bda1c351bab17R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1371230c0e8e37939dbb9eb25816c3d0e043365d42074c90538bda1c351bab17) · [After (L463-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/212.css#L463-L464) · [Before (L344-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/212.css#L344-L493)

```diff
-   cursor: pointer;
-   display: flex;
-   flex: 1 1;
-   font: inherit;
-   font-size: inherit;
-   letter-spacing: inherit;
-   line-height: inherit;
-   margin: 0;
-   min-height: 40px;
-   min-width: 0;
-   overflow-wrap: anywhere;
-   padding: 0;
-   text-align: inherit;
-   text-align: left;
-   text-shadow: inherit;
-   text-transform: inherit
- ... (134 more removed lines; see GitHub link above)
+   flex: none;
+   font-size: 4.5cqw;
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/212.css` (Changed code · before: `L640-L686` → after: `L467-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1371230c0e8e37939dbb9eb25816c3d0e043365d42074c90538bda1c351bab17R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1371230c0e8e37939dbb9eb25816c3d0e043365d42074c90538bda1c351bab17) · [After (L467-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/212.css#L467-L472) · [Before (L640-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/212.css#L640-L686)

```diff
-   pointer-events: none
- }
- 
- .HudEditorScroll .SettingBoxGroup {
-   display: flex;
-   flex-direction: column;
-   gap: 0
- }
- 
- .HudEditorScroll .SettingBoxGroup>.SettingBox {
-   box-shadow: inset .15rem 0 0 0 hsla(0, 0%, 96%, .12), inset -.15rem 0 0 0 hsla(0, 0%, 96%, .12)
- }
- 
- .HudEditorScroll .SettingBoxGroup>.SettingBox:first-of-type {
-   box-shadow: inset .15rem 0 0 0 hsla(0, 0%, 96%, .12), inset -.15rem 0 0 0 hsla(0, 0%, 96%, .12), inset 0 .15rem 0 0 hsla(0, 0%, 96%, .12)
- }
- ... (31 more removed lines; see GitHub link above)
+   padding: .2em .6em;
+   text-align: center;
+   text-transform: uppercase;
+   transform: rotate(var(--diagonal));
+   white-space: nowrap;
+   width: 150cqw
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/212.css` (Changed code · before: `L788-L789` → after: `L574-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1371230c0e8e37939dbb9eb25816c3d0e043365d42074c90538bda1c351bab17R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1371230c0e8e37939dbb9eb25816c3d0e043365d42074c90538bda1c351bab17) · [After (L574-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/212.css#L574-L605) · [Before (L788-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/212.css#L788-L789)

```diff
- .HudPreviewBox {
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
+   flex-shrink: 0;
+   font: inherit;
+   padding: 0;
+ ... (16 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/212.css` (Changed code · before: `L823-L1120` → after: `L610-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1371230c0e8e37939dbb9eb25816c3d0e043365d42074c90538bda1c351bab17R610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1371230c0e8e37939dbb9eb25816c3d0e043365d42074c90538bda1c351bab17) · [After (L610-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/212.css#L610-L612) · [Before (L823-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/212.css#L823-L1120)

```diff
- .HudPreviewBox .HudPreviewStage .HudPreviewOverlay .HudPreviewHandle {
-   cursor: grab;
-   position: absolute;
-   touch-action: none
- }
- 
- .HudPreviewBox .HudPreviewStage .HudPreviewOverlay .HudPreviewLockBadge {
-   align-items: center;
-   background: #ffb914;
-   color: #2e3a66;
-   display: flex;
-   font-size: 9px;
-   height: 16px;
-   justify-content: center;
-   pointer-events: none;
-   position: absolute;
- ... (282 more removed lines; see GitHub link above)
+ .ShaderPackViewPicker .ShaderPackViewOption.Selected {
+   border-color: #ffb914
+ }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/213.css` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/css/213.css` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cd)

#### 1. `bundles/preprod.bloxd.io/chunks/css/213.css` (Changed code · before: `L1` → after: `L1-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cdR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cd) · [After (L1-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/213.css#L1-L7) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/213.css#L1)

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

#### 2. `bundles/preprod.bloxd.io/chunks/css/213.css` (Changed code · before: `L5-L22` → after: `L293-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cdR293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cd) · [After (L293-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/213.css#L293-L316) · [Before (L5-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/213.css#L5-L22)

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

#### 3. `bundles/preprod.bloxd.io/chunks/css/213.css` (Changed code · before: `L25-L91` → after: `L319-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cdR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cd) · [After (L319-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/213.css#L319-L338) · [Before (L25-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/213.css#L25-L91)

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

#### 4. `bundles/preprod.bloxd.io/chunks/css/213.css` (Changed code · before: `L96` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cdR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cd) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/213.css#L343) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/213.css#L96)

```diff
-   color: #d2d2d2;
+   color: #fff;
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/213.css` (Changed code · before: `L99` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cdR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cd) · [After (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/213.css#L348) · [Before (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/213.css#L99)

```diff
-   font-size: .9rem;
+   font-size: inherit;
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/213.css` (Changed code · before: `L102` → after: `L351-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cdR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cd) · [After (L351-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/213.css#L351-L354) · [Before (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/213.css#L102)

```diff
-   margin: -.35rem 0 0;
+   margin: 0;
+   min-height: 40px;
+   min-width: 0;
+   overflow-wrap: anywhere;
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/213.css` (Changed code · before: `L110-L173` → after: `L362-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cdR362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cd) · [After (L362-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/213.css#L362-L366) · [Before (L110-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/213.css#L110-L173)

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

#### 8. `bundles/preprod.bloxd.io/chunks/css/213.css` (Changed code · before: `L175-L179` → after: `L368-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cdR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cd) · [After (L368-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/213.css#L368-L420) · [Before (L175-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/213.css#L175-L179)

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

#### 9. `bundles/preprod.bloxd.io/chunks/css/213.css` (Changed code · before: `L197-L203` → after: `L443-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cdR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cd) · [After (L443-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/213.css#L443-L460) · [Before (L197-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/213.css#L197-L203)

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

#### 10. `bundles/preprod.bloxd.io/chunks/css/213.css` (Changed code · before: `L207-L264` → after: `L464-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cdR464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cd) · [After (L464-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/213.css#L464-L483) · [Before (L207-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/213.css#L207-L264)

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

#### 11. `bundles/preprod.bloxd.io/chunks/css/213.css` (Changed code · before: `L268-L269` → after: `L487-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cdR487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cd) · [After (L487-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/213.css#L487-L555) · [Before (L268-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/213.css#L268-L269)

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

#### 12. `bundles/preprod.bloxd.io/chunks/css/213.css` (Changed code · before: `L271-L290` → after: `L557-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cdR557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cd) · [After (L557-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/213.css#L557-L567) · [Before (L271-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/213.css#L271-L290)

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

#### 13. `bundles/preprod.bloxd.io/chunks/css/213.css` (Changed code · before: `L292-L385` → after: `L569-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cdR569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cd) · [After (L569-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/213.css#L569-L681) · [Before (L292-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/213.css#L292-L385)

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

#### 14. `bundles/preprod.bloxd.io/chunks/css/213.css` (Changed code · before: `L387-L414` → after: `L683-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cdR683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cd) · [After (L683-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/213.css#L683-L685) · [Before (L387-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/213.css#L387-L414)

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

#### 15. `bundles/preprod.bloxd.io/chunks/css/213.css` (Changed code · before: `L528-L534` → after: `L788-L1095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cdR788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cd) · [After (L788-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/213.css#L788-L1095) · [Before (L528-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/213.css#L528-L534)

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

#### 16. `bundles/preprod.bloxd.io/chunks/css/213.css` (Changed code · before: `L537-L546` → after: `L1098-L1105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cdR1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cd) · [After (L1098-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/213.css#L1098-L1105) · [Before (L537-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/213.css#L537-L546)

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

#### 17. `bundles/preprod.bloxd.io/chunks/css/213.css` (Changed code · before: `L548-L626` → after: `L1107-L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cdR1107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cd) · [After (L1107-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/213.css#L1107-L1120) · [Before (L548-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/213.css#L548-L626)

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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/268.css` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/css/268.css` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f9e8836ac3a54646610e4ef00c7a7eb4e5b2509295e4818bc8210aeb7032c6b3)

#### 1. `bundles/preprod.bloxd.io/chunks/css/268.css` (Changed code · before: `L100-L104` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f9e8836ac3a54646610e4ef00c7a7eb4e5b2509295e4818bc8210aeb7032c6b3R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f9e8836ac3a54646610e4ef00c7a7eb4e5b2509295e4818bc8210aeb7032c6b3) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/268.css#L100) · [Before (L100-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/268.css#L100-L104)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.LobbyPromoPanel {
-   animation: lobbyPromoIn .28s cubic-bezier(.2, 1.4, .4, 1) both;
-   background: #171d33;
-   border: .3rem solid var(--lobbyPromoTier, #f38ab6);
-   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
+ .MiddleScreenPopupBackground .MiddleScreenPopup.RankBenefitPopupPanel {
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/268.css` (Changed code · before: `L106` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f9e8836ac3a54646610e4ef00c7a7eb4e5b2509295e4818bc8210aeb7032c6b3R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f9e8836ac3a54646610e4ef00c7a7eb4e5b2509295e4818bc8210aeb7032c6b3) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/268.css#L102) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/268.css#L106)

```diff
-   max-height: calc(100dvh - 2rem);
+   max-height: calc(100dvh - 5rem);
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/268.css` (Changed code · before: `L108-L113` → after: `L104-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f9e8836ac3a54646610e4ef00c7a7eb4e5b2509295e4818bc8210aeb7032c6b3R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f9e8836ac3a54646610e4ef00c7a7eb4e5b2509295e4818bc8210aeb7032c6b3) · [After (L104-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/268.css#L104-L171) · [Before (L108-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/268.css#L108-L113)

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

#### 4. `bundles/preprod.bloxd.io/chunks/css/268.css` (Changed code · before: `L115-L178` → after: `L173-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f9e8836ac3a54646610e4ef00c7a7eb4e5b2509295e4818bc8210aeb7032c6b3R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f9e8836ac3a54646610e4ef00c7a7eb4e5b2509295e4818bc8210aeb7032c6b3) · [After (L173-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/268.css#L173-L196) · [Before (L115-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/268.css#L115-L178)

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

#### 5. `bundles/preprod.bloxd.io/chunks/css/268.css` (Changed code · before: `L181` → after: `L199-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f9e8836ac3a54646610e4ef00c7a7eb4e5b2509295e4818bc8210aeb7032c6b3R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f9e8836ac3a54646610e4ef00c7a7eb4e5b2509295e4818bc8210aeb7032c6b3) · [After (L199-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/268.css#L199-L202) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/268.css#L181)

```diff
-   top: .5rem;
+   text-shadow: none;
+   top: 0;
+   transform: translateY(-55%);
+   white-space: nowrap;
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/268.css` (Changed code · before: `L185-L190` → after: `L206-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f9e8836ac3a54646610e4ef00c7a7eb4e5b2509295e4818bc8210aeb7032c6b3R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f9e8836ac3a54646610e4ef00c7a7eb4e5b2509295e4818bc8210aeb7032c6b3) · [After (L206-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/268.css#L206-L242) · [Before (L185-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/268.css#L185-L190)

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

#### 7. `bundles/preprod.bloxd.io/chunks/css/268.css` (Changed code · before: `L192-L280` → after: `L244-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f9e8836ac3a54646610e4ef00c7a7eb4e5b2509295e4818bc8210aeb7032c6b3R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f9e8836ac3a54646610e4ef00c7a7eb4e5b2509295e4818bc8210aeb7032c6b3) · [After (L244-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/268.css#L244-L247) · [Before (L192-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/268.css#L192-L280)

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

#### 8. `bundles/preprod.bloxd.io/chunks/css/268.css` (Changed code · before: `L284-L306` → after: `L251-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f9e8836ac3a54646610e4ef00c7a7eb4e5b2509295e4818bc8210aeb7032c6b3R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f9e8836ac3a54646610e4ef00c7a7eb4e5b2509295e4818bc8210aeb7032c6b3) · [After (L251-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/268.css#L251-L255) · [Before (L284-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/268.css#L284-L306)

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

#### 9. `bundles/preprod.bloxd.io/chunks/css/268.css` (Changed code · before: `L309` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f9e8836ac3a54646610e4ef00c7a7eb4e5b2509295e4818bc8210aeb7032c6b3R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f9e8836ac3a54646610e4ef00c7a7eb4e5b2509295e4818bc8210aeb7032c6b3) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/268.css#L258) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/268.css#L309)

```diff
-   gap: .75rem;
+   gap: .5rem;
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/268.css` (Changed code · before: `L314` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f9e8836ac3a54646610e4ef00c7a7eb4e5b2509295e4818bc8210aeb7032c6b3R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f9e8836ac3a54646610e4ef00c7a7eb4e5b2509295e4818bc8210aeb7032c6b3) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/268.css#L263) · [Before (L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/268.css#L314)

```diff
- .LobbyPromo .LobbyPromoOwned {
+ .PromptGenericPopup.RankBenefitPopup .RankBenefitPopupSubscribe .RankBenefitPopupBuy .StoreCtaPrice {
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/268.css` (Changed code · before: `L316-L385` → after: `L265-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f9e8836ac3a54646610e4ef00c7a7eb4e5b2509295e4818bc8210aeb7032c6b3R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f9e8836ac3a54646610e4ef00c7a7eb4e5b2509295e4818bc8210aeb7032c6b3) · [After (L265-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/268.css#L265-L335) · [Before (L316-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/268.css#L316-L385)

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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/270.css` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/css/270.css` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e0de49cc5a50f579167de648f2f97c0553875e9aaa90c4636ec27293093c442c)

#### 1. `bundles/preprod.bloxd.io/chunks/css/270.css` (Changed code · before: `L2749-L2750` → after: `L100-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e0de49cc5a50f579167de648f2f97c0553875e9aaa90c4636ec27293093c442cR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e0de49cc5a50f579167de648f2f97c0553875e9aaa90c4636ec27293093c442c) · [After (L100-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/270.css#L100-L193) · [Before (L2749-L2750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/270.css#L2749-L2750)

```diff
- .CodeEditorWindowsMenu {
-   flex-shrink: 0;
+ .MiddleScreenPopupBackground .MiddleScreenPopup.LobbyPromoPanel {
+   animation: lobbyPromoIn .28s cubic-bezier(.2, 1.4, .4, 1) both;
+   background: #171d33;
+   border: .3rem solid var(--lobbyPromoTier, #f38ab6);
+   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
+   box-sizing: border-box;
+   max-height: calc(100dvh - 2rem);
+   overflow-x: hidden;
+   overflow-y: auto;
+   padding: 0
+ }
+ 
+ @media(orientation:portrait)and (max-width:600px) {
+   .MiddleScreenPopupBackground .MiddleScreenPopup.LobbyPromoPanel {
+     box-sizing: border-box;
+     max-width: none;
+ ... (78 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/270.css` (Changed code · before: `L2754-L2755` → after: `L197-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e0de49cc5a50f579167de648f2f97c0553875e9aaa90c4636ec27293093c442cR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e0de49cc5a50f579167de648f2f97c0553875e9aaa90c4636ec27293093c442c) · [After (L197-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/270.css#L197-L200) · [Before (L2754-L2755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/270.css#L2754-L2755)

```diff
- .CodeEditorWindowsMenu .CodeEditorWindowsCaret {
-   margin-left: .5em
+ @keyframes spinningRays {
+   to {
+     rotate: 1turn
+   }
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/270.css` (Changed code · before: `L2758-L2760` → after: `L203-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e0de49cc5a50f579167de648f2f97c0553875e9aaa90c4636ec27293093c442cR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e0de49cc5a50f579167de648f2f97c0553875e9aaa90c4636ec27293093c442c) · [After (L203-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/270.css#L203-L241) · [Before (L2758-L2760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/270.css#L2758-L2760)

```diff
- .CodeEditorWindowsMenu .CodeEditorWindowsList {
-   bottom: calc(100% + .5rem);
-   color: #fff;
+ .LobbyPromo .LobbyPromoGlow {
+   aspect-ratio: 1;
+   background: var(--spinningRays) center/100% 100%;
+   left: 50%;
+   position: absolute;
+   top: 45%;
+   translate: -50% -50%;
+   width: 150%
+ }
+ 
+ @media(prefers-reduced-motion:no-preference)and (pointer:fine) {
+   .LobbyPromo .LobbyPromoGlow {
+     animation-duration: 40s;
+     animation-iteration-count: infinite;
+     animation-name: spinningRays;
+     animation-timing-function: linear
+ ... (23 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/270.css` (Changed code · before: `L2763-L2767` → after: `L245-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e0de49cc5a50f579167de648f2f97c0553875e9aaa90c4636ec27293093c442cR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e0de49cc5a50f579167de648f2f97c0553875e9aaa90c4636ec27293093c442c) · [After (L245-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/270.css#L245-L303) · [Before (L2763-L2767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/270.css#L2763-L2767)

```diff
-   left: 0;
-   min-width: 13rem;
-   padding: .4rem 0;
-   position: absolute;
-   z-index: 600
+   gap: .75rem;
+   justify-content: center;
+   padding: 2rem 2rem 2rem 1.75rem
+ }
+ 
+ .LobbyPromo .LobbyPromoTier {
+   font-size: 1.4rem
+ }
+ 
+ .LobbyPromo .LobbyPromoName {
+   color: #fff;
+   font-size: 4rem;
+   line-height: 1;
+   margin: 0;
+   text-shadow: -2px -2px 0 #171d33, -2px -1px 0 #171d33, -2px 0 0 #171d33, -2px 1px 0 #171d33, -2px 2px 0 #171d33, -1px -2px 0 #171d33, -1px -1px 0 #171d33, -1px 0 0 #171d33, -1px 1px 0 #171d33, -1px 2px 0 #171d33, 0 -2px 0 #171d33, 0 -1px 0 #171d33, 0 0 0 #171d33, 0 1px 0 #171d3 … [truncated]
+ }
+ ... (43 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/270.css` (Changed code · before: `L2770` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e0de49cc5a50f579167de648f2f97c0553875e9aaa90c4636ec27293093c442cR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e0de49cc5a50f579167de648f2f97c0553875e9aaa90c4636ec27293093c442c) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/270.css#L306) · [Before (L2770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/270.css#L2770)

```diff
- .CodeEditorWindowsMenu .CodeEditorWindowsList .CodeEditorWindowEntry {
+ .LobbyPromo .LobbyPromoBuy .ButtonBody {
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/270.css` (Changed code · before: `L2776` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e0de49cc5a50f579167de648f2f97c0553875e9aaa90c4636ec27293093c442cR310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e0de49cc5a50f579167de648f2f97c0553875e9aaa90c4636ec27293093c442c) · [After (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/270.css#L310) · [Before (L2776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/270.css#L2776)

```diff
-   padding: .5rem 1rem;
+   justify-content: center;
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/270.css` (Changed code · before: `L2780-L2784` → after: `L314-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e0de49cc5a50f579167de648f2f97c0553875e9aaa90c4636ec27293093c442cR314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e0de49cc5a50f579167de648f2f97c0553875e9aaa90c4636ec27293093c442c) · [After (L314-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/270.css#L314-L321) · [Before (L2780-L2784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/270.css#L2780-L2784)

```diff
- @media(hover:hover) {
-   .CodeEditorWindowsMenu .CodeEditorWindowsList .CodeEditorWindowEntry:hover {
-     background-color: #3c4b68;
-     color: #ffb914
-   }
+ .LobbyPromo .LobbyPromoOwned {
+   align-items: center;
+   color: #4ad98a;
+   display: inline-flex;
+   font-size: 1.6rem;
+   font-weight: 800;
+   gap: .5rem;
+   margin-top: .5rem
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/270.css` (Changed code · before: `L2787-L2790` → after: `L324-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e0de49cc5a50f579167de648f2f97c0553875e9aaa90c4636ec27293093c442cR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e0de49cc5a50f579167de648f2f97c0553875e9aaa90c4636ec27293093c442c) · [After (L324-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/270.css#L324-L329) · [Before (L2787-L2790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/270.css#L2787-L2790)

```diff
- .CodeEditorWindowsMenu .CodeEditorWindowsList .CodeEditorWindowEntry.pad-focused {
-   background-color: #3c4b68;
-   color: #ffb914
- }
+ @media(orientation:portrait)and (max-width:600px) {
+   .LobbyPromo {
+     flex-direction: column;
+     text-align: center;
+     width: 100%
+   }
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/270.css` (Changed code · before: `L2792-L2795` → after: `L331-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e0de49cc5a50f579167de648f2f97c0553875e9aaa90c4636ec27293093c442cR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e0de49cc5a50f579167de648f2f97c0553875e9aaa90c4636ec27293093c442c) · [After (L331-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/270.css#L331-L349) · [Before (L2792-L2795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/270.css#L2792-L2795)

```diff
- @media(hover:none) {
-   .CodeEditorWindowsMenu .CodeEditorWindowsList .CodeEditorWindowEntry:active {
-     background-color: #3c4b68;
-     color: #ffb914
+   .LobbyPromo .LobbyPromoArt {
+     flex-basis: auto;
+     height: min(38vh, 20rem);
+     min-height: 0
+   }
+ 
+   .LobbyPromo .LobbyPromoFigure {
+     height: 85%;
+     margin-bottom: .75rem
+   }
+ 
+   .LobbyPromo .LobbyPromoInfo {
+     align-items: center;
+     gap: .6rem;
+     padding: 1.25rem 1.25rem 1.5rem
+   }
+ ... (3 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/270.css` (Changed code · before: `L2799-L2800` → after: `L352-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e0de49cc5a50f579167de648f2f97c0553875e9aaa90c4636ec27293093c442cR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e0de49cc5a50f579167de648f2f97c0553875e9aaa90c4636ec27293093c442c) · [After (L352-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/270.css#L352-L354) · [Before (L2799-L2800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/270.css#L2799-L2800)

```diff
- .CodeEditorWindowsMenu .CodeEditorWindowsList .CodeEditorWindowEntry .CodeEditorWindowName {
-   flex: 1 1
+   .LobbyPromo .LobbyPromoPerks {
+     justify-content: center
+   }
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/270.css` (Changed code · before: `L2803-L2805` → after: `L357-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e0de49cc5a50f579167de648f2f97c0553875e9aaa90c4636ec27293093c442cR357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e0de49cc5a50f579167de648f2f97c0553875e9aaa90c4636ec27293093c442c) · [After (L357-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/270.css#L357-L383) · [Before (L2803-L2805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/270.css#L2803-L2805)

```diff
- @media(max-width:900px) {
-   .CodeEditorWindowsMenu .CodeEditorWindowsList .CodeEditorWindowEntry.CodeEditorWorldEntry {
-     display: none
+ @media(orientation:landscape)and (max-height:500px) {
+   .LobbyPromo {
+     width: min(92vw, 52rem)
+   }
+ 
+   .LobbyPromo .LobbyPromoArt {
+     height: calc(100dvh - 3rem);
+     max-height: 22rem;
+     min-height: 0
+   }
+ 
+   .LobbyPromo .LobbyPromoFigure {
+     height: 82%;
+     margin-bottom: .75rem
+   }
+ 
+ ... (11 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/278.css` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/css/278.css` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3bedb30c88d65ca2a69ab7e132a3ffa58044e046b9dfc5fd09c10cb68e416ac8)

#### 1. `bundles/preprod.bloxd.io/chunks/css/278.css` (Changed code · before: `L100` → after: `L137-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3bedb30c88d65ca2a69ab7e132a3ffa58044e046b9dfc5fd09c10cb68e416ac8R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3bedb30c88d65ca2a69ab7e132a3ffa58044e046b9dfc5fd09c10cb68e416ac8) · [After (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/278.css#L137-L138) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/278.css#L100)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup {
+ .CopyTextRow {
+   align-items: center;
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/278.css` (Changed code · before: `L102-L106` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3bedb30c88d65ca2a69ab7e132a3ffa58044e046b9dfc5fd09c10cb68e416ac8R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3bedb30c88d65ca2a69ab7e132a3ffa58044e046b9dfc5fd09c10cb68e416ac8) · [After (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/278.css#L140-L141) · [Before (L102-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/278.css#L102-L106)

```diff
-   flex-direction: column;
-   max-height: 90vh;
-   max-height: 90dvh;
-   overflow: hidden;
-   position: relative
+   flex-direction: row;
+   max-width: 100%
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/278.css` (Changed code · before: `L109-L114` → after: `L144-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3bedb30c88d65ca2a69ab7e132a3ffa58044e046b9dfc5fd09c10cb68e416ac8R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3bedb30c88d65ca2a69ab7e132a3ffa58044e046b9dfc5fd09c10cb68e416ac8) · [After (L144-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/278.css#L144-L155) · [Before (L109-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/278.css#L109-L114)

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

#### 4. `bundles/preprod.bloxd.io/chunks/css/278.css` (Changed code · before: `L117-L318` → after: `L158-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3bedb30c88d65ca2a69ab7e132a3ffa58044e046b9dfc5fd09c10cb68e416ac8R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3bedb30c88d65ca2a69ab7e132a3ffa58044e046b9dfc5fd09c10cb68e416ac8) · [After (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/278.css#L158-L159) · [Before (L117-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/278.css#L117-L318)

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

#### 5. `bundles/preprod.bloxd.io/chunks/css/278.css` (Changed code · before: `L322` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3bedb30c88d65ca2a69ab7e132a3ffa58044e046b9dfc5fd09c10cb68e416ac8R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3bedb30c88d65ca2a69ab7e132a3ffa58044e046b9dfc5fd09c10cb68e416ac8) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/278.css#L163) · [Before (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/278.css#L322)

```diff
-   .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingMoreOptions {
+   .CopyTextRow .CopyTextRowButton {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/280.css` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/css/280.css` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3cc192d3f51830ea3c66b010071ff3d406e0a86777d770dd9d3689530924ed92)

#### 1. `bundles/preprod.bloxd.io/chunks/css/280.css` (Changed code · before: `L1-L87` → after: `L1-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3cc192d3f51830ea3c66b010071ff3d406e0a86777d770dd9d3689530924ed92R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3cc192d3f51830ea3c66b010071ff3d406e0a86777d770dd9d3689530924ed92) · [After (L1-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/280.css#L1-L117) · [Before (L1-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/280.css#L1-L87)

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
-   display: flex;
- ... (71 more removed lines; see GitHub link above)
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
+ ... (101 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/280.css` (Changed code · before: `L89-L284` → after: `L119-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3cc192d3f51830ea3c66b010071ff3d406e0a86777d770dd9d3689530924ed92R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3cc192d3f51830ea3c66b010071ff3d406e0a86777d770dd9d3689530924ed92) · [After (L119-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/280.css#L119-L148) · [Before (L89-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/280.css#L89-L284)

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
- ... (180 more removed lines; see GitHub link above)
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
+ ... (14 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/280.css` (Changed code · before: `L286-L294` → after: `L150-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3cc192d3f51830ea3c66b010071ff3d406e0a86777d770dd9d3689530924ed92R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3cc192d3f51830ea3c66b010071ff3d406e0a86777d770dd9d3689530924ed92) · [After (L150-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/280.css#L150-L154) · [Before (L286-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/280.css#L286-L294)

```diff
-   overscroll-behavior: contain;
-   padding: 0 .75rem .75rem;
-   position: absolute;
-   scrollbar-color: #3c4b68 #2e3a66;
-   scrollbar-width: thin;
-   text-align: left
- }
- 
- .ItemOdds::-webkit-scrollbar {
+   scrollbar-color: #3c4b68 #1d2540;
+   scrollbar-width: thin
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingBody::-webkit-scrollbar {
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/280.css` (Changed code · before: `L299-L303` → after: `L159-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3cc192d3f51830ea3c66b010071ff3d406e0a86777d770dd9d3689530924ed92R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3cc192d3f51830ea3c66b010071ff3d406e0a86777d770dd9d3689530924ed92) · [After (L159-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/280.css#L159-L163) · [Before (L299-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/280.css#L299-L303)

```diff
- .ItemOdds::-webkit-scrollbar-track {
-   background-color: #2e3a66
- }
- 
- .ItemOdds::-webkit-scrollbar-thumb {
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingBody::-webkit-scrollbar-track {
+   background-color: #1d2540
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingBody::-webkit-scrollbar-thumb {
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/280.css` (Changed code · before: `L308-L313` → after: `L168-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3cc192d3f51830ea3c66b010071ff3d406e0a86777d770dd9d3689530924ed92R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3cc192d3f51830ea3c66b010071ff3d406e0a86777d770dd9d3689530924ed92) · [After (L168-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/280.css#L168-L175) · [Before (L308-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/280.css#L308-L313)

```diff
- .ItemOdds:focus-visible {
-   outline: 2px solid #ffb914;
-   outline-offset: -2px
- }
- 
- .ItemOdds .ItemOddsNote {
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingNameField {
+   display: flex;
+   flex: none;
+   flex-direction: column;
+   gap: 1rem
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingNameField .OnboardingSubtitle {
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/280.css` (Changed code · before: `L316-L360` → after: `L247-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3cc192d3f51830ea3c66b010071ff3d406e0a86777d770dd9d3689530924ed92R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3cc192d3f51830ea3c66b010071ff3d406e0a86777d770dd9d3689530924ed92) · [After (L247-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/280.css#L247-L274) · [Before (L316-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/280.css#L316-L360)

```diff
-   padding: .4rem 0
- }
- 
- .ItemOdds .ItemOddsRarity {
-   background: #2e3a66;
-   margin: 0;
-   padding: .5rem 0 .4rem;
-   position: sticky;
-   top: 0
- }
- 
- .ItemOdds .ItemOddsRarity .StoreTierLabel {
-   font-size: max(1.1rem, 13px)
- }
- 
- .ItemOdds .ItemOddsItems {
- ... (29 more removed lines; see GitHub link above)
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
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingPresets .OnboardingPreset.pad-focused {
+   transform: scale(1.05)
+ ... (12 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/280.css` (Changed code · before: `L364-L497` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3cc192d3f51830ea3c66b010071ff3d406e0a86777d770dd9d3689530924ed92R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3cc192d3f51830ea3c66b010071ff3d406e0a86777d770dd9d3689530924ed92) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/280.css#L278) · [Before (L364-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/280.css#L364-L497)

```diff
- .SeasonGifting .SeasonGiftingMain {
-   display: flex;
-   flex-direction: column;
-   gap: 1rem;
-   min-width: 0
- }
- 
- .SeasonGifting .SeasonGiftingStatus {
-   align-items: center;
-   display: flex;
-   flex-grow: 1;
-   justify-content: center;
-   min-height: 12rem
- }
- 
- .SeasonGifting .SeasonGiftingCard {
- ... (118 more removed lines; see GitHub link above)
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingMoreOptions {
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/280.css` (Changed code · before: `L507` → after: `L286-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3cc192d3f51830ea3c66b010071ff3d406e0a86777d770dd9d3689530924ed92R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3cc192d3f51830ea3c66b010071ff3d406e0a86777d770dd9d3689530924ed92) · [After (L286-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/280.css#L286-L381) · [Before (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/280.css#L507)

```diff
-   gap: .15rem;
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
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingMoreOptions.pad-focused {
+ ... (80 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/280.css` (Changed code · before: `L515` → after: `L389-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3cc192d3f51830ea3c66b010071ff3d406e0a86777d770dd9d3689530924ed92R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3cc192d3f51830ea3c66b010071ff3d406e0a86777d770dd9d3689530924ed92) · [After (L389-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/280.css#L389-L403) · [Before (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/280.css#L515)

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

#### 10. `bundles/preprod.bloxd.io/chunks/css/280.css` (Changed code · before: `L519-L525` → after: `L407-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3cc192d3f51830ea3c66b010071ff3d406e0a86777d770dd9d3689530924ed92R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3cc192d3f51830ea3c66b010071ff3d406e0a86777d770dd9d3689530924ed92) · [After (L407-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/280.css#L407-L413) · [Before (L519-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/280.css#L519-L525)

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

#### 11. `bundles/preprod.bloxd.io/chunks/css/280.css` (Changed code · before: `L529-L672` → after: `L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3cc192d3f51830ea3c66b010071ff3d406e0a86777d770dd9d3689530924ed92R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3cc192d3f51830ea3c66b010071ff3d406e0a86777d770dd9d3689530924ed92) · [After (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/280.css#L417) · [Before (L529-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/280.css#L529-L672)

```diff
-   .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadPrize:active .SeasonGiftingRoadCard {
-     background-color: #394980
-   }
- }
- 
- .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadPrize .SeasonGiftingRoadCard {
-   align-items: flex-end;
-   background-color: #3c4b68;
-   border: 2px solid #101010;
-   box-sizing: border-box;
-   display: flex;
-   height: var(--prize-card-height);
-   justify-content: center;
-   margin-bottom: .15rem;
-   position: relative;
-   width: 5.5rem
- ... (128 more removed lines; see GitHub link above)
+   .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingMore .OnboardingMoreColours .OnboardingColours .OnboardingSwatches .OnboardingSwatch:active {
```

#### 12. `bundles/preprod.bloxd.io/chunks/css/280.css` (Changed code · before: `L675-L765` → after: `L420-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3cc192d3f51830ea3c66b010071ff3d406e0a86777d770dd9d3689530924ed92R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3cc192d3f51830ea3c66b010071ff3d406e0a86777d770dd9d3689530924ed92) · [After (L420-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/280.css#L420-L436) · [Before (L675-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/280.css#L675-L765)

```diff
- 
-   to {
-     opacity: 1;
-     transform: scale(1)
-   }
- }
- 
- @keyframes fadeInScaleUpNoOversize {
-   0% {
-     opacity: 0;
-     transform: scale(.8)
-   }
- 
-   to {
-     opacity: 1;
-     transform: scale(1)
- ... (75 more removed lines; see GitHub link above)
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingMore .OnboardingMoreColours .OnboardingColours .OnboardingSwatches .OnboardingSwatch.OnboardingSwatchSelected {
+   border: .25rem solid #ffb914
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingFooter {
+   border-top: 2px solid hsla(0, 0%, 96%, .1);
+   display: flex;
+   flex: none;
+   gap: 1rem;
+   justify-content: flex-end;
+   margin-top: 1rem;
+   padding-top: 1rem
+ }
+ 
+ ... (1 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/css/280.css` (Changed code · before: `L767-L773` → after: `L438-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3cc192d3f51830ea3c66b010071ff3d406e0a86777d770dd9d3689530924ed92R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3cc192d3f51830ea3c66b010071ff3d406e0a86777d770dd9d3689530924ed92) · [After (L438-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/280.css#L438-L443) · [Before (L767-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/280.css#L767-L773)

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

#### 14. `bundles/preprod.bloxd.io/chunks/css/280.css` (Changed code · before: `L777-L1001` → after: `L447-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3cc192d3f51830ea3c66b010071ff3d406e0a86777d770dd9d3689530924ed92R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3cc192d3f51830ea3c66b010071ff3d406e0a86777d770dd9d3689530924ed92) · [After (L447-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/280.css#L447-L469) · [Before (L777-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/280.css#L777-L1001)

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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/281.css` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/css/281.css` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0f03ef42fc3b59d9f2b04d906534c08a594d62434796a062f687f90c0c70a78a)

#### 1. `bundles/preprod.bloxd.io/chunks/css/281.css` (Changed code · before: `L100-L321` → after: `L786-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0f03ef42fc3b59d9f2b04d906534c08a594d62434796a062f687f90c0c70a78aR786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0f03ef42fc3b59d9f2b04d906534c08a594d62434796a062f687f90c0c70a78a) · [After (L786-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/281.css#L786-L798) · [Before (L100-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/281.css#L100-L321)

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

#### 2. `bundles/preprod.bloxd.io/chunks/css/281.css` (Changed code · before: `L325-L333` → after: `L802-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0f03ef42fc3b59d9f2b04d906534c08a594d62434796a062f687f90c0c70a78aR802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0f03ef42fc3b59d9f2b04d906534c08a594d62434796a062f687f90c0c70a78a) · [After (L802-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/281.css#L802-L829) · [Before (L325-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/281.css#L325-L333)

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

#### 3. `bundles/preprod.bloxd.io/chunks/css/281.css` (Changed code · before: `L335-L623` → after: `L831-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0f03ef42fc3b59d9f2b04d906534c08a594d62434796a062f687f90c0c70a78aR831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0f03ef42fc3b59d9f2b04d906534c08a594d62434796a062f687f90c0c70a78a) · [After (L831-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/281.css#L831-L856) · [Before (L335-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/281.css#L335-L623)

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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/283.css` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/css/283.css` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d6096fc3665631127f45a2ae485267945323517ae61d2548859b939b771874d)

#### 1. `bundles/preprod.bloxd.io/chunks/css/283.css` (Changed code · before: `L1-L5` → after: `L1-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d6096fc3665631127f45a2ae485267945323517ae61d2548859b939b771874dR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d6096fc3665631127f45a2ae485267945323517ae61d2548859b939b771874d) · [After (L1-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/283.css#L1-L107) · [Before (L1-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/283.css#L1-L5)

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

#### 2. `bundles/preprod.bloxd.io/chunks/css/283.css` (Changed code · before: `L9-L14` → after: `L111-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d6096fc3665631127f45a2ae485267945323517ae61d2548859b939b771874dR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d6096fc3665631127f45a2ae485267945323517ae61d2548859b939b771874d) · [After (L111-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/283.css#L111-L132) · [Before (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/283.css#L9-L14)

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

#### 3. `bundles/preprod.bloxd.io/chunks/css/283.css` (Changed code · before: `L19-L61` → after: `L137-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d6096fc3665631127f45a2ae485267945323517ae61d2548859b939b771874dR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d6096fc3665631127f45a2ae485267945323517ae61d2548859b939b771874d) · [After (L137-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/283.css#L137-L139) · [Before (L19-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/283.css#L19-L61)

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

#### 4. `bundles/preprod.bloxd.io/chunks/css/283.css` (Changed code · before: `L65-L70` → after: `L143-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d6096fc3665631127f45a2ae485267945323517ae61d2548859b939b771874dR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d6096fc3665631127f45a2ae485267945323517ae61d2548859b939b771874d) · [After (L143-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/283.css#L143-L166) · [Before (L65-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/283.css#L65-L70)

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

#### 5. `bundles/preprod.bloxd.io/chunks/css/283.css` (Changed code · before: `L73-L85` → after: `L169-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d6096fc3665631127f45a2ae485267945323517ae61d2548859b939b771874dR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d6096fc3665631127f45a2ae485267945323517ae61d2548859b939b771874d) · [After (L169-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/283.css#L169-L172) · [Before (L73-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/283.css#L73-L85)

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

#### 6. `bundles/preprod.bloxd.io/chunks/css/283.css` (Changed code · before: `L88-L100` → after: `L175-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d6096fc3665631127f45a2ae485267945323517ae61d2548859b939b771874dR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d6096fc3665631127f45a2ae485267945323517ae61d2548859b939b771874d) · [After (L175-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/283.css#L175-L181) · [Before (L88-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/283.css#L88-L100)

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

#### 7. `bundles/preprod.bloxd.io/chunks/css/283.css` (Changed code · before: `L102-L115` → after: `L183-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d6096fc3665631127f45a2ae485267945323517ae61d2548859b939b771874dR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d6096fc3665631127f45a2ae485267945323517ae61d2548859b939b771874d) · [After (L183-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/283.css#L183-L197) · [Before (L102-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/283.css#L102-L115)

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

#### 8. `bundles/preprod.bloxd.io/chunks/css/283.css` (Changed code · before: `L118-L133` → after: `L201-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d6096fc3665631127f45a2ae485267945323517ae61d2548859b939b771874dR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d6096fc3665631127f45a2ae485267945323517ae61d2548859b939b771874d) · [After (L201-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/283.css#L201-L213) · [Before (L118-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/283.css#L118-L133)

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

#### 9. `bundles/preprod.bloxd.io/chunks/css/283.css` (Changed code · before: `L162` → after: `L217-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d6096fc3665631127f45a2ae485267945323517ae61d2548859b939b771874dR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d6096fc3665631127f45a2ae485267945323517ae61d2548859b939b771874d) · [After (L217-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/283.css#L217-L305) · [Before (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/283.css#L162)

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

#### 10. `bundles/preprod.bloxd.io/chunks/css/283.css` (Changed code · before: `L166-L169` → after: `L309-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d6096fc3665631127f45a2ae485267945323517ae61d2548859b939b771874dR309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d6096fc3665631127f45a2ae485267945323517ae61d2548859b939b771874d) · [After (L309-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/283.css#L309-L313) · [Before (L166-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/283.css#L166-L169)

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

#### 11. `bundles/preprod.bloxd.io/chunks/css/283.css` (Changed code · before: `L171-L175` → after: `L315-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d6096fc3665631127f45a2ae485267945323517ae61d2548859b939b771874dR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d6096fc3665631127f45a2ae485267945323517ae61d2548859b939b771874d) · [After (L315-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/283.css#L315-L332) · [Before (L171-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/283.css#L171-L175)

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

#### 12. `bundles/preprod.bloxd.io/chunks/css/283.css` (Changed code · before: `L182-L199` → after: `L339-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d6096fc3665631127f45a2ae485267945323517ae61d2548859b939b771874dR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d6096fc3665631127f45a2ae485267945323517ae61d2548859b939b771874d) · [After (L339-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/283.css#L339-L470) · [Before (L182-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/283.css#L182-L199)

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

#### 13. `bundles/preprod.bloxd.io/chunks/css/283.css` (Changed code · before: `L204-L212` → after: `L475-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d6096fc3665631127f45a2ae485267945323517ae61d2548859b939b771874dR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d6096fc3665631127f45a2ae485267945323517ae61d2548859b939b771874d) · [After (L475-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/283.css#L475-L609) · [Before (L204-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/283.css#L204-L212)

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

#### 14. `bundles/preprod.bloxd.io/chunks/css/283.css` (Changed code · before: `L214-L691` → after: `L611-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d6096fc3665631127f45a2ae485267945323517ae61d2548859b939b771874dR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d6096fc3665631127f45a2ae485267945323517ae61d2548859b939b771874d) · [After (L611-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/283.css#L611-L623) · [Before (L214-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/283.css#L214-L691)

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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/297.css` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/css/297.css` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5dbe77bcac27685b555cc806b293f0c0e8a2a29bf71f4e9b8b5ecdaa34a5c92f)

#### 1. `bundles/preprod.bloxd.io/chunks/css/297.css` (Changed code · before: `L1` → after: `L1-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5dbe77bcac27685b555cc806b293f0c0e8a2a29bf71f4e9b8b5ecdaa34a5c92fR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5dbe77bcac27685b555cc806b293f0c0e8a2a29bf71f4e9b8b5ecdaa34a5c92f) · [After (L1-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/297.css#L1-L126) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/297.css#L1)

```diff
- .ProfileCardAchievements {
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
+ ... (110 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/297.css` (Changed code · before: `L3` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5dbe77bcac27685b555cc806b293f0c0e8a2a29bf71f4e9b8b5ecdaa34a5c92fR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5dbe77bcac27685b555cc806b293f0c0e8a2a29bf71f4e9b8b5ecdaa34a5c92f) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/297.css#L128) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/297.css#L3)

```diff
-   background-color: rgba(57, 73, 128, .4);
+   color: #fff;
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/297.css` (Changed code · before: `L5-L6` → after: `L130-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5dbe77bcac27685b555cc806b293f0c0e8a2a29bf71f4e9b8b5ecdaa34a5c92fR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5dbe77bcac27685b555cc806b293f0c0e8a2a29bf71f4e9b8b5ecdaa34a5c92f) · [After (L130-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/297.css#L130-L647) · [Before (L5-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/297.css#L5-L6)

```diff
-   gap: .5rem;
-   margin: .4rem .9rem 0;
+   flex-direction: column;
+   gap: .8rem
+ }
+ 
+ .NewPlayerDealPopupPanel .NewPlayerDealPopup .PopupHeader {
+   align-self: stretch
+ }
+ 
+ .NewPlayerDealPopupPanel .NewPlayerDealPopup .NewPlayerDealPopupSub {
+   color: #ffce5b;
+   font-size: 1.45rem;
+   font-weight: 900;
+   text-align: center;
+   text-shadow: -1px -1px 0 #171d33, -1px 0 0 #171d33, -1px 1px 0 #171d33, 0 -1px 0 #171d33, 0 0 0 #171d33, 0 1px 0 #171d33, 1px -1px 0 #171d33, 1px 0 0 #171d33, 1px 1px 0 #171d33
+ }
+ 
+ ... (502 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/297.css` (Changed code · before: `L8-L11` → after: `L649-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5dbe77bcac27685b555cc806b293f0c0e8a2a29bf71f4e9b8b5ecdaa34a5c92fR649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5dbe77bcac27685b555cc806b293f0c0e8a2a29bf71f4e9b8b5ecdaa34a5c92f) · [After (L649-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/297.css#L649-L652) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/297.css#L8-L11)

```diff
-   padding: .3rem .5rem
- }
- 
- .ProfileCardAchievements .ProfileCardAchievementsLevel {
+   row-gap: .8rem
+ }
+ 
+ .NewPlayerDealPacks .NewPlayerDealPack {
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/297.css` (Changed code · before: `L13-L29` → after: `L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5dbe77bcac27685b555cc806b293f0c0e8a2a29bf71f4e9b8b5ecdaa34a5c92fR654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5dbe77bcac27685b555cc806b293f0c0e8a2a29bf71f4e9b8b5ecdaa34a5c92f) · [After (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/297.css#L654) · [Before (L13-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/297.css#L13-L29)

```diff
-   display: inline-flex;
-   flex-shrink: 0;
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
- ... (1 more removed lines; see GitHub link above)
+   background: radial-gradient(circle at 50% 52%, #6b62e1, #463bd9 45%, #312998);
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/297.css` (Changed code · before: `L31-L36` → after: `L656-L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5dbe77bcac27685b555cc806b293f0c0e8a2a29bf71f4e9b8b5ecdaa34a5c92fR656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5dbe77bcac27685b555cc806b293f0c0e8a2a29bf71f4e9b8b5ecdaa34a5c92f) · [After (L656-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/297.css#L656-L1021) · [Before (L31-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/297.css#L31-L36)

```diff
-   gap: .5rem;
-   justify-content: space-around;
-   padding: .8rem .8rem 1.6rem
- }
- 
- .AchievementShowcaseBanner .AchievementShowcaseSlot {
+   gap: 1rem;
+   min-width: 0;
+   padding: .4rem .8rem
+ }
+ 
+ .NewPlayerDealPacks .NewPlayerDealPack .NewPlayerDealPackArt {
+   align-items: center;
+   display: flex;
+   flex: 0 0 7rem;
+   height: 5.2rem;
+   justify-content: center;
+   position: relative
+ }
+ 
+ .NewPlayerDealPacks .NewPlayerDealPack .NewPlayerDealPackArt img {
+   max-height: 100%;
+ ... (350 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/297.css` (Changed code · before: `L40-L50` → after: `L1025-L1060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5dbe77bcac27685b555cc806b293f0c0e8a2a29bf71f4e9b8b5ecdaa34a5c92fR1025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5dbe77bcac27685b555cc806b293f0c0e8a2a29bf71f4e9b8b5ecdaa34a5c92f) · [After (L1025-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/297.css#L1025-L1060) · [Before (L40-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/297.css#L40-L50)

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
+   gap: 1rem
+ }
+ 
+ .NewPlayerDealAdded .NewPlayerDealAddedHead {
+   align-items: center;
+   display: flex;
+   font-size: 1.5rem;
+   font-weight: 900;
+   gap: .5rem
+ }
+ 
+ .NewPlayerDealAdded .NewPlayerDealAddedHead svg {
+   color: #1dd06d
+ }
+ 
+ .NewPlayerDealAdded .NewPlayerDealAddedOk {
+ ... (20 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/297.css` (Changed code · before: `L52-L253` → after: `L1062-L1071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5dbe77bcac27685b555cc806b293f0c0e8a2a29bf71f4e9b8b5ecdaa34a5c92fR1062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5dbe77bcac27685b555cc806b293f0c0e8a2a29bf71f4e9b8b5ecdaa34a5c92f) · [After (L1062-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/297.css#L1062-L1071) · [Before (L52-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/297.css#L52-L253)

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
- ... (186 more removed lines; see GitHub link above)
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
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/297.css` (Changed code · before: `L255-L323` → after: `L1073-L1078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5dbe77bcac27685b555cc806b293f0c0e8a2a29bf71f4e9b8b5ecdaa34a5c92fR1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5dbe77bcac27685b555cc806b293f0c0e8a2a29bf71f4e9b8b5ecdaa34a5c92f) · [After (L1073-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/297.css#L1073-L1078) · [Before (L255-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/297.css#L255-L323)

```diff
-   font-size: 1.1em;
-   font-weight: 800;
-   line-height: 1;
-   text-shadow: -1px -1px 0 #101010, -1px 0 0 #101010, -1px 1px 0 #101010, 0 -1px 0 #101010, 0 0 0 #101010, 0 1px 0 #101010, 1px -1px 0 #101010, 1px 0 0 #101010, 1px 1px 0 #101010
- }
- 
- .AchievementIcon .AchievementIconSecretMark .svg-inline--fa,
- .AchievementIcon .AchievementIconSecretMark.svg-inline--fa {
-   paint-order: stroke fill
- }
- 
- .AchievementIcon .AchievementIconSecretMark .svg-inline--fa path:only-of-type,
- .AchievementIcon .AchievementIconSecretMark.svg-inline--fa path:only-of-type {
-   stroke: #101010;
-   vector-effect: non-scaling-stroke;
-   stroke-width: 2px;
- ... (53 more removed lines; see GitHub link above)
+   font-size: 1rem
+ }
+ 
+ .NewPlayerDealGiftNotice .NewPlayerDealGiftNoticeOk {
+   width: 12rem
+ }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/299.css` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/css/299.css` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7859b905f7e36904cfae250d9c7236c7194f61e74b0f8d4e2334f846b170b3ba)

#### 1. `bundles/preprod.bloxd.io/chunks/css/299.css` (Changed code · before: `L1-L34` → after: `L1-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7859b905f7e36904cfae250d9c7236c7194f61e74b0f8d4e2334f846b170b3baR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7859b905f7e36904cfae250d9c7236c7194f61e74b0f8d4e2334f846b170b3ba) · [After (L1-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/299.css#L1-L46) · [Before (L1-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/299.css#L1-L34)

```diff
- .NotificationToast.AchievementNotificationToast {
-   border-left-color: var(--achievement-colour);
-   border-left-width: .25rem
- }
- 
- .NotificationToast.AchievementNotificationToast .NotificationToastIcon .AchievementNotificationToastIcon {
-   font-size: max(1.1rem, 11px)
- }
- 
- .NotificationToast.AchievementNotificationToast .NotificationToastStatus .AchievementDifficultyPips,
- .NotificationToast.AchievementNotificationToast .NotificationToastStatus .AchievementUnverifiedBadge {
-   margin-right: .4rem;
-   vertical-align: .1em
- }
- 
- .NotificationToast.AchievementNotificationToast .NotificationToastStatus .AchievementUnverifiedBadge {
- ... (18 more removed lines; see GitHub link above)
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
+   align-items: center;
+   display: inline-flex;
+   flex-shrink: 0;
+   font-size: .85rem;
+   gap: .3rem
+ ... (30 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/299.css` (Changed code · before: `L45-L241` → after: `L61-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7859b905f7e36904cfae250d9c7236c7194f61e74b0f8d4e2334f846b170b3baR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7859b905f7e36904cfae250d9c7236c7194f61e74b0f8d4e2334f846b170b3ba) · [After (L61-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/299.css#L61-L120) · [Before (L45-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/299.css#L45-L241)

```diff
- @media(orientation:landscape)and (max-height:500px) {
-   .NotificationToasts.NotificationToastsTouch .NotificationToast.AchievementNotificationToast {
-     min-width: min(292px + 3.5rem, var(--hud-viewport-width) - 8rem - var(--notchLeft) - var(--notchRight))
-   }
- 
-   .NotificationToasts.NotificationToastsTouch .NotificationToast.AchievementNotificationToast .NotificationToastText {
-     font-size: 11px;
-     line-height: 14.66667px
-   }
- 
-   .NotificationToasts.NotificationToastsTouch .NotificationToast.AchievementNotificationToast .NotificationToastButtons .NotificationToastButton {
-     font-size: 11px
-   }
- 
-   .NotificationToasts.NotificationToastsTouch .NotificationToast.AchievementNotificationToast .NotificationToastStatus.AchievementNotificationToastPhoneHidden {
-     display: none
- ... (181 more removed lines; see GitHub link above)
+ .AchievementShowcaseBanner .AchievementShowcaseSlot.Pickable {
+   background: none;
+   border: none;
+   box-sizing: content-box;
+   color: inherit;
+   cursor: pointer;
+   font: inherit;
+   letter-spacing: inherit;
+   line-height: inherit;
+   margin: 0;
+   padding: 0;
+   position: relative;
+   text-align: inherit;
+   text-shadow: inherit;
+   text-transform: inherit
+ }
+ ... (44 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/333.css` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/css/333.css` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eea7a79f39d2000c7b28f647773b6b703104f6a11fd65e6bd569a3f104403663)

#### 1. `bundles/preprod.bloxd.io/chunks/css/333.css` (Changed code · before: `L457-L460` → after: `L100-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eea7a79f39d2000c7b28f647773b6b703104f6a11fd65e6bd569a3f104403663R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eea7a79f39d2000c7b28f647773b6b703104f6a11fd65e6bd569a3f104403663) · [After (L100-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/333.css#L100-L103) · [Before (L457-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/333.css#L457-L460)

```diff
- .GiftCardRedeemStep {
-   --columnGap: 1.25rem;
-   text-wrap: balance;
-   align-items: stretch;
+ .SleepingOverlay {
+   align-items: center;
+   background-color: rgba(23, 29, 51, .85);
+   contain: layout style paint;
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/333.css` (Changed code · before: `L463-L464` → after: `L106-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eea7a79f39d2000c7b28f647773b6b703104f6a11fd65e6bd569a3f104403663R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eea7a79f39d2000c7b28f647773b6b703104f6a11fd65e6bd569a3f104403663) · [After (L106-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/333.css#L106-L145) · [Before (L463-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/333.css#L463-L464)

```diff
-   gap: var(--columnGap);
-   position: relative;
+   height: 100%;
+   isolation: isolate;
+   justify-content: center;
+   left: 0;
+   pointer-events: auto;
+   position: fixed;
+   top: 0;
+   width: 100%;
+   z-index: 12
+ }
+ 
+ .SleepingOverlay.enter {
+   opacity: 0
+ }
+ 
+ .SleepingOverlay.enter-active,
+ ... (24 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/333.css` (Changed code · before: `L468` → after: `L149-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eea7a79f39d2000c7b28f647773b6b703104f6a11fd65e6bd569a3f104403663R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eea7a79f39d2000c7b28f647773b6b703104f6a11fd65e6bd569a3f104403663) · [After (L149-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/333.css#L149-L208) · [Before (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/333.css#L468)

```diff
- .GiftCardRedeemStep .GiftCardRedeemText {
+ .SleepingOverlay .SleepingOverlayBody .SleepingOverlayPerkList {
+   display: flex;
+   gap: 1.5rem;
+   justify-content: center;
+   min-width: auto;
+   width: 100%
+ }
+ 
+ @media(orientation:portrait) {
+   .SleepingOverlay .SleepingOverlayBody .SleepingOverlayPerkList {
+     flex-wrap: wrap;
+     gap: .75rem;
+     max-width: 40rem
+   }
+ 
+   .SleepingOverlay .SleepingOverlayBody .SleepingOverlayPerkList>.NewButton {
+ ... (44 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/333.css` (Changed code · before: `L470-L547` → after: `L210-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eea7a79f39d2000c7b28f647773b6b703104f6a11fd65e6bd569a3f104403663R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eea7a79f39d2000c7b28f647773b6b703104f6a11fd65e6bd569a3f104403663) · [After (L210-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/333.css#L210-L241) · [Before (L470-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/333.css#L470-L547)

```diff
-   overflow-wrap: anywhere
- }
- 
- .GiftCardRedeemStep .GiftCardRedeemInput {
-   font-size: 1.5rem;
-   padding: .5rem
- }
- 
- @media(pointer:coarse) {
-   .GiftCardRedeemStep .GiftCardRedeemInput {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
- }
- 
- ... (62 more removed lines; see GitHub link above)
+   font-weight: 700;
+   white-space: normal
+ }
+ 
+ @media(orientation:portrait) {
+   .SleepingOverlay .SleepingOverlayBody .SleepingOverlayPerkList .ButtonBody .SleepingOverlayPerkDescription {
+     font-size: 1rem;
+     overflow-wrap: anywhere
+   }
+ }
+ 
+ .SleepingOverlay .SleepingOverlayBody .SleepingOverlayPerkList .GoldButton .SleepingOverlayPerkDescription {
+   color: var(--buttonTextColour)
+ }
+ 
+ .SleepingOverlay .SleepingOverlayBody .SleepingOverlayPerkBottom {
+ ... (16 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/333.css` (Changed code · before: `L549-L561` → after: `L243-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eea7a79f39d2000c7b28f647773b6b703104f6a11fd65e6bd569a3f104403663R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eea7a79f39d2000c7b28f647773b6b703104f6a11fd65e6bd569a3f104403663) · [After (L243-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/333.css#L243-L293) · [Before (L549-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/333.css#L549-L561)

```diff
-   justify-content: center
- }
- 
- .GiftCardRedeemPopup {
-   max-width: calc(100vw - 2rem);
-   width: 30rem
- }
- 
- @media(pointer:coarse) {
-   .GiftCardRedeemPopup .GiftCardRedeemStep>.PopupHeader+* {
-     margin-top: 12px
-   }
- }
+   justify-content: flex-end
+ }
+ 
+ @media(orientation:portrait) {
+   .SleepingOverlay .SleepingOverlayBody .SleepingOverlayPerkBottom .SleepingOverlayPerkBottomSide {
+     flex: none
+   }
+ 
+   .SleepingOverlay .SleepingOverlayBody .SleepingOverlayPerkBottom .SleepingOverlayPerkBottomSide:empty {
+     display: none
+   }
+ }
+ 
+ .SleepingOverlay .SleepingOverlayBody .SleepingOverlayPerkBottom .SleepingOverlayPerkBottomSide .SleepingOverlayBedIcon {
+   font-size: 2rem
+ }
+ ... (35 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/354.css` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/css/354.css` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f449b62e801bad59472f915a4981dfadb78bf15bae976d9b6b552a5f61d1d5b8)

#### 1. `bundles/preprod.bloxd.io/chunks/css/354.css` (Changed code · before: `L1-L2` → after: `L1-L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f449b62e801bad59472f915a4981dfadb78bf15bae976d9b6b552a5f61d1d5b8R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f449b62e801bad59472f915a4981dfadb78bf15bae976d9b6b552a5f61d1d5b8) · [After (L1-L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/354.css#L1-L3) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/354.css#L1-L2)

```diff
- .BloxdInformation {
-   display: flex;
+ .AchievementCabinetView {
+   display: flex;
+   flex: 1 1;
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/354.css` (Changed code · before: `L4-L7` → after: `L5-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f449b62e801bad59472f915a4981dfadb78bf15bae976d9b6b552a5f61d1d5b8R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f449b62e801bad59472f915a4981dfadb78bf15bae976d9b6b552a5f61d1d5b8) · [After (L5-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/354.css#L5-L123) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/354.css#L4-L7)

```diff
-   gap: 2rem
- }
- 
- .BloxdInformation .BloxdInformationSectionList {
+   gap: .8rem;
+   min-height: 0;
+   position: relative
+ }
+ 
+ .AchievementCabinetView .AchievementCabinetPanes {
+   display: flex;
+   flex: 1 1;
+   gap: 1.2rem;
+   min-height: 0
+ }
+ 
+ .AchievementCabinetView .AchievementCabinetShelvesColumn,
+ .AchievementCabinetView .AchievementCabinetShelvesInner {
+   display: flex;
+   flex-direction: column;
+ ... (103 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/354.css` (Changed code · before: `L11-L26` → after: `L1444-L1479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f449b62e801bad59472f915a4981dfadb78bf15bae976d9b6b552a5f61d1d5b8R1444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f449b62e801bad59472f915a4981dfadb78bf15bae976d9b6b552a5f61d1d5b8) · [After (L1444-L1479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/354.css#L1444-L1479) · [Before (L11-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/354.css#L11-L26)

```diff
-   width: 100%
- }
- 
- .BloxdInformation .BloxdInformationContentWrapper {
-   text-align: justify;
-   text-justify: inter-word;
-   user-select: text;
-   -moz-user-select: text;
-   -webkit-user-select: text;
-   -ms-user-select: text;
-   white-space: pre-line
- }
- 
- .BloxdInformation .BloxdInformationText {
-   border-top: 1px solid #a4a4a4;
-   color: #adadad;
+   overflow-x: auto;
+   scroll-padding-inline: 2rem;
+   scrollbar-width: none
+ }
+ 
+ .AchievementSetPicker::-webkit-scrollbar {
+   display: none
+ }
+ 
+ .AchievementSetPicker.FadeBefore {
+   mask-image: linear-gradient(90deg, transparent 0, #000 4rem, #000 100%, transparent);
+   -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 4rem, #000 100%, transparent)
+ }
+ 
+ .AchievementSetPicker.FadeAfter {
+   mask-image: linear-gradient(90deg, transparent 0, #000 0, #000 calc(100% - 4rem), transparent);
+ ... (20 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/354.css` (Changed code · before: `L28-L38` → after: `L1481-L1506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f449b62e801bad59472f915a4981dfadb78bf15bae976d9b6b552a5f61d1d5b8R1481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f449b62e801bad59472f915a4981dfadb78bf15bae976d9b6b552a5f61d1d5b8) · [After (L1481-L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/354.css#L1481-L1506) · [Before (L28-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/354.css#L28-L38)

```diff
-   padding-top: 1rem
- }
- 
- .BloxdInformation .BloxdInformationHeader {
-   font-size: 3rem;
-   padding-bottom: 1rem
- }
- 
- .BloxdInformation .PrivacyPolicyLink {
-   color: #82b3f5
- }
+   gap: .5rem;
+   letter-spacing: inherit;
+   line-height: inherit;
+   margin: 0;
+   padding: .4rem .8rem;
+   text-align: inherit;
+   text-shadow: inherit;
+   text-transform: inherit;
+   white-space: nowrap
+ }
+ 
+ @media(hover:hover) {
+   .AchievementSetPicker .AchievementSetPickerChip:hover {
+     background-color: #394980
+   }
+ }
+ ... (10 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/371.css` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/css/371.css` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3d57d8924af1a9e2ddc88fae5d53bdadf0f16e1e03c55efe660af669b4eb1eca)

#### 1. `bundles/preprod.bloxd.io/chunks/css/371.css` (Changed code · before: `L1` → after: `L1-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3d57d8924af1a9e2ddc88fae5d53bdadf0f16e1e03c55efe660af669b4eb1ecaR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3d57d8924af1a9e2ddc88fae5d53bdadf0f16e1e03c55efe660af669b4eb1eca) · [After (L1-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/371.css#L1-L213) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/371.css#L1)

```diff
- .PromptGenericPopup.SeasonPassRewardsCreditedPopup {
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
+ ... (197 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/371.css` (Changed code · before: `L5-L10` → after: `L284-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3d57d8924af1a9e2ddc88fae5d53bdadf0f16e1e03c55efe660af669b4eb1ecaR284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3d57d8924af1a9e2ddc88fae5d53bdadf0f16e1e03c55efe660af669b4eb1eca) · [After (L284-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/371.css#L284-L291) · [Before (L5-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/371.css#L5-L10)

```diff
-   max-width: min(90vw, 30rem);
-   text-align: center
- }
- 
- .PromptGenericPopup.SeasonPassRewardsCreditedPopup .SeasonPassRewardsCreditedList {
-   color: #ffce5b;
+   min-height: 0;
+   min-width: 0
+ }
+ 
+ .DocsPanel .DocsContentWrapper .DocsMatchNav {
+   align-items: center;
+   background-color: #181825;
+   border-bottom: 1px solid #313244;
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/371.css` (Changed code · before: `L12` → after: `L293-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3d57d8924af1a9e2ddc88fae5d53bdadf0f16e1e03c55efe660af669b4eb1ecaR293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3d57d8924af1a9e2ddc88fae5d53bdadf0f16e1e03c55efe660af669b4eb1eca) · [After (L293-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/371.css#L293-L359) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/371.css#L12)

```diff
-   flex-direction: column;
+   flex-shrink: 0;
+   gap: .4rem;
+   padding: .3rem .75rem
+ }
+ 
+ .DocsPanel .DocsContentWrapper .DocsMatchNav .DocsMatchNavLabel {
+   color: #a6adc8;
+   font-size: .8rem;
+   min-width: 3.5rem
+ }
+ 
+ .DocsPanel .DocsContentWrapper .DocsMatchNav .DocsMatchNavButton {
+   background: none;
+   border: 1px solid #45475a;
+   color: #cdd6f4;
+   cursor: pointer;
+ ... (51 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/371.css` (Changed code · before: `L14-L17` → after: `L361-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3d57d8924af1a9e2ddc88fae5d53bdadf0f16e1e03c55efe660af669b4eb1ecaR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3d57d8924af1a9e2ddc88fae5d53bdadf0f16e1e03c55efe660af669b4eb1eca) · [After (L361-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/371.css#L361-L388) · [Before (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/371.css#L14-L17)

```diff
-   font-weight: 800;
-   gap: .3rem;
-   list-style: none;
-   margin: .75rem 0 0;
+   font-weight: 700;
+   margin: 1.25rem 0 .5rem;
+   padding-bottom: .3rem
+ }
+ 
+ .DocsPanel .DocsContent .DocsH3 {
+   color: #a6e3a1;
+   font-size: 1.1rem;
+   font-weight: 700;
+   margin: 1rem 0 .4rem
+ }
+ 
+ .DocsPanel .DocsContent .DocsH4 {
+   color: #f9e2af;
+   font-size: 1rem;
+   font-weight: 700;
+ ... (12 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/714.css` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/css/714.css` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e9832ed3842a830108cab183d901124a16f90673289f2567c20f8fb70e47b1cb)

#### 1. `bundles/preprod.bloxd.io/chunks/css/714.css` (Changed code · before: `L1-L4` → after: `L1-L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e9832ed3842a830108cab183d901124a16f90673289f2567c20f8fb70e47b1cbR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e9832ed3842a830108cab183d901124a16f90673289f2567c20f8fb70e47b1cb) · [After (L1-L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/714.css#L1-L3) · [Before (L1-L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/714.css#L1-L4)

```diff
- .ShaderPackPublishForm {
-   display: flex;
-   flex-direction: column;
-   gap: .75rem
+ .WorldCodeAiExternalLink {
+   text-decoration: underline;
+   white-space: nowrap
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/clientGame-skyblock-skyblockClient.css` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/css/clientGame-skyblock-skyblockClient.css` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-254418f2ca63648b828aeee69e3dd86e0828a823e0a5f4acdcfce0eea8ca13e6)

#### 1. `bundles/preprod.bloxd.io/chunks/css/clientGame-skyblock-skyblockClient.css` (Changed code · before: `L53` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-254418f2ca63648b828aeee69e3dd86e0828a823e0a5f4acdcfce0eea8ca13e6R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-254418f2ca63648b828aeee69e3dd86e0828a823e0a5f4acdcfce0eea8ca13e6) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/clientGame-skyblock-skyblockClient.css#L53) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/clientGame-skyblock-skyblockClient.css#L53)

```diff
-   top: calc(var(--notchTop) + var(--skyblock-hud-inset));
+   top: max(var(--notchTop) + var(--skyblock-hud-inset), var(--menu-icons-end, 0px));
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/clientGame-skyblock-skyblockClient.css` (Changed code · before: `L7104` → after: `L7141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-254418f2ca63648b828aeee69e3dd86e0828a823e0a5f4acdcfce0eea8ca13e6R7141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-254418f2ca63648b828aeee69e3dd86e0828a823e0a5f4acdcfce0eea8ca13e6) · [After (L7141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/css/clientGame-skyblock-skyblockClient.css#L7141) · [Before (L7104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/css/clientGame-skyblock-skyblockClient.css#L7104)

```diff
-   animation: SkyblockDailyRewardCoinSpin .42s linear infinite;
+   animation: SkyblockDailyRewardCoinSpin var(--coin-spin) linear var(--coin-spins);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/101.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/101.js` (171 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L4)

```diff
-   10424: (hh, bh, Bh) => {
+   10580: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L529` → after: `L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L529) · [Before (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L529)

```diff
-   10283: (hh, bh, Bh) => {
+   10439: (mm, xm, Qm) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L531` → after: `L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L531) · [Before (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L531)

```diff
-       d: () => qh,
+       b: () => Em,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L534` → after: `L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L534) · [Before (L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L534)

```diff
-       i: () => Ph
+       j: () => qm
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L536-L543` → after: `L536-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L536-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L536-L543) · [Before (L536-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L536-L543)

```diff
-     var xh = Bh(133),
-       Vh = Bh(10324),
-       kh = Bh(10368),
-       Oh = Bh(10287),
-       vh = Bh(10413),
-       Zh = Bh(10302),
-       Rh = Bh(410),
-       nh = Bh(10424);
+     var am = Qm(135),
+       Xm = Qm(10480),
+       Om = Qm(10523),
+       nm = Qm(10442),
+       gm = Qm(10567),
+       Ym = Qm(10460),
+       cm = Qm(438),
+       Km = Qm(10580);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L555` → after: `L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L555) · [Before (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L555)

```diff
-         [`${hh}|meta|charging2`]: {
+         [`${mm}|meta|charging2`]: {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L557` → after: `L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L557) · [Before (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L557)

```diff
-           textureInfo: `${bh.textureName}_charging_2`
+           textureInfo: `${xm.textureName}_charging_2`
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L559` → after: `L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L559) · [Before (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L559)

```diff
-         [`${hh}|meta|charging3`]: {
+         [`${mm}|meta|charging3`]: {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L561` → after: `L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L561) · [Before (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L561)

```diff
-           textureInfo: `${bh.textureName}_charging_3`
+           textureInfo: `${xm.textureName}_charging_3`
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L563` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L563) · [Before (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L563)

```diff
-         [`${hh}|meta|charging4`]: {
+         [`${mm}|meta|charging4`]: {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L565` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L565) · [Before (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L565)

```diff
-           textureInfo: `${bh.textureName}_charging_4`
+           textureInfo: `${xm.textureName}_charging_4`
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L576-L577` → after: `L576-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L576-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L576-L577) · [Before (L576-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L576-L577)

```diff
-           heldItemGlb: `${bh}_${Wh}`,
-           textureInfo: `${bh}_${Wh}`
+           heldItemGlb: `${xm}_${em}`,
+           textureInfo: `${xm}_${em}`
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L580` → after: `L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L580) · [Before (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L580)

```diff
-       for (const Vh of Th) xh[`${hh}|meta|${Vh}`] = {
+       for (const Xm of Fm) am[`${mm}|meta|${Xm}`] = {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L582-L583` → after: `L582-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L582-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L582-L583) · [Before (L582-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L582-L583)

```diff
-         heldItemGlb: `${bh}_${Vh}`,
-         textureInfo: `${bh}_${Vh}`
+         heldItemGlb: `${xm}_${Xm}`,
+         textureInfo: `${xm}_${Xm}`
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L588` → after: `L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L588) · [Before (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L588)

```diff
-       Sheep: Rh.i.Sheep,
+       Sheep: cm.k.Sheep,
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L608` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L608) · [Before (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L608)

```diff
-         [`${hh}|RequiresAmmo`]: {
+         [`${mm}|RequiresAmmo`]: {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L611` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L611) · [Before (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L611)

```diff
-           heldItemGlb: null !== (Bh = xh.heldItemGlb) && void 0 !== Bh ? Bh : hh
+           heldItemGlb: null !== (Qm = am.heldItemGlb) && void 0 !== Qm ? Qm : mm
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L615` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L615) · [Before (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L615)

```diff
-     var Xh = Bh(402),
+     var um = Qm(436),
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L620` → after: `L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L620) · [Before (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L620)

```diff
-       return "" === bh ? hh : `${hh} ${bh}`
+       return "" === xm ? mm : `${mm} ${xm}`
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L624` → after: `L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L624) · [Before (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L624)

```diff
-       const kh = hh.replace((0, xh.kd)(bh.material), (0, xh.kd)(Bh));
+       const Om = mm.replace((0, am.md)(xm.material), (0, am.md)(Qm));
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L626-L628` → after: `L626-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L626-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L626-L628) · [Before (L626-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L626-L628)

```diff
-       const Oh = (0, xh.kd)(bh.kind);
-       if (!kh.includes(Oh)) throw new Error(`Cannot name assets for "${wh(Bh,Vh)}": "${kh}" has no "${Oh}" to replace`);
-       return kh.replace(Oh, (0, xh.kd)(Vh))
+       const nm = (0, am.md)(xm.kind);
+       if (!Om.includes(nm)) throw new Error(`Cannot name assets for "${Jm(Qm,Xm)}": "${Om}" has no "${nm}" to replace`);
+       return Om.replace(nm, (0, am.md)(Xm))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L632` → after: `L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L632) · [Before (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L632)

```diff
-       materials: Kh.m,
+       materials: Pm.n,
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L649` → after: `L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L649) · [Before (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L649)

```diff
-         translationKey: `item:${(0,xh.hd)(hh)}`
+         translationKey: `item:${(0,am.jd)(mm)}`
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L654-L655` → after: `L654-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L654-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L654-L655) · [Before (L654-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L654-L655)

```diff
-         materials: Kh.h,
-         kinds: Xh.d,
+         materials: Pm.f,
+         kinds: um.b,
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L680-L681` → after: `L680-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L680-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L680-L681) · [Before (L680-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L680-L681)

```diff
-         materials: Kh.p,
-         kinds: ["Shard", "Sword", "Bow", "Crossbow", "Crossbow Charged", "Spear", "Dagger", "Club", "Mace", "Whip", "Staff", ...Xh.d],
+         materials: Pm.o,
+         kinds: ["Shard", "Sword", "Bow", "Crossbow", "Crossbow Charged", "Spear", "Dagger", "Club", "Mace", "Whip", "Staff", ...um.b],
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L686` → after: `L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L686) · [Before (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L686)

```diff
-             kind: null !== (bh = Lh[hh]) && void 0 !== bh ? bh : hh
+             kind: null !== (xm = Tm[mm]) && void 0 !== xm ? xm : mm
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L697-L699` → after: `L697-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L697-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L697-L699) · [Before (L697-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L697-L699)

```diff
-     var dh = Bh(10426),
-       Ih = Bh(10431),
-       Jh = Bh(10445);
+     var dm = Qm(10583),
+       sm = Qm(10591),
+       Gm = Qm(10599);
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L1228` → after: `L1228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR1228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L1228) · [Before (L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L1228)

```diff
-         dJ: [15, 15, 15],
+         vG: [15, 15, 15],
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L1247` → after: `L1247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR1247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L1247) · [Before (L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L1247)

```diff
-         dJ: [15, 14, 11],
+         vG: [15, 14, 11],
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L2635-L2637` → after: `L2635-L2637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR2635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L2635-L2637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L2635-L2637) · [Before (L2635-L2637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L2635-L2637)

```diff
-         const Vh = `Partially Full ${hh}`,
-           kh = `Half Full ${hh}`,
-           Oh = `Nearly Full ${hh}`,
+         const Xm = `Partially Full ${mm}`,
+           Om = `Half Full ${mm}`,
+           nm = `Nearly Full ${mm}`,
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L2644` → after: `L2644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR2644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L2644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L2644) · [Before (L2644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L2644)

```diff
-             rootMetaDesc: `${Vh}|meta|charging1`
+             rootMetaDesc: `${Xm}|meta|charging1`
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L2650` → after: `L2650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR2650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L2650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L2650) · [Before (L2650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L2650)

```diff
-             rootMetaDesc: `${kh}|meta|charging1`
+             rootMetaDesc: `${Om}|meta|charging1`
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L2656` → after: `L2656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR2656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L2656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L2656) · [Before (L2656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L2656)

```diff
-             rootMetaDesc: `${Oh}|meta|charging1`
+             rootMetaDesc: `${nm}|meta|charging1`
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L2662` → after: `L2662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR2662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L2662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L2662) · [Before (L2662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L2662)

```diff
-             rootMetaDesc: `${vh}|meta|charging1`
+             rootMetaDesc: `${gm}|meta|charging1`
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L2717` → after: `L2717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR2717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L2717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L2717) · [Before (L2717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L2717)

```diff
-         dJ: [4, 11, 11],
+         vG: [4, 11, 11],
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L2792` → after: `L2792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR2792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L2792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L2792) · [Before (L2792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L2792)

```diff
-         dJ: [12, 7, 2]
+         vG: [12, 7, 2]
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L2949` → after: `L2949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR2949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L2949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L2949) · [Before (L2949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L2949)

```diff
-       ...(0, Zh.E)((hh => `${hh} Kart`), {
+       ...(0, Ym.J)((mm => `${mm} Kart`), {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L2951` → after: `L2951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR2951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L2951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L2951) · [Before (L2951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L2951)

```diff
-           translationKey: `item:${(0,xh.hd)(hh)}Kart`
+           translationKey: `item:${(0,am.jd)(mm)}Kart`
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L2953-L2954` → after: `L2953-L2954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR2953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L2953-L2954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L2953-L2954) · [Before (L2953-L2954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L2953-L2954)

```diff
-         textureInfo: hh => `${(0,xh.kd)(hh)}_kart`,
-         heldItemGlb: hh => `${hh} Kart Item`,
+         textureInfo: mm => `${(0,am.md)(mm)}_kart`,
+         heldItemGlb: mm => `${mm} Kart Item`,
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L2960-L2962` → after: `L2960-L2962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR2960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L2960-L2962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L2960-L2962) · [Before (L2960-L2962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L2960-L2962)

```diff
-       ...(0, Zh.E)((hh => `INTERNAL_MESH_${hh} Kart`), {
-         textureInfo: hh => `${(0,xh.kd)(hh)}_kart`,
-         heldItemGlb: hh => `${hh} Kart`,
+       ...(0, Ym.J)((mm => `INTERNAL_MESH_${mm} Kart`), {
+         textureInfo: mm => `${(0,am.md)(mm)}_kart`,
+         heldItemGlb: mm => `${mm} Kart`,
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L3671` → after: `L3671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR3671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L3671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L3671) · [Before (L3671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L3671)

```diff
-           [`${hh}|meta|dir2`]: {
+           [`${mm}|meta|dir2`]: {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L3674` → after: `L3674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR3674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L3674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L3674) · [Before (L3674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L3674)

```diff
-             textureInfo: `${bh.textureName}_dir_2`
+             textureInfo: `${xm.textureName}_dir_2`
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L3676` → after: `L3676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR3676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L3676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L3676) · [Before (L3676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L3676)

```diff
-           [`${hh}|meta|dir3`]: {
+           [`${mm}|meta|dir3`]: {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L3679` → after: `L3679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR3679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L3679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L3679) · [Before (L3679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L3679)

```diff
-             textureInfo: `${bh.textureName}_dir_3`
+             textureInfo: `${xm.textureName}_dir_3`
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L3681` → after: `L3681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR3681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L3681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L3681) · [Before (L3681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L3681)

```diff
-           [`${hh}|meta|dir4`]: {
+           [`${mm}|meta|dir4`]: {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L3684` → after: `L3684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR3684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L3684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L3684) · [Before (L3684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L3684)

```diff
-             textureInfo: `${bh.textureName}_dir_4`
+             textureInfo: `${xm.textureName}_dir_4`
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L3686` → after: `L3686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR3686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L3686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L3686) · [Before (L3686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L3686)

```diff
-           [`${hh}|meta|dir5`]: {
+           [`${mm}|meta|dir5`]: {
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L3689` → after: `L3689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR3689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L3689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L3689) · [Before (L3689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L3689)

```diff
-             textureInfo: `${bh.textureName}_dir_5`
+             textureInfo: `${xm.textureName}_dir_5`
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L3691` → after: `L3691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR3691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L3691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L3691) · [Before (L3691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L3691)

```diff
-           [`${hh}|meta|dir6`]: {
+           [`${mm}|meta|dir6`]: {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L3694` → after: `L3694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR3694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L3694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L3694) · [Before (L3694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L3694)

```diff
-             textureInfo: `${bh.textureName}_dir_6`
+             textureInfo: `${xm.textureName}_dir_6`
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L3696` → after: `L3696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR3696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L3696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L3696) · [Before (L3696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L3696)

```diff
-           [`${hh}|meta|dir7`]: {
+           [`${mm}|meta|dir7`]: {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L3699` → after: `L3699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR3699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L3699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L3699) · [Before (L3699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L3699)

```diff
-             textureInfo: `${bh.textureName}_dir_7`
+             textureInfo: `${xm.textureName}_dir_7`
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L3701` → after: `L3701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR3701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L3701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L3701) · [Before (L3701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L3701)

```diff
-           [`${hh}|meta|dir8`]: {
+           [`${mm}|meta|dir8`]: {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L3704` → after: `L3704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR3704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L3704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L3704) · [Before (L3704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L3704)

```diff
-             textureInfo: `${bh.textureName}_dir_8`
+             textureInfo: `${xm.textureName}_dir_8`
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L3706` → after: `L3706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR3706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L3706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L3706) · [Before (L3706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L3706)

```diff
-           [`${hh}|meta|dir9`]: {
+           [`${mm}|meta|dir9`]: {
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L3709` → after: `L3709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR3709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L3709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L3709) · [Before (L3709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L3709)

```diff
-             textureInfo: `${bh.textureName}_dir_9`
+             textureInfo: `${xm.textureName}_dir_9`
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L3711` → after: `L3711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR3711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L3711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L3711) · [Before (L3711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L3711)

```diff
-           [`${hh}|meta|dir10`]: {
+           [`${mm}|meta|dir10`]: {
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L3714` → after: `L3714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR3714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L3714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L3714) · [Before (L3714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L3714)

```diff
-             textureInfo: `${bh.textureName}_dir_10`
+             textureInfo: `${xm.textureName}_dir_10`
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L3716` → after: `L3716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR3716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L3716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L3716) · [Before (L3716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L3716)

```diff
-           [`${hh}|meta|dir11`]: {
+           [`${mm}|meta|dir11`]: {
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L3719` → after: `L3719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR3719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L3719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L3719) · [Before (L3719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L3719)

```diff
-             textureInfo: `${bh.textureName}_dir_11`
+             textureInfo: `${xm.textureName}_dir_11`
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L3721` → after: `L3721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR3721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L3721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L3721) · [Before (L3721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L3721)

```diff
-           [`${hh}|meta|dir12`]: {
+           [`${mm}|meta|dir12`]: {
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L3724` → after: `L3724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR3724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L3724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L3724) · [Before (L3724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L3724)

```diff
-             textureInfo: `${bh.textureName}_dir_12`
+             textureInfo: `${xm.textureName}_dir_12`
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6134` → after: `L6134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L6134) · [Before (L6134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L6134)

```diff
-       ...(0, Zh.E)((hh => `${hh} Balloon`), {
+       ...(0, Ym.J)((mm => `${mm} Balloon`), {
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6136` → after: `L6136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L6136) · [Before (L6136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L6136)

```diff
-           translationKey: `item:${(0,xh.hd)(hh)}Balloon`
+           translationKey: `item:${(0,am.jd)(mm)}Balloon`
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6138-L6139` → after: `L6138-L6139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6138-L6139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L6138-L6139) · [Before (L6138-L6139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L6138-L6139)

```diff
-         textureInfo: hh => `${(0,xh.kd)(hh)}_balloon`,
-         heldItemGlb: hh => `${hh} Balloon Item`,
+         textureInfo: mm => `${(0,am.md)(mm)}_balloon`,
+         heldItemGlb: mm => `${mm} Balloon Item`,
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6148-L6150` → after: `L6148-L6150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6148-L6150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L6148-L6150) · [Before (L6148-L6150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L6148-L6150)

```diff
-       ...(0, Zh.E)((hh => `INTERNAL_MESH_${hh} Balloon`), {
-         textureInfo: hh => `${(0,xh.kd)(hh)}_balloon`,
-         heldItemGlb: hh => `${hh} Balloon`,
+       ...(0, Ym.J)((mm => `INTERNAL_MESH_${mm} Balloon`), {
+         textureInfo: mm => `${(0,am.md)(mm)}_balloon`,
+         heldItemGlb: mm => `${mm} Balloon`,
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6156` → after: `L6156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L6156) · [Before (L6156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L6156)

```diff
-       ...(0, Zh.E)((hh => `${hh} Popup Tower`), {
+       ...(0, Ym.J)((mm => `${mm} Popup Tower`), {
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6158` → after: `L6158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L6158) · [Before (L6158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L6158)

```diff
-           translationKey: `item:${(0,xh.hd)(hh)}PopupTower`
+           translationKey: `item:${(0,am.jd)(mm)}PopupTower`
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6160` → after: `L6160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L6160) · [Before (L6160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L6160)

```diff
-         textureInfo: hh => `${(0,xh.kd)(hh)}_popup_tower`,
+         textureInfo: mm => `${(0,am.md)(mm)}_popup_tower`,
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6169` → after: `L6169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L6169) · [Before (L6169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L6169)

```diff
-       ...(0, Zh.E)((hh => `${hh} Paintball Gun`), {
+       ...(0, Ym.J)((mm => `${mm} Paintball Gun`), {
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6171` → after: `L6171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L6171) · [Before (L6171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L6171)

```diff
-           translationKey: `item:${(0,xh.hd)(hh)}PaintballGun`
+           translationKey: `item:${(0,am.jd)(mm)}PaintballGun`
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6173` → after: `L6173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L6173) · [Before (L6173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L6173)

```diff
-         textureInfo: hh => `${(0,xh.kd)(hh)}_paintball_gun`,
+         textureInfo: mm => `${(0,am.md)(mm)}_paintball_gun`,
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6186` → after: `L6186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L6186) · [Before (L6186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L6186)

```diff
-       ...(0, Zh.E)((hh => `${hh} Paintball`), {
+       ...(0, Ym.J)((mm => `${mm} Paintball`), {
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6188` → after: `L6188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L6188) · [Before (L6188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L6188)

```diff
-           translationKey: `item:${(0,xh.hd)(hh)}Paintball`
+           translationKey: `item:${(0,am.jd)(mm)}Paintball`
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6190` → after: `L6190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L6190) · [Before (L6190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L6190)

```diff
-         textureInfo: hh => `${(0,xh.kd)(hh)}_paintball`,
+         textureInfo: mm => `${(0,am.md)(mm)}_paintball`,
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6199` → after: `L6199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L6199) · [Before (L6199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L6199)

```diff
-       ...(0, Zh.E)((hh => `${hh} Heavy Paintball Gun`), {
+       ...(0, Ym.J)((mm => `${mm} Heavy Paintball Gun`), {
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6201` → after: `L6201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L6201) · [Before (L6201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L6201)

```diff
-           translationKey: `item:${(0,xh.hd)(hh)}HeavyPaintballGun`
+           translationKey: `item:${(0,am.jd)(mm)}HeavyPaintballGun`
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6203` → after: `L6203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L6203) · [Before (L6203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L6203)

```diff
-         textureInfo: hh => `${(0,xh.kd)(hh)}_heavy_paintball_gun`,
+         textureInfo: mm => `${(0,am.md)(mm)}_heavy_paintball_gun`,
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6216` → after: `L6216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L6216) · [Before (L6216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L6216)

```diff
-       ...(0, Zh.E)((hh => `${hh} Paintball Explosive Item`), {
+       ...(0, Ym.J)((mm => `${mm} Paintball Explosive Item`), {
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6218` → after: `L6218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L6218) · [Before (L6218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L6218)

```diff
-           translationKey: `item:${(0,xh.hd)(hh)}PaintballExplosive`
+           translationKey: `item:${(0,am.jd)(mm)}PaintballExplosive`
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6220` → after: `L6220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L6220) · [Before (L6220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L6220)

```diff
-         textureInfo: hh => `explosive_paint_${(0,xh.kd)(hh)}`,
+         textureInfo: mm => `explosive_paint_${(0,am.md)(mm)}`,
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6229` → after: `L6229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L6229) · [Before (L6229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L6229)

```diff
-       ...(0, Zh.E)((hh => `${hh} Sticky Paintball Explosive Item`), {
+       ...(0, Ym.J)((mm => `${mm} Sticky Paintball Explosive Item`), {
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6231` → after: `L6231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L6231) · [Before (L6231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L6231)

```diff
-           translationKey: `item:${(0,xh.hd)(hh)}StickyPaintballExplosive`
+           translationKey: `item:${(0,am.jd)(mm)}StickyPaintballExplosive`
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6233` → after: `L6233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L6233) · [Before (L6233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L6233)

```diff
-         textureInfo: hh => `explosive_paint_sticky_${(0,xh.kd)(hh)}`,
+         textureInfo: mm => `explosive_paint_sticky_${(0,am.md)(mm)}`,
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6242` → after: `L6242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L6242) · [Before (L6242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L6242)

```diff
-       ...(0, Zh.E)((hh => `${hh} Seeking Paintball Explosive Item`), {
+       ...(0, Ym.J)((mm => `${mm} Seeking Paintball Explosive Item`), {
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6244` → after: `L6244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L6244) · [Before (L6244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L6244)

```diff
-           translationKey: `item:${(0,xh.hd)(hh)}SeekingPaintballExplosive`
+           translationKey: `item:${(0,am.jd)(mm)}SeekingPaintballExplosive`
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6246` → after: `L6246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L6246) · [Before (L6246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L6246)

```diff
-         textureInfo: hh => `explosive_paint_seeking_${(0,xh.kd)(hh)}`,
+         textureInfo: mm => `explosive_paint_seeking_${(0,am.md)(mm)}`,
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6255` → after: `L6255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L6255) · [Before (L6255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L6255)

```diff
-       ...(0, Zh.E)((hh => `${hh} Quick Paintball Explosive Item`), {
+       ...(0, Ym.J)((mm => `${mm} Quick Paintball Explosive Item`), {
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6257` → after: `L6257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L6257) · [Before (L6257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L6257)

```diff
-           translationKey: `item:${(0,xh.hd)(hh)}QuickPaintballExplosive`
+           translationKey: `item:${(0,am.jd)(mm)}QuickPaintballExplosive`
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6259` → after: `L6259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L6259) · [Before (L6259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L6259)

```diff
-         textureInfo: hh => `explosive_paint_quick_${(0,xh.kd)(hh)}`,
+         textureInfo: mm => `explosive_paint_quick_${(0,am.md)(mm)}`,
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6270` → after: `L6270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L6270) · [Before (L6270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L6270)

```diff
-           xh = (0, Zh.E)(hh, bh);
+           am = (0, Ym.J)(mm, xm);
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6273` → after: `L6273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L6273) · [Before (L6273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L6273)

```diff
-       }((hh => `${hh} Paint Bow`), {
+       }((mm => `${mm} Paint Bow`), {
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6275` → after: `L6275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L6275) · [Before (L6275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L6275)

```diff
-           translationKey: `item:${(0,xh.hd)(hh)}PaintBow`
+           translationKey: `item:${(0,am.jd)(mm)}PaintBow`
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6277-L6278` → after: `L6277-L6278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6277-L6278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L6277-L6278) · [Before (L6277-L6278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L6277-L6278)

```diff
-         textureName: hh => `${(0,xh.kd)(hh)}_paint_bow`,
-         rootMetaDesc: hh => `${hh} Paint Bow|meta|charging1`,
+         textureName: mm => `${(0,am.md)(mm)}_paint_bow`,
+         rootMetaDesc: mm => `${mm} Paint Bow|meta|charging1`,
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6291-L6294` → after: `L6291-L6294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6291-L6294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L6291-L6294) · [Before (L6291-L6294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L6291-L6294)

```diff
-       ...Object.fromEntries(Rh.j.map((hh => {
-         const bh = (0, xh.hd)(hh),
-           Bh = (0, xh.kd)(hh);
-         return [(0, xh.Cb)(hh), {
+       ...Object.fromEntries(cm.n.map((mm => {
+         const xm = (0, am.jd)(mm),
+           Qm = (0, am.md)(mm);
+         return [(0, am.Eb)(mm), {
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6296` → after: `L6296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L6296) · [Before (L6296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L6296)

```diff
-             translationKey: `item:${bh}SpawnOrb`
+             translationKey: `item:${xm}SpawnOrb`
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6299` → after: `L6299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L6299) · [Before (L6299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L6299)

```diff
-           textureInfo: `${Bh}_spawn_orb`,
+           textureInfo: `${Qm}_spawn_orb`,
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6304` → after: `L6304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L6304) · [Before (L6304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L6304)

```diff
-             translationKey: `item:${bh}SpawnOrbDescription`,
+             translationKey: `item:${xm}SpawnOrbDescription`,
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6325-L6326` → after: `L6325-L6326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6325-L6326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L6325-L6326) · [Before (L6325-L6326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L6325-L6326)

```diff
-         const bh = (0, xh.kd)(hh);
-         return Rh.i[hh].map((Bh => {
+         const xm = (0, am.md)(mm);
+         return cm.k[mm].map((Qm => {
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6330` → after: `L6330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L6330) · [Before (L6330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L6330)

```diff
-               heldItemGlb: (0, xh.mb)(hh, "default")
+               heldItemGlb: (0, am.nb)(mm, "default")
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6332` → after: `L6332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L6332) · [Before (L6332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L6332)

```diff
-           return [(0, xh.mb)(hh, Bh), {
+           return [(0, am.nb)(mm, Qm), {
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6334` → after: `L6334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L6334) · [Before (L6334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L6334)

```diff
-             textureInfo: `caught_${bh}_${kh?"default":Bh}`,
+             textureInfo: `caught_${xm}_${Om?"default":Qm}`,
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6512` → after: `L6512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L6512) · [Before (L6512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L6512)

```diff
-       ...(0, Zh.E)((hh => `${hh} Firecracker`), {
+       ...(0, Ym.J)((mm => `${mm} Firecracker`), {
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6514` → after: `L6514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L6514) · [Before (L6514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L6514)

```diff
-           translationKey: `item:${(0,xh.hd)(hh)}Firecracker`
+           translationKey: `item:${(0,am.jd)(mm)}Firecracker`
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6516` → after: `L6516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L6516) · [Before (L6516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L6516)

```diff
-         textureInfo: hh => `firecracker_${(0,xh.kd)(hh)}`,
+         textureInfo: mm => `firecracker_${(0,am.md)(mm)}`,
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6554` → after: `L6554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L6554) · [Before (L6554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L6554)

```diff
-       ...(0, Zh.E)((hh => `${hh} Firecracker Pebble`), {
+       ...(0, Ym.J)((mm => `${mm} Firecracker Pebble`), {
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6556` → after: `L6556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L6556) · [Before (L6556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L6556)

```diff
-           translationKey: `item:${(0,xh.hd)(hh)}FirecrackerPebble`
+           translationKey: `item:${(0,am.jd)(mm)}FirecrackerPebble`
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6558` → after: `L6558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L6558) · [Before (L6558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L6558)

```diff
-         textureInfo: hh => `firecracker_pebble_${(0,xh.kd)(hh)}`,
+         textureInfo: mm => `firecracker_pebble_${(0,am.md)(mm)}`,
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9511` → after: `L9511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9511) · [Before (L9511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9511)

```diff
-         dJ: [12, 7, 2]
+         vG: [12, 7, 2]
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9520` → after: `L9520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9520) · [Before (L9520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9520)

```diff
-           if (ah[Vh]) throw new Error(`Item family "${rh.name}" would overwrite the existing item "${Vh}"`);
+           if (hm[Xm]) throw new Error(`Item family "${zm.name}" would overwrite the existing item "${Xm}"`);
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9522` → after: `L9522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9522) · [Before (L9522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9522)

```diff
-               displayName: null !== (gh = null === (Fh = rh.displayName) || void 0 === Fh ? void 0 : Fh.call(rh, Vh)) && void 0 !== gh ? gh : Vh
+               displayName: null !== (Nm = null === (wm = zm.displayName) || void 0 === wm ? void 0 : wm.call(zm, Xm)) && void 0 !== Nm ? Nm : Xm
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9526-L9527` → after: `L9526-L9527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9526-L9527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9526-L9527) · [Before (L9526-L9527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9526-L9527)

```diff
-             if (!rh.metadata) throw new Error(`Item family "${rh.name}" declares neither inheritsFrom nor metadata`);
-             const hh = (0, xh.kd)(Vh);
+             if (!zm.metadata) throw new Error(`Item family "${zm.name}" declares neither inheritsFrom nor metadata`);
+             const mm = (0, am.md)(Xm);
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9537` → after: `L9537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9537) · [Before (L9537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9537)

```diff
-           if (!ah[vh]) throw new Error(`Item family "${rh.name}" inherits "${Vh}" from "${vh}", which is not registered`);
+           if (!hm[gm]) throw new Error(`Item family "${zm.name}" inherits "${Xm}" from "${gm}", which is not registered`);
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9539` → after: `L9539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9539) · [Before (L9539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9539)

```diff
-             const Oh = ah[`${vh}${xh}`];
+             const nm = hm[`${gm}${am}`];
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9548` → after: `L9548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9548) · [Before (L9548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9548)

```diff
-             Oh.rootMetaDesc && (Rh.rootMetaDesc = Oh.rootMetaDesc.replace(vh, Vh)), ah[`${Vh}${xh}`] = Rh
+             nm.rootMetaDesc && (cm.rootMetaDesc = nm.rootMetaDesc.replace(gm, Xm)), hm[`${Xm}${am}`] = cm
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9566` → after: `L9566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9566) · [Before (L9566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9566)

```diff
-         translationKey: `item:${Uh}`
+         translationKey: `item:${Lm}`
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9569` → after: `L9569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9569) · [Before (L9569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9569)

```diff
-         translationKey: `item:${Uh}Description`
+         translationKey: `item:${Lm}Description`
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9572` → after: `L9572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9572) · [Before (L9572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9572)

```diff
-       textureInfo: (0, xh.kd)(rh),
+       textureInfo: (0, am.md)(zm),
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9582` → after: `L9582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9582) · [Before (L9582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9582)

```diff
-         translationKey: `item:${Uh}`
+         translationKey: `item:${Lm}`
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9585` → after: `L9585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9585) · [Before (L9585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9585)

```diff
-         translationKey: `item:${Uh}Description`
+         translationKey: `item:${Lm}Description`
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9588` → after: `L9588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9588) · [Before (L9588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9588)

```diff
-       textureInfo: (0, xh.kd)(rh),
+       textureInfo: (0, am.md)(zm),
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9603` → after: `L9603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9603) · [Before (L9603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9603)

```diff
-         translationKey: `item:${Uh}`
+         translationKey: `item:${Lm}`
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9606` → after: `L9606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9606) · [Before (L9606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9606)

```diff
-         translationKey: `item:${Uh}Description`
+         translationKey: `item:${Lm}Description`
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9652` → after: `L9652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9652) · [Before (L9652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9652)

```diff
-         translationKey: `item:${Uh}`
+         translationKey: `item:${Lm}`
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9655` → after: `L9655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9655) · [Before (L9655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9655)

```diff
-         translationKey: `item:${Uh}Description`
+         translationKey: `item:${Lm}Description`
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9675` → after: `L9675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9675) · [Before (L9675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9675)

```diff
-         translationKey: `item:${Uh}`
+         translationKey: `item:${Lm}`
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9678` → after: `L9678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9678) · [Before (L9678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9678)

```diff
-         translationKey: `item:${Uh}Description`
+         translationKey: `item:${Lm}Description`
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9699` → after: `L9699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9699) · [Before (L9699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9699)

```diff
-         translationKey: `item:${Uh}`
+         translationKey: `item:${Lm}`
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9702` → after: `L9702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9702) · [Before (L9702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9702)

```diff
-         translationKey: `item:${Uh}Description`
+         translationKey: `item:${Lm}Description`
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9736` → after: `L9736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9736) · [Before (L9736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9736)

```diff
-         translationKey: `item:${Uh}`
+         translationKey: `item:${Lm}`
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9739` → after: `L9739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9739) · [Before (L9739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9739)

```diff
-         translationKey: `item:${Uh}Description`
+         translationKey: `item:${Lm}Description`
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9755` → after: `L9755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9755) · [Before (L9755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9755)

```diff
-         translationKey: `item:${Uh}`
+         translationKey: `item:${Lm}`
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9758` → after: `L9758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9758) · [Before (L9758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9758)

```diff
-         translationKey: `item:${Uh}Description`
+         translationKey: `item:${Lm}Description`
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9785` → after: `L9785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9785) · [Before (L9785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9785)

```diff
-     for (const rh of [2, 3, 4, 5, 6, 7, 8, 9, 10]) ah[`Core Tier ${rh}`] = {
+     for (const zm of [2, 3, 4, 5, 6, 7, 8, 9, 10]) hm[`Core Tier ${zm}`] = {
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9787` → after: `L9787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9787) · [Before (L9787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9787)

```diff
-         translationKey: `item:coreTier${rh}`
+         translationKey: `item:coreTier${zm}`
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9790` → after: `L9790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9790) · [Before (L9790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9790)

```diff
-         translationKey: `item:coreTier${rh}Description`
+         translationKey: `item:coreTier${zm}Description`
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9793` → after: `L9793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9793) · [Before (L9793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9793)

```diff
-       textureInfo: `core_tier_${Math.min(rh,5)}`,
+       textureInfo: `core_tier_${Math.min(zm,5)}`,
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9819` → after: `L9819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9819) · [Before (L9819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9819)

```diff
-       ]) ah[`Voltplate ${rh}`] = {
+       ]) hm[`Voltplate ${zm}`] = {
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9821` → after: `L9821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9821) · [Before (L9821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9821)

```diff
-         translationKey: `item:voltplate${rh}`
+         translationKey: `item:voltplate${zm}`
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9824` → after: `L9824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9824) · [Before (L9824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9824)

```diff
-         translationKey: `item:voltplate${rh}Description`
+         translationKey: `item:voltplate${zm}Description`
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9827` → after: `L9827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9827) · [Before (L9827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9827)

```diff
-       textureInfo: `voltplate_${rh.toLowerCase()}`,
+       textureInfo: `voltplate_${zm.toLowerCase()}`,
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9836` → after: `L9836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9836) · [Before (L9836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9836)

```diff
-         const bh = (0, Ih.r)(rh, hh);
+         const xm = (0, sm.q)(zm, mm);
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9839` → after: `L9839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9839) · [Before (L9839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9839)

```diff
-             translationKey: `item:${(0,xh.hd)(bh)}`
+             translationKey: `item:${(0,am.jd)(xm)}`
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9842` → after: `L9842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9842) · [Before (L9842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9842)

```diff
-             translationKey: `item:sword${hh}Description`
+             translationKey: `item:sword${mm}Description`
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9845` → after: `L9845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9845) · [Before (L9845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9845)

```diff
-           textureInfo: (0, xh.kd)(bh),
+           textureInfo: (0, am.md)(xm),
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9889` → after: `L9889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9889) · [Before (L9889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9889)

```diff
-         translationKey: `item:${Uh}`
+         translationKey: `item:${Lm}`
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9892` → after: `L9892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9892) · [Before (L9892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9892)

```diff
-         translationKey: `item:${Uh}Description`
+         translationKey: `item:${Lm}Description`
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9908` → after: `L9908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9908) · [Before (L9908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9908)

```diff
-         translationKey: `item:${Uh}`
+         translationKey: `item:${Lm}`
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9911` → after: `L9911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9911) · [Before (L9911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9911)

```diff
-         translationKey: `item:${Uh}Description`
+         translationKey: `item:${Lm}Description`
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9921` → after: `L9921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9921) · [Before (L9921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9921)

```diff
-     for (const rh of [11, 12, 13, 14, 15]) ah[`Core Tier ${rh}`] = {
+     for (const zm of [11, 12, 13, 14, 15]) hm[`Core Tier ${zm}`] = {
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9923` → after: `L9923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9923) · [Before (L9923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9923)

```diff
-         translationKey: `item:coreTier${rh}`
+         translationKey: `item:coreTier${zm}`
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9926` → after: `L9926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9926) · [Before (L9926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9926)

```diff
-         translationKey: `item:coreTier${rh}Description`
+         translationKey: `item:coreTier${zm}Description`
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9940` → after: `L9940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9940) · [Before (L9940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9940)

```diff
-         translationKey: `item:${Uh}`
+         translationKey: `item:${Lm}`
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9943` → after: `L9943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9943) · [Before (L9943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9943)

```diff
-         translationKey: `item:${Uh}Description`
+         translationKey: `item:${Lm}Description`
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9959` → after: `L9959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9959) · [Before (L9959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9959)

```diff
-       ]) ah[`Nova ${rh}`] = {
+       ]) hm[`Nova ${zm}`] = {
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9961` → after: `L9961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9961) · [Before (L9961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9961)

```diff
-         translationKey: `item:nova${rh}`
+         translationKey: `item:nova${zm}`
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9964` → after: `L9964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9964) · [Before (L9964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9964)

```diff
-         translationKey: `item:nova${rh}Description`
+         translationKey: `item:nova${zm}Description`
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L9967` → after: `L9967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR9967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L9967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L9967) · [Before (L9967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L9967)

```diff
-       textureInfo: `nova_${rh.toLowerCase()}`,
+       textureInfo: `nova_${zm.toLowerCase()}`,
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10005` → after: `L10005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L10005) · [Before (L10005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L10005)

```diff
-     for (const rh of ["Pig", "Cow", "Sheep", "Deer", "Stag"]) ah[`Caged ${rh}`] = {
+     for (const zm of ["Pig", "Cow", "Sheep", "Deer", "Stag"]) hm[`Caged ${zm}`] = {
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10007` → after: `L10007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L10007) · [Before (L10007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L10007)

```diff
-         translationKey: `item:caged${rh}`
+         translationKey: `item:caged${zm}`
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10057` → after: `L10057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L10057) · [Before (L10057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L10057)

```diff
-         translationKey: `item:${Uh}`
+         translationKey: `item:${Lm}`
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10060` → after: `L10060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L10060) · [Before (L10060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L10060)

```diff
-         translationKey: `item:${Uh}Description`
+         translationKey: `item:${Lm}Description`
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10096-L10097` → after: `L10096-L10097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10096-L10097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L10096-L10097) · [Before (L10096-L10097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L10096-L10097)

```diff
-         for (const Bh of Jh.g) bh((0, Jh.t)(Bh), (0, Jh.s)(Bh));
-         for (let Bh = 0; Bh < Jh.e; Bh++) bh((0, Jh.p)(Bh), (0, Jh.l)(Bh));
+         for (const Qm of Gm.e) xm((0, Gm.s)(Qm), (0, Gm.q)(Qm));
+         for (let Qm = 0; Qm < Gm.d; Qm++) xm((0, Gm.m)(Qm), (0, Gm.k)(Qm));
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10111` → after: `L10111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L10111) · [Before (L10111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L10111)

```diff
-         translationKey: `item:${Uh}`
+         translationKey: `item:${Lm}`
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10115` → after: `L10115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L10115) · [Before (L10115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L10115)

```diff
-       heldItemGlb: `${rh} Item`,
+       heldItemGlb: `${zm} Item`,
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10119` → after: `L10119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L10119) · [Before (L10119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L10119)

```diff
-     }, ah[`INTERNAL_MESH_${rh}`] = {
+     }, hm[`INTERNAL_MESH_${zm}`] = {
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10132` → after: `L10132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L10132) · [Before (L10132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L10132)

```diff
-     const eh = new vh.e([(0, vh.n)((() => (Oh.g.finish(), jh = Object.values(Oh.l).reduce(((hh, bh) => Math.max(hh, bh.id)), 0) + 1, Object.keys(ah))), (hh => {
+     const im = new gm.d([(0, gm.n)((() => (nm.h.finish(), Mm = Object.values(nm.k).reduce(((mm, xm) => Math.max(mm, xm.id)), 0) + 1, Object.keys(hm))), (mm => {
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10134` → after: `L10134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L10134) · [Before (L10134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L10134)

```diff
-       bh.id = jh, bh.name = hh, ah[jh] = bh, (0, Vh.f)(ah, bh), ++jh
+       xm.id = Mm, xm.name = mm, hm[Mm] = xm, (0, Xm.i)(hm, xm), ++Mm
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10138-L10140` → after: `L10138-L10140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10138-L10140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L10138-L10140) · [Before (L10138-L10140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L10138-L10140)

```diff
-       zh[hh] = null !== (bh = zh[Bh.id]) && void 0 !== bh ? bh : new kh.e(Bh)
-     })), (0, vh.n)((() => Object.keys(Oh.l)), (hh => {
-       ch[hh] = Oh.l[hh]
+       Bm[mm] = null !== (xm = Bm[Qm.id]) && void 0 !== xm ? xm : new Om.e(Qm)
+     })), (0, gm.n)((() => Object.keys(nm.k)), (mm => {
+       pm[mm] = nm.k[mm]
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10143-L10144` → after: `L10143-L10144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10143-L10144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L10143-L10144) · [Before (L10143-L10144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L10143-L10144)

```diff
-     })), (0, vh.n)((() => dh.e), (hh => {
-       if (!ch[hh]) throw new Error(`Missing "${hh}" item for vehicle type "${hh}"`)
+     })), (0, gm.n)((() => dm.d), (mm => {
+       if (!pm[mm]) throw new Error(`Missing "${mm}" item for vehicle type "${mm}"`)
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L10158-L10162` → after: `L10158-L10162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR10158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L10158-L10162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/101.js#L10158-L10162) · [Before (L10158-L10162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/101.js#L10158-L10162)

```diff
-     let Gh = (0, vh.h)(zh, eh),
-       yh = (0, vh.h)(ch, eh),
-       Ph = (0, vh.h)(Dh, eh);
-     (0, vh.j)() ? (0, vh.g)(eh, {
-       after: Oh.g
+     let Wm = (0, gm.k)(Bm, im),
+       jm = (0, gm.k)(pm, im),
+       qm = (0, gm.k)(lm, im);
+     (0, gm.l)() ? (0, gm.g)(im, {
+       after: nm.h
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/102.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/102.js` (882 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860)

#### 1. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L4` → after: `L4-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/102.js#L4-L19) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/102.js#L4)

```diff
-   10351: (hh, bh, Bh) => {
+   10447: (mm, xm) => {
+     xm.e = function(mm) {
+       for (var xm = [], Qm = 0; Qm < mm.length; Qm++) {
+         var am = mm[Qm];
+         if (2 !== am.length || 3 !== am[0].length || 3 !== am[1].length) throw new Error("Subvoxel boxes must contain two three-dimensional bounds");
+         for (var Xm = 0; Xm < 3; Xm++) {
+           var Om = am[0][Xm],
+             nm = am[1][Xm];
+           if (!Number.isInteger(Om) || !Number.isInteger(nm) || Om < 0 || nm > 8 || Om >= nm) throw new Error("Subvoxel bounds must be integers satisfying 0 <= start < end <= 8");
+           xm[6 * Qm + Xm] = Om / 8, xm[6 * Qm + Xm + 3] = nm / 8
+         }
+       }
+       return xm
+     }
+   },
+   10508: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L11-L12` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/102.js#L25) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/102.js#L11-L12)

```diff
-       g: () => Vh,
-       j: () => fh,
+       h: () => Xm,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L15` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/102.js#L28) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/102.js#L15)

```diff
-       p: () => vh,
+       q: () => um,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L17` → after: `L30-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L30-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/102.js#L30-L32) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/102.js#L17)

```diff
-       v: () => kh,
+       s: () => nm,
+       u: () => Om,
+       x: () => Fm,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L84` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/102.js#L99) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/102.js#L84)

```diff
-   10360: (hh, bh, Bh) => {
+   10515: (mm, xm, Qm) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L90-L99` → after: `L105-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L105-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/102.js#L105-L115) · [Before (L90-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/102.js#L90-L99)

```diff
-       I: () => Kh,
-       M: () => Rh,
-       P: () => fh,
-       R: () => Xh,
-       V: () => Zh,
-       b: () => Vh,
-       d: () => nh,
-       e: () => kh,
-       f: () => lh,
-       i: () => th,
+       H: () => nm,
+       K: () => Jm,
+       L: () => Zm,
+       O: () => tm,
+       Q: () => Pm,
+       S: () => cm,
+       U: () => Dm,
+       X: () => um,
+       Z: () => Ym,
+       c: () => Xm,
+       g: () => Km,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L101-L105` → after: `L117-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L117-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/102.js#L117-L120) · [Before (L101-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/102.js#L101-L105)

```diff
-       n: () => Lh,
-       p: () => ih,
-       q: () => Yh,
-       r: () => Wh,
-       v: () => oh,
+       l: () => Am,
+       o: () => Vm,
+       s: () => Sm,
+       w: () => Tm,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L108` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/102.js#L123) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/102.js#L108)

```diff
-     var xh = Bh(419);
+     var am = Qm(447);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L118` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/102.js#L133) · [Before (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/102.js#L118)

```diff
-       return bh ? `${kh}|meta|rot${hh}${vh}` : 1 === hh ? kh : `${kh}|meta|rot${hh}`
+       return xm ? `${Om}|meta|rot${mm}${gm}` : 1 === mm ? Om : `${Om}|meta|rot${mm}`
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L122` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/102.js#L137) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/102.js#L122)

```diff
-       return hh.endsWith(vh) && hh.startsWith(`${kh}|`)
+       return mm.endsWith(gm) && mm.startsWith(`${Om}|`)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L166` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/102.js#L181) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/102.js#L166)

```diff
-       return null !== Bh ? `${hh}|meta|rot${bh}|${Bh}` : 1 === bh ? hh : `${hh}|meta|rot${bh}`
+       return null !== Qm ? `${mm}|meta|rot${xm}|${Qm}` : 1 === xm ? mm : `${mm}|meta|rot${xm}`
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L170-L171` → after: `L185-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L185-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/102.js#L185-L186) · [Before (L170-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/102.js#L170-L171)

```diff
-       Qh = 7 * xh.z,
-       Lh = 4 * xh.z
+       Sm = 7 * am.t,
+       Tm = 4 * am.t
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L173` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/102.js#L188) · [Before (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/102.js#L173)

```diff
-   10316: (hh, bh, Bh) => {
+   10476: (mm, xm, Qm) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L175` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/102.js#L190) · [Before (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/102.js#L175)

```diff
-       b: () => xh
+       e: () => am
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L184` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/102.js#L199) · [Before (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/102.js#L184)

```diff
-   10287: (hh, bh, Bh) => {
+   10442: (mm, xm, Qm) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L187-L188` → after: `L202-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L202-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/102.js#L202-L204) · [Before (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/102.js#L187-L188)

```diff
-       g: () => Vb,
-       i: () => nb,
+       h: () => Ox,
+       j: () => Kx,
+       k: () => Yx,
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L190-L193` → after: `L206-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L206-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/102.js#L206-L208) · [Before (L190-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/102.js#L190-L193)

```diff
-       o: () => Rb,
-       p: () => vb,
-       s: () => Ob,
-       t: () => kb
+       m: () => Yx,
+       n: () => gx,
+       q: () => nx
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L195-L199` → after: `L210-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L210-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/102.js#L210-L214) · [Before (L195-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/102.js#L195-L199)

```diff
-     var xh = Bh(10292);
-     if (56 == Bh.j) var Vh = Bh(119);
-     var kh = Bh(10298),
-       Oh = Bh(10370);
-     var vh = Bh(10379);
+     var am = Qm(10447);
+     if (56 == Qm.j) var Xm = Qm(123);
+     var Om = Qm(10453),
+       nm = Qm(10532);
+     var gm = Qm(10535);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L207` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/102.js#L222) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/102.js#L207)

```diff
-       return `${nh} ${hh}`
+       return `${Km} ${mm}`
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L211` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/102.js#L226) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/102.js#L211)

```diff
-       return `${oh} ${hh}`
+       return `${ym} ${mm}`
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L215` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/102.js#L230) · [Before (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/102.js#L215)

```diff
-       return `${Wh} ${hh}`
+       return `${em} ${mm}`
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L233-L248` → after: `L248-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L248-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/102.js#L248-L263) · [Before (L233-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/102.js#L233-L248)

```diff
-     var Xh = Bh(10384),
-       Kh = Bh(10393),
-       mh = Bh(10399),
-       wh = Bh(10404),
-       lh = Bh(10310),
-       Ch = Bh(6687),
-       ih = Bh(10413),
-       Yh = Bh(133),
-       Qh = Bh(10368),
-       Lh = Bh(10324),
-       ph = Bh(410),
-       dh = Bh(4607),
-       Ih = Bh(10302),
-       Jh = Bh(10338),
-       Sh = Bh(6719);
-     if (56 == Bh.j) var ah = Bh(10422);
+     var um = Qm(10542),
+       Pm = Qm(10546),
+       tm = Qm(10555),
+       Jm = Qm(10562),
+       Am = Qm(10463),
+       Zm = Qm(6833),
+       km = Qm(10567),
+       om = Qm(135),
+       Sm = Qm(10523),
+       Tm = Qm(10480),
+       rm = Qm(438),
+       dm = Qm(4788),
+       sm = Qm(10460),
+       Gm = Qm(10497),
+       fm = Qm(6877);
+     if (56 == Qm.j) var hm = Qm(10575);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L252` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/102.js#L267) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/102.js#L252)

```diff
-         block: "Maple" === hh ? "Showcase" : `${hh} Item Pedestal`
+         block: "Maple" === mm ? "Showcase" : `${mm} Item Pedestal`
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L260` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/102.js#L275) · [Before (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/102.js#L260)

```diff
-     const Fh = ["Red", "Green", "Blue", "Yellow"].map((hh => `${hh} Present`));
+     const wm = ["Red", "Green", "Blue", "Yellow"].map((mm => `${mm} Present`));
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L281` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/102.js#L296) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/102.js#L281)

```diff
-       dJ: [14, 8, 11],
+       vG: [14, 8, 11],
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L284` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/102.js#L299) · [Before (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/102.js#L284)

```diff
-         tool: [...Yh.bd],
+         tool: [...om.$c],
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L322` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/102.js#L337) · [Before (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/102.js#L322)

```diff
-     const ch = (0, xh.b)([
+     const pm = (0, am.e)([
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L328` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/102.js#L343) · [Before (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/102.js#L328)

```diff
-       Dh = [(0, Ih.ec)("Maple Stairs", {
+       lm = [(0, sm.mc)("Maple Stairs", {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L335` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/102.js#L350) · [Before (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/102.js#L335)

```diff
-       }), (0, Ih.ec)("Pine Stairs", {
+       }), (0, sm.mc)("Pine Stairs", {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L342` → after: `L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/102.js#L357) · [Before (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/102.js#L342)

```diff
-       }), (0, Ih.ec)("Plum Stairs", {
+       }), (0, sm.mc)("Plum Stairs", {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L349` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/102.js#L364) · [Before (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/102.js#L349)

```diff
-       }), (0, Ih.ec)("Cedar Stairs", {
+       }), (0, sm.mc)("Cedar Stairs", {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L356` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/102.js#L371) · [Before (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/102.js#L356)

```diff
-       }), (0, Ih.ec)("Aspen Stairs", {
+       }), (0, sm.mc)("Aspen Stairs", {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L363` → after: `L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/102.js#L378) · [Before (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/102.js#L363)

```diff
-       }), (0, Ih.ec)("Jungle Stairs", {
+       }), (0, sm.mc)("Jungle Stairs", {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L370` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/102.js#L385) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/102.js#L370)

```diff
-       }), (0, Ih.ec)("Palm Stairs", {
+       }), (0, sm.mc)("Palm Stairs", {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L377` → after: `L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/102.js#L392) · [Before (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/102.js#L377)

```diff
-       }), (0, Ih.ec)("Pear Stairs", {
+       }), (0, sm.mc)("Pear Stairs", {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L384` → after: `L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/102.js#L399) · [Before (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/102.js#L384)

```diff
-       }), (0, Ih.ec)("Cherry Stairs", {
+       }), (0, sm.mc)("Cherry Stairs", {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L391` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/102.js#L406) · [Before (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/102.js#L391)

```diff
-       }), (0, Ih.ec)("Spectral Stairs", {
+       }), (0, sm.mc)("Spectral Stairs", {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L398` → after: `L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/102.js#L413) · [Before (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/102.js#L398)

```diff
-       }), (0, Ih.ec)("Mango Stairs", {
+       }), (0, sm.mc)("Mango Stairs", {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L405` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/102.js#L420) · [Before (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/102.js#L405)

```diff
-       }), (0, Ih.ec)("Messy Stone Stairs", {
+       }), (0, sm.mc)("Messy Stone Stairs", {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L412` → after: `L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/102.js#L427) · [Before (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/102.js#L412)

```diff
-       }), (0, Ih.ec)("Stone Stairs", {
+       }), (0, sm.mc)("Stone Stairs", {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L419` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/102.js#L434) · [Before (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/102.js#L419)

```diff
-       }), (0, Ih.ec)("Smooth Stone Stairs", {
+       }), (0, sm.mc)("Smooth Stone Stairs", {
```
