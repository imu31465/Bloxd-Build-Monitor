# Changed — Bundle Modifications Report (Part 002 / 118)

- **Updated at**: `2026-12-12T01:22 JST`
- **Part**: `2 / 118` (**364** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 001](part-001.md) · [Part 003 →](part-003.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/136.css` (u5xdw.1043d2f9 → bvbs3a.145410a6 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/css/136.css` (230 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858)

#### 104. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L847-L854` → after: `L609-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L609-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L609-L612) · [Before (L847-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L847-L854)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailPolicyError,
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadError {
-   background-color: #e34f4f;
-   border: 1px solid #e34f4f;
-   color: #fff;
-   font-size: 1rem;
-   padding: .1rem .6rem .4rem;
-   text-shadow: 0 0 0 #000
+ @media(hover:hover) {
+   .MapVoteStrip .MapVoteHeader .MapAddHeaderButton:hover {
+     background: #171d33
+   }
```

#### 105. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L857-L858` → after: `L615-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L615-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L615-L616) · [Before (L857-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L857-L858)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup {
-   width: 56rem
+ .MapVoteStrip .MapVoteHeader .MapAddHeaderButton.pad-focused {
+   background: #171d33
```

#### 106. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L861-L862` → after: `L619-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L619-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L619-L622) · [Before (L861-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L861-L862)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderInner {
-   position: relative
+ @media(hover:none) {
+   .MapVoteStrip .MapVoteHeader .MapAddHeaderButton:active {
+     background: #171d33
+   }
```

#### 107. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L865-L867` → after: `L625-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L625-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L625-L628) · [Before (L865-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L865-L867)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderInner .SchematicPopupTitle {
-   margin: .15rem 0 .85rem
- }
+ @container mapVoteStrip (max-width: 33em) {
+   .MapVoteStrip .MapVoteHeader:has(.ShopHyperOffer):has(.MapAddHeaderButton) .ShopHyperOffer {
+     grid-area: 2/1
+   }
```

#### 108. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L869-L871` → after: `L630-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L630-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L630-L632) · [Before (L869-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L869-L871)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderInner.ThumbnailUploaderSuccess {
-   overflow: hidden
- }
+   .MapVoteStrip .MapVoteHeader:has(.ShopHyperOffer):has(.MapAddHeaderButton) .MapVoteHide {
+     justify-self: end
+   }
```

#### 109. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L873-L885` → after: `L634-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L634-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L634-L642) · [Before (L873-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L873-L885)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderInner .ThumbnailUploadSuccessOverlay {
-   align-items: center;
-   background-color: #303a59;
-   display: flex;
-   flex-direction: column;
-   gap: 2rem;
-   height: 100%;
-   justify-content: center;
-   left: 0;
-   position: absolute;
-   top: 0;
-   width: 100%;
-   z-index: 10
+   .MapVoteStrip .MapVoteHeader:has(.ShopHyperOffer):has(.MapAddHeaderButton) .MapVoteHide:before {
+     bottom: 0
+   }
+ 
+   .MapVoteStrip .MapVoteHeader:has(.ShopHyperOffer):has(.MapAddHeaderButton) .MapAddHeaderButton {
+     grid-area: 2/2;
+     justify-self: end;
+     margin: 0 0 .4em .4em
+   }
```

#### 110. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L888` → after: `L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L645) · [Before (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L888)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderInner .ThumbnailUploadSuccessOverlay .ThumbnailUploadSuccessIcon {
+ .MapVoteStrip .MapVoteCard .MapVoteCardImage .MapVoteCardAdded {
```

#### 111. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L890-L892` → after: `L647-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L647-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L647-L649) · [Before (L890-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L890-L892)

```diff
-   animation-delay: .2s;
-   background-color: rgba(182, 131, 14, .2);
-   color: #ffb914;
+   background: #3fd2f2;
+   bottom: .4em;
+   color: #171d33;
```

#### 112. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L894-L898` → after: `L651-L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L651-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L651-L660) · [Before (L894-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L894-L898)

```diff
-   font-size: 8rem;
-   height: 10rem;
-   justify-content: center;
-   position: relative;
-   width: 10rem
+   font-size: .75em;
+   font-weight: 900;
+   gap: .25em;
+   max-width: calc(100% - .8em);
+   overflow: hidden;
+   padding: .05em .4em;
+   position: absolute;
+   right: .4em;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 113. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L901-L902` → after: `L663-L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L663-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L663-L666) · [Before (L901-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L901-L902)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderInner .ThumbnailUploadSuccessOverlay .ThumbnailUploadSuccessIcon .Confetti {
-   font-size: 4rem
+ .MapVoteStrip .MapVoteCard .MapVoteCardImage .MapVoteCardAdded .MapVoteCardAddedText {
+   min-width: 0;
+   overflow: hidden;
+   text-overflow: ellipsis
```

#### 114. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L905-L906` → after: `L669-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L669-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L669-L670) · [Before (L905-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L905-L906)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderInner .ThumbnailUploadSuccessOverlay .ThumbnailUploadSuccessIcon .Confetti .ConfettiParticle {
-   animation-delay: .2s
+ .MapVoteStrip .MapAddPicker .MapAddPickerHeader {
+   background: transparent
```

#### 115. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L909-L912` → after: `L673-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L673-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L673-L681) · [Before (L909-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L909-L912)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderInner .ThumbnailUploadSuccessOverlay .ThumbnailUploadSuccessText {
-   animation-delay: .3s;
-   font-size: 1.8rem;
-   font-weight: 800
+ .MapVoteStrip .MapAddPicker .MapAddPickerMaps {
+   grid-gap: .4em;
+   display: grid;
+   gap: .4em;
+   grid-template-columns: repeat(auto-fill, minmax(8.5em, 1fr));
+   max-height: min(18em, 60cqh);
+   overflow-y: auto;
+   overscroll-behavior: contain;
+   padding: 0 .5em .5em
```

#### 116. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L915-L919` → after: `L684-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L684-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L684-L685) · [Before (L915-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L915-L919)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadCheckbox {
-   align-items: flex-start;
-   align-self: center;
-   border: 2px solid transparent;
-   border-radius: 0;
+ .MapVoteStrip .MapAddPicker .MapAddPickerMap {
+   box-sizing: content-box;
```

#### 117. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L922-L927` → after: `L688-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L688-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L688-L691) · [Before (L922-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L922-L927)

```diff
-   font-size: 1.2rem;
-   gap: .5rem;
-   padding: .5rem;
-   text-align: start;
-   -webkit-user-select: none;
-   user-select: none
+   flex-direction: column;
+   min-width: 0;
+   overflow: hidden;
+   text-align: left
```

#### 118. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L930-L932` → after: `L694-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L694-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L694-L698) · [Before (L930-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L930-L932)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadCheckbox input[type=checkbox] {
-   flex-shrink: 0;
-   margin: .4rem 0 0
+ .MapVoteStrip .MapAddPicker .MapAddPickerMap .MapAddPickerMapImage {
+   aspect-ratio: 2/1;
+   background: #171d33;
+   display: block;
+   overflow: hidden
```

#### 119. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L935-L938` → after: `L701-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L701-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L701-L705) · [Before (L935-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L935-L938)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadCheckbox.Policy {
-   font-weight: 700;
-   margin-bottom: .5rem;
-   margin-top: 1.5rem
+ .MapVoteStrip .MapAddPicker .MapAddPickerMap .MapAddPickerMapImage img {
+   display: block;
+   height: 100%;
+   object-fit: cover;
+   width: 100%
```

#### 120. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L941-L944` → after: `L708-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L708-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L708-L714) · [Before (L941-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L941-L944)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadCheckbox.ValidationError {
-   border-bottom-left-radius: 0;
-   border-bottom-right-radius: 0;
-   border-color: #e34f4f
+ .MapVoteStrip .MapAddPicker .MapAddPickerMap .MapAddPickerMapName {
+   font-size: .9em;
+   font-weight: 800;
+   overflow: hidden;
+   padding: .25em .45em;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 121. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L947-L949` → after: `L717-L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L717-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L717-L721) · [Before (L947-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L947-L949)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailPolicyError {
-   border-radius: 0 0 0 0;
-   margin-top: -.75rem
+ @media(hover:hover) {
+   .MapVoteStrip .MapAddPicker .MapAddPickerMap:hover {
+     --boxBackground: #394980;
+     --boxEdgeColour: #d2d2d2
+   }
```

#### 122. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L952-L960` → after: `L724-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L724-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L724-L726) · [Before (L952-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L952-L960)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .CannotUploadThumbnailItem {
-   align-items: center;
-   border-radius: 0;
-   color: #ff8a80;
-   display: flex;
-   font-size: 1.3rem;
-   gap: 1rem;
-   padding: 1rem 2rem;
-   text-align: start
+ .MapVoteStrip .MapAddPicker .MapAddPickerMap.pad-focused {
+   --boxBackground: #394980;
+   --boxEdgeColour: #d2d2d2
```

#### 123. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L963-L965` → after: `L729-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L729-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L729-L733) · [Before (L963-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L963-L965)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .CannotUploadThumbnailItem .svg-inline--fa {
-   flex-shrink: 0;
-   font-size: 2rem
+ @media(hover:none) {
+   .MapVoteStrip .MapAddPicker .MapAddPickerMap:active {
+     --boxBackground: #394980;
+     --boxEdgeColour: #d2d2d2
+   }
```

#### 124. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L968-L970` → after: `L736-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L736-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L736-L738) · [Before (L968-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L968-L970)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderBody {
-   display: flex;
-   gap: 1.5rem
+ .MapVoteStrip.Touch .MapVoteHeader .MapAddHeaderButton {
+   align-self: stretch;
+   min-height: 32px
```

#### 125. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L973-L978` → after: `L741-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L741-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L741-L742) · [Before (L973-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L973-L978)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderBody .ThumbnailUploaderLeft {
-   border-radius: 0;
-   box-sizing: border-box;
-   flex: 1 1;
-   min-width: 0;
-   padding: 1rem
+ .MapVoteStrip.Touch .MapVoteHeader:has(.MapAddHeaderButton) .ShopHyperOffer {
+   align-self: stretch
```

#### 126. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L981-L984` → after: `L745-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L745-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L745-L746) · [Before (L981-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L981-L984)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderBody .ThumbnailUploaderLeft .SchematicPopupSubtitle {
-   font-size: 1.3rem;
-   font-weight: 800;
-   margin: 0 0 .75rem
+ .MapVoteStrip.Touch .MapAddPicker .MapAddPickerMaps {
+   grid-template-columns: repeat(auto-fill, minmax(7em, 1fr))
```

#### 127. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L987-L994` → after: `L749-L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L749-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L749-L755) · [Before (L987-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L987-L994)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderBody .ThumbnailUploadPolicy {
-   background-color: rgba(57, 73, 128, .35);
-   border-radius: 0;
-   box-sizing: border-box;
-   flex: 0 0 auto;
-   padding: 1rem 1.2rem;
-   width: 24rem
- }
+ @media(orientation:landscape)and (max-height:500px) {
+   .MapVoteStrip.Touch .MapAddPicker {
+     display: flex;
+     flex: 1 1;
+     flex-direction: column;
+     min-height: min-content
+   }
```

#### 128. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L996-L999` → after: `L757-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L757-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L757-L767) · [Before (L996-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L996-L999)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderBody .ThumbnailUploadPolicy .ThumbnailUploadPolicyTitle {
-   font-size: 1.3rem;
-   font-weight: 800;
-   margin: 0 0 .75rem
+   .MapVoteStrip.Touch .MapAddPicker .MapAddPickerMaps {
+     align-items: start;
+     flex: 1 1;
+     grid-auto-columns: 7em;
+     grid-auto-flow: column;
+     grid-template-columns: none;
+     max-height: none;
+     min-height: min-content;
+     overflow-x: auto;
+     overflow-y: hidden
+   }
```

#### 129. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1002-L1003` → after: `L770-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L770-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L770-L771) · [Before (L1002-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1002-L1003)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer {
-   align-items: stretch;
+ .MapAddConfirmCard {
+   align-items: center;
```

#### 130. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1006` → after: `L774-L775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L774-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L774-L775) · [Before (L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1006)

```diff
-   gap: .5rem
+   gap: .4rem;
+   text-align: center
```

#### 131. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1009-L1019` → after: `L778-L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L778-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L778-L781) · [Before (L1009-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1009-L1019)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadDropzone {
-   align-items: center;
-   border: 3px solid #303a59;
-   border-radius: 0;
-   box-sizing: border-box;
-   display: flex;
-   flex-direction: column;
-   gap: 1rem;
-   height: 16rem;
-   justify-content: center;
-   padding: 2rem 1rem
+ .MapAddConfirmCard img {
+   aspect-ratio: 2/1;
+   object-fit: cover;
+   width: min(16rem, 70vw)
```

#### 132. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1022-L1025` → after: `L784-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L784-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L784-L785) · [Before (L1022-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1022-L1025)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadDropzone.ValidationError {
-   border-bottom-left-radius: 0;
-   border-bottom-right-radius: 0;
-   border-color: #e34f4f
+ .MapAddConfirmCard .MapAddConfirmName {
+   font-weight: 800
```

#### 133. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1028-L1032` → after: `L788-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L788-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L788-L790) · [Before (L1028-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1028-L1032)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadDropzone .ThumbnailUploadIcon {
-   font-size: 3rem;
-   opacity: .4;
-   text-shadow: 0 0 0 #000;
-   transition: color .2s, opacity .3s
+ .MapAddConfirmCard .MapAddConfirmText {
+   color: #d2d2d2;
+   font-size: .9em
```

#### 134. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1035-L1038` → after: `L793-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L793-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L793-L805) · [Before (L1035-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1035-L1038)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadDropzone .ThumbnailUploadPreview {
-   max-height: 8rem;
-   max-width: 100%;
-   object-fit: contain
+ .MapVoteOverlay {
+   container-type: size;
+   align-items: center;
+   align-items: safe center;
+   display: flex;
+   height: 100%;
+   justify-content: center;
+   left: 0;
+   pointer-events: none;
+   position: fixed;
+   right: 0;
+   top: 0;
+   z-index: 3
```

#### 135. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1041-L1046` → after: `L808-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L808-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L808-L809) · [Before (L1041-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1041-L1046)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadDropzone .ThumbnailUploadInstructions {
-   font-size: 1.2rem;
-   opacity: .4;
-   padding: .1rem;
-   text-shadow: 0 0 0 #000;
-   transition: opacity .2s, color .3s
+ .MapVoteOverlay.Touch {
+   z-index: 6
```

#### 136. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1049-L1050` → after: `L812-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L812-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L812-L817) · [Before (L1049-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1049-L1050)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadDropzone .ThumbnailUploadInstructions.Active {
-   opacity: 1
+ @media(orientation:portrait)and (max-width:600px) {
+   .MapVoteOverlay.Touch {
+     align-items: flex-start;
+     padding-inline: 4px;
+     z-index: 7
+   }
```

#### 137. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1053-L1055` → after: `L820-L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L820-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L820-L824) · [Before (L1053-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1053-L1055)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadDropzone .ThumbnailUploadInstructions.Preview {
-   font-size: 1rem;
-   opacity: .5
+ @media(orientation:landscape)and (max-height:500px) {
+   .MapVoteOverlay.Touch {
+     padding-inline: max(4px, env(safe-area-inset-left)) max(4px, env(safe-area-inset-right));
+     z-index: 7
+   }
```

#### 138. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1058-L1060` → after: `L827-L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L827-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L827-L834) · [Before (L1058-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1058-L1060)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadDropzone.ActiveDrag .ThumbnailUploadIcon,
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadDropzone.ActiveDrag .ThumbnailUploadInstructions {
-   opacity: 1
+ .MapVoteStrip {
+   --vote-width: min(72vw, max(280cqh, 40rem));
+   container: mapVoteStrip/inline-size;
+   box-sizing: border-box;
+   color: #fff;
+   font-size: max(1rem, 10px, var(--vote-width)/70);
+   pointer-events: auto;
+   width: var(--vote-width)
```

#### 139. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1063` → after: `L837-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L837-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L837-L839) · [Before (L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1063)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailAspectPreviews {
+ .MapVoteStrip .MapVoteHeader {
+   align-items: center;
+   background: #394980;
```

#### 140. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1065-L1066` → after: `L841-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L841-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L841-L861) · [Before (L1065-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1065-L1066)

```diff
-   gap: 1rem;
-   justify-content: center
+   gap: .7em;
+   padding: .3em .4em .3em .7em
+ }
+ 
+ .MapVoteStrip .MapVoteHeader .MapVoteTitle {
+   font-weight: 800;
+   margin-right: auto;
+   min-width: 0;
+   overflow: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
+ }
+ 
+ .MapVoteStrip .MapVoteHeader .MapVoteHint {
+   color: #d2d2d2;
+   flex: 1 1;
+ ... (5 more added lines; see GitHub link above)
```

#### 141. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1069` → after: `L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L864) · [Before (L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1069)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailAspectPreviews .ThumbnailAspectPreview {
+ .MapVoteStrip .MapVoteHeader .MapVoteHide {
```

#### 142. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1072-L1073` → after: `L873-L884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L873-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L873-L884) · [Before (L1072-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1072-L1073)

```diff
-   flex-direction: column;
-   gap: .35rem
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
```

#### 143. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1076-L1079` → after: `L887-L892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L887-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L887-L892) · [Before (L1076-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1076-L1079)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailAspectPreviews .ThumbnailAspectPreview .ThumbnailAspectLabel {
-   font-size: 1rem;
-   font-weight: 800;
-   opacity: .5
+ @media(pointer:coarse) {
+   .MapVoteStrip .MapVoteHeader .MapVoteHide:before {
+     content: "";
+     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     position: absolute
+   }
```

#### 144. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1082-L1085` → after: `L895-L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L895-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L895-L898) · [Before (L1082-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1082-L1085)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailAspectPreviews .ThumbnailAspectPreview .ThumbnailAspectFrame {
-   border: 0 solid transparent;
-   height: 8rem;
-   overflow: hidden
+ @media(hover:hover) {
+   .MapVoteStrip .MapVoteHeader .MapVoteHide:hover {
+     color: #fff
+   }
```

#### 145. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1088-L1089` → after: `L901-L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L901-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L901-L902) · [Before (L1088-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1088-L1089)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailAspectPreviews .ThumbnailAspectPreview .ThumbnailAspectFrame.Square {
-   aspect-ratio: 1/1
+ .MapVoteStrip .MapVoteHeader .MapVoteHide.pad-focused {
+   color: #fff
```

#### 146. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1092-L1093` → after: `L905-L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L905-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L905-L908) · [Before (L1092-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1092-L1093)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailAspectPreviews .ThumbnailAspectPreview .ThumbnailAspectFrame.Wide {
-   aspect-ratio: 16/9
+ @media(hover:none) {
+   .MapVoteStrip .MapVoteHeader .MapVoteHide:active {
+     color: #fff
+   }
```

#### 147. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1096-L1100` → after: `L911-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L911-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L911-L914) · [Before (L1096-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1096-L1100)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailAspectPreviews .ThumbnailAspectPreview .ThumbnailAspectFrame img {
-   display: block;
-   height: 100%;
-   object-fit: cover;
-   width: 100%
+ .MapVoteStrip .MapVoteHeader .ShopHyperOffer {
+   flex: 0 1 auto;
+   min-width: 0;
+   position: relative
```

#### 148. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1103-L1111` → after: `L917-L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L917-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L917-L922) · [Before (L1103-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1103-L1111)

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
+ @media(pointer:coarse) {
+   .MapVoteStrip .MapVoteHeader .ShopHyperOffer:before {
+     content: "";
+     inset: min(0px, (100% - 44px)/2) max(.7em/-2, min(0px, (100% - 44px)/2)) min(0px, (100% - 44px)/2);
+     position: absolute
+   }
```

#### 149. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1114-L1117` → after: `L925-L951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L925-L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L925-L951) · [Before (L1114-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1114-L1117)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadNameInput.ValidationError {
-   border-bottom-left-radius: 0;
-   border-bottom-right-radius: 0;
-   border-color: #e34f4f
+ @container mapVoteStrip (max-width: 33em) {
+   .MapVoteStrip .MapVoteHeader:has(.ShopHyperOffer) {
+     grid-row-gap: 0;
+     display: grid;
+     grid-template-columns: minmax(0, 1fr) auto;
+     row-gap: 0
+   }
+ 
+   .MapVoteStrip .MapVoteHeader:has(.ShopHyperOffer) .MapVoteHint {
+     display: none
+   }
+ 
+   .MapVoteStrip .MapVoteHeader:has(.ShopHyperOffer) .MapVoteTitle {
+     grid-area: 1/1;
+     margin-right: 0
+   }
+ ... (11 more added lines; see GitHub link above)
```

#### 150. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1120-L1123` → after: `L954-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L954-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L954-L960) · [Before (L1120-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1120-L1123)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadWarning {
-   color: #ffb914;
-   font-size: 1.15rem;
-   padding: .4rem .6rem
+ .MapVoteStrip .MapVoteHyperLine {
+   color: #3fd2f2;
+   font-weight: 800;
+   overflow: hidden;
+   padding: .4em .7em 0;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 151. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1126-L1128` → after: `L963-L968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L963-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L963-L968) · [Before (L1126-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1126-L1128)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ValidationError+.ThumbnailUploadError {
-   border-radius: 0 0 0 0;
-   margin-top: -.5rem
+ .MapVoteStrip .MapVoteCards {
+   grid-gap: .5em;
+   display: grid;
+   gap: .5em;
+   grid-template-columns: repeat(var(--map-cards), minmax(0, 1fr));
+   padding: .5em
```

#### 152. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1131-L1133` → after: `L971-L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L971-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L971-L973) · [Before (L1131-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1131-L1133)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadButton {
-   box-sizing: border-box;
-   margin-top: auto
+ .MapVoteStrip.Touch {
+   --vote-width: min(48rem, 46vw);
+   font-size: max(1rem, 11px)
```

#### 153. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1136-L1137` → after: `L976-L979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L976-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L976-L979) · [Before (L1136-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1136-L1137)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadButton .ButtonBody {
-   padding: 1rem
+ @media(orientation:portrait) {
+   .MapVoteStrip.Touch {
+     --vote-width: 94vw
+   }
```

#### 154. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1140-L1141` → after: `L982-L983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L982-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L982-L983) · [Before (L1140-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1140-L1141)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailActionMsg {
-   margin-left: .5rem
+ .MapVoteStrip.Touch .MapVoteHeader .MapVoteHint {
+   display: none
```

#### 155. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1144-L1145` → after: `L986-L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L986-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L986-L987) · [Before (L1144-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1144-L1145)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailActionMsg--success {
-   color: #1dd06d
+ .MapVoteStrip.Touch .MapVoteHeader {
+   padding-block: 0
```

#### 156. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1148-L1149` → after: `L990-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L990-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L990-L992) · [Before (L1148-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1148-L1149)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailActionMsg--error {
-   color: #ff8a80
+ .MapVoteStrip.Touch .MapVoteHeader .MapVoteHide {
+   align-self: stretch;
+   min-height: 32px
```

#### 157. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1152-L1153` → after: `L995-L997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L995-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L995-L997) · [Before (L1152-L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1152-L1153)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailActionMsg--info {
-   color: #fcd373
+ .MapVoteStrip.Touch .MapVoteCards {
+   gap: .4em;
+   padding: .4em
```

#### 158. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1156-L1162` → after: `L1000-L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1000-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1000-L1001) · [Before (L1156-L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1156-L1162)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailRejectionNotice {
-   align-items: flex-start;
-   display: flex;
-   flex-direction: column;
-   gap: .6rem;
-   margin-bottom: .75rem;
-   text-align: start
+ .MapVoteStrip.Touch .MapVoteCard .MapVoteCardImage .MapVoteCardVoteLabel {
+   display: none
```

#### 159. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1165-L1166` → after: `L1004-L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1004-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1004-L1005) · [Before (L1165-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1165-L1166)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailRejectionNotice .ThumbnailRejectionNoticeTitle {
-   font-weight: 800
+ .MapVoteStrip.Touch .MapVoteCard .MapVoteCardInfo {
+   padding: .2em .4em
```

#### 160. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1169-L1172` → after: `L1008-L1009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1008-L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1008-L1009) · [Before (L1169-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1169-L1172)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailRejectionNotice .RejectedThumbnail {
-   align-items: flex-start;
-   display: flex;
-   gap: .75rem
+ .MapVoteStrip.Touch .MapVoteCard .MapVoteCardBar {
+   margin: 0 .4em
```

#### 161. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1175-L1185` → after: `L1012-L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1012-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1012-L1014) · [Before (L1175-L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1175-L1185)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailRejectionNotice .RejectedThumbnail .RejectedThumbnailImage {
-   align-items: center;
-   background-color: #394980;
-   border-radius: 0;
-   color: #a4a4a4;
-   display: flex;
-   flex-shrink: 0;
-   font-size: 1.5rem;
-   height: 4.5rem;
-   justify-content: center;
-   width: 8rem
+ .MapVoteStrip.Touch .MapVoteCard .MapVoteCardFooter {
+   min-height: 0;
+   padding: .15em .4em .25em
```

#### 162. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1188-L1191` → after: `L1017-L1060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1017-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1017-L1060) · [Before (L1188-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1188-L1191)

```diff
- @media(max-width:30rem) {
-   .SchematicPage .ThumbnailSection .ThumbnailRejectionNotice .RejectedThumbnail .RejectedThumbnailImage {
-     height: 2.8rem;
-     width: 5rem
+ @media(orientation:portrait)and (max-width:600px) {
+   .MapVoteStrip.Touch {
+     --vote-width: 100cqw;
+     font-size: clamp(12px, var(--vote-width)/26, 16px)
+   }
+ 
+   .MapVoteStrip.Touch .MapVoteCard {
+     display: grid;
+     grid-template-columns: minmax(0, 1fr) auto;
+     grid-template-rows: minmax(0, 1fr) auto auto
+   }
+ 
+   .MapVoteStrip.Touch .MapVoteCard .MapVoteCardImage {
+     align-self: stretch;
+     grid-column: 1/-1
+   }
+ ... (28 more added lines; see GitHub link above)
```

#### 163. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1195-L1198` → after: `L1063-L1065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1063-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1063-L1065) · [Before (L1195-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1195-L1198)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailRejectionNotice .RejectedThumbnail .RejectedThumbnailImage img {
-   height: 100%;
-   object-fit: cover;
-   width: 100%
+   .MapVoteStrip.Touch .MapVoteCard .MapVoteCardImage {
+     aspect-ratio: 1
+   }
```

#### 164. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1201-L1207` → after: `L1068-L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1068-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1068-L1076) · [Before (L1201-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1201-L1207)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailRejectionNotice .RejectedThumbnail .RejectedThumbnailDetails {
-   display: flex;
-   flex-direction: column;
-   gap: .15rem;
-   min-width: 0;
-   overflow-wrap: anywhere
- }
+ @media(orientation:landscape)and (max-height:500px) {
+   .MapVoteStrip.Touch {
+     --vote-width: 100cqw;
+     display: flex;
+     flex-direction: column;
+     font-size: clamp(11px, var(--vote-width)/40, 16px);
+     height: 100cqh;
+     min-height: min-content
+   }
```

#### 165. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1209-L1214` → after: `L1078-L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1078-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1078-L1082) · [Before (L1209-L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1209-L1214)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailRejectionNotice .RejectedThumbnail .RejectedThumbnailDetails .RejectedThumbnailName {
-   font-weight: 800;
-   overflow-x: hidden;
-   text-overflow: ellipsis;
-   white-space: nowrap
- }
+   .MapVoteStrip.Touch .MapVoteCard {
+     display: grid;
+     grid-template-columns: minmax(0, 1fr) auto;
+     grid-template-rows: minmax(0, 1fr) auto auto
+   }
```

#### 166. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1216-L1220` → after: `L1084-L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1084-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1084-L1087) · [Before (L1216-L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1216-L1220)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailRejectionNotice .RejectedThumbnail .RejectedThumbnailDetails .RejectedThumbnailPolicyRows {
-   list-style: none;
-   margin: 0;
-   padding: 0
- }
+   .MapVoteStrip.Touch .MapVoteCard .MapVoteCardImage {
+     align-self: stretch;
+     grid-column: 1/-1
+   }
```

#### 167. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1222-L1226` → after: `L1089-L1091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1089-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1089-L1091) · [Before (L1222-L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1222-L1226)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailRejectionNotice .RejectedThumbnail .RejectedThumbnailDetails .RejectedThumbnailPolicyRows li {
-   align-items: baseline;
-   display: flex;
-   gap: .4rem
- }
+   .MapVoteStrip.Touch .MapVoteCard .MapVoteCardInfo {
+     display: contents
+   }
```

#### 168. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1228-L1230` → after: `L1093-L1101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1093-L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1093-L1101) · [Before (L1228-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1228-L1230)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailRejectionNotice .RejectedThumbnail .RejectedThumbnailDetails .RejectedThumbnailPolicyRows li .svg-inline--fa {
-   color: #ff8a80
- }
+   .MapVoteStrip.Touch .MapVoteCard .MapVoteCardInfo .MapVoteCardName {
+     -webkit-box-orient: vertical;
+     -webkit-line-clamp: 2;
+     display: -webkit-box;
+     grid-column: 1/-1;
+     line-height: 1.2;
+     padding: .2em .4em 0;
+     white-space: normal
+   }
```

#### 169. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1232-L1234` → after: `L1103-L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1103-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1103-L1106) · [Before (L1232-L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1232-L1234)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailRejectionNotice .ThumbnailRejectionNoticeButton {
-   min-width: 8rem
- }
+   .MapVoteStrip.Touch .MapVoteCard .MapVoteCardInfo .MapVoteCardVotes {
+     grid-area: 3/2;
+     padding: 0 .4em .2em
+   }
```

#### 170. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1236-L1240` → after: `L1108-L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1108-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1108-L1126) · [Before (L1236-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1236-L1240)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailGrid {
-   display: flex;
-   flex-wrap: wrap;
-   gap: .5rem;
-   padding-bottom: .5rem
+   .MapVoteStrip.Touch .MapVoteCard .MapVoteCardBar {
+     align-self: center;
+     grid-area: 3/1;
+     margin: 0 0 .2em .4em
+   }
+ 
+   .MapVoteStrip.Touch .MapVoteCard .MapVoteCardFooter {
+     display: none
+   }
+ 
+   .MapVoteStrip.Touch .MapVoteCards {
+     flex: 1 1;
+     grid-template-rows: minmax(min-content, 1fr)
+   }
+ 
+   .MapVoteStrip.Touch .MapVoteCard .MapVoteCardImage {
+ ... (3 more added lines; see GitHub link above)
```

#### 171. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1243-L1248` → after: `L1129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1129) · [Before (L1243-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1243-L1248)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailGridItem {
-   align-items: center;
-   background-color: #394980;
-   border: none;
-   border-radius: 0;
-   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
+ .MapVoteStrip .MapVoteCard {
```

#### 172. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1251-L1252` → after: `L1132-L1133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1132-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1132-L1133) · [Before (L1251-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1251-L1252)

```diff
-   height: 5rem;
-   justify-content: center;
+   flex-direction: column;
+   min-width: 0;
```

#### 173. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1255-L1256` → after: `L1136-L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1136-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1136-L1137) · [Before (L1255-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1255-L1256)

```diff
-   width: 8rem;
-   z-index: 0
+   text-align: left;
+   transition: background-color .12s, border-color .12s
```

#### 174. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1259-L1264` → after: `L1140-L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1140-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1140-L1144) · [Before (L1259-L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1259-L1264)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailGridItem .SchematicImageContainer,
- .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailGridItem img {
-   height: 100%;
-   object-fit: cover;
-   width: 100%
- }
+ @media(hover:hover) {
+   .MapVoteStrip .MapVoteCard:not(.Mine):hover {
+     --boxBackground: #394980;
+     --boxEdgeColour: #d2d2d2
+   }
```

#### 175. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1266-L1275` → after: `L1146-L1150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1146-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1146-L1150) · [Before (L1266-L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1266-L1275)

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
- }
+   .MapVoteStrip .MapVoteCard:not(.Mine):hover .MapVoteCardImage .SchematicImageContainer,
+   .MapVoteStrip .MapVoteCard:not(.Mine):hover .MapVoteCardImage img {
+     filter: brightness(1.12);
+     transform: scale(1.06)
+   }
```

#### 176. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1277-L1279` → after: `L1152-L1153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1152-L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1152-L1153) · [Before (L1277-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1277-L1279)

```diff
- @media(hover:hover) {
-   .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailGridItem:hover:after {
-     border-color: #303a59
+   .MapVoteStrip .MapVoteCard:not(.Mine):hover .MapVoteCardImage .MapVoteCardVoteLabel {
+     opacity: 1
```

#### 177. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1283-L1284` → after: `L1157-L1159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1157-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1157-L1159) · [Before (L1283-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1283-L1284)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailGridItem.pad-focused:after {
-   border-color: #303a59
+ .MapVoteStrip .MapVoteCard:not(.Mine).pad-focused {
+   --boxBackground: #394980;
+   --boxEdgeColour: #d2d2d2
```

#### 178. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1287-L1290` → after: `L1162-L1165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1162-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1162-L1165) · [Before (L1287-L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1287-L1290)

```diff
- @media(hover:none) {
-   .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailGridItem:active:after {
-     border-color: #303a59
-   }
+ .MapVoteStrip .MapVoteCard:not(.Mine).pad-focused .MapVoteCardImage .SchematicImageContainer,
+ .MapVoteStrip .MapVoteCard:not(.Mine).pad-focused .MapVoteCardImage img {
+   filter: brightness(1.12);
+   transform: scale(1.06)
```

#### 179. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1293-L1294` → after: `L1168-L1169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1168-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1168-L1169) · [Before (L1293-L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1293-L1294)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailGridItem.ThumbnailGridItemSelected:after {
-   border-color: #ffb914
+ .MapVoteStrip .MapVoteCard:not(.Mine).pad-focused .MapVoteCardImage .MapVoteCardVoteLabel {
+   opacity: 1
```

#### 180. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1297-L1299` → after: `L1172-L1176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1172-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1172-L1176) · [Before (L1297-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1297-L1299)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailGridItem.ThumbnailGridItemPending {
-   cursor: not-allowed
- }
+ @media(hover:none) {
+   .MapVoteStrip .MapVoteCard:not(.Mine):active {
+     --boxBackground: #394980;
+     --boxEdgeColour: #d2d2d2
+   }
```

#### 181. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1301-L1313` → after: `L1178-L1186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1178-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1178-L1186) · [Before (L1301-L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1301-L1313)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailGridItem .ThumbnailGridItemLabel {
-   background-color: rgba(57, 73, 128, .5);
-   bottom: 0;
-   font-size: .7rem;
-   left: 0;
-   max-width: 100%;
-   overflow-x: hidden;
-   padding: .1rem .5rem;
-   position: absolute;
-   text-align: start;
-   text-overflow: ellipsis;
-   white-space: nowrap;
-   z-index: 2
+   .MapVoteStrip .MapVoteCard:not(.Mine):active .MapVoteCardImage .SchematicImageContainer,
+   .MapVoteStrip .MapVoteCard:not(.Mine):active .MapVoteCardImage img {
+     filter: brightness(1.12);
+     transform: scale(1.06)
+   }
+ 
+   .MapVoteStrip .MapVoteCard:not(.Mine):active .MapVoteCardImage .MapVoteCardVoteLabel {
+     opacity: 1
+   }
```

#### 182. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1316-L1324` → after: `L1189-L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1189-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1189-L1191) · [Before (L1316-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1316-L1324)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailGridItem .ThumbnailUnapprovedIcon {
-   background-color: rgba(26, 31, 46, .6);
-   display: flex;
-   font-size: 1rem;
-   left: .2rem;
-   padding: .2rem .3rem;
-   position: absolute;
-   top: .2rem;
-   z-index: 1
+ .MapVoteStrip .MapVoteCard.Mine {
+   --boxEdgeColour: #ffb914;
+   cursor: default
```

#### 183. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1327-L1328` → after: `L1194-L1195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1194-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1194-L1195) · [Before (L1327-L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1327-L1328)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailGridItem .ThumbnailDefaultLabel {
-   font-weight: 800
+ .MapVoteStrip .MapVoteCard.Mine .MapVoteCardBar i {
+   background: #ffb914
```

#### 184. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1331-L1332` → after: `L1198-L1202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1198-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1198-L1202) · [Before (L1331-L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1331-L1332)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailGridItem .ThumbnailPendingLabel {
-   color: #ffb914
+ .MapVoteStrip .MapVoteCard .MapVoteCardImage {
+   aspect-ratio: 2/1;
+   background: #171d33;
+   overflow: hidden;
+   position: relative
```

#### 185. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1335-L1336` → after: `L1205-L1206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1205-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1205-L1206) · [Before (L1335-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1335-L1336)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailGridItem .ThumbnailDeleteButton {
-   font-size: .7rem;
+ .MapVoteStrip .MapVoteCard .MapVoteCardImage .SchematicImageContainer {
+   inset: 0;
```

#### 186. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1338-L1340` → after: `L1208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1208) · [Before (L1338-L1340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1338-L1340)

```diff
-   right: .2rem;
-   top: .2rem;
-   z-index: 4
+   z-index: auto
```

#### 187. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1343-L1352` → after: `L1211-L1215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1211-L1215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1211-L1215) · [Before (L1343-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1343-L1352)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailUploadTile {
-   background-color: transparent;
-   border: 2px dashed #a4a4a4;
-   box-shadow: none;
-   box-sizing: border-box;
-   color: #a4a4a4;
-   flex-direction: column;
-   font-size: 1.3rem;
-   gap: .3rem;
-   transition: border-color .15s, color .15s
+ .MapVoteStrip .MapVoteCard .MapVoteCardImage img {
+   display: block;
+   height: 100%;
+   object-fit: cover;
+   width: 100%
```

#### 188. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1355-L1356` → after: `L1218-L1220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1218-L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1218-L1220) · [Before (L1355-L1356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1355-L1356)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailUploadTile:after {
-   content: none
+ .MapVoteStrip .MapVoteCard .MapVoteCardImage .SchematicImageContainer,
+ .MapVoteStrip .MapVoteCard .MapVoteCardImage img {
+   transition: transform .2s, filter .2s
```

#### 189. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1359-L1363` → after: `L1223-L1240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1223-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1223-L1240) · [Before (L1359-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1359-L1363)

```diff
- @media(hover:hover) {
-   .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailUploadTile:hover {
-     border-color: #ffb914;
-     color: #ffb914
-   }
+ .MapVoteStrip .MapVoteCard .MapVoteCardImage .MapVoteCardVoteLabel {
+   background: #ffb914;
+   color: #171d33;
+   font-weight: 900;
+   left: 50%;
+   letter-spacing: .05em;
+   max-width: calc(100% - .8em);
+   opacity: 0;
+   overflow: hidden;
+   padding: .2em .8em;
+   pointer-events: none;
+   position: absolute;
+   text-overflow: ellipsis;
+   text-transform: uppercase;
+   top: 50%;
+   transform: translate(-50%, -50%);
+ ... (2 more added lines; see GitHub link above)
```

#### 190. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1366-L1368` → after: `L1243-L1249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1243-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1243-L1249) · [Before (L1366-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1366-L1368)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailUploadTile.pad-focused {
-   border-color: #ffb914;
-   color: #ffb914
+ .MapVoteStrip .MapVoteCard .MapVoteCardImage .MapVoteCardMutation,
+ .MapVoteStrip .MapVoteCard .MapVoteCardImage .MapVoteCardNew {
+   font-size: .75em;
+   font-weight: 900;
+   left: .4em;
+   padding: .05em .4em;
+   position: absolute
```

#### 191. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1371-L1375` → after: `L1252-L1254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1252-L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1252-L1254) · [Before (L1371-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1371-L1375)

```diff
- @media(hover:none) {
-   .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailUploadTile:active {
-     border-color: #ffb914;
-     color: #ffb914
-   }
+ .MapVoteStrip .MapVoteCard .MapVoteCardImage .MapVoteCardNew {
+   background: linear-gradient(125deg, #14924c, #1dd06d);
+   top: .4em
```

#### 192. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1378-L1382` → after: `L1257-L1262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1257-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1257-L1262) · [Before (L1378-L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1378-L1382)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailUploadTile .ThumbnailGridItemLabel {
-   background-color: transparent;
-   font-size: .75rem;
-   padding: 0;
-   position: static
+ .MapVoteStrip .MapVoteCard .MapVoteCardImage .MapVoteCardMutation {
+   background: #ffb914;
+   bottom: .4em;
+   color: #171d33;
+   letter-spacing: .05em;
+   text-transform: uppercase
```

#### 193. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1385-L1387` → after: `L1265-L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1265-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1265-L1274) · [Before (L1385-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1385-L1387)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailUploadTile.ThumbnailUploadTileDisabled {
-   cursor: not-allowed;
-   opacity: .5
+ .MapVoteStrip .MapVoteCard .MapVoteCardImage .MapVoteCardCheck {
+   background: #ffb914;
+   color: #171d33;
+   display: grid;
+   height: 1.6em;
+   place-items: center;
+   position: absolute;
+   right: .4em;
+   top: .4em;
+   width: 1.6em
```

#### 194. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1390` → after: `L1277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1277) · [Before (L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1390)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.ThumbnailDeleteConfirmPopup .ThumbnailDeleteConfirm {
+ .MapVoteStrip .MapVoteCard .MapVoteCardInfo {
```

#### 195. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1393-L1395` → after: `L1280-L1281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1280-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1280-L1281) · [Before (L1393-L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1393-L1395)

```diff
-   flex-direction: column;
-   gap: .75rem;
-   padding: .5rem
+   gap: .4em;
+   padding: .35em .5em .25em
```

#### 196. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1398-L1400` → after: `L1284-L1289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1284-L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1284-L1289) · [Before (L1398-L1400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1398-L1400)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.ThumbnailDeleteConfirmPopup .ThumbnailDeleteConfirm .ThumbnailDeleteConfirmTitle {
-   font-size: 1.5rem;
-   font-weight: 700
+ .MapVoteStrip .MapVoteCard .MapVoteCardInfo .MapVoteCardName {
+   font-weight: 800;
+   min-width: 0;
+   overflow: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 197. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1403-L1410` → after: `L1292-L1300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1292-L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1292-L1300) · [Before (L1403-L1410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1403-L1410)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.ThumbnailDeleteConfirmPopup .ThumbnailDeleteConfirm .ThumbnailDeleteConfirmImageContainer {
-   border: 2px solid #e34f4f;
-   border-radius: 0;
-   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
-   min-height: 3rem;
-   overflow: hidden;
-   position: relative;
-   width: 16rem
+ .MapVoteStrip .MapVoteCard .MapVoteCardInfo .MapVoteCardVotes {
+   font-feature-settings: "tnum";
+   align-items: center;
+   display: flex;
+   flex-shrink: 0;
+   font-variant-numeric: tabular-nums;
+   font-weight: 800;
+   gap: .3em;
+   margin-left: auto
```

#### 198. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1413-L1416` → after: `L1303-L1307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1303-L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1303-L1307) · [Before (L1413-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1413-L1416)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.ThumbnailDeleteConfirmPopup .ThumbnailDeleteConfirm .ThumbnailDeleteConfirmImageContainer .ThumbnailDeleteConfirmImage {
-   display: block;
-   object-fit: cover;
-   width: 100%
+ .MapVoteStrip .MapVoteCard .MapVoteCardBar {
+   background: #171d33;
+   height: .3em;
+   margin: 0 .5em;
+   position: relative
```

#### 199. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1419-L1420` → after: `L1310-L1311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1310-L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1310-L1311) · [Before (L1419-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1419-L1420)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.ThumbnailDeleteConfirmPopup .ThumbnailDeleteConfirm .ThumbnailDeleteConfirmImageContainer .ThumbnailGridItemLabel {
-   background-color: rgba(57, 73, 128, .5);
+ .MapVoteStrip .MapVoteCard .MapVoteCardBar i {
+   background: #5899f1;
```

#### 200. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1428-L1431` → after: `L1315-L1316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1315-L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1315-L1316) · [Before (L1428-L1431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1428-L1431)

```diff
-   text-align: start;
-   text-overflow: ellipsis;
-   white-space: nowrap;
-   z-index: 2
+   top: 0;
+   transition: width .3s
```

#### 201. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1434-L1437` → after: `L1319-L1324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1319-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1319-L1324) · [Before (L1434-L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1434-L1437)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.ThumbnailDeleteConfirmPopup .ThumbnailDeleteConfirm .ThumbnailDeleteConfirmSubtitle {
-   color: #cfcfcf;
-   font-size: 1rem;
-   text-align: center
+ .MapVoteStrip .MapVoteCard .MapVoteCardFooter {
+   align-items: center;
+   display: flex;
+   gap: .4em;
+   min-height: 1.6em;
+   padding: .25em .5em .35em
```

#### 202. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1440` → after: `L1327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1327) · [Before (L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1440)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.ThumbnailDeleteConfirmPopup .ThumbnailDeleteConfirm .ThumbnailDeleteConfirmButtons {
+ .MapVoteStrip .MapVoteCard .MapVoteCardFooter .MapVoteCardHeads {
```

#### 203. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1442` → after: `L1329-L1331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1329-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1329-L1331) · [Before (L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1442)

```diff
-   gap: .75rem
+   font-size: .9em;
+   gap: .15em;
+   min-width: 0
```

#### 204. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1445-L1449` → after: `L1334-L1335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1334-L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1334-L1335) · [Before (L1445-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1445-L1449)

```diff
- .SchematicPage .TexturePackSection .TexturePackList {
-   grid-gap: .6rem;
-   display: grid;
-   gap: .6rem;
-   grid-template-columns: repeat(auto-fill, minmax(7rem, 1fr))
+ .MapVoteStrip .MapVoteCard .MapVoteCardFooter .MapVoteCardHeads .ProfilePicture {
+   transform: translateY(-.25em)
```

#### 205. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1452-L1454` → after: `L1338-L1344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1338-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1338-L1344) · [Before (L1452-L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1452-L1454)

```diff
- .SchematicPage .TexturePackSection .TexturePackList .TexturePack {
-   height: auto;
-   width: auto
+ .MapVoteStrip .MapVoteCard .MapVoteCardFooter .MapVoteCardChance {
+   font-feature-settings: "tnum";
+   color: #d2d2d2;
+   flex-shrink: 0;
+   font-size: .8em;
+   font-variant-numeric: tabular-nums;
+   margin-left: auto
```

#### 206. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1457-L1458` → after: `L1347-L1357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1347-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1347-L1357) · [Before (L1457-L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1457-L1458)

```diff
- .SchematicPage .TexturePackSection .TexturePackList .TexturePack .TexturePackName {
-   font-size: .95rem
+ .MapVoteChip {
+   align-items: center;
+   color: #fff;
+   cursor: pointer;
+   display: flex;
+   font-size: max(1rem, 10px);
+   gap: .6rem;
+   margin: 0 0 var(--over-keys-lift, 0);
+   padding: .35rem .8rem;
+   pointer-events: auto;
+   position: relative
```

#### 207. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1461-L1462` → after: `L1360-L1365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1360-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1360-L1365) · [Before (L1461-L1462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1461-L1462)

```diff
- .SchematicPage .TexturePackSection .TexturePackList .TexturePack .TexturePackAuthor {
-   display: none
+ @media(pointer:coarse) {
+   .MapVoteChip:before {
+     content: "";
+     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     position: absolute
+   }
```

#### 208. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1465-L1469` → after: `L1368-L1370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1368-L1370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1368-L1370) · [Before (L1465-L1469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1465-L1469)

```diff
- .TexturePackList {
-   grid-gap: 10px;
-   display: grid;
-   gap: 10px;
-   grid-template-columns: repeat(3, 1fr)
+ .MapVoteChip .MapVoteChipLabel {
+   color: #d2d2d2;
+   font-weight: 700
```

#### 209. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1472-L1481` → after: `L1373-L1384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1373-L1384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1373-L1384) · [Before (L1472-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1472-L1481)

```diff
- .TexturePackList .TexturePack {
-   aspect-ratio: 3/2;
-   border: 2px solid transparent;
-   border-radius: 0;
-   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
-   box-sizing: border-box;
-   cursor: pointer;
-   overflow: hidden;
-   position: relative;
-   transition: border .2s
+ .MapVoteChip .MapVoteChipVote {
+   font-weight: 800
+ }
+ 
+ .MapVoteChip .MapVoteChipShop {
+   align-items: center;
+   border-left: 1px solid hsla(0, 0%, 96%, .1);
+   color: #d2d2d2;
+   display: flex;
+   font-size: .85em;
+   gap: .4rem;
+   padding-left: .6rem
```

#### 210. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1485-L1486` → after: `L1388-L1389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1388-L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1388-L1389) · [Before (L1485-L1486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1485-L1486)

```diff
-   .TexturePackList .TexturePack:hover {
-     border: 2px solid rgba(255, 185, 20, .5)
+   .MapVoteChip:hover {
+     --boxBackground: #394980
```

#### 211. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1490-L1491` → after: `L1393-L1394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1393-L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1393-L1394) · [Before (L1490-L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1490-L1491)

```diff
- .TexturePackList .TexturePack.pad-focused {
-   border: 2px solid rgba(255, 185, 20, .5)
+ .MapVoteChip.pad-focused {
+   --boxBackground: #394980
```

#### 212. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1495-L1496` → after: `L1398-L1399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1398-L1399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1398-L1399) · [Before (L1495-L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1495-L1496)

```diff
-   .TexturePackList .TexturePack:active {
-     border: 2px solid rgba(255, 185, 20, .5)
+   .MapVoteChip:active {
+     --boxBackground: #394980
```

#### 213. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1500-L1515` → after: `L1403-L1407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1403-L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1403-L1407) · [Before (L1500-L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1500-L1515)

```diff
- .TexturePackList .TexturePack.Selected {
-   border: 2px solid #ffb914
- }
- 
- .TexturePackList .TexturePack.Disabled {
-   filter: grayscale(1)
- }
- 
- .TexturePackList .TexturePack .TexturePackBg {
-   background-position: 50%;
-   background-size: cover;
-   height: 100%;
-   left: 0;
-   position: absolute;
-   top: 0;
-   width: 100%
+ .ClientGameOverHotbar {
+   height: 0;
+   pointer-events: none;
+   position: relative;
+   width: 0
```

#### 214. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1518` → after: `L1410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1410) · [Before (L1518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1518)

```diff
- .TexturePackList .TexturePack .TexturePackName {
+ .ClientGameCentreSlot {
```

#### 215. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1522-L1549` → after: `L1413-L1416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1413-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1413-L1416) · [Before (L1522-L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1522-L1549)

```diff
-   font-size: 1.4rem;
-   font-weight: 700;
-   height: 100%;
-   justify-content: center;
-   left: 0;
-   position: absolute;
-   text-align: center;
-   top: 0;
-   white-space: pre-line;
-   width: 100%
- }
- 
- .TexturePackList .TexturePack .TexturePackAuthor {
-   bottom: .2rem;
-   font-size: 1rem;
-   opacity: .6;
- ... (12 more removed lines; see GitHub link above)
+   flex-direction: column;
+   gap: .5rem;
+   pointer-events: none;
+   transform: translateX(-50%)
```

#### 216. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1552-L1557` → after: `L1419-L1422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1419-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1419-L1422) · [Before (L1552-L1557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1552-L1557)

```diff
- .CustomTexturePackContainer .CustomTextureWarning {
-   background-color: #ffb914;
-   color: #000;
-   font-size: 1rem;
-   padding: .4rem .5rem;
-   text-shadow: 0 0 0 #000
+ .ClientGameCentreSlot.OverHotbar {
+   bottom: 1rem;
+   left: 0;
+   position: absolute
```

#### 217. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1560-L1565` → after: `L1425-L1429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1425-L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1425-L1429) · [Before (L1560-L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1560-L1565)

```diff
- .CustomTexturePackContainer .CustomTextureError {
-   background-color: #e34f4f;
-   color: #fff;
-   font-size: 1rem;
-   padding: .4rem .5rem;
-   text-shadow: 0 0 0 #000
+ .ClientGameCentreSlot.AboveCrosshair,
+ .ClientGameCentreSlot.BelowCrosshair {
+   left: 50%;
+   position: fixed;
+   z-index: 2
```

#### 218. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1568-L1575` → after: `L1432-L1433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1432-L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1432-L1433) · [Before (L1568-L1575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1568-L1575)

```diff
- .CustomTexturePackContainer .CustomTextureFolderUpload {
-   align-items: center;
-   display: flex;
-   flex-direction: column;
-   gap: 1rem;
-   justify-content: center;
-   min-height: 8rem;
-   padding: 2rem 1rem
+ .ClientGameCentreSlot.Hidden {
+   visibility: hidden
```

#### 219. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1578-L1582` → after: `L1436-L1437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1436-L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1436-L1437) · [Before (L1578-L1582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1578-L1582)

```diff
- .CustomTexturePackContainer .CustomTextureFolderUpload .CustomTextureFolderUploadIcon {
-   font-size: 3rem;
-   opacity: .4;
-   text-shadow: 0 0 0 #000;
-   transition: opacity .3s
+ .ClientGameCentreSlot.AboveCrosshair {
+   bottom: calc(50% + max(1.5rem, 28px))
```

#### 220. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1585-L1587` → after: `L1440-L1441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1440-L1441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1440-L1441) · [Before (L1585-L1587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1585-L1587)

```diff
- .CustomTexturePackContainer .CustomTextureFolderUpload .CustomTextureFolderUploadIcon.Active {
-   color: #4f94f1;
-   opacity: 1
+ .ClientGameCentreSlot.BelowCrosshair {
+   top: calc(50% + max(2rem, 28px))
```

#### 221. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1590-L1593` → after: `L1444-L1449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1444-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1444-L1449) · [Before (L1590-L1593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1590-L1593)

```diff
- .CustomTexturePackContainer .CustomTextureFolderUpload .CustomTextureFolderUploadInstructions {
-   color: #cfcfcf;
-   font-size: 1.2rem;
-   text-align: center
+ .MatchCountdownRing {
+   display: grid;
+   height: 4.4rem;
+   place-items: center;
+   position: relative;
+   width: 4.4rem
```

#### 222. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1596-L1597` → after: `L1452-L1455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1452-L1455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1452-L1455) · [Before (L1596-L1597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1596-L1597)

```diff
- .CustomTexturePackContainer .CustomTextureFolderUpload .CustomTextureFolderUploadInstructions.Active {
-   color: #fff
+ .MatchCountdownRing>svg {
+   inset: 0;
+   position: absolute;
+   transform: rotate(-90deg)
```

#### 223. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1600-L1601` → after: `L1458-L1460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1458-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1458-L1460) · [Before (L1600-L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1600-L1601)

```diff
- .CustomTexturePackContainer .CustomTextureFolderUpload.ActiveDrag .CustomTextureFolderUploadIcon {
-   opacity: 1
+ .MatchCountdownRing circle {
+   fill: none;
+   stroke-width: 4
```

#### 224. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1604-L1605` → after: `L1463-L1465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1463-L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1463-L1465) · [Before (L1604-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1604-L1605)

```diff
- .CustomTexturePackContainer .CustomTextureFolderUpload.ActiveDrag .CustomTextureFolderUploadInstructions {
-   color: #fff
+ .MatchCountdownRing .MatchCountdownRingTrack {
+   fill: #171d33;
+   stroke: hsla(0, 0%, 96%, .1)
```

#### 225. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1608-L1610` → after: `L1468-L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1468-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1468-L1470) · [Before (L1608-L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1608-L1610)

```diff
- .CustomTexturePackContainer .CustomTextureFolderUpload.Disabled {
-   opacity: .5;
-   pointer-events: none
+ .MatchCountdownRing .MatchCountdownRingFill {
+   stroke: #fff;
+   transition: stroke-dashoffset 1s linear
```

#### 226. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1613-L1617` → after: `L1473-L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1473-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1473-L1475) · [Before (L1613-L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1613-L1617)

```diff
- .PackPickButtons {
-   display: flex;
-   flex-wrap: wrap;
-   gap: .75rem;
-   justify-content: center
+ .MatchCountdownRing b {
+   font-size: 1.8rem;
+   position: relative
```

#### 227. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1719` → after: `L1577-L1595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1577-L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1577-L1595) · [Before (L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1719)

```diff
- .LabeledInput.GameCategory .GameCategoryOptions {
+ .MatchDeathCard {
+   --team: #f39898;
+   --cardWidth: 36rem;
+   display: flex;
+   flex-direction: column;
+   font-size: 1rem;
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
+ ... (3 more added lines; see GitHub link above)
```

#### 228. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1721-L1725` → after: `L1597-L1628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1597-L1628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1597-L1628) · [Before (L1721-L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1721-L1725)

```diff
-   background-color: #303a59;
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   border-bottom-left-radius: 0;
-   border-top-left-radius: 0;
+   display: grid;
+   gap: .9em;
+   grid-template-columns: auto minmax(0, 1fr) auto;
+   padding: .7em .9em
+ }
+ 
+ .MatchDeathCard .MatchDeathKiller .MatchCountdownRing {
+   height: 4.4em;
+   width: 4.4em
+ }
+ 
+ .MatchDeathCard .MatchDeathKiller .MatchCountdownRing b {
+   font-size: 1.8em
+ }
+ 
+ .MatchDeathCard .MatchDeathHead {
+ ... (16 more added lines; see GitHub link above)
```

#### 229. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1727-L1730` → after: `L1630-L1647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1630-L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1630-L1647) · [Before (L1727-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1727-L1730)

```diff
-   flex-wrap: wrap;
-   gap: .4rem;
-   max-width: 32rem;
-   padding: .4rem
+   flex-direction: column;
+   gap: .15em;
+   min-width: 0
+ }
+ 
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
+   overflow-x: hidden;
+ ... (2 more added lines; see GitHub link above)
```

#### 230. `bundles/preprod.bloxd.io/chunks/css/136.css` (Changed code · before: `L1733-L1734` → after: `L1650-L1655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858R1650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-192777f20c4c4234f4e2538a2952f29e1611e5ba7fe8b3b23e3f31f089394858) · [After (L1650-L1655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/136.css#L1650-L1655) · [Before (L1733-L1734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/136.css#L1733-L1734)

```diff
- .LabeledInput.GameCategory .GameCategoryOptions .SecondaryButton {
-   font-size: 1.1rem
+ .MatchDeathCard .MatchDeathWho .MatchDeathDetail {
+   align-items: center;
+   color: #d2d2d2;
+   display: flex;
+   font-size: .95em;
+   gap: .4em
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/137.css` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/css/137.css` (259 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d)

#### 1. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1-L2) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L1-L2)

```diff
- .EverythingMenuContainer {
-   align-items: center;
+ .SchematicPage {
+   box-sizing: border-box;
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L4-L9` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L4-L6) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L4-L9)

```diff
-   height: 100vh;
-   height: 100dvh;
-   justify-content: space-between;
-   position: fixed;
-   width: 100vw;
-   z-index: 16
+   flex-direction: column;
+   position: relative;
+   width: 100%
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L12-L13` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L9-L10) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L12-L13)

```diff
- .EverythingMenuContainer.EverythingMenuOverLoadingScreen {
-   z-index: 19
+ .SchematicPage>* {
+   flex-shrink: 0
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L16-L18` → after: `L13-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L13-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L13-L16) · [Before (L16-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L16-L18)

```diff
- .EverythingMenuContainer {
-   contain: layout style paint;
-   isolation: isolate
+ .SchematicPage.SchematicPagePopupVariant {
+   height: 70rem;
+   overflow-x: hidden;
+   overflow-y: auto
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L21` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L19) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L21)

```diff
- .EverythingMenuContainer .EverythingMenu {
+ .SchematicPage .SchematicPageBody {
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L36` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L23) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L36)

```diff
-   font-size: 1.6rem;
+   flex-direction: column;
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L38-L42` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L25) · [Before (L38-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L38-L42)

```diff
-   height: calc(4rem + var(--notchTop));
-   justify-content: space-between;
-   padding-left: var(--notchLeft);
-   padding-right: var(--notchRight);
-   padding-top: var(--notchTop);
+   padding-bottom: 1rem;
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L46-L49` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L29-L30) · [Before (L46-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L46-L49)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListButtonContainer {
-   display: flex;
-   flex: 1 0;
-   gap: 1rem
+ .SchematicPage .SchematicPageBody>* {
+   flex-shrink: 0
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L52-L53` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L33-L34) · [Before (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L52-L53)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListButtonContainer.EverythingMenuTabListButtonContainerEnd {
-   justify-content: flex-end
+ .SchematicPage .BackButton {
+   font-size: 1.5rem
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L56-L58` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L37-L38) · [Before (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L56-L58)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListButtonContainer .EverythingMenuBackButton {
-   background-color: rgba(227, 79, 79, .5);
-   width: 13rem
+ .SchematicPage .PublishingPolicyLink {
+   align-self: flex-start
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L61-L64` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L41-L42) · [Before (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L61-L64)

```diff
- @media(pointer:coarse) {
-   .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListButtonContainer .EverythingMenuBackButton {
-     padding-inline: max(0px, 10px - var(--notchLeft))
-   }
+ .SchematicPage .ButtonBody .fa-info-circle {
+   color: #d2d2d2
```

#### 12. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L67-L71` → after: `L45-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L45-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L45-L48) · [Before (L67-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L67-L71)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListButtonContainer .EverythingMenuWallet {
-   align-items: center;
-   cursor: pointer;
-   display: flex;
-   padding: 0 1rem
+ .SchematicPage .SchematicPageName {
+   font-size: 1.4rem;
+   font-weight: 700;
+   width: 22rem
```

#### 13. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L74-L77` → after: `L51-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L51-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L51-L56) · [Before (L74-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L74-L77)

```diff
- @media(hover:hover) {
-   .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListButtonContainer .EverythingMenuWallet:hover {
-     background-color: #394980
-   }
+ .SchematicPage .SchematicPageDescription,
+ .SchematicPage .SchematicPageName {
+   box-shadow: none;
+   box-sizing: border-box;
+   padding: .25rem .75rem;
+   text-align: start
```

#### 14. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L80-L81` → after: `L59-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L59-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L59-L68) · [Before (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L80-L81)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListButtonContainer .EverythingMenuWallet.pad-focused {
-   background-color: #394980
+ .SchematicPage .SchematicPageDescription {
+   color: #d2d2d2;
+   font-size: 1.2rem;
+   font-weight: 600;
+   height: 4rem;
+   max-height: 4rem;
+   max-width: 100%;
+   min-height: 4rem;
+   min-width: 100%;
+   width: 100%
```

#### 15. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L84-L87` → after: `L71-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L71-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L71-L82) · [Before (L84-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L84-L87)

```diff
- @media(hover:none) {
-   .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListButtonContainer .EverythingMenuWallet:active {
-     background-color: #394980
-   }
+ .SchematicPage .SchematicPageFooter {
+   align-items: center;
+   background-color: #2e3a66;
+   bottom: 0;
+   box-sizing: border-box;
+   display: flex;
+   font-size: 1.2rem;
+   gap: .75rem;
+   justify-content: flex-end;
+   padding: 1rem;
+   position: sticky;
+   width: 100%
```

#### 16. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L90-L92` → after: `L85-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L85-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L85-L91) · [Before (L90-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L90-L92)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListButtonContainer .EverythingMenuWallet[data-pressing] {
-   background-color: #3c4b68;
-   transition: none
+ .SchematicPage .SchematicPageFooterStatus {
+   align-items: center;
+   color: #ffb914;
+   display: flex;
+   font-weight: 700;
+   gap: .4rem;
+   margin-right: auto
```

#### 17. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L95-L98` → after: `L94-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L94-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L94-L102) · [Before (L95-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L95-L98)

```diff
- @media(pointer:coarse) {
-   .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListButtonContainer .EverythingMenuWallet:first-child {
-     padding-left: max(1rem, 18px - var(--notchLeft))
-   }
+ .SchematicPage .SchematicPageFooterNotice {
+   background-color: rgba(255, 185, 20, .15);
+   border: 1px solid #ffb914;
+   box-sizing: border-box;
+   color: #ffce5b;
+   font-size: .95rem;
+   font-weight: 600;
+   margin-right: auto;
+   padding: .6rem .9rem
```

#### 18. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L101-L102` → after: `L105-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L105-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L105-L109) · [Before (L101-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L101-L102)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListButtonContainer .PlayWithFriendsButton {
-   min-height: 0
+ .SchematicPage .SchematicPageFooterStatusDot {
+   background-color: #ffb914;
+   flex-shrink: 0;
+   height: .45rem;
+   width: .45rem
```

#### 19. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L105-L107` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L112) · [Before (L105-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L105-L107)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .NewButton {
-   align-items: stretch;
-   box-shadow: none;
+ .SchematicPage .GameCategoryPicker {
```

#### 20. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L109-L110` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L114-L115) · [Before (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L109-L110)

```diff
-   font-size: 1.6rem;
-   justify-content: center
+   flex-direction: row;
+   gap: 1rem
```

#### 21. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L113-L114` → after: `L118-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L118-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L118-L119) · [Before (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L113-L114)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .NewButton .ButtonBody {
-   padding: .4rem
+ .SchematicPage .GameCategoryPicker .GameCategoryGroup .Dropdown-placeholder {
+   width: 10rem
```

#### 22. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L117-L124` → after: `L122-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L122-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L122-L124) · [Before (L117-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L117-L124)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListInner {
-   align-items: stretch;
-   display: flex;
-   font-size: 1.3rem;
-   gap: 1rem;
-   min-width: 0;
-   overflow-x: auto;
-   scrollbar-width: none
+ .SchematicPage .SaveChangesButton {
+   display: inline-block;
+   flex-shrink: 0
```

#### 23. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L127-L137` → after: `L127-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L127-L128) · [Before (L127-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L127-L137)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListInner .EverythingMenuTab {
-   align-items: center;
-   border-bottom: .2rem solid #cfcfcf;
-   cursor: pointer;
-   display: flex;
-   flex-shrink: 0;
-   gap: .4rem;
-   justify-content: center;
-   min-width: 6rem;
-   padding: 0 .5rem;
-   white-space: nowrap
+ .SchematicPage .SaveChangesButton .SaveChangesButtonBodyHidden {
+   visibility: hidden
```

#### 24. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L140-L144` → after: `L131-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L131-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L131-L135) · [Before (L140-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L140-L144)

```diff
- @media(hover:hover) {
-   .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListInner .EverythingMenuTab:hover {
-     background-color: #394980;
-     border-bottom: .2rem solid #b6830e
-   }
+ .SchematicPage .SaveChangesButton .LogoLoader {
+   left: 50%;
+   position: absolute;
+   top: 50%;
+   transform: translate(-50%, -50%)
```

#### 25. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L147-L149` → after: `L138-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L138-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L138-L142) · [Before (L147-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L147-L149)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListInner .EverythingMenuTab.pad-focused {
-   background-color: #394980;
-   border-bottom: .2rem solid #b6830e
+ .BloxdForm .SectionTitle {
+   color: #d2d2d2;
+   font-size: 1rem;
+   padding-bottom: .5rem;
+   text-align: left
```

#### 26. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L152-L156` → after: `L145-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L145-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L145-L153) · [Before (L152-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L152-L156)

```diff
- @media(hover:none) {
-   .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListInner .EverythingMenuTab:active {
-     background-color: #394980;
-     border-bottom: .2rem solid #b6830e
-   }
+ .BloxdForm .SectionBody {
+   --boxEdgeColour: #2e3a66;
+   align-items: center;
+   border-width: 2px;
+   display: flex;
+   flex-wrap: wrap;
+   gap: .5rem;
+   padding: .5rem;
+   position: relative
```

#### 27. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L159-L161` → after: `L156-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L156-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L156-L159) · [Before (L159-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L159-L161)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListInner .EverythingMenuTab .EverythingMenuTabKey {
-   font-size: .7em;
-   margin-bottom: 0
+ .BloxdForm .SectionBody.SectionBodyHasWarning {
+   --boxEdgeColour: #ffb914;
+   border-bottom-left-radius: 0;
+   border-bottom-right-radius: 0
```

#### 28. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L164-L167` → after: `L162-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L162-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L162-L176) · [Before (L164-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L164-L167)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListInner .EverythingMenuTab.EverythingMenuTabActive {
-   background-color: #3c4b68;
-   border-bottom: .2rem solid #ffb914;
-   color: #ffb914
+ .BloxdForm .SectionBody .SectionBodyOverlay {
+   align-items: center;
+   background-color: transparent;
+   bottom: 0;
+   display: flex;
+   flex-direction: column;
+   gap: .5rem;
+   justify-content: center;
+   left: 0;
+   pointer-events: none;
+   position: absolute;
+   right: 0;
+   top: 0;
+   transition: background-color .2s;
+   z-index: 2
```

#### 29. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L170-L174` → after: `L179-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L179-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L179-L182) · [Before (L170-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L170-L174)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListInner .EverythingMenuTab[data-pressing] {
-   background-color: #2d384e;
-   border-bottom: .2rem solid #ffb914;
-   color: #ffb914;
-   transition: none
+ .BloxdForm .SectionBody .SectionBodyOverlay.SectionBodyOverlayLoading,
+ .BloxdForm .SectionBody .SectionBodyOverlay.SectionBodyOverlaySuccess {
+   background-color: rgba(0, 0, 0, .75);
+   pointer-events: all
```

#### 30. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L177-L179` → after: `L185-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L185-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L185-L187) · [Before (L177-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L177-L179)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListInner .EverythingMenuTab.EverythingMenuTabCosmeticShop {
-   gap: .4rem;
-   position: relative
+ .BloxdForm .SectionBody .SectionBodyOverlay.SectionBodyOverlaySuccess .svg-inline--fa {
+   color: #ffb914;
+   font-size: 3rem
```

#### 31. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L182-L184` → after: `L190-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L190-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L190-L192) · [Before (L182-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L182-L184)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListInner .EverythingMenuTab.EverythingMenuTabCosmeticShop .EverythingMenuTabCosmeticShopText {
-   -webkit-text-fill-color: transparent;
-   font-weight: 800
+ .BloxdForm .SectionBody .SectionBodyOverlay.SectionBodyOverlayError {
+   background-color: rgba(0, 0, 0, .75);
+   pointer-events: all
```

#### 32. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L187-L206` → after: `L195-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L195-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L195-L197) · [Before (L187-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L187-L206)

```diff
- @supports(-webkit-mask-clip:text) {
-   .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListInner .EverythingMenuTab.EverythingMenuTabCosmeticShop .EverythingMenuTabCosmeticShopText {
-     -webkit-mask-clip: text;
-     -webkit-mask-image: linear-gradient(#000, #000);
-     min-width: min-content;
-     overflow: hidden;
-     position: relative
-   }
- 
-   .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListInner .EverythingMenuTab.EverythingMenuTabCosmeticShop .EverythingMenuTabCosmeticShopText:before {
-     animation: rainbowShimmer 6s linear infinite;
-     background: linear-gradient(90deg, #ff6b9d, #ffa64d, gold, #7dd87d, #6bb5ff, #c084fc, #ff6b9d) 0 0/22.22222% 100%;
-     bottom: 0;
-     content: "";
-     left: -800%;
-     pointer-events: none;
- ... (4 more removed lines; see GitHub link above)
+ .BloxdForm .SectionBody .SectionBodyOverlay.SectionBodyOverlayError .svg-inline--fa {
+   color: #f39898;
+   font-size: 3rem
```

#### 33. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L209-L215` → after: `L200-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L200-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L200-L207) · [Before (L209-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L209-L215)

```diff
- @supports not (-webkit-mask-clip:text) {
-   .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListInner .EverythingMenuTab.EverythingMenuTabCosmeticShop .EverythingMenuTabCosmeticShopText {
-     animation: rainbowShimmerPosition 1.5s linear infinite;
-     background: linear-gradient(90deg, #ff6b9d, #ffa64d, gold, #7dd87d, #6bb5ff, #c084fc, #ff6b9d) 0 0/200% 100%;
-     background-clip: text;
-     -webkit-background-clip: text
-   }
+ .BloxdForm .SectionBodyWarning {
+   background-color: #ffb914;
+   border-bottom-left-radius: 0;
+   border-bottom-right-radius: 0;
+   color: #000;
+   font-size: 1rem;
+   padding: .5rem 0 .5rem .5rem;
+   text-shadow: none
```

#### 34. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L218-L222` → after: `L210-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L210-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L210-L214) · [Before (L218-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L218-L222)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListInner .EverythingMenuTab.EverythingMenuTabCosmeticShop .EverythingMenuTabStoreDot {
-   background-color: #e34f4f;
-   flex-shrink: 0;
-   height: .7rem;
-   width: .7rem
+ .LabeledInput {
+   align-items: stretch;
+   display: flex;
+   min-height: 3rem;
+   transition: filter .2s
```

#### 35. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L225-L226` → after: `L217-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L217-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L217-L219) · [Before (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L225-L226)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListInner .EverythingMenuTab.EverythingMenuTabCosmeticShop .NewBadge {
-   flex-shrink: 0
+ .LabeledInput.DisabledLabelInput {
+   filter: brightness(.6);
+   pointer-events: none
```

#### 36. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L229-L258` → after: `L222-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L222-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L222-L224) · [Before (L229-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L229-L258)

```diff
- @media(max-width:600px), (orientation:portrait)and (max-width:1200px) {
-   .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList {
-     column-gap: .4rem;
-     flex-wrap: wrap;
-     height: auto;
-     row-gap: 0
-   }
- 
-   .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListButtonContainer {
-     gap: .4rem;
-     height: max(4rem, 48px)
-   }
- 
-   .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListButtonContainer .EverythingMenuBackButton {
-     min-width: 9rem;
-     width: min-content
- ... (14 more removed lines; see GitHub link above)
+ .LabeledInput.DisabledLabelInput .rc-checkbox-disabled {
+   filter: none
+ }
```

#### 37. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L260-L266` → after: `L226-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L226-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L226-L229) · [Before (L260-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L260-L266)

```diff
-   .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListInner {
-     flex: 1 0 100%;
-     gap: .3rem;
-     height: 4rem;
-     min-width: 0;
-     order: 1
-   }
+ .LabeledInput .LabeledInputTooltip {
+   font-size: 1.2rem;
+   max-width: 25rem
+ }
```

#### 38. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L268-L275` → after: `L231-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L231-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L231-L241) · [Before (L268-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L268-L275)

```diff
-   .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListInner .EverythingMenuTab {
-     flex: 1 1 auto;
-     font-size: 1.2rem;
-     min-width: 0;
-     overflow: hidden;
-     padding: 0 .2rem;
-     white-space: nowrap
-   }
+ .LabeledInput .Label {
+   align-items: center;
+   border-bottom-right-radius: 0;
+   border-right: none;
+   border-top-right-radius: 0;
+   color: #d2d2d2;
+   display: flex;
+   font-size: 1.2rem;
+   gap: .4rem;
+   justify-content: center;
+   padding: .2rem .5rem
```

#### 39. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L278` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L244) · [Before (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L278)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuCloseButtonClickZone {
+ .LabeledInput .Label.ClickableLabel {
```

#### 40. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L280-L287` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L246) · [Before (L280-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L280-L287)

```diff
-   display: flex;
-   height: 4rem;
-   padding: max(1rem, 14px) max(1rem, 14px) 0 0;
-   position: absolute;
-   right: var(--notchRight);
-   top: var(--notchTop);
-   width: 7rem;
-   z-index: 3
+   position: relative
```

#### 41. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L291` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L250) · [Before (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L291)

```diff
-   .EverythingMenuContainer .EverythingMenu .EverythingMenuCloseButtonClickZone:before {
+   .LabeledInput .Label.ClickableLabel:before {
```

#### 42. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L298-L304` → after: `L257-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L257-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L257-L261) · [Before (L298-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L298-L304)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuCloseButtonClickZone .EverythingMenuCloseButton {
-   display: flex;
-   flex-grow: 1;
-   font-size: 2.4rem
- }
- 
- .EverythingMenuContainer .EverythingMenu .EverythingMenuCloseButtonClickZone .EverythingMenuCloseButton .NewButton {
+ .LabeledInput .TextInput,
+ .LabeledInput input[type=number] {
+   background-color: #2e3a66;
+   border-bottom-left-radius: 0;
+   border-top-left-radius: 0;
```

#### 43. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L306` → after: `L263-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L263-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L263-L265) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L306)

```diff
-   flex-grow: 1
+   font-size: 1.2rem;
+   padding: .5rem;
+   text-align: left
```

#### 44. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L309-L312` → after: `L268-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L268-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L268-L269) · [Before (L309-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L309-L312)

```diff
- @media(hover:hover) {
-   .EverythingMenuContainer .EverythingMenu .EverythingMenuCloseButtonClickZone .EverythingMenuCloseButton .NewButton:hover {
-     transform: none
-   }
+ .LabeledInput input[type=number] {
+   width: 7rem
```

#### 45. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L315-L316` → after: `L272-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L272-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L272-L282) · [Before (L315-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L315-L316)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuCloseButtonClickZone .EverythingMenuCloseButton .NewButton.pad-focused {
-   transform: none
+ .LabeledInput .BloxdDropdownControl {
+   align-items: center;
+   background-color: #2e3a66;
+   border-bottom-left-radius: 0;
+   border-top-left-radius: 0;
+   box-shadow: none;
+   display: flex;
+   font-size: 1.2rem;
+   height: 100%;
+   padding: 0 2rem 0 .5rem;
+   text-align: left
```

#### 46. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L319-L322` → after: `L285-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L285-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L285-L287) · [Before (L319-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L319-L322)

```diff
- @media(hover:none) {
-   .EverythingMenuContainer .EverythingMenu .EverythingMenuCloseButtonClickZone .EverythingMenuCloseButton .NewButton:active {
-     transform: none
-   }
+ .LabeledInput .Dropdown-option {
+   font-size: 1.2rem;
+   text-align: left
```

#### 47. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L325` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L290) · [Before (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L325)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuCloseButtonClickZone .EverythingMenuCloseButton .NewButton .ButtonBody {
+ .LabeledInput .OtherInput {
```

#### 48. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L327` → after: `L292-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L292-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L292-L294) · [Before (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L327)

```diff
-   align-self: stretch;
+   border-bottom-left-radius: 0;
+   border-top-left-radius: 0;
+   cursor: pointer;
```

#### 49. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L331` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L297) · [Before (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L331)

```diff
-   padding: 0
+   padding: 0 1rem
```

#### 50. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L334-L337` → after: `L300-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L300-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L300-L303) · [Before (L334-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L334-L337)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuCloseButtonClickZone .EverythingMenuCloseButton .NewButton .ButtonBody .ExitButtonInner {
-   display: flex;
-   line-height: 1;
-   padding: 0
+ .SwitchContainer {
+   align-items: center;
+   cursor: pointer;
+   display: inline-flex
```

#### 51. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L340-L344` → after: `L306-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L306-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L306-L308) · [Before (L340-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L340-L344)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuCloseButtonClickZone.EverythingMenuCloseButtonInSlot {
-   padding: 0;
-   position: relative;
-   right: 0;
-   top: 0
+ .SwitchContainer.SwitchContainerDisabled {
+   cursor: default;
+   pointer-events: none
```

#### 52. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L347-L352` → after: `L311-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L311-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L311-L316) · [Before (L347-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L347-L352)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuCloseButtonClickZone {
-   height: 100%;
-   padding-top: 0;
-   position: relative;
-   right: 0;
-   top: 0
+ .PluginsGrid {
+   grid-gap: .5rem;
+   align-items: stretch;
+   display: grid;
+   gap: .5rem;
+   grid-template-columns: repeat(2, 1fr)
```

#### 53. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L355-L357` → after: `L319-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L319-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L319-L332) · [Before (L355-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L355-L357)

```diff
- @media(pointer:coarse) {
-   .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuCloseButtonClickZone {
-     padding-right: max(max(1rem, 14px), 40px - var(--notchRight))
+ .PluginCard {
+   --boxBackground: rgba(46, 58, 102, .5);
+   align-items: center;
+   cursor: pointer;
+   display: flex;
+   gap: .75rem;
+   min-width: 0;
+   padding: .6rem .75rem;
+   transition: scale .15s, background-color .15s, border-color .15s
+ }
+ 
+ @media(hover:hover) {
+   .PluginCard:hover {
+     scale: 1.03
```

#### 54. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L361-L364` → after: `L336-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L336-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L336-L342) · [Before (L361-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L361-L364)

```diff
- @media(max-width:600px) {
-   .EverythingMenuContainer .EverythingMenu .EverythingMenuCloseButtonClickZone {
-     height: max(4rem, 48px);
-     width: 5.5rem
+ .PluginCard.pad-focused {
+   scale: 1.03
+ }
+ 
+ @media(hover:none) {
+   .PluginCard:active {
+     scale: 1.03
```

#### 55. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L368-L377` → after: `L346-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L346-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L346-L348) · [Before (L368-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L368-L377)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuBody {
-   align-items: center;
-   background-color: rgba(43, 50, 73, var(--everythingMenuBodyBackgroundOpacity));
-   box-sizing: border-box;
-   display: flex;
-   flex-direction: column;
-   flex-grow: 1;
-   justify-content: center;
-   padding-right: var(--notchRight);
-   width: 100vw
+ .PluginCard.PluginCardDisabledForm {
+   filter: brightness(.6);
+   pointer-events: none
```

#### 56. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L380` → after: `L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L351) · [Before (L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L380)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuBannerDiv {
+ .PluginCard .PluginCardIcon {
```

#### 57. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L386` → after: `L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L355) · [Before (L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L386)

```diff
-   height: min(15vh, 250px);
+   height: 4rem;
```

#### 58. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L388-L398` → after: `L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L357) · [Before (L388-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L388-L398)

```diff
-   pointer-events: none;
-   width: 100%
- }
- 
- .EverythingMenuContainer .EverythingMenu .EverythingMenuBannerDiv.EverythingMenuBannerDivShop {
-   background-color: rgba(43, 50, 73, var(--everythingMenuBodyBackgroundOpacity));
-   justify-content: flex-end
- }
- 
- .EverythingMenuContainer .EverythingMenu .EverythingMenuBannerDiv.EverythingMenuBannerDivShop .AdBannerContainer {
-   margin-right: max(0px, min(max(.5rem, var(--notchRight)), 100% - var(--ad-slot-width, 100%)*var(--ad-banner-scale, 1)))
+   width: 4rem
```

#### 59. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L401-L402` → after: `L360-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L360-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L360-L368) · [Before (L401-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L401-L402)

```diff
- .EverythingMenuContainer .EverythingMenu:has(.ShopBodyBedwars) .EverythingMenuBannerDivShop {
-   pointer-events: auto
+ .PluginCard .PluginCardIcon img {
+   -ms-interpolation-mode: nearest-neighbor;
+   height: 100%;
+   image-rendering: optimizeSpeed;
+   image-rendering: -o-crisp-edges;
+   image-rendering: pixelated;
+   image-rendering: optimize-contrast;
+   object-fit: contain;
+   width: 100%
```

#### 60. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L405-L480` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L371) · [Before (L405-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L405-L480)

```diff
- .Menu .MenuSideBar.MenuSidebarScrollColumn {
-   overflow: hidden;
-   padding-bottom: 0;
-   padding-top: 0;
-   position: relative
- }
- 
- .Menu .MenuSideBar.MenuSidebarScrollColumn .MenuSidebarScroll {
-   flex: 1 1;
-   gap: 0;
-   min-height: 0;
-   overflow-y: auto;
-   scroll-padding-block: 2rem
- }
- 
- .Menu .MenuSideBar.MenuSidebarScrollColumn .MenuSidebarScroll:after,
- ... (60 more removed lines; see GitHub link above)
+ .PluginCard .PluginCardBody {
```

#### 61. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L483-L499` → after: `L375-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L375-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L375-L377) · [Before (L483-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L483-L499)

```diff
-   gap: .75rem
- }
- 
- .DeveloperToolsCategory .SettingBox .SliderDiv {
-   width: 100%
- }
- 
- .DeveloperToolsCategory .WarningBorder {
-   border: 1px solid #ffb914
- }
- 
- .DeveloperToolsCategory .DeveloperToolsCategoryScreenshotSettings {
-   align-items: center;
-   display: flex;
-   flex-direction: row;
-   flex-wrap: wrap;
- ... (1 more removed lines; see GitHub link above)
+   gap: .15rem;
+   min-width: 0;
+   text-align: left
```

#### 62. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L502` → after: `L380-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L380-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L380-L381) · [Before (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L502)

```diff
- .DeveloperToolsCategory .DeveloperToolsCategoryScreenshotSettings .SettingLabel {
+ .PluginCard .PluginCardTitle {
+   color: #f6f6f6;
```

#### 63. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L543-L603` → after: `L384-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L384-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L384-L386) · [Before (L543-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L543-L603)

```diff
-   justify-content: center;
-   padding: .5rem;
-   text-align: center
- }
- 
- .AccountSettings .AccountSettingsLabel {
-   font-size: 1.25rem;
-   font-weight: 600;
-   margin-bottom: 1rem
- }
- 
- .AccountSettings .SetAccountNameDiv .AccountSettingsNameLabel {
-   align-items: center;
-   display: flex;
-   gap: 1rem;
-   justify-content: space-between
- ... (45 more removed lines; see GitHub link above)
+   overflow-x: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 64. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L606-L608` → after: `L389-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L389-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L389-L399) · [Before (L606-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L606-L608)

```diff
- .AccountSettings .SetAccountNameDiv .EnterAccNameDivWrapper input {
-   border-bottom-right-radius: 0;
-   border-top-right-radius: 0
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
```

#### 65. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L611-L615` → after: `L402-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L402-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L402-L403) · [Before (L611-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L611-L615)

```diff
- .AccountSettings .SetAccountNameDiv .EnterAccNameDivWrapper .ChooseRandomNameButton {
-   align-items: center;
-   border-bottom-left-radius: 0;
-   border-top-left-radius: 0;
-   display: flex;
+ .PluginCard .PluginCardToggleLabel {
+   color: #d2d2d2;
```

#### 66. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L707-L757` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L406) · [Before (L707-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L707-L757)

```diff
-   gap: .75rem
- }
- 
- .AccountSettings .AccountSettingsPaymentHistory .PaymentHistoryEntry .PaymentEntryIcon {
-   width: 2rem
- }
- 
- .AccountSettings .AccountSettingsPaymentHistory .PaymentHistoryEntry .CosmeticPackGrantedIcon {
-   height: 2rem;
-   width: 2rem
- }
- 
- .AccountSettings .AccountSettingsPaymentHistory .PaymentHistoryEntryDate {
-   color: #cfcfcf;
-   font-size: .85rem
- }
- ... (35 more removed lines; see GitHub link above)
+   font-weight: 700
```

#### 67. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L760-L765` → after: `L409-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L409-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L409-L411) · [Before (L760-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L760-L765)

```diff
- .AccountSettings .AccountSettingsSuperRank .AccountSettingsSuperRankProlongContainer .AccountSettingsSuperRankProlong .ButtonBody {
-   align-items: center;
-   display: flex;
-   justify-content: center;
-   text-align: center;
-   white-space: normal
+ .PluginCard.PluginCardEnabled {
+   --boxBackground: rgba(255, 185, 20, .2);
+   --boxEdgeColour: #ffb914
```

#### 68. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L768-L772` → after: `L414-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L414-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L414-L415) · [Before (L768-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L768-L772)

```diff
- .AccountSettings .AccountSettingsSuperRank .AccountSettingsSuperRankSubscribe .StoreSubscribe {
-   align-items: stretch;
-   display: flex;
-   flex-direction: column;
-   gap: .5rem
+ .PluginCard.PluginCardEnabled .PluginCardToggleLabel {
+   color: #ffb914
```

#### 69. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L775-L777` → after: `L418-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L418-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L418-L425) · [Before (L775-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L775-L777)

```diff
- .AccountSettings .AccountSettingsSuperRank .AccountSettingsSuperRankSubscribe .StoreCta .NewButton {
-   font-size: 1.5rem;
-   font-weight: 800;
+ .SchematicPage .ManageWarningBanner {
+   background-color: rgba(255, 185, 20, .15);
+   border: 1px solid #ffb914;
+   box-sizing: border-box;
+   color: #ffce5b;
+   font-size: .95rem;
+   font-weight: 600;
+   padding: .6rem .9rem;
```

#### 70. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L781-L1165` → after: `L429-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L429-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L429-L431) · [Before (L781-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L781-L1165)

```diff
- @media(pointer:coarse) {
-   .AccountSettings .AccountSettingsSuperRank .AccountSettingsSuperRankSubscribe .StoreCta .NewButton {
-     box-sizing: border-box;
-     min-height: 44px
-   }
- }
- 
- .AccountSettings .AccountSettingsSuperRank .AccountSettingsSuperRankSubscribe .StoreSubscribeCta {
-   margin-top: max(.6rem, 12px);
-   position: relative
- }
- 
- .AccountSettings .AccountSettingsSuperRank .AccountSettingsSuperRankSubscribe .StoreSubscribeSave {
-   background-color: #1dd06d;
-   color: #1a1f2e;
-   font-size: .8rem;
- ... (369 more removed lines; see GitHub link above)
+ .SchematicPage .ManageSettingsGrid {
+   grid-gap: 1rem;
+   align-items: start;
```

#### 71. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L1167-L1172` → after: `L433-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L433-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L433-L435) · [Before (L1167-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L1167-L1172)

```diff
-   display: flex;
-   flex-direction: column;
-   flex-grow: 1;
-   gap: .5rem;
-   max-width: 60rem;
-   padding: 2rem;
+   display: grid;
+   gap: 1rem;
+   grid-template-columns: repeat(2, 1fr);
```

#### 72. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L1176-L9206` → after: `L439-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L439-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L439-L442) · [Before (L1176-L9206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L1176-L9206)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBox {
-   background-color: #303a59;
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   opacity: 1;
-   padding: 1rem
- }
- 
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBox.SettingBoxWarning {
-   border: 1px solid #ffb914
- }
- 
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBox.SettingBoxFeatured {
-   border-color: #ffb914
- }
- 
- ... (8015 more removed lines; see GitHub link above)
+ @media(max-width:60rem) {
+   .SchematicPage .ManageSettingsGrid {
+     grid-template-columns: 1fr
+   }
```

#### 73. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9209-L9211` → after: `L445-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L445-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L445-L448) · [Before (L9209-L9211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9209-L9211)

```diff
- .SeasonPassTrack.SeasonPassTrackHyperLocked .SeasonPassTrackColumn.SeasonPassTrackColumnFinal:before,
- .SeasonPassTrack.SeasonPassTrackHyperLocked .SeasonPassTrackScroller {
-   background: repeating-linear-gradient(-45deg, rgba(26, 31, 46, .35) 0 1.1rem, transparent 1.1rem 2.2rem) top/100% 50% no-repeat, linear-gradient(var(--seasonPassHyperRail) 50%, var(--seasonPassFreeRail) 50%)
+ .SchematicPage .ManageCard {
+   box-sizing: border-box;
+   overflow: hidden;
+   width: 100%
```

#### 74. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9214-L9215` → after: `L451-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L451-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L451-L452) · [Before (L9214-L9215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9214-L9215)

```diff
- .SeasonPassTrack.SeasonPassTrackHyperLocked .SeasonPassTrackLabelHyper {
-   background: radial-gradient(ellipse at center, #2671d7, transparent), var(--seasonPassHyperRail)
+ .SchematicPage .ManageCard:has(.GameCategoryPicker) {
+   overflow: visible
```

#### 75. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9218-L9219` → after: `L455-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L455-L456) · [Before (L9218-L9219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9218-L9219)

```diff
- .SeasonPassTrack.SeasonPassTrackHyperLocked .SeasonPassTrackLabelHyper:before {
-   background: repeating-conic-gradient(rgba(133, 186, 255, .12) 0 7deg, transparent 7deg 18deg)
+ .SchematicPage .ManageCard.ManageCardDisabled .ManageCardBody {
+   filter: brightness(.6)
```

#### 76. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9222-L9224` → after: `L459-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L459-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L459-L464) · [Before (L9222-L9224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9222-L9224)

```diff
- .SeasonPassTrack.SeasonPassTrackHyperLocked .SeasonPassTrackLabelHyper .SeasonPassTicketBody,
- .SeasonPassTrack.SeasonPassTrackHyperLocked .SeasonPassTrackLabelHyper .SeasonPassTicketStub {
-   filter: saturate(.55) brightness(.8)
+ .SchematicPage .ManageCardHead {
+   align-items: center;
+   border-bottom: 1px solid #1d2540;
+   display: flex;
+   gap: .65rem;
+   padding: .85rem 1rem .7rem
```

#### 77. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9227` → after: `L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L467) · [Before (L9227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9227)

```diff
- .SeasonPassTrack.SeasonPassTrackHyperLocked .SeasonPassTicketLock {
+ .SchematicPage .ManageCardIcon {
```

#### 78. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9229-L9232` → after: `L469-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L469-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L469-L470) · [Before (L9229-L9232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9229-L9232)

```diff
-   background-color: #ffb914;
-   border: 1px solid #0f0f0f;
-   box-shadow: inset 0 -.25em 0 #b6830e;
-   color: #1a1f2e;
+   background-color: #3c4b68;
+   color: #ffb914;
```

#### 79. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9234-L9241` → after: `L472-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L472-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L472-L474) · [Before (L9234-L9241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9234-L9241)

```diff
-   font-size: 1em;
-   height: 2.3em;
-   justify-content: center;
-   position: absolute;
-   right: -.7em;
-   rotate: calc(var(--ticketTilt)*-1);
-   top: -.7em;
-   width: 2.3em
+   flex-shrink: 0;
+   font-size: 1.6rem;
+   justify-content: center
```

#### 80. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9244-L9249` → after: `L477-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L477-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L477-L481) · [Before (L9244-L9249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9244-L9249)

```diff
- @media(max-width:700px)and (orientation:portrait) {
- 
-   .SeasonPassTrack.SeasonPassTrackHyperLocked .SeasonPassTrackColumn.SeasonPassTrackColumnFinal:before,
-   .SeasonPassTrack.SeasonPassTrackHyperLocked .SeasonPassTrackScroller {
-     background: repeating-linear-gradient(-45deg, rgba(26, 31, 46, .35) 0 1.1rem, transparent 1.1rem 2.2rem) 100%/50% 100% no-repeat, linear-gradient(to right, var(--seasonPassFreeRail) 50%, var(--seasonPassHyperRail) 50%)
-   }
+ .SchematicPage .ManageCardTitle {
+   color: #f6f6f6;
+   font-size: 1.1rem;
+   font-weight: 800;
+   margin: 0
```

#### 81. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9252-L9255` → after: `L484-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L484-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L484-L485) · [Before (L9252-L9255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9252-L9255)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview {
-   --previewStageWidth: min(80vw, 22rem);
-   --previewStageHeight: min(50vh, 24rem);
-   align-items: center;
+ .SchematicPage .ManageCardBody {
+   background-color: #3c4b68;
```

#### 82. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9258-L9259` → after: `L488-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L488-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L488-L490) · [Before (L9258-L9259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9258-L9259)

```diff
-   gap: .75rem;
-   max-width: min(90vw, 36rem)
+   gap: 1rem;
+   padding: 1rem;
+   position: relative
```

#### 83. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9262-L9268` → after: `L493-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L493-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L493-L496) · [Before (L9262-L9268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9262-L9268)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewHeader {
-   align-items: stretch;
-   align-self: stretch;
-   display: flex;
-   flex-wrap: wrap;
-   gap: .5rem;
-   padding-right: 5.5rem
+ .SchematicPage .ManageCardDisabledOverlay {
+   cursor: not-allowed;
+   inset: 0;
+   position: absolute
```

#### 84. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9271-L9277` → after: `L499-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L499-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L499-L500) · [Before (L9271-L9277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9271-L9277)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewHeader>span {
-   align-items: center;
-   border: 1px solid #0f0f0f;
-   display: flex;
-   font-size: .9rem;
-   gap: .4rem;
-   padding: .3rem .7rem
+ .SchematicPage .ManageStackedField+.ManageStackedField {
+   padding-top: 0
```

#### 85. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9280-L9285` → after: `L503-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L503-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L503-L507) · [Before (L9280-L9285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9280-L9285)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewHeader .SeasonPassRewardPreviewTier {
-   background-color: #ffb914;
-   box-shadow: inset 0 -.2rem 0 #b6830e;
-   color: #1a1f2e;
-   color: #fff;
-   font-weight: 900
+ .SchematicPage .ManageStackedFieldCaption {
+   color: #adadad;
+   font-size: .78rem;
+   line-height: 1.3;
+   margin-top: .35rem
```

#### 86. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9288-L9289` → after: `L510-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L510-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L510-L511) · [Before (L9288-L9289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9288-L9289)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewHeader .SeasonPassRewardPreviewTrack {
-   background-color: #3c4b68
+ .SchematicPage .ManageStackedFieldLabel {
+   margin-bottom: .35rem
```

#### 87. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9292-L9293` → after: `L514-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L514-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L514-L520) · [Before (L9292-L9293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9292-L9293)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewHeader .SeasonPassRewardPreviewTrack .HyperRankLogo {
-   height: 1.1rem
+ .SchematicPage .ManageCard .BloxdForm .SectionTitle,
+ .SchematicPage .ManageStackedFieldLabel {
+   color: #adadad;
+   font-size: .78rem;
+   font-weight: 800;
+   letter-spacing: .03em;
+   text-transform: uppercase
```

#### 88. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9296-L9301` → after: `L523-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L523-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L523-L524) · [Before (L9296-L9301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9296-L9301)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewHeader .SeasonPassRewardPreviewFinalTag {
-   background-color: #3c4b68;
-   border-color: #ffb914;
-   color: #fcd373;
-   letter-spacing: .06em;
-   text-transform: uppercase
+ .SchematicPage .ManageCard .BloxdForm .SectionTitle {
+   padding-bottom: .4rem
```

#### 89. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9304-L9305` → after: `L527-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L527-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L527-L531) · [Before (L9304-L9305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9304-L9305)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview .PromptGenericPopupTitle {
-   align-self: stretch
+ .SchematicPage .ManageCard .BloxdForm .SectionBody {
+   background: none;
+   border: none;
+   box-shadow: none;
+   padding: 0
```

#### 90. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9308` → after: `L534-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L534-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L534-L535) · [Before (L9308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9308)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewStage {
+ .SchematicPage .ManageField {
+   grid-gap: .4rem 1rem;
```

#### 91. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9310-L9320` → after: `L537-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L537-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L537-L541) · [Before (L9310-L9320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9310-L9320)

```diff
-   background: radial-gradient(circle closest-side, #394980, #2b3249);
-   border: 1px solid #0f0f0f;
-   box-shadow: inset 0 .3rem 0 hsla(0, 0%, 95%, .1), inset 0 -.35rem 0 rgba(26, 31, 46, .6), .2rem .25rem 0 rgba(0, 0, 0, .32);
-   box-sizing: border-box;
-   display: flex;
-   height: var(--previewStageHeight);
-   isolation: isolate;
-   justify-content: center;
-   overflow: hidden;
-   position: relative;
-   width: var(--previewStageWidth)
+   border-bottom: 1px solid rgba(57, 73, 128, .4);
+   display: grid;
+   gap: .4rem 1rem;
+   grid-template-columns: 1fr auto;
+   transition: filter .15s
```

#### 92. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9323-L9335` → after: `L544-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L544-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L544-L545) · [Before (L9323-L9335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9323-L9335)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewStage:before {
-   aspect-ratio: 1;
-   background: repeating-conic-gradient(hsla(42, 96%, 72%, .18) 0 9deg, transparent 9deg 22deg);
-   content: "";
-   left: 50%;
-   -webkit-mask: radial-gradient(circle closest-side, #000 20%, transparent);
-   mask: radial-gradient(circle closest-side, #000 20%, transparent);
-   pointer-events: none;
-   position: absolute;
-   top: 50%;
-   transform: translate(-50%, -50%);
-   width: 150%;
-   z-index: -1
+ .SchematicPage .ManageField:last-child {
+   border-bottom: none
```

#### 93. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9338-L9340` → after: `L548-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L548-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L548-L550) · [Before (L9338-L9340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9338-L9340)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview.SeasonPassRewardPreview-hyper .SeasonPassRewardPreviewStage {
-   background: linear-gradient(165deg, #545efa, #222a9f 55%, #1a1f2e);
-   border: 2px solid #b6830e
+ .SchematicPage .ManageField.ManageFieldDisabled {
+   filter: brightness(.6);
+   pointer-events: none
```

#### 94. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9343-L9345` → after: `L553-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L553-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L553-L554) · [Before (L9343-L9345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9343-L9345)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview.SeasonPassRewardPreviewFinal .SeasonPassRewardPreviewStage {
-   border: 2px solid #fcd373;
-   box-shadow: 0 0 0 3px #ffb914, 0 0 0 5px #0f0f0f, inset 0 .3rem 0 hsla(0, 0%, 95%, .1), .2rem .25rem 0 rgba(0, 0, 0, .32)
+ .SchematicPage .ManageFieldText {
+   min-width: 0
```

#### 95. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9348-L9349` → after: `L557-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L557-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L557-L560) · [Before (L9348-L9349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9348-L9349)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview.SeasonPassRewardPreviewFinal .SeasonPassRewardPreviewStage:before {
-   background: repeating-conic-gradient(hsla(42, 96%, 72%, .3) 0 9deg, transparent 9deg 22deg)
+ .SchematicPage .ManageFieldLabel {
+   color: #f6f6f6;
+   font-size: .95rem;
+   font-weight: 600
```

#### 96. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9352-L9353` → after: `L563-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L563-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L563-L567) · [Before (L9352-L9353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9352-L9353)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewStage.SeasonPassRewardPreviewStageGameArt {
-   background: linear-gradient(rgba(26, 31, 46, .6), rgba(26, 31, 46, .6)), var(--previewGameArt) center/cover
+ .SchematicPage .ManageFieldCaption {
+   color: #adadad;
+   font-size: .78rem;
+   line-height: 1.3;
+   margin-top: .15rem
```

#### 97. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9356-L9358` → after: `L570-L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L570-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L570-L574) · [Before (L9356-L9358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9356-L9358)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewCharacter {
-   height: 100%;
-   width: 100%
+ .SchematicPage .ManageFieldControl {
+   align-items: center;
+   display: flex;
+   flex-shrink: 0;
+   justify-self: end
```

#### 98. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9361-L9365` → after: `L577-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L577-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L577-L578) · [Before (L9361-L9365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9361-L9365)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewCharacter .CharCustomisationPreview,
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewCharacter .CharCustomisationPreviewCanvas {
-   height: 100%;
-   outline: none;
-   width: 100%
+ .SchematicPage .ManageDropdown.Dropdown-root {
+   min-width: 11rem
```

#### 99. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9368` → after: `L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L581) · [Before (L9368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9368)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewIcon {
+ .SchematicPage .ManageNumberField {
```

#### 100. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9371-L9373` → after: `L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L584) · [Before (L9371-L9373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9371-L9373)

```diff
-   height: 60%;
-   justify-content: center;
-   width: 60%
+   gap: .4rem
```

#### 101. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9376-L9382` → after: `L587-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L587-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L587-L598) · [Before (L9376-L9382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9376-L9382)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewIcon .SeasonPassRewardIcon {
-   align-items: center;
-   display: flex;
-   font-size: 7rem;
-   height: 100%;
-   justify-content: center;
-   width: 100%
+ .SchematicPage .ManageNumberField input[type=number] {
+   font-feature-settings: "tnum";
+   background-color: #2e3a66;
+   border: 1px solid #3c4b68;
+   border-radius: 0;
+   box-sizing: border-box;
+   color: #f6f6f6;
+   font-size: 1rem;
+   font-variant-numeric: tabular-nums;
+   padding: .4rem .5rem;
+   text-align: right;
+   width: 6rem
```

#### 102. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9385-L9388` → after: `L601-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L601-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L601-L603) · [Before (L9385-L9388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9385-L9388)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewIcon .SeasonPassRewardIcon .SeasonPassRewardIconPreview {
-   height: 100%;
-   object-fit: contain;
-   width: 100%
+ .SchematicPage .ManageNumberField input[type=number]:focus {
+   border-color: #ffb914;
+   outline: none
```

#### 103. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9391-L9393` → after: `L606-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L606-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L606-L609) · [Before (L9391-L9393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9391-L9393)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewProfileEffect {
-   height: 8rem;
-   width: 100%
+ .SchematicPage .ManageFieldUnit {
+   color: #adadad;
+   font-size: .78rem;
+   white-space: nowrap
```

#### 104. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9396-L9398` → after: `L612-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L612-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L612-L618) · [Before (L9396-L9398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9396-L9398)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewProfileEffect .CharCustomPart {
-   height: 100%;
-   width: 100%
+ .PolicyList {
+   display: flex;
+   flex-direction: column;
+   gap: 1rem;
+   list-style: none;
+   margin: 0;
+   padding-left: .5rem
```

#### 105. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9401-L9403` → after: `L621-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L621-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L621-L627) · [Before (L9401-L9403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9401-L9403)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewProfileEffect .ProfilePreview {
-   align-items: center;
-   font-size: 1.6rem
+ .PolicyList .PolicyListItem {
+   align-items: flex-start;
+   display: flex;
+   font-size: 1.1rem;
+   gap: .6rem;
+   line-height: 1.4;
+   text-align: left
```

#### 106. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9406-L9407` → after: `L630-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L630-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L630-L633) · [Before (L9406-L9407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9406-L9407)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewProfileEffect .ProfilePreview .ProfilePreviewLeft {
-   transform: none
+ .PolicyList .PolicyListItem .svg-inline--fa {
+   flex-shrink: 0;
+   font-size: 1.1rem;
+   margin-top: .15rem
```

#### 107. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9410-L9416` → after: `L636-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L636-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L636-L637) · [Before (L9410-L9416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9410-L9416)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewDescription {
-   color: #cfcfcf;
-   font-size: .95rem;
-   line-height: 1.4;
-   margin: 0;
-   max-width: var(--previewStageWidth);
-   text-align: center
+ .PolicyList .PolicyListItem.Allowed .svg-inline--fa {
+   color: #1dd06d
```

#### 108. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9419-L9420` → after: `L640-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L640-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L640-L644) · [Before (L9419-L9420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9419-L9420)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonGiftingPrizeTopPlaces {
-   align-items: center;
+ .PolicyList .PolicyListItem.NotAllowed .svg-inline--fa {
+   color: #f39898
+ }
+ 
+ .PromptGenericPopup.PublishingPolicyPopup {
```

#### 109. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9423` → after: `L647-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L647-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L647-L649) · [Before (L9423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9423)

```diff
-   gap: .35rem
+   max-height: calc(100vh - 5rem);
+   max-height: calc(100dvh - 5rem);
+   max-width: min(90vw, 40rem)
```

#### 110. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9426-L9432` → after: `L652-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L652-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L652-L653) · [Before (L9426-L9432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9426-L9432)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewState {
-   align-items: center;
-   color: #cfcfcf;
-   display: flex;
-   font-size: 1rem;
-   gap: .5rem;
-   text-align: center
+ .PromptGenericPopup.PublishingPolicyPopup>* {
+   flex-shrink: 0
```

#### 111. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9435-L9436` → after: `L656-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L656-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L656-L661) · [Before (L9435-L9436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9435-L9436)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewState.SeasonPassRewardPreviewState-claimed {
-   color: #1dd06d
+ .PromptGenericPopup.PublishingPolicyPopup .PublishingPolicyRows {
+   background-color: #3c4b68;
+   flex-shrink: 1;
+   min-height: 0;
+   overflow-y: auto;
+   padding: 1rem 1.2rem
```

#### 112. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9439-L9441` → after: `L664-L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L664-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L664-L666) · [Before (L9439-L9441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9439-L9441)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewState.SeasonPassRewardPreviewState-claimable,
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewState.SeasonPassRewardPreviewState-needsHyper {
-   color: #fcd373
+ .PromptGenericPopup.PublishingPolicyPopup .PublishingPolicyRows.PublishingPolicyRowsMoreBelow {
+   mask-image: linear-gradient(180deg, transparent 0, #000 0, #000 calc(100% - 3rem), transparent);
+   -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 0, #000 calc(100% - 3rem), transparent)
```

#### 113. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9444-L9448` → after: `L669-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L669-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L669-L670) · [Before (L9444-L9448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9444-L9448)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewActions {
-   display: flex;
-   flex-wrap: wrap;
-   gap: .75rem;
-   justify-content: center
+ .PromptGenericPopup.PublishingPolicyPopup .PublishingPolicyAgree {
+   margin: 1rem 0
```

#### 114. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9451-L9452` → after: `L673-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L673-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L673-L676) · [Before (L9451-L9452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9451-L9452)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewActions:empty {
-   display: none
+ .PromptGenericPopup.PublishingPolicyPopup .PublishingPolicyAgree .Label {
+   flex: 1 1;
+   justify-content: flex-start;
+   text-align: left
```

#### 115. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9455-L9456` → after: `L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L679) · [Before (L9455-L9456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9455-L9456)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewActions .SeasonPassRewardPreviewSkipLabel {
-   align-items: center;
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup {
```

#### 116. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9458` → after: `L681-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L681-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L681-L685) · [Before (L9458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9458)

```diff
-   gap: .4rem
+   gap: .5rem;
+   max-height: 75vh;
+   max-width: 55rem;
+   min-width: 40rem;
+   text-align: left
```

#### 117. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9461-L9463` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L688) · [Before (L9461-L9463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9461-L9463)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewError {
-   align-items: center;
-   color: #ff8a80;
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicPopupBody {
```

#### 118. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9465` → after: `L690-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L690-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L690-L692) · [Before (L9465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9465)

```diff
-   gap: .4rem
+   flex-direction: column;
+   gap: .5rem;
+   overflow-y: auto
```

#### 119. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9468-L9472` → after: `L695-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L695-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L695-L700) · [Before (L9468-L9472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9468-L9472)

```diff
- @media(max-height:500px) {
-   .PromptGenericPopup.SeasonPassRewardPreview {
-     --previewStageHeight: 45vh;
-     gap: .4rem
-   }
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicPopupSubtitle {
+   color: #d2d2d2;
+   font-size: 1rem;
+   font-weight: 700;
+   margin: 1rem 0 0
+ }
```

#### 120. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9474-L9476` → after: `L702-L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L702-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L702-L712) · [Before (L9474-L9476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9474-L9476)

```diff
-   .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewIcon .SeasonPassRewardIcon {
-     font-size: 4rem
-   }
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicPopupSubtitle.Hidden {
+   display: none
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicPopupSchematicListContainer {
+   --boxEdgeColour: #2e3a66;
+   border-width: 2px;
+   box-sizing: border-box;
+   overflow-y: auto;
+   padding: .5rem;
+   width: 100%
```

#### 121. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9479` → after: `L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L715) · [Before (L9479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9479)

```diff
- .SeasonPassHyperUpsell {
+ .SchematicImageContainer {
```

#### 122. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9482-L9483` → after: `L718-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L718-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L718-L724) · [Before (L9482-L9483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9482-L9483)

```diff
-   gap: .75rem;
-   min-width: 0
+   font-size: 2rem;
+   height: 100%;
+   justify-content: center;
+   left: 0;
+   top: 0;
+   width: 100%;
+   z-index: 1
```

#### 123. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9486-L9491` → after: `L727-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L727-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L727-L728) · [Before (L9486-L9491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9486-L9491)

```diff
- .SeasonPassHyperUpsell .SeasonPassHyperUpsellText {
-   color: #fcd373;
-   font-size: .85rem;
-   font-weight: 800;
-   max-width: 12rem;
-   text-align: right
+ .SchematicImageContainer .LogoLoaderOuter {
+   border-color: #a4a4a4 #f6f6f6 #f6f6f6
```

#### 124. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9494-L9496` → after: `L731-L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L731-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L731-L739) · [Before (L9494-L9496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9494-L9496)

```diff
- .SeasonPassHyperUpsell .SeasonPassHyperUpsellButtonWrapper {
-   flex-shrink: 0;
-   position: relative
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

#### 125. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9499-L9500` → after: `L742-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L742-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L742-L752) · [Before (L9499-L9500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9499-L9500)

```diff
- .SeasonPassHyperUpsell .SeasonPassHyperUpsellButton {
-   font-size: 1rem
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
```

#### 126. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9503-L9505` → after: `L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L755) · [Before (L9503-L9505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9503-L9505)

```diff
- .SeasonPassHyperUpsell .SeasonPassHyperUpsellButtonTierGift,
- .SeasonPassHyperUpsell .SeasonPassHyperUpsellGift,
- .SeasonPassHyperUpsell .SeasonPassHyperUpsellTierGift {
+ .PublishButtonContainer {
```

#### 127. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9509-L9514` → after: `L758-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L758-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L758-L760) · [Before (L9509-L9514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9509-L9514)

```diff
-   flex-shrink: 0;
-   font-size: max(.85rem, 11px);
-   justify-content: center;
-   padding: .2em .6em;
-   position: relative;
-   white-space: nowrap
+   flex-wrap: wrap;
+   gap: .5rem;
+   justify-content: flex-start
```

#### 128. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9517-L9525` → after: `L763-L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L763-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L763-L764) · [Before (L9517-L9525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9517-L9525)

```diff
- @media(pointer:coarse) {
- 
-   .SeasonPassHyperUpsell .SeasonPassHyperUpsellButtonTierGift:before,
-   .SeasonPassHyperUpsell .SeasonPassHyperUpsellGift:before,
-   .SeasonPassHyperUpsell .SeasonPassHyperUpsellTierGift:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) max(12px/-2, min(0px, (100% - 44px)/2)) min(0px, (100% - 44px)/2);
-     position: absolute
-   }
+ .PublishButtonContainer .ButtonBody {
+   padding: .5rem 1rem
```

#### 129. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9528-L9530` → after: `L767-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L767-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L767-L768) · [Before (L9528-L9530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9528-L9530)

```diff
- .SeasonPassHyperUpsell .SeasonPassHyperUpsellButtonTierGift,
- .SeasonPassHyperUpsell .SeasonPassHyperUpsellTierGift {
-   font-size: max(.75rem, 10px)
+ .PublishButtonContainer .ButtonBody .fa-info-circle {
+   color: #d2d2d2
```

#### 130. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9533-L9534` → after: `L771-L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L771-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L771-L772) · [Before (L9533-L9534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9533-L9534)

```diff
- .SeasonPassHyperUpsell .SeasonPassHyperUpsellGiftTextShort {
-   display: none
+ .PublishButtonContainer .SecondaryButton {
+   font-size: 1rem
```

#### 131. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9537-L9541` → after: `L775-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L775-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L775-L776) · [Before (L9537-L9541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9537-L9541)

```diff
- .SeasonPassHyperUpsell .SeasonPassHyperUpsellGifts {
-   align-items: center;
-   display: flex;
-   flex-shrink: 0;
-   gap: .6rem
+ .PublishButtonContainer .LogoLoader {
+   font-size: 1.8rem
```

#### 132. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9544-L9547` → after: `L779-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L779-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L779-L787) · [Before (L9544-L9547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9544-L9547)

```diff
- @media(pointer:coarse) {
-   .SeasonPassHyperUpsell .SeasonPassHyperUpsellGifts {
-     gap: 12px
-   }
+ .PublishButtonContainer .PublishSuspendedNotice {
+   background-color: rgba(255, 185, 20, .15);
+   border: 1px solid #ffb914;
+   box-sizing: border-box;
+   color: #ffce5b;
+   flex-basis: 100%;
+   font-size: .95rem;
+   font-weight: 600;
+   padding: .6rem .9rem
```

#### 133. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9550-L9554` → after: `L790-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L790-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L790-L793) · [Before (L9550-L9554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9550-L9554)

```diff
- .SeasonPassHyperUpsell .SeasonPassHyperUpsellCount {
-   align-items: center;
-   background-color: #e34f4f;
-   border: 2px solid #0f0f0f;
-   box-sizing: border-box;
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailPolicyError,
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadError {
+   background-color: #e94646;
+   border: 1px solid #e94646;
```

#### 134. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9556-L9567` → after: `L795-L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L795-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L795-L797) · [Before (L9556-L9567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9556-L9567)

```diff
-   display: flex;
-   font-size: .8rem;
-   font-weight: 900;
-   height: 1.5rem;
-   justify-content: center;
-   min-width: 1.5rem;
-   padding: 0 .25rem;
-   pointer-events: none;
-   position: absolute;
-   right: -.6rem;
-   top: -.6rem;
-   z-index: 3
+   font-size: 1rem;
+   padding: .1rem .6rem .4rem;
+   text-shadow: 0 0 0 #000
```

#### 135. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9570-L9574` → after: `L800-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L800-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L800-L801) · [Before (L9570-L9574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9570-L9574)

```diff
- .SeasonPassTrack .SeasonPassTrackRow .SeasonPassTrackUnlockAll {
-   align-items: center;
-   display: flex;
-   flex: none;
-   padding-left: 1rem
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup {
+   width: 56rem
```

#### 136. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9577-L9581` → after: `L804-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L804-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L804-L805) · [Before (L9577-L9581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9577-L9581)

```diff
- .SeasonPassTrack .SeasonPassTrackRow .SeasonPassTrackUnlockAll .SeasonPassTrackUnlockAllLabel {
-   align-items: center;
-   display: flex;
-   gap: .4rem;
-   white-space: nowrap
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .PopupHeader {
+   margin-bottom: .85rem
```

#### 137. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9584-L9588` → after: `L808-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L808-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L808-L828) · [Before (L9584-L9588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9584-L9588)

```diff
- @media(max-width:700px)and (orientation:portrait) {
-   .SeasonPassTrack .SeasonPassTrackRow .SeasonPassTrackUnlockAll {
-     justify-content: center;
-     padding: 1rem 0 0
-   }
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderInner {
+   position: relative
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderInner.ThumbnailUploaderSuccess {
+   overflow: hidden
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderInner .ThumbnailUploadSuccessOverlay {
+   align-items: center;
+   background-color: #2e3a66;
+   display: flex;
+   flex-direction: column;
+   gap: 2rem;
+   height: 100%;
+   justify-content: center;
+ ... (5 more added lines; see GitHub link above)
```

#### 138. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9591-L9594` → after: `L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L831) · [Before (L9591-L9594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9591-L9594)

```diff
- .SeasonPassTierNode {
-   --tier-node-size: 2.75rem;
-   --tier-node-font-size: 1.25rem;
-   --tier-node-fill: #1a1f2e;
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderInner .ThumbnailUploadSuccessOverlay .ThumbnailUploadSuccessIcon {
```

#### 139. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9596-L9599` → after: `L833-L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L833-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L833-L835) · [Before (L9596-L9599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9596-L9599)

```diff
-   background-color: var(--tier-node-fill);
-   border: 2px solid #0f0f0f;
-   box-sizing: border-box;
-   color: #cfcfcf;
+   animation-delay: .2s;
+   background-color: rgba(179, 130, 14, .2);
+   color: #ffb914;
```

#### 140. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9601-L9603` → after: `L837-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L837-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L837-L838) · [Before (L9601-L9603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9601-L9603)

```diff
-   font-size: var(--tier-node-font-size);
-   font-weight: 900;
-   height: var(--tier-node-size);
+   font-size: 8rem;
+   height: 10rem;
```

#### 141. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9606` → after: `L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L841) · [Before (L9606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9606)

```diff
-   width: var(--tier-node-size)
+   width: 10rem
```

#### 142. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9609-L9612` → after: `L844-L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L844-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L844-L845) · [Before (L9609-L9612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9609-L9612)

```diff
- .SeasonPassTierNode.SeasonPassTierNodeSmall {
-   --tier-node-size: 1.6rem;
-   --tier-node-font-size: 0.7rem;
-   --tier-node-fill: #2b3249
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderInner .ThumbnailUploadSuccessOverlay .ThumbnailUploadSuccessIcon .Confetti {
+   font-size: 4rem
```

#### 143. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9615-L9617` → after: `L848-L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L848-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L848-L849) · [Before (L9615-L9617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9615-L9617)

```diff
- .SeasonPassTierNode.SeasonPassTierNodeReached {
-   background-color: #ffb914;
-   color: #1a1f2e
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderInner .ThumbnailUploadSuccessOverlay .ThumbnailUploadSuccessIcon .Confetti .ConfettiParticle {
+   animation-delay: .2s
```

#### 144. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9620-L9621` → after: `L852-L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L852-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L852-L855) · [Before (L9620-L9621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9620-L9621)

```diff
- .SeasonPassTierNode.SeasonPassTierNodeLarge {
-   border: 1px solid #0f0f0f
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderInner .ThumbnailUploadSuccessOverlay .ThumbnailUploadSuccessText {
+   animation-delay: .3s;
+   font-size: 1.8rem;
+   font-weight: 800
```

#### 145. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9624-L9627` → after: `L858-L869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L858-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L858-L869) · [Before (L9624-L9627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9624-L9627)

```diff
- .SeasonPassTierNode.SeasonPassTierNodeLarge.SeasonPassTierNodeReached {
-   box-shadow: inset 0 .2rem 0 #fcd373, inset 0 -.25rem 0 #b6830e;
-   color: #fff;
-   text-shadow: -1px -1px 0 #0f0f0f, -1px 0 0 #0f0f0f, -1px 1px 0 #0f0f0f, 0 -1px 0 #0f0f0f, 0 0 0 #0f0f0f, 0 1px 0 #0f0f0f, 1px -1px 0 #0f0f0f, 1px 0 0 #0f0f0f, 1px 1px 0 #0f0f0f
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadCheckbox {
+   align-items: flex-start;
+   align-self: center;
+   border: 2px solid transparent;
+   cursor: pointer;
+   display: flex;
+   font-size: 1.2rem;
+   gap: .5rem;
+   padding: .5rem;
+   text-align: start;
+   -webkit-user-select: none;
+   user-select: none
```

#### 146. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9630-L9632` → after: `L872-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L872-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L872-L875) · [Before (L9630-L9632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9630-L9632)

```diff
- .SeasonPassTierNode.SeasonPassTierNodeLarge.SeasonPassTierNodeReached .svg-inline--fa,
- .SeasonPassTierNode.SeasonPassTierNodeLarge.SeasonPassTierNodeReached.svg-inline--fa {
-   paint-order: stroke fill
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadCheckbox.Policy {
+   font-weight: 700;
+   margin-bottom: .5rem;
+   margin-top: 1.5rem
```

#### 147. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9635-L9640` → after: `L878-L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L878-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L878-L881) · [Before (L9635-L9640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9635-L9640)

```diff
- .SeasonPassTierNode.SeasonPassTierNodeLarge.SeasonPassTierNodeReached .svg-inline--fa path:only-of-type,
- .SeasonPassTierNode.SeasonPassTierNodeLarge.SeasonPassTierNodeReached.svg-inline--fa path:only-of-type {
-   stroke: #0f0f0f;
-   vector-effect: non-scaling-stroke;
-   stroke-width: 2px;
-   stroke-linejoin: round
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadCheckbox.ValidationError {
+   border-bottom-left-radius: 0;
+   border-bottom-right-radius: 0;
+   border-color: #e94646
```

#### 148. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9643-L9645` → after: `L884-L886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L884-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L884-L886) · [Before (L9643-L9645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9643-L9645)

```diff
- .SeasonPassTierNode.SeasonPassTierNodeLarge.SeasonPassTierNodeEarning {
-   border: 3px solid #ffb914;
-   color: #fff
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailPolicyError {
+   border-radius: 0 0 0 0;
+   margin-top: -.75rem
```

#### 149. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9648-L9654` → after: `L889-L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L889-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L889-L896) · [Before (L9648-L9654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9648-L9654)

```diff
- .SeasonPassTierNode.SeasonPassTierNodeSmall.SeasonPassTierNodeEarning {
-   background-color: transparent;
-   border: none;
-   color: #1a1f2e;
-   font-size: 1.05rem;
-   height: 3.5rem;
-   width: 3.5rem
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .CannotUploadThumbnailItem {
+   align-items: center;
+   color: #f39898;
+   display: flex;
+   font-size: 1.3rem;
+   gap: 1rem;
+   padding: 1rem 2rem;
+   text-align: start
```

#### 150. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9657-L9661` → after: `L899-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L899-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L899-L901) · [Before (L9657-L9661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9657-L9661)

```diff
- .SeasonPassTierNode.SeasonPassTierNodeSmall.SeasonPassTierNodeEarning .SeasonPassTierNodeRing {
-   height: 100%;
-   inset: 0;
-   position: absolute;
-   width: 100%
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .CannotUploadThumbnailItem .svg-inline--fa {
+   flex-shrink: 0;
+   font-size: 2rem
```

#### 151. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9664-L9665` → after: `L904-L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L904-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L904-L906) · [Before (L9664-L9665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9664-L9665)

```diff
- .SeasonPassTierNode.SeasonPassTierNodeSmall.SeasonPassTierNodeEarning .SeasonPassTierNodeRingEdge {
-   fill: #0f0f0f
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderBody {
+   display: flex;
+   gap: 1.5rem
```

#### 152. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9668-L9671` → after: `L909-L913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L909-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L909-L913) · [Before (L9668-L9671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9668-L9671)

```diff
- .SeasonPassTierNode.SeasonPassTierNodeSmall.SeasonPassTierNodeEarning .SeasonPassTierNodeRingFill,
- .SeasonPassTierNode.SeasonPassTierNodeSmall.SeasonPassTierNodeEarning .SeasonPassTierNodeRingTrack {
-   fill: none;
-   stroke-width: 7
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderBody .ThumbnailUploaderLeft {
+   box-sizing: border-box;
+   flex: 1 1;
+   min-width: 0;
+   padding: 1rem
```

#### 153. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9674-L9675` → after: `L916-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L916-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L916-L919) · [Before (L9674-L9675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9674-L9675)

```diff
- .SeasonPassTierNode.SeasonPassTierNodeSmall.SeasonPassTierNodeEarning .SeasonPassTierNodeRingTrack {
-   stroke: var(--tier-node-fill)
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderBody .ThumbnailUploaderLeft .SchematicPopupSubtitle {
+   font-size: 1.3rem;
+   font-weight: 800;
+   margin: 0 0 .75rem
```

#### 154. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9678-L9679` → after: `L922-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L922-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L922-L927) · [Before (L9678-L9679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9678-L9679)

```diff
- .SeasonPassTierNode.SeasonPassTierNodeSmall.SeasonPassTierNodeEarning .SeasonPassTierNodeRingFill {
-   stroke: #ffb914
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderBody .ThumbnailUploadPolicy {
+   background-color: rgba(57, 73, 128, .35);
+   box-sizing: border-box;
+   flex: 0 0 auto;
+   padding: 1rem 1.2rem;
+   width: 24rem
```

#### 155. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9682-L9683` → after: `L930-L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L930-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L930-L933) · [Before (L9682-L9683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9682-L9683)

```diff
- .SeasonPassTierNode.SeasonPassTierNodeSmall.SeasonPassTierNodeEarning .SeasonPassTierNodeRingCore {
-   fill: #ffb914
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderBody .ThumbnailUploadPolicy .ThumbnailUploadPolicyTitle {
+   font-size: 1.3rem;
+   font-weight: 800;
+   margin: 0 0 .75rem
```

#### 156. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9686-L9687` → after: `L936-L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L936-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L936-L940) · [Before (L9686-L9687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9686-L9687)

```diff
- .SeasonPassTierNode.SeasonPassTierNodeSmall.SeasonPassTierNodeEarning .SeasonPassTierNodeNumber {
-   position: relative
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer {
+   align-items: stretch;
+   display: flex;
+   flex-direction: column;
+   gap: .5rem
```

#### 157. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9690-L9691` → after: `L943-L945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L943-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L943-L945) · [Before (L9690-L9691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9690-L9691)

```diff
- .SeasonGifting {
-   grid-gap: 1.25rem;
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadDropzone {
+   align-items: center;
+   border: 3px solid #2e3a66;
```

#### 158. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9704` → after: `L950-L952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L950-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L950-L952) · [Before (L9704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9704)

```diff
-   min-width: 0
+   height: 16rem;
+   justify-content: center;
+   padding: 2rem 1rem
```

#### 159. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9707-L9712` → after: `L955-L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L955-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L955-L958) · [Before (L9707-L9712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9707-L9712)

```diff
- .SeasonGifting .SeasonGiftingStatus {
-   align-items: center;
-   display: flex;
-   flex-grow: 1;
-   justify-content: center;
-   min-height: 12rem
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadDropzone.ValidationError {
+   border-bottom-left-radius: 0;
+   border-bottom-right-radius: 0;
+   border-color: #e94646
```

#### 160. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9715-L9722` → after: `L961-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L961-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L961-L965) · [Before (L9715-L9722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9715-L9722)

```diff
- .SeasonGifting .SeasonGiftingCard {
-   background-color: #303a59;
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   display: flex;
-   flex-direction: column;
-   gap: .6rem;
-   padding: .9rem 1rem
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadDropzone .ThumbnailUploadIcon {
+   font-size: 3rem;
+   opacity: .4;
+   text-shadow: 0 0 0 #000;
+   transition: color .2s, opacity .3s
```

#### 161. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9725-L9729` → after: `L968-L979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L968-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L968-L979) · [Before (L9725-L9729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9725-L9729)

```diff
- .SeasonGifting .SeasonGiftingCard .SeasonGiftingCardTitle {
-   font-size: 1.05rem;
-   font-weight: 900;
-   margin: 0;
-   text-shadow: -1px -1px 0 #0f0f0f, -1px 0 0 #0f0f0f, -1px 1px 0 #0f0f0f, 0 -1px 0 #0f0f0f, 0 0 0 #0f0f0f, 0 1px 0 #0f0f0f, 1px -1px 0 #0f0f0f, 1px 0 0 #0f0f0f, 1px 1px 0 #0f0f0f
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadDropzone .ThumbnailUploadPreview {
+   max-height: 8rem;
+   max-width: 100%;
+   object-fit: contain
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadDropzone .ThumbnailUploadInstructions {
+   font-size: 1.2rem;
+   opacity: .4;
+   padding: .1rem;
+   text-shadow: 0 0 0 #000;
+   transition: opacity .2s, color .3s
```

#### 162. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9732-L9734` → after: `L982-L988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L982-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L982-L988) · [Before (L9732-L9734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9732-L9734)

```diff
- .SeasonGifting .SeasonGiftingCard .SeasonGiftingCardTitle .svg-inline--fa,
- .SeasonGifting .SeasonGiftingCard .SeasonGiftingCardTitle.svg-inline--fa {
-   paint-order: stroke fill
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadDropzone .ThumbnailUploadInstructions.Active {
+   opacity: 1
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadDropzone .ThumbnailUploadInstructions.Preview {
+   font-size: 1rem;
+   opacity: .5
```

#### 163. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9737-L9742` → after: `L991-L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L991-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L991-L993) · [Before (L9737-L9742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9737-L9742)

```diff
- .SeasonGifting .SeasonGiftingCard .SeasonGiftingCardTitle .svg-inline--fa path:only-of-type,
- .SeasonGifting .SeasonGiftingCard .SeasonGiftingCardTitle.svg-inline--fa path:only-of-type {
-   stroke: #0f0f0f;
-   vector-effect: non-scaling-stroke;
-   stroke-width: 2px;
-   stroke-linejoin: round
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadDropzone.ActiveDrag .ThumbnailUploadIcon,
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadDropzone.ActiveDrag .ThumbnailUploadInstructions {
+   opacity: 1
```

#### 164. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9745-L9746` → after: `L996-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L996-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L996-L999) · [Before (L9745-L9746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9745-L9746)

```diff
- .SeasonGifting .SeasonGiftingRoad {
-   --prize-card-height: 5rem
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailAspectPreviews {
+   display: flex;
+   gap: 1rem;
+   justify-content: center
```

#### 165. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9749` → after: `L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1002) · [Before (L9749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9749)

```diff
- .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadHeader {
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailAspectPreviews .ThumbnailAspectPreview {
```

#### 166. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9752-L9753` → after: `L1005-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1005-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1005-L1006) · [Before (L9752-L9753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9752-L9753)

```diff
-   flex-wrap: wrap;
-   gap: .4rem .9rem
+   flex-direction: column;
+   gap: .35rem
```

#### 167. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9756-L9759` → after: `L1009-L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1009-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1009-L1012) · [Before (L9756-L9759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9756-L9759)

```diff
- @media(hover:hover) {
-   .SeasonGifting .SeasonGiftingRoad:hover .SeasonGiftingRoadSegment .SeasonGiftingRoadTotal {
-     visibility: visible
-   }
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailAspectPreviews .ThumbnailAspectPreview .ThumbnailAspectLabel {
+   font-size: 1rem;
+   font-weight: 800;
+   opacity: .5
```

#### 168. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9762-L9763` → after: `L1015-L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1015-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1015-L1018) · [Before (L9762-L9763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9762-L9763)

```diff
- .SeasonGifting .SeasonGiftingRoad.pad-focused .SeasonGiftingRoadSegment .SeasonGiftingRoadTotal {
-   visibility: visible
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailAspectPreviews .ThumbnailAspectPreview .ThumbnailAspectFrame {
+   border: 0 solid transparent;
+   height: 8rem;
+   overflow: hidden
```

#### 169. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9766-L9769` → after: `L1021-L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1021-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1021-L1022) · [Before (L9766-L9769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9766-L9769)

```diff
- @media(hover:none) {
-   .SeasonGifting .SeasonGiftingRoad:active .SeasonGiftingRoadSegment .SeasonGiftingRoadTotal {
-     visibility: visible
-   }
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailAspectPreviews .ThumbnailAspectPreview .ThumbnailAspectFrame.Square {
+   aspect-ratio: 1/1
```

#### 170. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9772-L9775` → after: `L1025-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1025-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1025-L1026) · [Before (L9772-L9775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9772-L9775)

```diff
- .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadStatus {
-   color: #fcd373;
-   font-size: .9rem;
-   font-weight: 800
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailAspectPreviews .ThumbnailAspectPreview .ThumbnailAspectFrame.Wide {
+   aspect-ratio: 16/9
```

#### 171. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9778-L9782` → after: `L1029-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1029-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1029-L1033) · [Before (L9778-L9782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9778-L9782)

```diff
- .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadStops {
-   align-items: flex-start;
-   display: flex;
-   isolation: isolate;
-   padding-top: 1.6rem
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailAspectPreviews .ThumbnailAspectPreview .ThumbnailAspectFrame img {
+   display: block;
+   height: 100%;
+   object-fit: cover;
+   width: 100%
```

#### 172. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9785-L9792` → after: `L1036-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1036-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1036-L1044) · [Before (L9785-L9792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9785-L9792)

```diff
- .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadSegment {
-   background-color: #1a1f2e;
-   border: 1px solid #0f0f0f;
-   flex: 1 1;
-   height: .9rem;
-   margin-top: calc((var(--prize-card-height) - .9rem)/2);
-   min-width: 2rem;
-   position: relative
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadNameInput {
+   border: 2px solid transparent;
+   box-sizing: border-box;
+   font-size: 1.5rem;
+   font-weight: 700;
+   margin-top: 1rem;
+   padding: .25rem .75rem;
+   text-align: center;
+   width: 100%
```

#### 173. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9795-L9798` → after: `L1047-L1050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1047-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1047-L1050) · [Before (L9795-L9798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9795-L9798)

```diff
- .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadSegment .SeasonGiftingRoadFill {
-   background-color: #ffb914;
-   box-shadow: inset 0 .2rem 0 #fcd373;
-   height: 100%
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadNameInput.ValidationError {
+   border-bottom-left-radius: 0;
+   border-bottom-right-radius: 0;
+   border-color: #e94646
```

#### 174. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9801-L9813` → after: `L1053-L1056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1053-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1053-L1056) · [Before (L9801-L9813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9801-L9813)

```diff
- .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadSegment .SeasonGiftingRoadTotal {
-   background-color: #394980;
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
-   font-size: .95rem;
-   left: calc(var(--gifting-fill)*100%);
-   padding: .25rem .55rem;
-   position: absolute;
-   top: calc(100% + .45rem + 2px);
-   transform: translateX(calc(var(--gifting-fill)*-100%));
-   visibility: hidden;
-   z-index: 1
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadWarning {
+   color: #ffb914;
+   font-size: 1.15rem;
+   padding: .4rem .6rem
```

#### 175. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9816-L9822` → after: `L1059-L1061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1059-L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1059-L1061) · [Before (L9816-L9822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9816-L9822)

```diff
- .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadSegment .SeasonGiftingRoadTotal:after,
- .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadSegment .SeasonGiftingRoadTotal:before {
-   border-color: transparent;
-   border-style: solid;
-   content: "";
-   left: clamp(.75rem, var(--gifting-fill)*100%, 100% - .75rem);
-   position: absolute
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ValidationError+.ThumbnailUploadError {
+   border-radius: 0 0 0 0;
+   margin-top: -.5rem
```

#### 176. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9825-L9829` → after: `L1064-L1066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1064-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1064-L1066) · [Before (L9825-L9829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9825-L9829)

```diff
- .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadSegment .SeasonGiftingRoadTotal:before {
-   border-bottom-color: #0f0f0f;
-   border-width: 0 calc(.45rem + 1px) calc(.45rem + 1px);
-   bottom: 100%;
-   margin-left: calc(-.45rem + -1px)
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadButton {
+   box-sizing: border-box;
+   margin-top: auto
```

#### 177. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9832-L9836` → after: `L1069-L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1069-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1069-L1070) · [Before (L9832-L9836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9832-L9836)

```diff
- .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadSegment .SeasonGiftingRoadTotal:after {
-   border-bottom-color: #394980;
-   border-width: 0 .45rem .45rem;
-   bottom: calc(100% - 1px);
-   margin-left: -.45rem
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadButton .ButtonBody {
+   padding: 1rem
```

#### 178. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9839-L9858` → after: `L1073-L1074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1073-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1073-L1074) · [Before (L9839-L9858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9839-L9858)

```diff
- .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadPrize {
-   align-items: center;
-   background: none;
-   border: none;
-   box-sizing: content-box;
-   color: inherit;
-   cursor: pointer;
-   display: flex;
-   flex-direction: column;
-   flex-shrink: 0;
-   font: inherit;
-   gap: .15rem;
-   letter-spacing: inherit;
-   line-height: inherit;
-   margin: 0;
-   padding: 0;
- ... (4 more removed lines; see GitHub link above)
+ .SchematicPage .ThumbnailSection .ThumbnailActionMsg {
+   margin-left: .5rem
```

#### 179. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9861-L9864` → after: `L1077-L1078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1077-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1077-L1078) · [Before (L9861-L9864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9861-L9864)

```diff
- @media(hover:hover) {
-   .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadPrize:hover .SeasonGiftingRoadCard {
-     background-color: #394980
-   }
+ .SchematicPage .ThumbnailSection .ThumbnailActionMsg--success {
+   color: #1dd06d
```

#### 180. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9867-L9868` → after: `L1081-L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1081-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1081-L1082) · [Before (L9867-L9868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9867-L9868)

```diff
- .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadPrize.pad-focused .SeasonGiftingRoadCard {
-   background-color: #394980
+ .SchematicPage .ThumbnailSection .ThumbnailActionMsg--error {
+   color: #f39898
```

#### 181. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9871-L9874` → after: `L1085-L1086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1085-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1085-L1086) · [Before (L9871-L9874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9871-L9874)

```diff
- @media(hover:none) {
-   .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadPrize:active .SeasonGiftingRoadCard {
-     background-color: #394980
-   }
+ .SchematicPage .ThumbnailSection .ThumbnailActionMsg--info {
+   color: #ffce5b
```

#### 182. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9877-L9881` → after: `L1089-L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1089-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1089-L1090) · [Before (L9877-L9881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9877-L9881)

```diff
- .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadPrize .SeasonGiftingRoadCard {
-   align-items: flex-end;
-   background-color: #3c4b68;
-   border: 2px solid #0f0f0f;
-   box-sizing: border-box;
+ .SchematicPage .ThumbnailSection .ThumbnailRejectionNotice {
+   align-items: flex-start;
```

#### 183. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9883-L9887` → after: `L1092-L1095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1092-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1092-L1095) · [Before (L9883-L9887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9883-L9887)

```diff
-   height: var(--prize-card-height);
-   justify-content: center;
-   margin-bottom: .15rem;
-   position: relative;
-   width: 5.5rem
+   flex-direction: column;
+   gap: .6rem;
+   margin-bottom: .75rem;
+   text-align: start
```

#### 184. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9890-L9895` → after: `L1098-L1099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1098-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1098-L1099) · [Before (L9890-L9895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9890-L9895)

```diff
- .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadPrize .SeasonGiftingRoadCard img {
-   height: 100%;
-   image-rendering: pixelated;
-   object-fit: contain;
-   object-position: bottom;
-   width: 100%
+ .SchematicPage .ThumbnailSection .ThumbnailRejectionNotice .ThumbnailRejectionNoticeTitle {
+   font-weight: 800
```

#### 185. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9898-L9904` → after: `L1102-L1105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1102-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1102-L1105) · [Before (L9898-L9904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9898-L9904)

```diff
- .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadPrize .SeasonGiftingRoadCard .SeasonGiftingRoadTier {
-   bottom: calc(100% + .25rem);
-   font-size: .8rem;
-   left: 50%;
-   position: absolute;
-   transform: translateX(-50%);
-   white-space: nowrap
+ .SchematicPage .ThumbnailSection .ThumbnailRejectionNotice .RejectedThumbnail {
+   align-items: flex-start;
+   display: flex;
+   gap: .75rem
```

#### 186. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9907` → after: `L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1108) · [Before (L9907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9907)

```diff
- .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadPrize .SeasonGiftingRoadCard .SeasonGiftingRoadCheck {
+ .SchematicPage .ThumbnailSection .ThumbnailRejectionNotice .RejectedThumbnail .RejectedThumbnailImage {
```

#### 187. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9909-L9912` → after: `L1110-L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1110-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1110-L1111) · [Before (L9909-L9912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9909-L9912)

```diff
-   background-color: #ffb914;
-   border: 1px solid #0f0f0f;
-   box-shadow: inset 0 -.2rem 0 #b6830e;
-   color: #1a1f2e;
+   background-color: #394980;
+   color: #adadad;
```

#### 188. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9914-L9915` → after: `L1113-L1115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1113-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1113-L1115) · [Before (L9914-L9915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9914-L9915)

```diff
-   font-size: .8rem;
-   height: 1.5rem;
+   flex-shrink: 0;
+   font-size: 1.5rem;
+   height: 4.5rem;
```

#### 189. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9917-L9920` → after: `L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1117) · [Before (L9917-L9920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9917-L9920)

```diff
-   position: absolute;
-   right: -.6rem;
-   top: -.6rem;
-   width: 1.5rem
+   width: 8rem
```

#### 190. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9923-L9927` → after: `L1120-L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1120-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1120-L1124) · [Before (L9923-L9927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9923-L9927)

```diff
- .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadPrize .SeasonGiftingRoadName {
-   font-size: .85rem;
-   line-height: 1.15;
-   max-width: 100%;
-   text-align: center
+ @media(max-width:30rem) {
+   .SchematicPage .ThumbnailSection .ThumbnailRejectionNotice .RejectedThumbnail .RejectedThumbnailImage {
+     height: 2.8rem;
+     width: 5rem
+   }
```

#### 191. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9930-L9933` → after: `L1127-L1130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1127-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1127-L1130) · [Before (L9930-L9933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9930-L9933)

```diff
- .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadPrize .SeasonGiftingRoadAmount {
-   color: #cfcfcf;
-   font-size: .8rem;
-   font-weight: 800
+ .SchematicPage .ThumbnailSection .ThumbnailRejectionNotice .RejectedThumbnail .RejectedThumbnailImage img {
+   height: 100%;
+   object-fit: cover;
+   width: 100%
```

#### 192. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9936-L9937` → after: `L1133-L1138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1133-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1133-L1138) · [Before (L9936-L9937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9936-L9937)

```diff
- .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadPrize.SeasonGiftingRoadPrizeUnlocked .SeasonGiftingRoadCard {
-   border-color: #ffb914
+ .SchematicPage .ThumbnailSection .ThumbnailRejectionNotice .RejectedThumbnail .RejectedThumbnailDetails {
+   display: flex;
+   flex-direction: column;
+   gap: .15rem;
+   min-width: 0;
+   overflow-wrap: anywhere
```

#### 193. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9940-L9941` → after: `L1141-L1145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1141-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1141-L1145) · [Before (L9940-L9941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9940-L9941)

```diff
- .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadPrize.SeasonGiftingRoadPrizeUnlocked .SeasonGiftingRoadAmount {
-   color: #fcd373
+ .SchematicPage .ThumbnailSection .ThumbnailRejectionNotice .RejectedThumbnail .RejectedThumbnailDetails .RejectedThumbnailName {
+   font-weight: 800;
+   overflow-x: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 194. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9944-L9945` → after: `L1148-L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1148-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1148-L1151) · [Before (L9944-L9945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9944-L9945)

```diff
- .SeasonGifting>.SeasonGiftingExplainer {
-   order: -1
+ .SchematicPage .ThumbnailSection .ThumbnailRejectionNotice .RejectedThumbnail .RejectedThumbnailDetails .RejectedThumbnailPolicyRows {
+   list-style: none;
+   margin: 0;
+   padding: 0
```

#### 195. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9948-L9951` → after: `L1154-L1157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1154-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1154-L1157) · [Before (L9948-L9951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9948-L9951)

```diff
- @media(max-width:900px) {
-   .SeasonGifting {
-     grid-template-columns: minmax(0, 1fr)
-   }
+ .SchematicPage .ThumbnailSection .ThumbnailRejectionNotice .RejectedThumbnail .RejectedThumbnailDetails .RejectedThumbnailPolicyRows li {
+   align-items: baseline;
+   display: flex;
+   gap: .4rem
```

#### 196. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9954-L9979` → after: `L1160-L1161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1160-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1160-L1161) · [Before (L9954-L9979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9954-L9979)

```diff
- @media(max-width:700px) {
- 
-   .SeasonGifting,
-   .SeasonGifting .SeasonGiftingCard {
-     padding: .75rem
-   }
- 
-   .SeasonGifting .SeasonGiftingRoad {
-     --prize-card-height: 3.75rem
-   }
- 
-   .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadSegment {
-     min-width: 1rem
-   }
- 
-   .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadPrize {
- ... (10 more removed lines; see GitHub link above)
+ .SchematicPage .ThumbnailSection .ThumbnailRejectionNotice .RejectedThumbnail .RejectedThumbnailDetails .RejectedThumbnailPolicyRows li .svg-inline--fa {
+   color: #f39898
```

#### 197. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9982-L9983` → after: `L1164-L1165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1164-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1164-L1165) · [Before (L9982-L9983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9982-L9983)

```diff
- .SeasonGifting .SeasonGiftingExplainer {
-   gap: .9rem
+ .SchematicPage .ThumbnailSection .ThumbnailRejectionNotice .ThumbnailRejectionNoticeButton {
+   min-width: 8rem
```

#### 198. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9986-L9987` → after: `L1168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1168) · [Before (L9986-L9987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9986-L9987)

```diff
- .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerTitleRow {
-   align-items: center;
+ .SchematicPage .ThumbnailSection .ThumbnailGrid {
```

#### 199. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L9989-L10001` → after: `L1170-L1172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1170-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1170-L1172) · [Before (L9989-L10001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L9989-L10001)

```diff
-   gap: .5rem
- }
- 
- .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerTitleRow .SeasonGiftingExplainerInfo {
-   flex-shrink: 0;
-   font-size: 1.2rem
- }
- 
- .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerText {
-   color: #cfcfcf;
-   font-size: .9rem;
-   line-height: 1.4;
-   margin: .4rem 0 0
+   flex-wrap: wrap;
+   gap: .5rem;
+   padding-bottom: .5rem
```

#### 200. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10004` → after: `L1175-L1178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1175-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1175-L1178) · [Before (L10004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10004)

```diff
- .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerPrizes {
+ .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailGridItem {
+   align-items: center;
+   box-sizing: border-box;
+   cursor: pointer;
```

#### 201. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10006-L10007` → after: `L1180-L1185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1180-L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1180-L1185) · [Before (L10006-L10007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10006-L10007)

```diff
-   flex-direction: column;
-   gap: .3rem
+   height: 5rem;
+   justify-content: center;
+   overflow: hidden;
+   position: relative;
+   width: 8rem;
+   z-index: 0
```

#### 202. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10010-L10014` → after: `L1188-L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1188-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1188-L1191) · [Before (L10010-L10014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10010-L10014)

```diff
- .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerDivider {
-   background-color: hsla(0, 0%, 95%, .1);
-   border: none;
-   height: 2px;
-   margin: .3rem 0;
+ .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailGridItem .SchematicImageContainer,
+ .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailGridItem img {
+   height: 100%;
+   object-fit: cover;
```

#### 203. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10018-L10021` → after: `L1195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1195) · [Before (L10018-L10021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10018-L10021)

```diff
- .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerPrize {
-   align-items: center;
-   background: none;
-   background-color: #3c4b68;
+ .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailGridItem:after {
```

#### 204. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10023-L10037` → after: `L1197-L1203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1197-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1197-L1203) · [Before (L10023-L10037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10023-L10037)

```diff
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
-   padding: .25rem .6rem;
-   text-align: inherit;
-   text-shadow: inherit;
-   text-transform: inherit
+   border-radius: inherit;
+   content: "";
+   inset: 0;
+   pointer-events: none;
+   position: absolute;
+   transition: border-color .15s;
+   z-index: 3
```

#### 205. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10041-L10042` → after: `L1207-L1208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1207-L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1207-L1208) · [Before (L10041-L10042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10041-L10042)

```diff
-   .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerPrize:hover {
-     background-color: #394980
+   .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailGridItem:hover:after {
+     border-color: #2e3a66
```

#### 206. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10046-L10047` → after: `L1212-L1213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1212-L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1212-L1213) · [Before (L10046-L10047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10046-L10047)

```diff
- .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerPrize.pad-focused {
-   background-color: #394980
+ .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailGridItem.pad-focused:after {
+   border-color: #2e3a66
```

#### 207. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10051-L10052` → after: `L1217-L1218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1217-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1217-L1218) · [Before (L10051-L10052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10051-L10052)

```diff
-   .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerPrize:active {
-     background-color: #394980
+   .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailGridItem:active:after {
+     border-color: #2e3a66
```

#### 208. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10056-L10076` → after: `L1222-L1223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1222-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1222-L1223) · [Before (L10056-L10076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10056-L10076)

```diff
- .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerPrize.SeasonGiftingExplainerPrizeUltra {
-   border-color: #ff8a80
- }
- 
- .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerPrize .SeasonGiftingExplainerThumb {
-   align-items: center;
-   background-color: #1a1f2e;
-   color: #ffb914;
-   display: flex;
-   flex-shrink: 0;
-   font-size: 1.3rem;
-   height: 2.2rem;
-   justify-content: center;
-   overflow: hidden;
-   width: 2.2rem
- }
- ... (5 more removed lines; see GitHub link above)
+ .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailGridItem.ThumbnailGridItemSelected:after {
+   border-color: #ffb914
```

#### 209. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10079-L10086` → after: `L1226-L1227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1226-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1226-L1227) · [Before (L10079-L10086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10079-L10086)

```diff
- .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerPrize .SeasonGiftingExplainerPrizeName {
-   flex: 1 1;
-   font-size: .9rem;
-   font-weight: 800;
-   min-width: 0;
-   overflow: hidden;
-   text-overflow: ellipsis;
-   white-space: nowrap
+ .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailGridItem.ThumbnailGridItemPending {
+   cursor: not-allowed
```

#### 210. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10089-L10092` → after: `L1230-L1242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1230-L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1230-L1242) · [Before (L10089-L10092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10089-L10092)

```diff
- .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerPrize .SeasonGiftingExplainerEarnedBy {
-   flex-shrink: 0;
-   font-size: .85rem;
-   font-weight: 800
+ .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailGridItem .ThumbnailGridItemLabel {
+   background-color: rgba(57, 73, 128, .5);
+   bottom: 0;
+   font-size: .7rem;
+   left: 0;
+   max-width: 100%;
+   overflow-x: hidden;
+   padding: .1rem .5rem;
+   position: absolute;
+   text-align: start;
+   text-overflow: ellipsis;
+   white-space: nowrap;
+   z-index: 2
```

#### 211. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10095` → after: `L1245-L1247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1245-L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1245-L1247) · [Before (L10095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10095)

```diff
- .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerCta {
+ .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailGridItem .ThumbnailUnapprovedIcon {
+   background-color: rgba(23, 29, 51, .6);
+   display: flex;
```

#### 212. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10097-L10098` → after: `L1249-L1253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1249-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1249-L1253) · [Before (L10097-L10098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10097-L10098)

```diff
-   margin-top: auto;
-   min-height: 2.75rem
+   left: .2rem;
+   padding: .2rem .3rem;
+   position: absolute;
+   top: .2rem;
+   z-index: 1
```

#### 213. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10101-L10102` → after: `L1256-L1257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1256-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1256-L1257) · [Before (L10101-L10102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10101-L10102)

```diff
- .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerCta.SeasonGiftingExplainerTierGift {
-   margin-top: 0
+ .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailGridItem .ThumbnailDefaultLabel {
+   font-weight: 800
```

#### 214. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10105-L10108` → after: `L1260-L1262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1260-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1260-L1262) · [Before (L10105-L10108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10105-L10108)

```diff
- @media(max-width:900px) {
-   .SeasonGifting .SeasonGiftingExplainer {
-     gap: .6rem
-   }
+ .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailGridItem .ThumbnailPendingLabel {
+   color: #ffb914
+ }
```

#### 215. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10110-L10116` → after: `L1264-L1270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1264-L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1264-L1270) · [Before (L10110-L10116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10110-L10116)

```diff
-   .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerPrizes {
-     grid-gap: .4rem;
-     display: grid;
-     gap: .4rem;
-     grid-auto-columns: minmax(0, 1fr);
-     grid-auto-flow: column
-   }
+ .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailGridItem .ThumbnailDeleteButton {
+   font-size: .7rem;
+   position: absolute;
+   right: .2rem;
+   top: calc(.2rem + var(--boxOffset, 0px));
+   z-index: 4
+ }
```

#### 216. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10118-L10120` → after: `L1272-L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1272-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1272-L1280) · [Before (L10118-L10120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10118-L10120)

```diff
-   .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerDivider {
-     display: none
-   }
+ .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailUploadTile {
+   border: 2px dashed #a4a4a4;
+   box-sizing: border-box;
+   color: #adadad;
+   flex-direction: column;
+   font-size: 1.3rem;
+   gap: .3rem;
+   transition: border-color .15s, color .15s
+ }
```

#### 217. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10122-L10126` → after: `L1282-L1284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1282-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1282-L1284) · [Before (L10122-L10126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10122-L10126)

```diff
-   .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerPrize {
-     flex-direction: column;
-     gap: .2rem;
-     padding: .35rem .2rem
-   }
+ .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailUploadTile:after {
+   content: none
+ }
```

#### 218. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10128-L10130` → after: `L1286-L1289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1286-L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1286-L1289) · [Before (L10128-L10130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10128-L10130)

```diff
-   .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerPrize .SeasonGiftingExplainerThumb {
-     height: 2.6rem;
-     width: 2.6rem
+ @media(hover:hover) {
+   .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailUploadTile:hover {
+     border-color: #ffb914;
+     color: #ffb914
```

#### 219. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10133-L10135` → after: `L1293-L1296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1293-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1293-L1296) · [Before (L10133-L10135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10133-L10135)

```diff
-   .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerPrize .SeasonGiftingExplainerPrizeName {
-     display: none
-   }
+ .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailUploadTile.pad-focused {
+   border-color: #ffb914;
+   color: #ffb914
+ }
```

#### 220. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10137-L10138` → after: `L1298-L1301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1298-L1301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1298-L1301) · [Before (L10137-L10138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10137-L10138)

```diff
-   .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerPrize .SeasonGiftingExplainerEarnedBy {
-     font-size: .75rem
+ @media(hover:none) {
+   .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailUploadTile:active {
+     border-color: #ffb914;
+     color: #ffb914
```

#### 221. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10142-L10143` → after: `L1305-L1309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1305-L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1305-L1309) · [Before (L10142-L10143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10142-L10143)

```diff
- .SeasonGifting .SeasonGiftingLeaderboard {
-   flex-grow: 1
+ .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailUploadTile .ThumbnailGridItemLabel {
+   background-color: transparent;
+   font-size: .75rem;
+   padding: 0;
+   position: static
```

#### 222. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10146-L10151` → after: `L1312-L1314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1312-L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1312-L1314) · [Before (L10146-L10151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10146-L10151)

```diff
- .SeasonGifting .SeasonGiftingLeaderboard .SeasonGiftingLeaderboardEmpty {
-   color: #cfcfcf;
-   font-weight: 800;
-   margin: auto 0;
-   padding: 1rem 0;
-   text-align: center
+ .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailUploadTile.ThumbnailUploadTileDisabled {
+   cursor: not-allowed;
+   opacity: .5
```

#### 223. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10154-L10163` → after: `L1317-L1318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1317-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1317-L1318) · [Before (L10154-L10163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10154-L10163)

```diff
- .SeasonGifting .SeasonGiftingLeaderboard .SeasonGiftingRows {
-   grid-gap: .25rem 1rem;
-   display: grid;
-   gap: .25rem 1rem;
-   grid-auto-flow: column;
-   grid-template-columns: repeat(2, minmax(0, 1fr));
-   grid-template-rows: repeat(5, auto);
-   list-style: none;
-   margin: 0;
-   padding: .75rem 0 0
+ .MiddleScreenPopupBackground .MiddleScreenPopup.ThumbnailDeleteConfirmPopup {
+   --popupPadding: 1.5rem
```

#### 224. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10166` → after: `L1321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1321) · [Before (L10166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10166)

```diff
- .SeasonGifting .SeasonGiftingLeaderboard .SeasonGiftingRow {
+ .MiddleScreenPopupBackground .MiddleScreenPopup.ThumbnailDeleteConfirmPopup .ThumbnailDeleteConfirm {
```

#### 225. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10171-L10174` → after: `L1324-L1325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1324-L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1324-L1325) · [Before (L10171-L10174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10171-L10174)

```diff
-   gap: .6rem;
-   min-height: 2.4rem;
-   min-width: 0;
-   padding: .1rem .5rem
+   flex-direction: column;
+   gap: .75rem
```

#### 226. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10177-L10178` → after: `L1328-L1329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1328-L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1328-L1329) · [Before (L10177-L10178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10177-L10178)

```diff
- .SeasonGifting .SeasonGiftingLeaderboard .SeasonGiftingRow.SeasonGiftingRowTop {
-   background-color: #394980
+ .MiddleScreenPopupBackground .MiddleScreenPopup.ThumbnailDeleteConfirmPopup .ThumbnailDeleteConfirm .PopupHeader {
+   align-self: stretch
```

#### 227. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10181-L10182` → after: `L1332-L1338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1332-L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1332-L1338) · [Before (L10181-L10182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10181-L10182)

```diff
- .SeasonGifting .SeasonGiftingLeaderboard .SeasonGiftingRow.SeasonGiftingRowTop .SeasonGiftingRank {
-   color: #fcd373
+ .MiddleScreenPopupBackground .MiddleScreenPopup.ThumbnailDeleteConfirmPopup .ThumbnailDeleteConfirm .ThumbnailDeleteConfirmImageContainer {
+   --boxEdgeWidth: 2px;
+   --boxEdgeColour: #e94646;
+   min-height: 3rem;
+   overflow: hidden;
+   position: relative;
+   width: 16rem
```

#### 228. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10185-L10187` → after: `L1341-L1344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1341-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1341-L1344) · [Before (L10185-L10187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10185-L10187)

```diff
- .SeasonGifting .SeasonGiftingLeaderboard .SeasonGiftingRow.SeasonGiftingRowOwn {
-   background-color: rgba(255, 185, 20, .15);
-   border-color: #ffb914
+ .MiddleScreenPopupBackground .MiddleScreenPopup.ThumbnailDeleteConfirmPopup .ThumbnailDeleteConfirm .ThumbnailDeleteConfirmImageContainer .ThumbnailDeleteConfirmImage {
+   display: block;
+   object-fit: cover;
+   width: 100%
```

#### 229. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10190-L10191` → after: `L1347-L1359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1347-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1347-L1359) · [Before (L10190-L10191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10190-L10191)

```diff
- .SeasonGifting .SeasonGiftingLeaderboard .SeasonGiftingRow.SeasonGiftingRowOwn .SeasonGiftingRank {
-   color: #fcd373
+ .MiddleScreenPopupBackground .MiddleScreenPopup.ThumbnailDeleteConfirmPopup .ThumbnailDeleteConfirm .ThumbnailDeleteConfirmImageContainer .ThumbnailGridItemLabel {
+   background-color: rgba(57, 73, 128, .5);
+   bottom: 0;
+   font-size: 2rem;
+   left: 0;
+   max-width: 100%;
+   overflow-x: hidden;
+   padding: .1rem .5rem;
+   position: absolute;
+   text-align: start;
+   text-overflow: ellipsis;
+   white-space: nowrap;
+   z-index: 2
```

#### 230. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10194-L10198` → after: `L1362-L1365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1362-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1362-L1365) · [Before (L10194-L10198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10194-L10198)

```diff
- .SeasonGifting .SeasonGiftingLeaderboard .SeasonGiftingRow .SeasonGiftingRank {
-   color: #cfcfcf;
-   flex-shrink: 0;
-   font-weight: 900;
-   min-width: 1.6rem
+ .MiddleScreenPopupBackground .MiddleScreenPopup.ThumbnailDeleteConfirmPopup .ThumbnailDeleteConfirm .ThumbnailDeleteConfirmSubtitle {
+   color: #d2d2d2;
+   font-size: 1rem;
+   text-align: center
```

#### 231. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10201-L10204` → after: `L1368-L1370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1368-L1370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1368-L1370) · [Before (L10201-L10204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10201-L10204)

```diff
- .SeasonGifting .SeasonGiftingLeaderboard .SeasonGiftingRow .SeasonGiftingPlayer {
-   flex: 1 1;
-   font-weight: 800;
-   min-width: 0
+ .MiddleScreenPopupBackground .MiddleScreenPopup.ThumbnailDeleteConfirmPopup .ThumbnailDeleteConfirm .ThumbnailDeleteConfirmButtons {
+   display: flex;
+   gap: .75rem
```

#### 232. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10207-L10208` → after: `L1373-L1377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1373-L1377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1373-L1377) · [Before (L10207-L10208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10207-L10208)

```diff
- .SeasonGifting .SeasonGiftingLeaderboard .SeasonGiftingRow .SeasonGiftingPlayer .ProfilePreview {
-   font-size: .8rem
+ .SchematicPage .TexturePackSection .TexturePackList {
+   grid-gap: .6rem;
+   display: grid;
+   gap: .6rem;
+   grid-template-columns: repeat(auto-fill, minmax(7rem, 1fr))
```

#### 233. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10211-L10212` → after: `L1380-L1382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1380-L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1380-L1382) · [Before (L10211-L10212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10211-L10212)

```diff
- .SeasonGifting .SeasonGiftingLeaderboard .SeasonGiftingRow .SeasonGiftingPlayer .ProfilePreview .ProfilePreviewLeft {
-   transform: none
+ .SchematicPage .TexturePackSection .TexturePackList .TexturePack {
+   height: auto;
+   width: auto
```

#### 234. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10215-L10218` → after: `L1385-L1386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1385-L1386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1385-L1386) · [Before (L10215-L10218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10215-L10218)

```diff
- .SeasonGifting .SeasonGiftingLeaderboard .SeasonGiftingRow .SeasonGiftingRowCrown {
-   color: #ffb914;
-   flex-shrink: 0;
-   font-size: 1.1rem
+ .SchematicPage .TexturePackSection .TexturePackList .TexturePack .TexturePackName {
+   font-size: .95rem
```

#### 235. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10221-L10226` → after: `L1389-L1403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1389-L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1389-L1403) · [Before (L10221-L10226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10221-L10226)

```diff
- .SeasonGifting .SeasonGiftingLeaderboard .SeasonGiftingRow .SeasonGiftingRowPrize {
-   align-items: center;
-   background: none;
-   border: none;
-   border-radius: 0;
-   color: #fff;
+ .SchematicPage .TexturePackSection .TexturePackList .TexturePack .TexturePackAuthor {
+   display: none
+ }
+ 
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

#### 236. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10228-L10235` → after: `L1405-L1406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1405-L1406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1405-L1406) · [Before (L10228-L10235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10228-L10235)

```diff
-   display: inline-flex;
-   flex-shrink: 0;
-   font-size: 1rem;
-   justify-content: center;
-   margin: 0;
-   min-height: 1.6rem;
-   min-width: 1.6rem;
-   padding: 0
+   overflow: hidden;
+   position: relative
```

#### 237. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10238-L10240` → after: `L1409-L1412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1409-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1409-L1412) · [Before (L10238-L10240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10238-L10240)

```diff
- .SeasonGifting .SeasonGiftingLeaderboard .SeasonGiftingRow .SeasonGiftingRowPrize.SeasonGiftingRowCrown {
-   color: #ffb914;
-   font-size: 1.1rem
+ @media(hover:hover) {
+   .TexturePackList .TexturePack:hover {
+     --boxEdgeColour: rgba(255, 185, 20, .5)
+   }
```
