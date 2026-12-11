# Changed — Bundle Modifications Report (Part 003 / 118)

- **Updated at**: `2026-12-12T01:22 JST`
- **Part**: `3 / 118` (**371** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 002](part-002.md) · [Part 004 →](part-004.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/137.css` (u5xdw.1043d2f9 → bvbs3a.145410a6 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/css/137.css` (259 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d)

#### 238. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10243-L10245` → after: `L1415-L1416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1415-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1415-L1416) · [Before (L10243-L10245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10243-L10245)

```diff
- .SeasonGifting .SeasonGiftingLeaderboard .SeasonGiftingRow .SeasonGiftingRowPrize:focus-visible,
- .SeasonGifting .SeasonGiftingLeaderboard .SeasonGiftingRow .SeasonGiftingRowPrize:hover {
-   background-color: hsla(0, 0%, 100%, .12)
+ .TexturePackList .TexturePack.pad-focused {
+   --boxEdgeColour: rgba(255, 185, 20, .5)
```

#### 239. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10248-L10253` → after: `L1419-L1422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1419-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1419-L1422) · [Before (L10248-L10253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10248-L10253)

```diff
- .SeasonGifting .SeasonGiftingLeaderboard .SeasonGiftingRow .SeasonGiftingRowCape {
-   flex-shrink: 0;
-   height: 1.25rem;
-   image-rendering: pixelated;
-   object-fit: contain;
-   width: 1.25rem
+ @media(hover:none) {
+   .TexturePackList .TexturePack:active {
+     --boxEdgeColour: rgba(255, 185, 20, .5)
+   }
```

#### 240. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10256-L10258` → after: `L1425-L1426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1425-L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1425-L1426) · [Before (L10256-L10258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10256-L10258)

```diff
- .SeasonGifting .SeasonGiftingLeaderboard .SeasonGiftingOwnRow {
-   margin-top: auto;
-   min-height: 2.5rem
+ .TexturePackList .TexturePack.Selected {
+   --boxEdgeColour: #ffb914
```

#### 241. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10261-L10266` → after: `L1429-L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1429-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1429-L1430) · [Before (L10261-L10266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10261-L10266)

```diff
- .SeasonGifting .SeasonGiftingLeaderboard .SeasonGiftingOwnRow.SeasonGiftingOwnRowPinned {
-   background-color: #303a59;
-   background-image: linear-gradient(rgba(255, 185, 20, .15), rgba(255, 185, 20, .15));
-   bottom: 0;
-   position: sticky;
-   z-index: 2
+ .TexturePackList .TexturePack.Disabled {
+   filter: grayscale(1)
```

#### 242. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10269-L10271` → after: `L1433-L1440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1433-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1433-L1440) · [Before (L10269-L10271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10269-L10271)

```diff
- .SeasonGifting .SeasonGiftingLeaderboard .SeasonGiftingRowGems {
-   flex-shrink: 0;
-   font-size: .85rem
+ .TexturePackList .TexturePack .TexturePackBg {
+   background-position: 50%;
+   background-size: cover;
+   height: 100%;
+   left: 0;
+   position: absolute;
+   top: 0;
+   width: 100%
```

#### 243. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10274-L10276` → after: `L1443-L1456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1443-L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1443-L1456) · [Before (L10274-L10276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10274-L10276)

```diff
- .SeasonGifting .SeasonGiftingLeaderboard .SeasonGiftingRowGemsHidden {
-   color: #cfcfcf;
-   flex-shrink: 0
+ .TexturePackList .TexturePack .TexturePackName {
+   align-items: center;
+   background-color: rgba(0, 0, 0, .4);
+   display: flex;
+   font-size: 1.4rem;
+   font-weight: 700;
+   height: 100%;
+   justify-content: center;
+   left: 0;
+   position: absolute;
+   text-align: center;
+   top: 0;
+   white-space: pre-line;
+   width: 100%
```

#### 244. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10279-L10284` → after: `L1459-L1464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1459-L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1459-L1464) · [Before (L10279-L10284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10279-L10284)

```diff
- @media(max-width:700px)and (orientation:portrait) {
-   .SeasonGifting .SeasonGiftingLeaderboard .SeasonGiftingRows {
-     grid-auto-flow: row;
-     grid-template-columns: minmax(0, 1fr);
-     grid-template-rows: none
-   }
+ .TexturePackList .TexturePack .TexturePackAuthor {
+   bottom: .2rem;
+   font-size: 1rem;
+   opacity: .6;
+   position: absolute;
+   right: .5rem
```

#### 245. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10386-L10395` → after: `L1566-L1572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1566-L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1566-L1572) · [Before (L10386-L10395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10386-L10395)

```diff
- .MatchReplayCard {
-   align-items: center;
-   background-color: rgba(38, 52, 93, .85);
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   color: #fff;
-   display: flex;
-   gap: .75rem;
-   padding: .4rem .6rem .4rem 1rem;
-   pointer-events: auto
+ .CustomTexturePackContainer {
+   border: 1px solid #ffb914;
+   box-sizing: border-box;
+   flex-shrink: 0;
+   margin-top: 2rem;
+   overflow: hidden;
+   width: 100%
```

#### 246. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10398-L10401` → after: `L1575-L1580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1575-L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1575-L1580) · [Before (L10398-L10401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10398-L10401)

```diff
- .MatchReplayCard .MatchReplayCardText {
-   display: flex;
-   flex-direction: column;
-   min-width: 0
+ .CustomTexturePackContainer .CustomTextureWarning {
+   background-color: #ffb914;
+   color: #000;
+   font-size: 1rem;
+   padding: .4rem .5rem;
+   text-shadow: 0 0 0 #000
```

#### 247. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10404-L10409` → after: `L1583-L1588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1583-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1583-L1588) · [Before (L10404-L10409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10404-L10409)

```diff
- .MatchReplayCard .MatchReplayCardText .MatchReplayCardTitle {
-   color: #fcd373;
-   font-size: 1.5rem;
-   overflow: hidden;
-   text-overflow: ellipsis;
-   white-space: nowrap
+ .CustomTexturePackContainer .CustomTextureError {
+   background-color: #e94646;
+   color: #fff;
+   font-size: 1rem;
+   padding: .4rem .5rem;
+   text-shadow: 0 0 0 #000
```

#### 248. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10412-L10414` → after: `L1591-L1598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1591-L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1591-L1598) · [Before (L10412-L10414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10412-L10414)

```diff
- .MatchReplayCard .MatchReplayCardText .MatchReplayCardPlay {
-   color: #cfcfcf;
-   font-size: 1.3rem
+ .CustomTexturePackContainer .CustomTextureFolderUpload {
+   align-items: center;
+   display: flex;
+   flex-direction: column;
+   gap: 1rem;
+   justify-content: center;
+   min-height: 8rem;
+   padding: 2rem 1rem
```

#### 249. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10417-L10419` → after: `L1601-L1605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1601-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1601-L1605) · [Before (L10417-L10419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10417-L10419)

```diff
- .MatchReplayCard .MatchReplayCardClose,
- .MatchReplayCard .MatchReplayCardWatch {
-   flex-shrink: 0
+ .CustomTexturePackContainer .CustomTextureFolderUpload .CustomTextureFolderUploadIcon {
+   font-size: 3rem;
+   opacity: .4;
+   text-shadow: 0 0 0 #000;
+   transition: opacity .3s
```

#### 250. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10422-L10429` → after: `L1608-L1610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1608-L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1608-L1610) · [Before (L10422-L10429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10422-L10429)

```diff
- @media(pointer:coarse) {
- 
-   .MatchReplayCard .MatchReplayCardClose,
-   .MatchReplayCard .MatchReplayCardWatch {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .CustomTexturePackContainer .CustomTextureFolderUpload .CustomTextureFolderUploadIcon.Active {
+   color: #5899f1;
+   opacity: 1
```

#### 251. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10432-L10433` → after: `L1613-L1616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1613-L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1613-L1616) · [Before (L10432-L10433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10432-L10433)

```diff
- .MatchReplayCard .MatchReplayCardWatch {
-   font-size: 1.7rem
+ .CustomTexturePackContainer .CustomTextureFolderUpload .CustomTextureFolderUploadInstructions {
+   color: #d2d2d2;
+   font-size: 1.2rem;
+   text-align: center
```

#### 252. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10436-L10437` → after: `L1619-L1620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1619-L1620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1619-L1620) · [Before (L10436-L10437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10436-L10437)

```diff
- .MatchReplayCard .MatchReplayCardWatch .ButtonBody {
-   padding: .5rem 1.2rem
+ .CustomTexturePackContainer .CustomTextureFolderUpload .CustomTextureFolderUploadInstructions.Active {
+   color: #fff
```

#### 253. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10440-L10442` → after: `L1623-L1624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1623-L1624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1623-L1624) · [Before (L10440-L10442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10440-L10442)

```diff
- .MatchReplayCard .MatchReplayCardWatch .MatchReplayCardKey {
-   font-size: 1rem;
-   margin-right: .5rem
+ .CustomTexturePackContainer .CustomTextureFolderUpload.ActiveDrag .CustomTextureFolderUploadIcon {
+   opacity: 1
```

#### 254. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10445-L10452` → after: `L1627-L1628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1627-L1628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1627-L1628) · [Before (L10445-L10452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10445-L10452)

```diff
- .MatchReplayCardStandalone {
-   left: 50%;
-   max-width: min(100% - 2rem, 50%);
-   pointer-events: none;
-   position: absolute;
-   top: max(18%, var(--below-hud, 0px));
-   transform: translateX(-50%);
-   z-index: 8
+ .CustomTexturePackContainer .CustomTextureFolderUpload.ActiveDrag .CustomTextureFolderUploadInstructions {
+   color: #fff
```

#### 255. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10455-L10456` → after: `L1631-L1633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1631-L1633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1631-L1633) · [Before (L10455-L10456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10455-L10456)

```diff
- .MatchReplayCardStandalone[data-hidden-under-hud] {
-   visibility: hidden
+ .CustomTexturePackContainer .CustomTextureFolderUpload.Disabled {
+   opacity: .5;
+   pointer-events: none
```

#### 256. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10459-L10480` → after: `L1636-L1640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1636-L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1636-L1640) · [Before (L10459-L10480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10459-L10480)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   .MatchReplayCardStandalone {
-     left: 1rem;
-     max-width: none;
-     right: 1rem;
-     top: max(27%, var(--below-hud, 0px));
-     transform: none
-   }
- 
-   .MatchReplayCardStandalone .MatchReplayCard {
-     flex-wrap: wrap;
-     gap: .5rem .75rem;
-     padding: .6rem .8rem
-   }
- 
-   .MatchReplayCardStandalone .MatchReplayCardText {
- ... (6 more removed lines; see GitHub link above)
+ .PackPickButtons {
+   display: flex;
+   flex-wrap: wrap;
+   gap: .75rem;
+   justify-content: center
```

#### 257. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10483-L10485` → after: `L1643-L1646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1643-L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1643-L1646) · [Before (L10483-L10485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10483-L10485)

```diff
- .MatchReplayMenuRow {
-   background-color: #22283b;
-   box-sizing: border-box;
+ .LabeledInput.GameCategory .GameCategoryOptions {
+   align-items: center;
+   border-bottom-left-radius: 0;
+   border-top-left-radius: 0;
```

#### 258. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10487-L10490` → after: `L1648-L1651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1648-L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1648-L1651) · [Before (L10487-L10490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10487-L10490)

```diff
-   flex-shrink: 0;
-   justify-content: center;
-   padding: .5rem 1rem 2rem;
-   width: 100%
+   flex-wrap: wrap;
+   gap: .4rem;
+   max-width: 32rem;
+   padding: .4rem
```

#### 259. `bundles/preprod.bloxd.io/chunks/css/137.css` (Changed code · before: `L10493-L10495` → after: `L1654-L1655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3dR1654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-93a8eb5a9ae36fdfbc724531a0832afec843e16fe6ea76d014d5d3c55fe6eb3d) · [After (L1654-L1655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/137.css#L1654-L1655) · [Before (L10493-L10495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/137.css#L10493-L10495)

```diff
- .MatchReplayMenuRow .MatchReplayCard {
-   box-sizing: border-box;
-   max-width: 100%
+ .LabeledInput.GameCategory .GameCategoryOptions .SecondaryButton {
+   font-size: 1.1rem
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/138.css` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/css/138.css` (1536 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2)

#### 1. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L1-L31` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1-L2) · [Before (L1-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L1-L31)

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
- ... (15 more removed lines; see GitHub link above)
+ .EverythingMenuContainer {
+   align-items: center;
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L33-L49` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L4-L9) · [Before (L33-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L33-L49)

```diff
-   flex-direction: row;
-   font-size: 3rem;
-   gap: 2rem;
-   left: 50%;
-   padding: 1rem;
-   position: absolute;
-   transform: translateX(-50%);
-   z-index: 7
- }
- 
- .ControlsTutorialDiv.Covered {
-   visibility: hidden
- }
- 
- .ControlsTutorialDiv .KeyHeader {
-   margin-bottom: 1rem;
- ... (1 more removed lines; see GitHub link above)
+   height: 100vh;
+   height: 100dvh;
+   justify-content: space-between;
+   position: fixed;
+   width: 100vw;
+   z-index: 16
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L52-L53` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L12-L13) · [Before (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L52-L53)

```diff
- .ControlsTutorialDiv .WasdKeysTopRow {
-   margin: auto
+ .EverythingMenuContainer.EverythingMenuOverLoadingScreen {
+   z-index: 19
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L56-L59` → after: `L16-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L16-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L16-L18) · [Before (L56-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L56-L59)

```diff
- .ControlsTutorialDiv .WasdKeysBottomRow {
-   display: flex;
-   flex-direction: row;
-   gap: .5rem
+ .EverythingMenuContainer {
+   contain: layout style paint;
+   isolation: isolate
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L62` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L21-L22) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L62)

```diff
- .ControlsTutorialDiv .KeyControlDiv {
+ .EverythingMenuContainer .EverythingMenu {
+   align-items: flex-start;
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L65-L69` → after: `L25-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L25-L28) · [Before (L65-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L65-L69)

```diff
-   gap: .5rem
- }
- 
- .ControlsTutorialDiv .KeyControlDiv .ControllerButtonRepresentation {
-   --pad-glyph-size: 1em
+   height: 100vh;
+   height: 100dvh;
+   justify-content: center;
+   width: 100vw
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L72-L78` → after: `L31-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L31-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L31-L43) · [Before (L72-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L72-L78)

```diff
- @media(min-height:800px) {
-   .BottomCentre:has(>.MiddleTextBottom .MiddleText)>.ControlsTutorialDiv {
-     align-self: center;
-     margin-bottom: 1rem;
-     position: static;
-     transform: none
-   }
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList {
+   align-items: stretch;
+   background-color: #1d2540;
+   box-sizing: border-box;
+   display: flex;
+   font-size: 1.6rem;
+   gap: 1rem;
+   height: calc(4rem + var(--notchTop));
+   justify-content: space-between;
+   padding-left: var(--notchLeft);
+   padding-right: var(--notchRight);
+   padding-top: var(--notchTop);
+   width: 100%
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L81-L83` → after: `L46-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L46-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L46-L49) · [Before (L81-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L81-L83)

```diff
- .TouchHand {
-   filter: drop-shadow(.2rem .25rem 0 rgba(0, 0, 0, .32));
-   position: absolute
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListButtonContainer {
+   display: flex;
+   flex: 1 0;
+   gap: 1rem
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L86-L88` → after: `L52-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L52-L53) · [Before (L86-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L86-L88)

```diff
- .TouchHand path {
-   fill: #fff;
-   stroke: #22283b
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListButtonContainer.EverythingMenuTabListButtonContainerEnd {
+   justify-content: flex-end
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L91-L110` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L56-L58) · [Before (L91-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L91-L110)

```diff
- .TouchControlsCard {
-   background-color: rgba(38, 52, 93, .85);
-   border-radius: 0;
-   color: #fff;
-   display: flex;
-   flex-wrap: wrap;
-   font-size: 1.3rem;
-   font-weight: 700;
-   gap: 1rem;
-   justify-content: center;
-   left: 50%;
-   max-width: calc(100vw - 12rem);
-   padding: 1rem 1.2rem;
-   pointer-events: none;
-   position: fixed;
-   text-align: center;
- ... (4 more removed lines; see GitHub link above)
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListButtonContainer .EverythingMenuBackButton {
+   background-color: rgba(233, 70, 70, .5);
+   width: 13rem
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L113-L114` → after: `L61-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L61-L64) · [Before (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L113-L114)

```diff
- .TouchControlsCard.Covered {
-   visibility: hidden
+ @media(pointer:coarse) {
+   .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListButtonContainer .EverythingMenuBackButton {
+     padding-inline: max(0px, 10px - var(--notchLeft))
+   }
```

#### 12. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L117` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L67) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L117)

```diff
- .TouchControlsCard .TouchCardTile {
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListButtonContainer .EverythingMenuWallet {
```

#### 13. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L120-L129` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L71) · [Before (L120-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L120-L129)

```diff
-   flex-direction: column;
-   gap: .5rem;
-   width: 6.5rem
- }
- 
- .TouchControlsCard .TouchCardPicture {
-   background-color: rgba(57, 73, 128, .4);
-   height: 5.5rem;
-   position: relative;
-   width: 5.5rem
+   padding: 0 1rem
```

#### 14. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L132-L139` → after: `L74-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L74-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L74-L77) · [Before (L132-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L132-L139)

```diff
- .TouchControlsCard .TouchCardPicture .TouchCardMark {
-   border: 3px solid #cfcfcf;
-   height: 2.4rem;
-   left: 50%;
-   position: absolute;
-   top: 50%;
-   transform: translate(-50%, -50%);
-   width: 2.4rem
+ @media(hover:hover) {
+   .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListButtonContainer .EverythingMenuWallet:hover {
+     background-color: #394980
+   }
```

#### 15. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L142-L145` → after: `L80-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L80-L81) · [Before (L142-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L142-L145)

```diff
- .TouchControlsCard .TouchCardPicture .TouchHand {
-   left: 45%;
-   top: 45%;
-   width: 2.8rem
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListButtonContainer .EverythingMenuWallet.pad-focused {
+   background-color: #394980
```

#### 16. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L148-L151` → after: `L84-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L84-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L84-L87) · [Before (L148-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L148-L151)

```diff
- .TouchControlsCard .TouchCardPicture.Stick .TouchCardMark {
-   border-radius: 50%;
-   height: 4rem;
-   width: 4rem
+ @media(hover:none) {
+   .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListButtonContainer .EverythingMenuWallet:active {
+     background-color: #394980
+   }
```

#### 17. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L154-L158` → after: `L90-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L90-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L90-L92) · [Before (L154-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L154-L158)

```diff
- .TouchControlsCard .TouchCardPicture.Swipe .TouchCardMark {
-   border-style: dashed;
-   border-width: 2px;
-   height: 0;
-   width: 4.4rem
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListButtonContainer .EverythingMenuWallet[data-pressing] {
+   background-color: #3c4b68;
+   transition: none
```

#### 18. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L161-L162` → after: `L95-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L95-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L95-L98) · [Before (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L161-L162)

```diff
- .TouchControlsCard .TouchCardPicture.Hold .TouchCardMark {
-   border-color: #fcd373
+ @media(pointer:coarse) {
+   .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListButtonContainer .EverythingMenuWallet:first-child {
+     padding-left: max(1rem, 18px - var(--notchLeft))
+   }
```

#### 19. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L165-L166` → after: `L101-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L101-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L101-L102) · [Before (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L165-L166)

```diff
- .TouchControlsCard .TouchCardPicture.Jump .TouchCardMark {
-   background-color: #22283b
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListButtonContainer .PlayWithFriendsButton {
+   min-height: 0
```

#### 20. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L169-L170` → after: `L105-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L105-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L105-L107) · [Before (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L169-L170)

```diff
- .TouchControlsCard .TouchCardPicture.Jump .TouchCardMark:after {
-   content: "⇧";
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .NewButton {
+   align-items: stretch;
+   display: flex;
```

#### 21. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L172-L174` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L109) · [Before (L172-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L172-L174)

```diff
-   inset: 0;
-   line-height: 2.1rem;
-   position: absolute
+   justify-content: center
```

#### 22. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L177-L181` → after: `L112-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L112-L113) · [Before (L177-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L177-L181)

```diff
- .TouchControlsCoach {
-   inset: 0;
-   pointer-events: none;
-   position: fixed;
-   z-index: 7
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .NewButton .ButtonBody {
+   padding: .4rem
```

#### 23. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L184-L185` → after: `L116-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L116-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L116-L123) · [Before (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L184-L185)

```diff
- .TouchControlsCoach.Covered {
-   visibility: hidden
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListInner {
+   align-items: stretch;
+   display: flex;
+   font-size: 1.3rem;
+   gap: 1rem;
+   min-width: 0;
+   overflow-x: auto;
+   scrollbar-width: none
```

#### 24. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L188-L192` → after: `L126-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L126-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L126-L136) · [Before (L188-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L188-L192)

```diff
- .TouchControlsCoach .TouchCoachTarget {
-   height: 7rem;
-   position: absolute;
-   transform: translate(-50%, -50%);
-   width: 7rem
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListInner .EverythingMenuTab {
+   align-items: center;
+   border-bottom: .2rem solid #d2d2d2;
+   cursor: pointer;
+   display: flex;
+   flex-shrink: 0;
+   gap: .4rem;
+   justify-content: center;
+   min-width: 6rem;
+   padding: 0 .5rem;
+   white-space: nowrap
```

#### 25. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L195-L199` → after: `L139-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L139-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L139-L143) · [Before (L195-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L195-L199)

```diff
- .TouchControlsCoach .TouchCoachRipple {
-   animation: TouchCoachRipple 1.4s ease-out infinite;
-   border: 4px solid #fcd373;
-   inset: 0;
-   position: absolute
+ @media(hover:hover) {
+   .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListInner .EverythingMenuTab:hover {
+     background-color: #394980;
+     border-bottom-color: #b3820e
+   }
```

#### 26. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L202-L205` → after: `L146-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L146-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L146-L148) · [Before (L202-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L202-L205)

```diff
- .TouchControlsCoach .TouchHand {
-   left: 40%;
-   top: 40%;
-   width: 4.5rem
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListInner .EverythingMenuTab.pad-focused {
+   background-color: #394980;
+   border-bottom-color: #b3820e
```

#### 27. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L208-L221` → after: `L151-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L151-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L151-L155) · [Before (L208-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L208-L221)

```diff
- .TouchControlsCoach .TouchCoachLabel {
-   background-color: rgba(38, 52, 93, .85);
-   border-radius: 0;
-   color: #fff;
-   font-size: 1.6rem;
-   font-weight: 700;
-   left: 50%;
-   max-width: calc(100vw - 12rem);
-   padding: .6rem 1.2rem;
-   position: absolute;
-   text-align: center;
-   top: 18%;
-   transform: translateX(-50%);
-   width: max-content
+ @media(hover:none) {
+   .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListInner .EverythingMenuTab:active {
+     background-color: #394980;
+     border-bottom-color: #b3820e
+   }
```

#### 28. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L224-L226` → after: `L158-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L158-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L158-L161) · [Before (L224-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L224-L226)

```diff
- .TouchControlsCoach .TouchCoachLabel .TouchCoachCount {
-   color: #fcd373;
-   margin-right: .7rem
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListInner .EverythingMenuTab.EverythingMenuTabActive {
+   background-color: #3c4b68;
+   border-bottom-color: #ffb914;
+   color: #ffb914
```

#### 29. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L229-L231` → after: `L164-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L164-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L164-L168) · [Before (L229-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L229-L231)

```diff
- .TouchControlsCoach.Step-move .TouchCoachTarget {
-   height: 4.5rem;
-   width: 4.5rem
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListInner .EverythingMenuTab[data-pressing] {
+   background-color: #2d384e;
+   border-bottom-color: #ffb914;
+   color: #ffb914;
+   transition: none
```

#### 30. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L234-L237` → after: `L171-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L171-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L171-L173) · [Before (L234-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L234-L237)

```diff
- .TouchControlsCoach.Step-move .TouchCoachTarget .TouchHand {
-   animation: TouchCoachPointLeft 1.2s ease-in-out infinite;
-   left: 0;
-   top: 0
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListInner .EverythingMenuTab .EverythingMenuTabKey {
+   font-size: .7em;
+   margin-bottom: 0
```

#### 31. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L240-L242` → after: `L176-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L176-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L176-L178) · [Before (L240-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L240-L242)

```diff
- .TouchControlsCoach.Step-look .TouchCoachTarget {
-   left: 68%;
-   top: 45%
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListInner .EverythingMenuTab.EverythingMenuTabCosmeticShop {
+   gap: .4rem;
+   position: relative
```

#### 32. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L245-L247` → after: `L181-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L181-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L181-L183) · [Before (L245-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L245-L247)

```diff
- .TouchControlsCoach.Step-look .TouchCoachTarget .TouchCoachRipple {
-   left: -3.5rem;
-   width: 14rem
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListInner .EverythingMenuTab.EverythingMenuTabCosmeticShop .EverythingMenuTabCosmeticShopText {
+   -webkit-text-fill-color: transparent;
+   font-weight: 800
```

#### 33. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L250-L251` → after: `L186-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L186-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L186-L205) · [Before (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L250-L251)

```diff
- .TouchControlsCoach.Step-look .TouchCoachTarget .TouchHand {
-   animation: TouchCoachSwipe 1.8s ease-in-out infinite
+ @supports(-webkit-mask-clip:text) {
+   .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListInner .EverythingMenuTab.EverythingMenuTabCosmeticShop .EverythingMenuTabCosmeticShopText {
+     -webkit-mask-clip: text;
+     -webkit-mask-image: linear-gradient(#000, #000);
+     min-width: min-content;
+     overflow: hidden;
+     position: relative
+   }
+ 
+   .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListInner .EverythingMenuTab.EverythingMenuTabCosmeticShop .EverythingMenuTabCosmeticShopText:before {
+     animation: rainbowShimmer 6s linear infinite;
+     background: linear-gradient(90deg, #ff6b9d, #ffa64d, gold, #7dd87d, #6bb5ff, #c084fc, #ff6b9d) 0 0/22.22222% 100%;
+     bottom: 0;
+     content: "";
+     left: -800%;
+     pointer-events: none;
+ ... (4 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L254-L256` → after: `L208-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L208-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L208-L214) · [Before (L254-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L254-L256)

```diff
- .TouchControlsCoach.Step-break .TouchCoachTarget {
-   left: 58%;
-   top: 46%
+ @supports not (-webkit-mask-clip:text) {
+   .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListInner .EverythingMenuTab.EverythingMenuTabCosmeticShop .EverythingMenuTabCosmeticShopText {
+     animation: rainbowShimmerPosition 1.5s linear infinite;
+     background: linear-gradient(90deg, #ff6b9d, #ffa64d, gold, #7dd87d, #6bb5ff, #c084fc, #ff6b9d) 0 0/200% 100%;
+     background-clip: text;
+     -webkit-background-clip: text
+   }
```

#### 35. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L259-L260` → after: `L217-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L217-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L217-L221) · [Before (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L259-L260)

```diff
- .TouchControlsCoach.Step-break .TouchCoachTarget .TouchHand {
-   animation: TouchCoachHold 1.6s ease-in-out infinite
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListInner .EverythingMenuTab.EverythingMenuTabCosmeticShop .EverythingMenuTabStoreDot {
+   background-color: #e94646;
+   flex-shrink: 0;
+   height: .7rem;
+   width: .7rem
```

#### 36. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L263-L264` → after: `L224-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L224-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L224-L225) · [Before (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L263-L264)

```diff
- .TouchControlsCoach.Step-done .TouchCoachLabel .TouchCoachCount {
-   color: #1dd06d
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListInner .EverythingMenuTab.EverythingMenuTabCosmeticShop .NewBadge {
+   flex-shrink: 0
```

#### 37. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L267-L270` → after: `L228-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L228-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L228-L233) · [Before (L267-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L267-L270)

```diff
- @keyframes TouchCoachRipple {
-   0% {
-     opacity: 1;
-     transform: scale(.6)
+ @media(max-width:600px), (orientation:portrait)and (max-width:1200px) {
+   .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList {
+     column-gap: .4rem;
+     flex-wrap: wrap;
+     height: auto;
+     row-gap: 0
```

#### 38. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L273-L275` → after: `L236-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L236-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L236-L238) · [Before (L273-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L273-L275)

```diff
-   to {
-     opacity: 0;
-     transform: scale(1.3)
+   .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListButtonContainer {
+     gap: .4rem;
+     height: max(4rem, 48px)
```

#### 39. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L279-L283` → after: `L241-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L241-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L241-L243) · [Before (L279-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L279-L283)

```diff
- @keyframes TouchCoachPointLeft {
- 
-   0%,
-   to {
-     transform: rotate(-90deg) translateY(0)
+   .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListButtonContainer .EverythingMenuBackButton {
+     min-width: 9rem;
+     width: min-content
```

#### 40. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L286-L287` → after: `L246-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L246-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L246-L247) · [Before (L286-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L286-L287)

```diff
-   50% {
-     transform: rotate(-90deg) translateY(-.8rem)
+   .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListButtonContainer.EverythingMenuTabListButtonContainerStart:has(>.PlayWithFriendsButton) {
+     display: contents
```

#### 41. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L293-L295` → after: `L250-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L250-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L250-L252) · [Before (L293-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L293-L295)

```diff
-   0%,
-   to {
-     transform: translateX(-4rem)
+   .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListButtonContainer.EverythingMenuTabListButtonContainerStart:has(>.PlayWithFriendsButton) .PlayWithFriendsButton {
+     height: 4rem;
+     order: 2
```

#### 42. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L298-L299` → after: `L255-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L255-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L255-L256) · [Before (L298-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L298-L299)

```diff
-   50% {
-     transform: translateX(4rem)
+   .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList:has(.PlayWithFriendsButton) .EverythingMenuTabListInner {
+     flex-basis: calc(100% - 44px - 0.4rem)
```

#### 43. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L305-L307` → after: `L259-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L259-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L259-L264) · [Before (L305-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L305-L307)

```diff
-   0%,
-   to {
-     transform: scale(1)
+   .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListInner {
+     flex: 1 0 100%;
+     gap: .3rem;
+     height: 4rem;
+     min-width: 0;
+     order: 1
```

#### 44. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L310-L312` → after: `L267-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L267-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L267-L273) · [Before (L310-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L310-L312)

```diff
-   30%,
-   80% {
-     transform: scale(.85)
+   .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListInner .EverythingMenuTab {
+     flex: 1 1 auto;
+     font-size: 1.2rem;
+     min-width: 0;
+     overflow: hidden;
+     padding: 0 .2rem;
+     white-space: nowrap
```

#### 45. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L316-L330` → after: `L277-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L277-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L277-L278) · [Before (L316-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L316-L330)

```diff
- .StarterGoalsCard {
-   background-color: rgba(38, 52, 93, .85);
-   border-radius: 0;
-   color: #fff;
-   font-size: 1rem;
-   max-height: 100%;
-   max-width: calc(100vw - 2rem);
-   overflow: hidden;
-   padding: .5rem .7rem;
-   pointer-events: none;
-   width: 16rem
- }
- 
- .StarterGoalsCard .StarterGoalsHeader {
-   color: #fcd373;
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuCloseButtonClickZone {
+   cursor: pointer;
```

#### 46. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L332-L335` → after: `L280-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L280-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L280-L286) · [Before (L332-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L332-L335)

```diff
-   font-size: .9rem;
-   font-weight: 700;
-   justify-content: space-between;
-   text-transform: uppercase
+   height: 4rem;
+   padding: max(1rem, 14px) max(1rem, 14px) 0 0;
+   position: absolute;
+   right: var(--notchRight);
+   top: var(--notchTop);
+   width: 7rem;
+   z-index: 3
```

#### 47. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L338-L344` → after: `L289-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L289-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L289-L294) · [Before (L338-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L338-L344)

```diff
- .StarterGoalsCard .StarterGoalsStep {
-   align-items: center;
-   animation: StarterGoalsNew .8s ease-out 1;
-   display: flex;
-   font-weight: 700;
-   gap: .6rem;
-   margin-top: .35rem
+ @media(pointer:coarse) {
+   .EverythingMenuContainer .EverythingMenu .EverythingMenuCloseButtonClickZone:before {
+     content: "";
+     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     position: absolute
+   }
```

#### 48. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L347-L350` → after: `L297-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L297-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L297-L301) · [Before (L347-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L347-L350)

```diff
- .StarterGoalsCard .StarterGoalsIcon {
-   flex: none;
-   height: 2.2rem;
-   width: 2.2rem
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuCloseButtonClickZone .EverythingMenuCloseButton {
+   flex-grow: 1;
+   font-size: 2.4rem;
+   min-height: 0;
+   min-width: 0
```

#### 49. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L353-L357` → after: `L304-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L304-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L304-L308) · [Before (L353-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L353-L357)

```diff
- .StarterGoalsCard .StarterGoalsHint {
-   color: #f2f2f2;
-   font-size: .85rem;
-   font-weight: 400;
-   margin-top: .1rem
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuCloseButtonClickZone.EverythingMenuCloseButtonInSlot {
+   padding: 0;
+   position: relative;
+   right: 0;
+   top: 0
```

#### 50. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L360-L361` → after: `L311-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L311-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L311-L316) · [Before (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L360-L361)

```diff
- .StarterGoalsCard.AllDone .StarterGoalsHeader {
-   color: #1dd06d
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuCloseButtonClickZone {
+   height: 100%;
+   padding-top: 0;
+   position: relative;
+   right: 0;
+   top: 0
```

#### 51. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L364-L366` → after: `L319-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L319-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L319-L321) · [Before (L364-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L364-L366)

```diff
- @keyframes StarterGoalsNew {
-   30% {
-     transform: scale(1.06)
+ @media(pointer:coarse) {
+   .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuCloseButtonClickZone {
+     padding-right: max(max(1rem, 14px), 40px - var(--notchRight))
```

#### 52. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L370-L376` → after: `L325-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L325-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L325-L328) · [Before (L370-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L370-L376)

```diff
- @keyframes HelperSlideKeyFrame {
-   0% {
-     transform: translateY(calc(-100% - 30px))
-   }
- 
-   33% {
-     transform: translateY(0)
+ @media(max-width:600px) {
+   .EverythingMenuContainer .EverythingMenu .EverythingMenuCloseButtonClickZone {
+     height: max(4rem, 48px);
+     width: 5.5rem
```

#### 53. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L379-L381` → after: `L332-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L332-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L332-L341) · [Before (L379-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L379-L381)

```diff
-   to {
-     transform: translateY(0)
-   }
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuBody {
+   align-items: center;
+   background-color: rgba(34, 44, 77, var(--everythingMenuBodyBackgroundOpacity));
+   box-sizing: border-box;
+   display: flex;
+   flex-direction: column;
+   flex-grow: 1;
+   justify-content: center;
+   padding-right: var(--notchRight);
+   width: 100vw
```

#### 54. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L384-L395` → after: `L344-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L344-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L344-L353) · [Before (L384-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L384-L395)

```diff
- @keyframes HelperSlideKeyFrameReverse {
-   0% {
-     transform: translateY(0)
-   }
- 
-   66% {
-     transform: translateY(0)
-   }
- 
-   to {
-     transform: translateY(calc(-100% - 30px))
-   }
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuBannerDiv {
+   align-items: center;
+   background-color: #1d2540;
+   contain: paint;
+   display: flex;
+   flex-shrink: 0;
+   height: min(15vh, 250px);
+   justify-content: center;
+   pointer-events: none;
+   width: 100%
```

#### 55. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L398-L409` → after: `L356-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L356-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L356-L358) · [Before (L398-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L398-L409)

```diff
- @keyframes ExpandNotification {
-   0% {
-     transform: scaleX(.05)
-   }
- 
-   33% {
-     transform: scaleX(.05)
-   }
- 
-   66% {
-     transform: scaleX(1)
-   }
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuBannerDiv.EverythingMenuBannerDivShop {
+   background-color: rgba(34, 44, 77, var(--everythingMenuBodyBackgroundOpacity));
+   justify-content: flex-end
```

#### 56. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L412-L423` → after: `L361-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L361-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L361-L362) · [Before (L412-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L412-L423)

```diff
- @keyframes CloseNotification {
-   0% {
-     transform: scaleX(1)
-   }
- 
-   33% {
-     transform: scaleX(1)
-   }
- 
-   66% {
-     transform: scaleX(1)
-   }
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuBannerDiv.EverythingMenuBannerDivShop .AdBannerContainer {
+   margin-right: max(0px, min(max(.5rem, var(--notchRight)), 100% - var(--ad-slot-width, 100%)*var(--ad-banner-scale, 1)))
```

#### 57. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L426-L429` → after: `L365-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L365-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L365-L367) · [Before (L426-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L426-L429)

```diff
- @keyframes textAppear {
-   0% {
-     opacity: 0
-   }
+ .EverythingMenuContainer .EverythingMenu:has(.ShopBodyBedwars) .EverythingMenuBannerDivShop {
+   pointer-events: auto
+ }
```

#### 58. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L431-L433` → after: `L369-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L369-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L369-L378) · [Before (L431-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L431-L433)

```diff
-   66% {
-     opacity: 0
-   }
+ .SettingsMenu {
+   color: #fff;
+   display: flex;
+   flex: 1 0 1rem;
+   overflow: hidden;
+   pointer-events: all;
+   position: relative;
+   width: 100%;
+   z-index: 2
+ }
```

#### 59. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L435-L437` → after: `L380-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L380-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L380-L385) · [Before (L435-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L435-L437)

```diff
-   to {
-     opacity: 1
-   }
+ .SettingsMenu .SettingsMenuRight {
+   align-items: center;
+   display: flex;
+   flex-direction: column;
+   font-size: 1.25rem;
+   overflow-y: scroll
```

#### 60. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L440-L443` → after: `L388-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L388-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L388-L397) · [Before (L440-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L440-L443)

```diff
- @keyframes textDisappear {
-   0% {
-     opacity: 1
-   }
+ .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner {
+   box-sizing: border-box;
+   display: flex;
+   flex-direction: column;
+   flex-grow: 1;
+   gap: .5rem;
+   max-width: 60rem;
+   padding: 2rem;
+   width: 100%
+ }
```

#### 61. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L445-L447` → after: `L399-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L399-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L399-L425) · [Before (L445-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L445-L447)

```diff
-   33% {
-     opacity: 0
-   }
+ .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBox {
+   --boxEdgeWidth: var(--oldUiEdge, 1px);
+   --boxRimWidth: var(--oldUiFlat, 0.15rem);
+   --boxStripDepth: var(--oldUiFlat, calc(0.25rem - 1px));
+   --boxLift: var(--oldUiFlat, 0.15rem);
+   --boxSink: min(0.15rem, var(--boxStripDepth));
+   --boxEdgeColour: #101010;
+   --boxRimColour: hsla(0, 0%, 96%, .12);
+   --boxStripColour: #1d2540;
+   --boxOffset: 0px;
+   --boxArt: none;
+   --boxArtOrigin: padding-box;
+   --boxArtPosition: 0 0;
+   --boxArtSize: auto;
+   --boxArtRepeat: repeat;
+   background-color: #2e3a66;
+ ... (11 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L449-L451` → after: `L427-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L427-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L427-L429) · [Before (L449-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L449-L451)

```diff
-   to {
-     opacity: 0
-   }
+ .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBox.SettingBoxFeatured,
+ .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBox.SettingBoxWarning {
+   --boxEdgeColour: #ffb914
```

#### 63. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L454-L457` → after: `L432-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L432-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L432-L434) · [Before (L454-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L454-L457)

```diff
- .Divider {
-   border-style: solid;
-   border-width: 2px;
-   width: 0
+ .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBox.SettingBoxDisabled {
+   opacity: .5;
+   pointer-events: none
```

#### 64. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L460-L462` → after: `L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L437) · [Before (L460-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L460-L462)

```diff
- .TopRightHelperBox {
-   align-items: center;
-   border-radius: 0;
+ .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBoxGroup {
```

#### 65. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L464-L468` → after: `L439-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L439-L440) · [Before (L464-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L464-L468)

```diff
-   flex-direction: row;
-   font-weight: 600;
-   justify-content: flex-end;
-   overflow: hidden;
-   z-index: 2
+   flex-direction: column;
+   gap: 0
```

#### 66. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L471-L475` → after: `L443-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L443-L444) · [Before (L471-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L471-L475)

```diff
- .LeftSide {
-   height: 100%;
-   position: relative;
-   text-align: center;
-   width: 27%
+ .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBoxGroup>.SettingBox {
+   box-shadow: inset var(--oldUiFlat, .15rem) 0 0 0 hsla(0, 0%, 96%, .12), inset calc(var(--oldUiFlat, .15rem)*-1) 0 0 0 hsla(0, 0%, 96%, .12)
```

#### 67. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L478-L483` → after: `L447-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L447-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L447-L448) · [Before (L478-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L478-L483)

```diff
- .HelperIcon {
-   color: #fff;
-   left: 50%;
-   position: absolute;
-   top: 50%;
-   transform: translateY(-50%) translateX(-50%)
+ .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBoxGroup>.SettingBox:first-of-type {
+   box-shadow: inset var(--oldUiFlat, .15rem) 0 0 0 hsla(0, 0%, 96%, .12), inset calc(var(--oldUiFlat, .15rem)*-1) 0 0 0 hsla(0, 0%, 96%, .12), inset 0 var(--oldUiFlat, .15rem) 0 0 hsla(0, 0%, 96%, .12)
```

#### 68. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L486-L493` → after: `L451-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L451-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L451-L452) · [Before (L486-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L486-L493)

```diff
- .RightSide {
-   background-color: rgba(38, 52, 93, .85);
-   height: 100%;
-   overflow: hidden;
-   position: relative;
-   text-overflow: clip;
-   transform-origin: left center;
-   width: 73%
+ .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBoxGroup>.SettingBox:last-of-type {
+   box-shadow: inset var(--oldUiFlat, .15rem) 0 0 0 hsla(0, 0%, 96%, .12), inset calc(var(--oldUiFlat, .15rem)*-1) 0 0 0 hsla(0, 0%, 96%, .12), inset 0 calc(var(--oldUiFlat, .15rem)*-1) 0 0 hsla(0, 0%, 96%, .12)
```

#### 69. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L496-L503` → after: `L455-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L455-L456) · [Before (L496-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L496-L503)

```diff
- .HelperText {
-   color: #fff;
-   padding: 10px;
-   position: absolute;
-   text-align: center;
-   top: 50%;
-   transform: translateY(-50%);
-   width: calc(100% - 20px)
+ .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBoxGroup>.SettingBox:only-of-type {
+   box-shadow: inset 0 0 0 var(--boxRimWidth) var(--boxRimColour), 0 max(0px, -1*var(--boxOffset)) 0 calc(var(--boxEdgeWidth)*-1) var(--boxStripColour), 0 max(0px, -1*var(--boxOffset)) 0 0 var(--boxEdgeColour), var(--oldUiDropShadow, 0 0 transparent)
```

#### 70. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L506-L507` → after: `L459-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L459-L460) · [Before (L506-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L506-L507)

```diff
- html {
-   --touch-hotbar-right-reserve: calc(var(--hud-inset-right) + 19.5rem + 4px)
+ .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBoxGroup>.SettingBox:not(:last-of-type) {
+   border-bottom: none
```

#### 71. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L510-L513` → after: `L463-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L463-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L463-L464) · [Before (L510-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L510-L513)

```diff
- @media(orientation:landscape)and (max-height:500px) {
-   html {
-     --touch-hotbar-right-reserve: calc(var(--hud-inset-right) + 21.375rem)
-   }
+ .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBoxGroup>.SettingBox:not(:first-of-type) {
+   border-top: none
```

#### 72. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L516-L519` → after: `L467-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L467-L468) · [Before (L516-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L516-L519)

```diff
- @property --touch-hotbar-ends-spare {
-   syntax: "<length>";
-   inherits: false;
-   initial-value: 0
+ .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .VerticalChunkLoadSlider .rangeslider {
+   width: 35%
```

#### 73. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L522-L525` → after: `L471-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L471-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L471-L477) · [Before (L522-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L522-L525)

```diff
- @property --touch-hotbar-row-reach {
-   syntax: "<length>";
-   inherits: false;
-   initial-value: 0
+ .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingsBoxWarning {
+   background-color: #ffb914;
+   border: 1px solid #ffb914;
+   color: #000;
+   font-size: 1rem;
+   padding: .4rem .5rem;
+   text-shadow: 0 0 0 #000
```

#### 74. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L528-L529` → after: `L480-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L480-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L480-L486) · [Before (L528-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L528-L529)

```diff
- html.TouchHotbar {
-   --touch-hotbar-row-reach: calc(calc(max(12px, var(--hud-safe-bottom, 0px)) + calc(-1 * var(--hud-hotbar-dy, 0) * var(--hud-viewport-height))) + max(clamp(40px, 5.5rem, 52px), min(max(min(24px, min(5.5rem, (100vw - calc(var(--hud-inset-left) + var(--hud-inset-right) + 2 * max(ca … [truncated]
+ .SettingsMenu .SettingsMenuRight .SettingsMenuRightFooter {
+   border-top: 2px solid hsla(0, 0%, 96%, .1);
+   box-sizing: border-box;
+   display: flex;
+   justify-content: flex-end;
+   padding: .5rem 1rem;
+   width: 100%
```

#### 75. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L532-L535` → after: `L489-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L489-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L489-L490) · [Before (L532-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L532-L535)

```diff
- @media(orientation:portrait) {
-   html.TouchHotbar {
-     --touch-hotbar-row-reach: calc(calc(max(12px, var(--hud-safe-bottom, 0px)) + calc(-1 * var(--hud-hotbar-dy, 0) * var(--hud-viewport-height))) + max(clamp(40px, 5.5rem, 52px), min(max(min(24px, min(5.5rem, calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5r … [truncated]
-   }
+ .SettingBoxWithButton {
+   gap: .5rem 1rem
```

#### 76. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L538-L539` → after: `L493-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L493-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L493-L498) · [Before (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L538-L539)

```diff
- html.TouchHotbarKeysAbove {
-   --touch-hotbar-row-reach: calc(calc(max(12px, var(--hud-safe-bottom, 0px)) + calc(-1 * var(--hud-hotbar-dy, 0) * var(--hud-viewport-height))) + min(max(min(24px, min(5.5rem, (100vw - calc(var(--hud-inset-left) + var(--hud-inset-right) + 2 * max(calc(calc(158px + var(--notchLeft … [truncated]
+ .SegmentedSettingRow,
+ .SettingBoxWithButton {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   justify-content: space-between
```

#### 77. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L542-L545` → after: `L501-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L501-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L501-L502) · [Before (L542-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L542-L545)

```diff
- @media(orientation:portrait) {
-   html.TouchHotbarKeysAbove {
-     --touch-hotbar-row-reach: calc(calc(max(12px, var(--hud-safe-bottom, 0px)) + calc(-1 * var(--hud-hotbar-dy, 0) * var(--hud-viewport-height))) + min(max(min(24px, min(5.5rem, calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - 1.8rem - (0px)) / 10)), m … [truncated]
-   }
+ .SegmentedSettingRow {
+   gap: .75rem
```

#### 78. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L548-L551` → after: `L505-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L505-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L505-L507) · [Before (L548-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L548-L551)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   html.TouchHotbarKeysAbove {
-     --touch-hotbar-row-reach: calc(calc(max(12px, var(--hud-safe-bottom, 0px)) + calc(-1 * var(--hud-hotbar-dy, 0) * var(--hud-viewport-height))) + min(max(min(24px, min(5.5rem, (calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - 1.8rem) / 10)), min(5.5rem, ( … [truncated]
-   }
+ .CheckboxContainer {
+   color: #fff;
+   cursor: pointer
```

#### 79. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L554-L561` → after: `L510-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L510-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L510-L512) · [Before (L554-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L554-L561)

```diff
- @media(orientation:portrait) {
-   html.TouchHotbar {
-     --touch-cluster-row-reach: calc(max(12px, var(--hud-safe-bottom, 0px)) + max(clamp(40px, 5.5rem, 52px), min(max(min(24px, min(5.5rem, calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - 1.8rem - (0px)) / 10)), min(5.5rem, calc(calc(100vw - var(--hud-i … [truncated]
-   }
- 
-   html.TouchHotbarKeysAbove {
-     --touch-cluster-row-reach: calc(max(12px, var(--hud-safe-bottom, 0px)) + min(max(min(24px, min(5.5rem, calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - 1.8rem - (0px)) / 10)), min(5.5rem, calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-ri … [truncated]
-   }
+ .CheckboxContainer .CheckboxInputAndText {
+   align-items: center;
+   display: flex
```

#### 80. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L564-L567` → after: `L515-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L515-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L515-L518) · [Before (L564-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L564-L567)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   html.TouchHotbarKeysAbove {
-     --touch-cluster-row-reach: calc(max(12px, var(--hud-safe-bottom, 0px)) + min(5.5rem, (calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - 1.8rem) / 10) + calc(4.4rem + 2px + 0.5rem))
-   }
+ .CheckboxContainer .CheckboxInputAndText .CheckboxText {
+   font-size: 1.25rem;
+   margin-left: 1rem;
+   text-align: left
```

#### 81. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L570-L572` → after: `L521-L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L521-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L521-L525) · [Before (L570-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L570-L572)

```diff
- html.TouchHotbar {
-   --hotbar-ends-width: calc((clamp(40px, 5.5rem, 52px) + 10px)*2);
-   --touch-hotbar-default-width: calc(10 * min(max(min(24px, min(5.5rem, (100vw - calc(calc(158px + var(--notchLeft) + var(--hud-inset-left) - var(--hud-auto-inset-left)) + var(--touch-hotbar-right-reserve)) - 1.8rem - (var(--hotbar-ends-width))) / 10)), min(5.5rem, (100vw - calc( … [truncated]
+ .CheckboxContainer .CheckboxInputAndText .CheckboxDescription {
+   color: #d2d2d2;
+   font-size: .9rem;
+   margin-left: 1rem;
+   text-align: left
```

#### 82. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L575-L578` → after: `L528-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L528-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L528-L530) · [Before (L575-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L575-L578)

```diff
- @media(orientation:portrait) {
-   html.TouchHotbar {
-     --touch-hotbar-default-width: calc(10*min(max(min(24px, min(5.5rem, calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - 1.8rem - (var(--hotbar-ends-width))) / 10)), min(5.5rem, calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) … [truncated]
-   }
+ .SettingsTextDiv {
+   font-size: 1.25rem;
+   margin-top: .7rem
```

#### 83. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L581-L582` → after: `L533-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L533-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L533-L534) · [Before (L581-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L581-L582)

```diff
- html.TouchHotbar.TouchHotbarKeysAbove {
-   --hotbar-ends-width: 0px
+ .SettingsTextInputCircleInfo {
+   margin-left: .7rem
```

#### 84. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L585-L586` → after: `L537-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L537-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L537-L542) · [Before (L585-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L585-L586)

```diff
- html.TouchHotbar body {
-   --touch-hotbar-slots-top: calc(calc(max(12px, var(--hud-inset-bottom)) + calc(-1 * var(--hud-hotbar-dy, 0) * var(--hud-viewport-height))) + min(max(min(24px, min(5.5rem, (100vw - calc(var(--hud-inset-left) + var(--hud-inset-right) + 2 * max(calc(calc(158px + var(--notchLeft) +  … [truncated]
+ .SettingsTextInput {
+   font-size: 1.1rem;
+   margin-top: 1rem;
+   padding: .8rem;
+   text-align: start;
+   width: 25rem
```

#### 85. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L589-L592` → after: `L545-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L545-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L545-L546) · [Before (L589-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L589-L592)

```diff
- @media(orientation:portrait) {
-   html.TouchHotbar body {
-     --touch-hotbar-slots-top: calc(calc(max(12px, var(--hud-inset-bottom)) + calc(-1 * var(--hud-hotbar-dy, 0) * var(--hud-viewport-height))) + min(max(min(24px, min(5.5rem, calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - 1.8rem - (0px)) / 10)), min(5 … [truncated]
-   }
+ .SliderText {
+   color: #fff
```

#### 86. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L595-L598` → after: `L549-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L549-L550) · [Before (L595-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L595-L598)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   html.TouchHotbar body {
-     --touch-hotbar-slots-top: calc(calc(max(12px, var(--hud-inset-bottom)) + calc(-1 * var(--hud-hotbar-dy, 0) * var(--hud-viewport-height))) + min(max(min(24px, min(5.5rem, (calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - 1.8rem) / 10)), min(5.5rem, (calc … [truncated]
-   }
+ .SettingsSlider {
+   margin: auto
```

#### 87. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L601-L602` → after: `L553-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L553-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L553-L558) · [Before (L601-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L601-L602)

```diff
- html.TouchHotbar body {
-   --touch-hotbar-bars-reach: calc(var(--touch-hotbar-slots-top) + 4.9rem + 2px)
+ .SliderHeader {
+   align-items: center;
+   display: flex;
+   gap: .75rem;
+   justify-content: space-between;
+   min-height: 2rem
```

#### 88. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L605-L607` → after: `L561-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L561-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L561-L563) · [Before (L605-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L605-L607)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   html.TouchHotbarKeysAbove body {
-     --touch-hotbar-keys-above-reach: calc(var(--touch-hotbar-slots-top) + 166px + clamp(40px, 5.5rem, 52px)*2)
+ @media(pointer:coarse) {
+   .SliderHeader {
+     min-height: 44px
```

#### 89. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L611-L613` → after: `L567-L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L567-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L567-L568) · [Before (L611-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L611-L613)

```diff
- html.TouchHotbarKeysAbove.TouchHotbarHasBag body,
- html.TouchHotbarKeysAbove.TouchHotbarHasShop body {
-   --touch-hotbar-open-keys-reach: calc(var(--touch-hotbar-slots-top) + 10px + 1.9rem + clamp(40px, 5.5rem, 52px)*2)
+ .SliderHeader .SliderText {
+   min-width: 0
```

#### 90. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L616` → after: `L571-L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L571-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L571-L574) · [Before (L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L616)

```diff
- @media(orientation:portrait)and (max-width:600px) {
+ .SliderHeader .SecondaryButton {
+   flex-shrink: 0;
+   font-size: 1rem
+ }
```

#### 91. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L618-L620` → after: `L576-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L576-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L576-L580) · [Before (L618-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L618-L620)

```diff
-   html.TouchHotbarKeysAbove.TouchHotbarHasBag body,
-   html.TouchHotbarKeysAbove.TouchHotbarHasShop body {
-     --touch-hotbar-open-keys-reach: calc(var(--touch-hotbar-slots-top) + 4.9rem + 12px + clamp(40px, 5.5rem, 52px)*2)
+ @media(pointer:coarse) {
+   .SliderHeader .SecondaryButton {
+     box-sizing: border-box;
+     min-height: 44px;
+     min-width: 44px
```

#### 92. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L624-L625` → after: `L584-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L584-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L584-L585) · [Before (L624-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L624-L625)

```diff
- :root {
-   --touch-hotbar-ends-spare: calc(min(max(min(24px, min(5.5rem, (100vw - calc(var(--hud-inset-left) + var(--hud-inset-right) + 2 * max(calc(calc(158px + var(--notchLeft) + var(--hud-inset-left) - var(--hud-auto-inset-left)) - var(--hud-inset-left)), calc(calc(12.75 * clamp(1rem,  … [truncated]
+ .SliderDiv {
+   margin: auto
```

#### 93. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L628-L631` → after: `L588-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L588-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L588-L589) · [Before (L628-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L628-L631)

```diff
- @media(orientation:landscape)and (max-height:500px) {
-   :root {
-     --touch-hotbar-ends-spare: calc(min(max(min(24px, min(5.5rem, (100vw - calc(var(--hud-inset-left) + var(--hud-inset-right) + 2 * max(calc(calc(158px + var(--notchLeft) + var(--hud-inset-left) - var(--hud-auto-inset-left)) - var(--hud-inset-left)), calc(calc(12.75 * clamp(1rem … [truncated]
-   }
+ .SliderCapped .rangeslider {
+   background-image: linear-gradient(to right, transparent calc(16px + (100% - 32px)*var(--slider-selectable)), hsla(0, 0%, 51%, .5) calc(16px + (100% - 32px)*var(--slider-selectable)))
```

#### 94. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L634-L637` → after: `L592-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L592-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L592-L594) · [Before (L634-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L634-L637)

```diff
- @media(orientation:portrait) {
-   :root {
-     --touch-hotbar-ends-spare: calc(min(max(min(24px, min(5.5rem, calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - 1.8rem - (calc(2 * (clamp(40px, 5.5rem, 52px) + 10px)))) / 10)), min(5.5rem, calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-ri … [truncated]
-   }
+ .SettingNote {
+   color: #d2d2d2;
+   font-size: 1rem
```

#### 95. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L640-L643` → after: `L597-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L597-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L597-L598) · [Before (L640-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L640-L643)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   :root {
-     --touch-hotbar-ends-spare: -1px
-   }
+ .CheckboxContainer .SettingNote {
+   margin-top: .4rem
```

#### 96. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L646-L650` → after: `L601-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L601-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L601-L604) · [Before (L646-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L646-L650)

```diff
- html.TouchHotbar .BottomMiddleElements {
-   --hotbar-slot: min(max(min(24px, min(5.5rem, (100vw - calc(var(--hud-inset-left) + var(--hud-inset-right) + 2 * max(calc(calc(158px + var(--notchLeft) + var(--hud-inset-left) - var(--hud-auto-inset-left)) - var(--hud-inset-left)), var(--touch-keys-room))) - 1.8rem - (var(--hotb … [truncated]
-   --hotbar-slots-width: calc(var(--hotbar-slot)*10 + 1.8rem);
-   --hotbar-row-shift: calc(clamp(min(calc((var(--hotbar-slots-width) + var(--hotbar-ends-width)) / 2), calc(100vw - var(--hud-inset-left) - var(--hud-inset-right)) / 2), min(max(calc(100vw - var(--hud-inset-left) - var(--hud-inset-right)) / 2, calc(calc(158px + var(--notchLeft) + … [truncated]
-   left: calc(-.75rem + var(--hotbar-row-shift) + var(--hud-hotbar-dx, 0)*100vw);
+ .rangeslider {
+   background: #171d33;
+   border-radius: 0;
+   margin: 20px 0;
```

#### 97. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L652` → after: `L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L606) · [Before (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L652)

```diff
-   top: calc(var(--hud-hotbar-dy, 0)*var(--hud-viewport-height))
+   touch-action: none
```

#### 98. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L655-L659` → after: `L609-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L609-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L609-L613) · [Before (L655-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L655-L659)

```diff
- @media(orientation:portrait) {
-   html.TouchHotbar .BottomMiddleElements {
-     --hotbar-slot: min(max(min(24px, min(5.5rem, calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 3.3rem - var(--hotbar-ends-width))/10)), min(5.5rem, calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 3.3rem - var(--hotbar-ends-width))/10) * var(--hud-hot … [truncated]
-     --hotbar-row-shift: 0px
-   }
+ .rangeslider,
+ .rangeslider .rangeslider__fill {
+   border-radius: 0;
+   box-shadow: inset 0 1px 3px rgba(0, 0, 0, .4);
+   display: block
```

#### 99. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L662-L664` → after: `L616-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L616-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L616-L630) · [Before (L662-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L662-L664)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   html.TouchHotbar .BottomMiddleElements {
-     --hotbar-slot: min(max(min(24px, min(5.5rem, (calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - 1.8rem)/10)), min(5.5rem, (calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - 1.8rem)/10) * var(--hud-hotbar-scale, 1)), (calc(100vw - va … [truncated]
+ .rangeslider .rangeslider__handle {
+   background: #f6f6f6;
+   border: 1px solid #101010;
+   border-radius: 0;
+   box-shadow: 0 1px 3px rgba(0, 0, 0, .4), 0 -1px 3px rgba(0, 0, 0, .4);
+   cursor: pointer;
+   display: inline-block;
+   position: absolute
+ }
+ 
+ @media(pointer:coarse) {
+   .rangeslider .rangeslider__handle:before {
+     content: "";
+     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     position: absolute
```

#### 100. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L668-L669` → after: `L634-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L634-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L634-L635) · [Before (L668-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L668-L669)

```diff
- html.TouchHotbar:not(.TouchHotbarKeysAbove) .BottomMiddleElements {
-   min-height: calc(clamp(40px, 5.5rem, 52px) + max(0px, 12px - var(--hud-inset-bottom)))
+ .rangeslider .rangeslider__handle .rangeslider__active {
+   opacity: 1
```

#### 101. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L672-L4686` → after: `L638-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L638-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L638-L639) · [Before (L672-L4686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L672-L4686)

```diff
- @media(min-width:601px), (orientation:landscape) {
-   html.TouchHotbar.TouchHotbarKeysAbove .BottomMiddleElements {
-     --hotbar-keys-reach: calc(clamp(40px, 5.5rem, 52px) + 8px);
-     padding-top: calc(clamp(40px, 5.5rem, 52px)*2 + 10px)
-   }
- 
-   html.TouchHotbar.TouchHotbarKeysAbove .BottomMiddleElements>.BottomScreenMessage {
-     margin-bottom: calc(clamp(40px, 5.5rem, 52px)*2 + 6px)
-   }
- 
-   html.TouchHotbar.TouchHotbarKeysAbove:not(.HudMove-inventory):not(.HudLocked-inventory) .BottomMiddleElements:not(.TouchInventoryOpen),
-   html.TouchHotbar.TouchHotbarKeysAbove:not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop):not(.HudMove-bag) .BottomMiddleElements.TouchInventoryOpen:not(.KeysAboveUp):not(:has(.ShieldBar)) {
-     --hotbar-keys-reach: calc(var(--touch-keys-above-shift, 0px) + clamp(40px, 5.5rem, 52px) + 8px)
-   }
- 
-   html.TouchHotbar.TouchHotbarKeysAbove:not(.HudMove-inventory):not(.HudLocked-inventory) .BottomMiddleElements:not(.TouchInventoryOpen) .HotBarContainer.Touch.KeysAbove .TouchInventoryKeys,
- ... (3999 more removed lines; see GitHub link above)
+ .rangeslider .rangeslider__handle-tooltip {
+   background-color: #394980;
```

#### 102. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L4688-L4882` → after: `L641-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L641-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L641-L644) · [Before (L4688-L4882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L4688-L4882)

```diff
-   display: flex;
-   font-size: 1.5vmin;
-   margin: .75vmin .75vmin .75vmin auto;
-   padding: 0 .75vmin;
-   width: -moz-fit-content;
-   width: fit-content
- }
- 
- .Killfeed .IndividualKillWrapper .KillfeedKillerName {
-   margin: 0 .75vmin 0 1.25vmin
- }
- 
- .Killfeed .IndividualKillWrapper .KillfeedItem {
-   height: 5vmin;
-   margin: 0 .75vmin;
-   width: 5vmin
- ... (179 more removed lines; see GitHub link above)
+   display: inline-block;
+   font-size: 14px;
+   font-weight: 400;
+   height: 40px;
```

#### 103. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L4886-L4888` → after: `L648-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L648-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L648-L649) · [Before (L4886-L4888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L4886-L4888)

```diff
-   top: .9em;
-   transform: translateX(-50%);
-   white-space: nowrap
+   transform: translate3d(-50%, 0, 0);
+   width: 40px
```

#### 104. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L4891-L4894` → after: `L652-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L652-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L652-L655) · [Before (L4891-L4894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L4891-L4894)

```diff
- .DirectionArrows .DirectionArrowLabel .IndividualText,
- .DirectionArrows .DirectionArrowLabel .TextFromServer {
-   display: inline;
-   white-space: nowrap
+ .rangeslider .rangeslider__handle-tooltip span {
+   display: inline-block;
+   line-height: 100%;
+   margin-top: 12px
```

#### 105. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L4897-L4900` → after: `L658-L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L658-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L658-L660) · [Before (L4897-L4900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L4897-L4900)

```diff
- .DirectionArrows .DirectionArrowDistance {
-   font-size: .9em;
-   left: 50%;
-   opacity: .8;
+ .rangeslider .rangeslider__handle-tooltip:after {
+   content: " ";
+   height: 0;
```

#### 106. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L4902-L4948` → after: `L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L662) · [Before (L4902-L4948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L4902-L4948)

```diff
-   text-align: center;
-   top: .9em;
-   transform: translateX(-50%);
-   white-space: nowrap
- }
- 
- .DirectionArrows .DirectionArrowLabel+.DirectionArrowDistance {
-   top: 3em
- }
- 
- .BottomRightElements {
-   container-type: inline-size;
-   align-items: flex-end;
-   display: flex;
-   flex: 1 1;
-   flex-direction: column;
- ... (31 more removed lines; see GitHub link above)
+   width: 0
```

#### 107. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L4951-L4956` → after: `L665-L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L665-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L665-L666) · [Before (L4951-L4956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L4951-L4956)

```diff
- .BottomLeftElements.Touch>.EffectInfosWrapper {
-   --effects-scale: var(--hud-effects-scale, 1);
-   --effects-keys-above-reach: 0px;
-   bottom: 158px;
-   left: .75rem;
-   position: absolute
+ .rangeslider-horizontal {
+   height: 12px
```

#### 108. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L4959-L4962` → after: `L669-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L669-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L669-L672) · [Before (L4959-L4962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L4959-L4962)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   html.TouchHotbarKeysAbove .BottomLeftElements.Touch>.EffectInfosWrapper {
-     --effects-keys-above-reach: calc(max(12px, var(--hud-inset-bottom)) + min(5.5rem, (calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - 1.8rem) / 10) + 160px + calc(2 * clamp(40px, 5.5rem, 52px) + 6px))
-   }
+ .rangeslider-horizontal .rangeslider__fill {
+   background-color: #2e80ee;
+   height: 100%;
+   top: 0
```

#### 109. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L4965-L4968` → after: `L675-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L675-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L675-L679) · [Before (L4965-L4968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L4965-L4968)

```diff
- @media(orientation:portrait) {
-   .BottomLeftElements.Touch>.EffectInfosWrapper {
-     bottom: calc(max(185px, var(--effects-keys-above-reach)) + 8px)
-   }
+ .rangeslider-horizontal .rangeslider__handle {
+   height: 30px;
+   top: 50%;
+   transform: translate3d(-50%, -50%, 0);
+   width: 30px
```

#### 110. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L4971-L4983` → after: `L682-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L682-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L682-L691) · [Before (L4971-L4983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L4971-L4983)

```diff
- .InGameUi:has(.TouchMovementWrapper:not(.Hidden) .TouchSprintHit) .BottomLeftElements.Touch>.EffectInfosWrapper {
-   --sprint-key: calc(clamp(1rem, 1.45vw, 1.5rem)*4*1);
-   --sprint-gap: 16px;
-   --sprint-dir-x: 0;
-   --sprint-dir-y: 1;
-   --sprint-stick-radius: max(30px, 50px * 1);
-   --sprint-home-base: 100px;
-   --sprint-home-x: clamp(var(--sprint-stick-radius), calc(var(--notchLeft) + var(--hud-inset-left) - var(--hud-auto-inset-left) + 90px) + 0 * 100vw, 100vw - var(--sprint-stick-radius));
-   --sprint-home-bottom: clamp(var(--sprint-stick-radius), var(--sprint-home-base) + var(--hud-inset-bottom) - var(--hud-auto-inset-bottom) - 0 * var(--hud-viewport-height), var(--hud-viewport-height) - var(--sprint-stick-radius));
-   --sprint-reach: calc(var(--sprint-stick-radius) + var(--sprint-gap) + var(--sprint-key)/2);
-   --sprint-left: clamp(0px, var(--sprint-home-x) + var(--sprint-dir-x) * var(--sprint-reach) - var(--sprint-key)/2, 100vw - var(--sprint-key));
-   --sprint-bottom: clamp(0px, var(--sprint-home-bottom) + var(--sprint-dir-y) * var(--sprint-reach) - var(--sprint-key)/2, var(--hud-viewport-height) - var(--sprint-key));
-   --sprint-top: calc(var(--sprint-bottom) + var(--sprint-key))
+ .rangeslider-horizontal .rangeslider__handle:after {
+   background-color: #d2d2d2;
+   box-shadow: inset 0 1px 3px rgba(0, 0, 0, .4), inset 0 -1px 3px rgba(0, 0, 0, .4);
+   content: " ";
+   height: 16px;
+   left: 50%;
+   position: absolute;
+   top: 50%;
+   transform: translate(-50%, -50%);
+   width: 16px
```

#### 111. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L4986-L4989` → after: `L694-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L694-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L694-L695) · [Before (L4986-L4989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L4986-L4989)

```diff
- @media(orientation:portrait) {
-   .InGameUi:has(.TouchMovementWrapper:not(.Hidden) .TouchSprintHit) .BottomLeftElements.Touch>.EffectInfosWrapper {
-     --sprint-home-base: 135px
-   }
+ .rangeslider-horizontal .rangeslider__handle-tooltip {
+   top: -55px
```

#### 112. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L4992-L4997` → after: `L698-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L698-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L698-L704) · [Before (L4992-L4997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L4992-L4997)

```diff
- @media(orientation:landscape)and (max-height:500px) {
-   .InGameUi:has(.TouchMovementWrapper:not(.Hidden) .TouchSprintHit) .BottomLeftElements.Touch>.EffectInfosWrapper {
-     --sprint-key: 40px;
-     --sprint-dir-x: 0.7071;
-     --sprint-dir-y: 0.7071
-   }
+ .rangeslider-horizontal .rangeslider__handle-tooltip:after {
+   border-left: 8px solid transparent;
+   border-right: 8px solid transparent;
+   border-top: 8px solid #394980;
+   bottom: -8px;
+   left: 50%;
+   transform: translate3d(-50%, 0, 0)
```

#### 113. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5000-L5004` → after: `L707-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L707-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L707-L711) · [Before (L5000-L5004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5000-L5004)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   .InGameUi:has(.TouchMovementWrapper:not(.Hidden) .TouchSprintHit) .BottomLeftElements.Touch>.EffectInfosWrapper {
-     --sprint-key: calc(min(10px, 2.9vw)*4*1);
-     --sprint-reach: calc(calc(max(12px, var(--hud-inset-bottom)) + min(5.5rem, (calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - 1.8rem) / 10) + 160px + calc(2 * clamp(40px, 5.5rem, 52px) + 6px)) + var(--sprint-gap) + var(--sprint-key) / 2 - (var(--sprint-h … [truncated]
-   }
+ .rangeslider-vertical {
+   background-color: transparent;
+   height: 150px;
+   margin: 20px auto;
+   max-width: 10px
```

#### 114. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5007-L5008` → after: `L714-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L714-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L714-L716) · [Before (L5007-L5008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5007-L5008)

```diff
- .InGameUi:has(.TouchMovementWrapper:not(.Hidden) .TouchSprintHit) .BottomLeftElements.Touch>.EffectInfosWrapper {
-   bottom: max(158px, var(--sprint-top) + 8px)
+ .rangeslider-vertical .rangeslider__fill,
+ .rangeslider-vertical .rangeslider__handle {
+   position: absolute
```

#### 115. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5011-L5014` → after: `L719-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L719-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L719-L723) · [Before (L5011-L5014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5011-L5014)

```diff
- @media(orientation:portrait) {
-   .InGameUi:has(.TouchMovementWrapper:not(.Hidden) .TouchSprintHit) .BottomLeftElements.Touch>.EffectInfosWrapper {
-     bottom: max(max(185px, var(--effects-keys-above-reach)) + 8px, var(--sprint-top) + 8px)
-   }
+ .rangeslider-vertical .rangeslider__fill {
+   background-color: #2e80ee;
+   bottom: 0;
+   box-shadow: none;
+   width: 100%
```

#### 116. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5017-L5018` → after: `L726-L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L726-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L726-L730) · [Before (L5017-L5018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5017-L5018)

```diff
- .InGameUi:has(.TouchMovementWrapper:not(.Hidden) .TouchSprintHit.AtHome) .BottomLeftElements.Touch>.EffectInfosWrapper {
-   --sprint-reach: 0px
+ .rangeslider-vertical .rangeslider__handle {
+   box-shadow: none;
+   height: 10px;
+   left: -10px;
+   width: 30px
```

#### 117. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5021-L5024` → after: `L733-L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L733-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L733-L736) · [Before (L5021-L5024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5021-L5024)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   .InGameUi:has(.TouchMovementWrapper:not(.Hidden) .TouchSprintHit.AtHome) .BottomLeftElements.Touch>.EffectInfosWrapper {
-     --sprint-bottom: clamp(0px, max(var(--sprint-home-bottom) - var(--sprint-key)/2, var(--sprint-bars-reach, 0px) + 4px), var(--hud-viewport-height) - var(--sprint-key))
-   }
+ .rangeslider-vertical .rangeslider__handle-tooltip {
+   left: -100%;
+   top: 50%;
+   transform: translate3d(-50%, -50%, 0)
```

#### 118. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5027-L5028` → after: `L739-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L739-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L739-L744) · [Before (L5027-L5028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5027-L5028)

```diff
- .HudMove-effects .BottomLeftElements.Touch>.EffectInfosWrapper {
-   translate: calc(var(--hud-effects-dx, 0)*100vw) calc(var(--hud-effects-dy, 0)*var(--hud-viewport-height))
+ .rangeslider-vertical .rangeslider__handle-tooltip:after {
+   border-bottom: 8px solid transparent;
+   border-left: 8px solid #394980;
+   border-top: 8px solid transparent;
+   left: 100%;
+   top: 12px
```

#### 119. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5031-L5032` → after: `L747-L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L747-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L747-L748) · [Before (L5031-L5032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5031-L5032)

```diff
- .HudHide-effects .BottomLeftElements.Touch>.EffectInfosWrapper>.EffectInfo {
-   display: none
+ .rangeslider-reverse.rangeslider-horizontal .rangeslider__fill {
+   right: 0
```

#### 120. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5035-L5036` → after: `L751-L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L751-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L751-L753) · [Before (L5035-L5036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5035-L5036)

```diff
- .EffectInfosWrapper .EffectInfo {
-   display: flex
+ .rangeslider-reverse.rangeslider-vertical .rangeslider__fill {
+   bottom: inherit;
+   top: 0
```

#### 121. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5039-L5041` → after: `L756-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L756-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L756-L757) · [Before (L5039-L5041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5039-L5041)

```diff
- .EffectInfosWrapper .EffectInfo .EffectInfoIcon {
-   height: calc(4rem*var(--effects-scale, 1));
-   width: calc(4rem*var(--effects-scale, 1))
+ .rangeslider__labels {
+   position: relative
```

#### 122. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5044` → after: `L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L760) · [Before (L5044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5044)

```diff
- .EffectInfosWrapper .EffectInfo .EffectInfoIcon.GameIcon>* {
+ .rangeslider-vertical .rangeslider__labels {
```

#### 123. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5046-L5067` → after: `L762-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L762-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L762-L765) · [Before (L5046-L5067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5046-L5067)

```diff
-   width: 100%
- }
- 
- .EffectInfosWrapper .EffectInfo .EffectInfoNameWrapper {
-   display: flex;
-   flex-direction: row
- }
- 
- .EffectInfosWrapper .EffectInfo .EffectInfoNameWrapper .EffectInfoName {
-   font-size: calc(1.5rem*var(--effects-scale, 1));
-   padding-right: calc(.5rem*var(--effects-scale, 1))
- }
- 
- .EffectInfosWrapper .EffectInfo .EffectInfoDuration {
-   font-size: calc(1.25rem*var(--effects-scale, 1))
- }
- ... (6 more removed lines; see GitHub link above)
+   left: 10px;
+   list-style-type: none;
+   margin: 0 0 0 24px;
+   padding: 0;
```

#### 124. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5069-L5129` → after: `L767-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L767-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L767-L768) · [Before (L5069-L5129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5069-L5129)

```diff
-   z-index: 6
- }
- 
- .TopScreenCurrencies {
-   color: #fff;
-   display: flex;
-   flex-direction: row;
-   font-size: 3vmin;
-   height: -moz-fit-content;
-   height: fit-content;
-   width: -moz-fit-content;
-   width: fit-content
- }
- 
- .TopScreenCurrencyDiv {
-   background-color: #394980;
- ... (45 more removed lines; see GitHub link above)
+   text-align: left;
+   width: 250px
```

#### 125. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5132-L5137` → after: `L771-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L771-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L771-L773) · [Before (L5132-L5137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5132-L5137)

```diff
- .MenuHeaderCategory {
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   margin: 1.5vmin;
-   padding: .8vmin 1.5vmin;
-   text-shadow: 1px 1px 1px #000
+ .rangeslider-vertical .rangeslider__labels .rangeslider__label-item {
+   position: absolute;
+   transform: translate3d(0, -50%, 0)
```

#### 126. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5140-L5144` → after: `L776-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L776-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L776-L785) · [Before (L5140-L5144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5140-L5144)

```diff
- .MenuCategoryContainer {
-   border-radius: 0;
-   display: flex;
-   flex-direction: column;
-   margin: 1.5vmin
+ .rangeslider-vertical .rangeslider__labels .rangeslider__label-item:before {
+   background: #000;
+   content: "";
+   height: 2px;
+   left: -14px;
+   position: absolute;
+   top: 50%;
+   transform: translateY(-50%);
+   width: 10px;
+   z-index: -1
```

#### 127. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5147-L5148` → after: `L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L788) · [Before (L5147-L5148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5147-L5148)

```diff
- .UnselectedHeaderCat {
-   background-color: #394980;
+ .rangeslider__labels .rangeslider__label-item {
```

#### 128. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5150-L5207` → after: `L790-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L790-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L790-L794) · [Before (L5150-L5207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5150-L5207)

```diff
-   transition: transform .2s
- }
- 
- @media(hover:hover) {
-   .UnselectedHeaderCat:hover {
-     transform: scale(1.1)
-   }
- }
- 
- .UnselectedHeaderCat.pad-focused {
-   transform: scale(1.1)
- }
- 
- @media(hover:none) {
-   .UnselectedHeaderCat:active {
-     transform: scale(1.1)
- ... (42 more removed lines; see GitHub link above)
+   display: inline-block;
+   font-size: 14px;
+   position: absolute;
+   top: 10px;
+   transform: translate3d(-50%, 0, 0)
```

#### 129. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5210-L5217` → after: `L797-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L797-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L797-L800) · [Before (L5210-L5217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5210-L5217)

```diff
- .Task {
-   background-color: #394980;
-   border-radius: 0;
-   display: flex;
-   flex-direction: row;
-   justify-content: space-between;
-   margin-bottom: 1.5vmin;
-   padding: .7vmin 1.5vmin
+ .AlternativeDomainsTitle {
+   color: #f6f6f6;
+   font-size: 1.4rem;
+   margin-bottom: 1rem
```

#### 130. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5220-L5221` → after: `L803-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L803-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L803-L806) · [Before (L5220-L5221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5220-L5221)

```diff
- .Task:last-of-type {
-   margin-bottom: 0
+ .AlternativeDomainsList {
+   display: flex;
+   flex-wrap: wrap;
+   gap: .75rem
```

#### 131. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5224-L5226` → after: `L809-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L809-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L809-L812) · [Before (L5224-L5226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5224-L5226)

```diff
- .Task+.Task {
-   margin-top: 0
- }
+ @media(forced-colors:active) {
+   .rangeslider {
+     border: 1px solid CanvasText
+   }
```

#### 132. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5228-L5231` → after: `L814-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L814-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L814-L817) · [Before (L5228-L5231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5228-L5231)

```diff
- .TaskDescDiv {
-   margin-right: .8vmin;
-   width: 60%
- }
+   .rangeslider .rangeslider__fill {
+     background-color: Highlight;
+     forced-color-adjust: none
+   }
```

#### 133. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5233-L5236` → after: `L819-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L819-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L819-L823) · [Before (L5233-L5236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5233-L5236)

```diff
- .TaskDescDiv,
- .TaskProgress {
-   align-items: center;
-   display: flex
+   .rangeslider .rangeslider__handle {
+     background: ButtonText;
+     border-color: Canvas;
+     forced-color-adjust: none
+   }
```

#### 134. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5239-L5244` → after: `L826-L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L826-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L826-L830) · [Before (L5239-L5244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5239-L5244)

```diff
- .TaskProgress {
-   background-color: #1a1f2e;
-   border-radius: 0;
-   justify-content: center;
-   position: relative;
-   width: 40%
+ .Menu .MenuSideBar.MenuSidebarScrollColumn {
+   overflow: hidden;
+   padding-bottom: 0;
+   padding-top: 0;
+   position: relative
```

#### 135. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5247-L5255` → after: `L833-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L833-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L833-L839) · [Before (L5247-L5255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5247-L5255)

```diff
- .TaskProgressForeground {
-   background-color: #ffb914;
-   border-radius: 0;
-   height: 90%;
-   left: 1%;
-   min-width: 3vmin;
-   position: absolute;
-   top: 5%;
-   transition: width .5s
+ .Menu .MenuSideBar.MenuSidebarScrollColumn .MenuSidebarScroll {
+   flex: 1 1;
+   gap: 0;
+   min-height: 0;
+   overflow-x: hidden;
+   overflow-y: auto;
+   scroll-padding-block: 2rem
```

#### 136. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5258-L5262` → after: `L842-L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L842-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L842-L845) · [Before (L5258-L5262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5258-L5262)

```diff
- .TaskProgressText {
-   color: #fff;
-   margin: auto;
-   text-shadow: -1px -1px 0 #0f0f0f, -1px 0 0 #0f0f0f, -1px 1px 0 #0f0f0f, 0 -1px 0 #0f0f0f, 0 0 0 #0f0f0f, 0 1px 0 #0f0f0f, 1px -1px 0 #0f0f0f, 1px 0 0 #0f0f0f, 1px 1px 0 #0f0f0f;
-   z-index: 1
+ .Menu .MenuSideBar.MenuSidebarScrollColumn .MenuSidebarScroll:after,
+ .Menu .MenuSideBar.MenuSidebarScrollColumn .MenuSidebarScroll:before {
+   content: "";
+   flex: 0 0 4rem
```

#### 137. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5265-L5268` → after: `L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L848) · [Before (L5265-L5268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5265-L5268)

```diff
- .TaskProgressText .svg-inline--fa,
- .TaskProgressText.svg-inline--fa {
-   paint-order: stroke fill
- }
+ @media(pointer:fine) {
```

#### 138. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5270-L5275` → after: `L850-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L850-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L850-L853) · [Before (L5270-L5275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5270-L5275)

```diff
- .TaskProgressText .svg-inline--fa path:only-of-type,
- .TaskProgressText.svg-inline--fa path:only-of-type {
-   stroke: #0f0f0f;
-   vector-effect: non-scaling-stroke;
-   stroke-width: 2px;
-   stroke-linejoin: round
+   .Menu .MenuSideBar.MenuSidebarScrollColumn .MenuSidebarScroll:after,
+   .Menu .MenuSideBar.MenuSidebarScrollColumn .MenuSidebarScroll:before {
+     flex-shrink: 1
+   }
```

#### 139. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5278-L5279` → after: `L856-L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L856-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L856-L857) · [Before (L5278-L5279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5278-L5279)

```diff
- .TaskProgressText {
-   font-size: 2.3vmin
+ .Menu .MenuSideBar.MenuSidebarScrollColumn .MenuSidebarScroll>.MenuSideBarBody {
+   flex-shrink: 0
```

#### 140. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5282-L5289` → after: `L860-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L860-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L860-L862) · [Before (L5282-L5289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5282-L5289)

```diff
- .ClaimRewardButton {
-   align-items: center;
-   border-radius: 0;
-   box-sizing: border-box;
-   display: flex;
-   font-size: 1.5vmin;
-   justify-content: center;
-   width: 40%
+ .Menu .MenuSideBar.MenuSidebarScrollColumn .MenuSidebarScroll.MenuSidebarScrollMoreAbove {
+   mask-image: linear-gradient(180deg, transparent 0, #000 2rem, #000 100%, transparent);
+   -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 2rem, #000 100%, transparent)
```

#### 141. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5292-L5300` → after: `L865-L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L865-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L865-L867) · [Before (L5292-L5300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5292-L5300)

```diff
- .RewardBackground {
-   background-color: rgba(26, 31, 46, .6);
-   height: 100vh;
-   height: 100dvh;
-   left: 0;
-   position: fixed;
-   top: 0;
-   width: 100vw;
-   z-index: 2
+ .Menu .MenuSideBar.MenuSidebarScrollColumn .MenuSidebarScroll.MenuSidebarScrollMoreBelow {
+   mask-image: linear-gradient(180deg, transparent 0, #000 0, #000 calc(100% - 2rem), transparent);
+   -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 0, #000 calc(100% - 2rem), transparent)
```

#### 142. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5303-L5310` → after: `L870-L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L870-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L870-L872) · [Before (L5303-L5310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5303-L5310)

```diff
- .Chest {
-   -ms-interpolation-mode: nearest-neighbor;
-   height: auto;
-   image-rendering: optimizeSpeed;
-   image-rendering: -o-crisp-edges;
-   image-rendering: pixelated;
-   image-rendering: optimize-contrast;
-   width: 20%
+ .Menu .MenuSideBar.MenuSidebarScrollColumn .MenuSidebarScroll.MenuSidebarScrollMoreAbove.MenuSidebarScrollMoreBelow {
+   mask-image: linear-gradient(180deg, transparent 0, #000 2rem, #000 calc(100% - 2rem), transparent);
+   -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 2rem, #000 calc(100% - 2rem), transparent)
```

#### 143. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5313-L5315` → after: `L875-L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L875-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L875-L883) · [Before (L5313-L5315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5313-L5315)

```diff
- .Chest,
- .Rewards {
-   left: 50%;
+ .Menu .MenuSideBar.MenuSidebarScrollColumn .MenuSidebarMoreBelowCue {
+   bottom: 0;
+   color: #d2d2d2;
+   display: flex;
+   font-size: 1.2rem;
+   justify-content: center;
+   left: calc(var(--notchLeft) + 1rem);
+   line-height: 1;
+   pointer-events: none;
```

#### 144. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5317-L5318` → after: `L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L885) · [Before (L5317-L5318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5317-L5318)

```diff
-   top: 50%;
-   transform: translate(-50%, -50%)
+   width: 1.4rem
```

#### 145. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5321` → after: `L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L888) · [Before (L5321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5321)

```diff
- .Rewards {
+ .DeveloperToolsCategory {
```

#### 146. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5323-L5325` → after: `L890-L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L890-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L890-L891) · [Before (L5323-L5325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5323-L5325)

```diff
-   flex-direction: row;
-   -webkit-user-select: none;
-   user-select: none
+   flex-direction: column;
+   gap: .5rem
```

#### 147. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5328` → after: `L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L894) · [Before (L5328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5328)

```diff
- .Reward {
+ .DeveloperToolsCategory .ButtonBody {
```

#### 148. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5331-L5332` → after: `L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L897) · [Before (L5331-L5332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5331-L5332)

```diff
-   flex-direction: column;
-   font-size: 3vw;
+   font-size: 1.2rem;
```

#### 149. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5334-L5347` → after: `L899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L899) · [Before (L5334-L5347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5334-L5347)

```diff
-   padding: 1vw
- }
- 
- .ChestsLeft {
-   font-size: 3vw;
-   left: 50%;
-   position: absolute;
-   top: 75%;
-   transform: translate(-50%, -50%)
- }
- 
- .RewardIcon {
-   animation: rewardJump .35s ease-out 2 alternate both;
-   position: relative
+   padding: .5rem 1rem
```

#### 150. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5350-L5352` → after: `L902-L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L902-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L902-L905) · [Before (L5350-L5352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5350-L5352)

```diff
- .RewardAmountText {
-   margin-left: 1.5vw;
-   text-shadow: 0 0 2px #000
+ .DeveloperToolsCategory .SettingBox {
+   display: flex;
+   flex-direction: column;
+   gap: .75rem
```

#### 151. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5355-L5362` → after: `L908-L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L908-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L908-L909) · [Before (L5355-L5362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5355-L5362)

```diff
- @keyframes rewardJump {
-   0% {
-     top: 0
-   }
- 
-   to {
-     top: -300%
-   }
+ .DeveloperToolsCategory .SettingBox .SliderDiv {
+   width: 100%
```

#### 152. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5365-L5370` → after: `L912-L913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L912-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L912-L913) · [Before (L5365-L5370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5365-L5370)

```diff
- .OpenStar {
-   color: #dbc16e;
-   margin-left: 50vw;
-   position: absolute;
-   transform: translate(-50%, -50%);
-   transition: bottom .7s ease-out, left .7s ease-out, opacity .65s ease-in 50ms
+ .DeveloperToolsCategory .WarningBorder {
+   border: 1px solid #ffb914
```

#### 153. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5373` → after: `L916-L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L916-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L916-L917) · [Before (L5373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5373)

```diff
- .LeaderboardSelectors {
+ .DeveloperToolsCategory .DeveloperToolsCategoryScreenshotSettings {
+   align-items: center;
```

#### 154. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5376-L5393` → after: `L920-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L920-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L920-L921) · [Before (L5376-L5393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5376-L5393)

```diff
-   font-size: 3vmin;
-   margin: 1.5vmin 1.5vmin 0
- }
- 
- .LeaderboardSelect {
-   font-size: 2vmin
- }
- 
- .LeaderboardSelect+.LeaderboardSelect {
-   margin-left: 1.5vmin
- }
- 
- .SeeTopText {
-   font-size: 2vmin;
-   height: -moz-fit-content;
-   height: fit-content;
- ... (2 more removed lines; see GitHub link above)
+   flex-wrap: wrap;
+   gap: 0 1rem
```

#### 155. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5396-L5400` → after: `L924-L926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L924-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L924-L926) · [Before (L5396-L5400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5396-L5400)

```diff
- @media(hover:hover) {
-   .SeeTopText:hover {
-     cursor: pointer;
-     text-decoration: underline
-   }
+ .DeveloperToolsCategory .DeveloperToolsCategoryScreenshotSettings .SettingLabel {
+   font-size: 1.2rem;
+   width: 100%
```

#### 156. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5403-L5405` → after: `L929-L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L929-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L929-L931) · [Before (L5403-L5405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5403-L5405)

```diff
- .SeeTopText.pad-focused {
-   cursor: pointer;
-   text-decoration: underline
+ .DeveloperToolsCategory .DeveloperToolsCategoryScreenshotSettings input {
+   box-shadow: none;
+   width: 10rem
```

#### 157. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5408-L5412` → after: `L934-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L934-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L934-L936) · [Before (L5408-L5412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5408-L5412)

```diff
- @media(hover:none) {
-   .SeeTopText:active {
-     cursor: pointer;
-     text-decoration: underline
-   }
+ .DeveloperToolsCategory .DeveloperToolsCategoryExportButtons {
+   display: flex;
+   gap: 1rem
```

#### 158. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5415-L5419` → after: `L939-L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L939-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L939-L940) · [Before (L5415-L5419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5415-L5419)

```diff
- .LBLoginDiv {
-   font-size: 3vmin;
-   margin: auto;
-   padding: 4vmin;
-   text-align: center
+ .DeveloperToolsCategory .DeveloperToolsCategoryExportButtons .NewButton {
+   flex-grow: 1
```

#### 159. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5422-L5424` → after: `L943-L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L943-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L943-L946) · [Before (L5422-L5424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5422-L5424)

```diff
- .LBLoginInfo {
-   padding-bottom: 3vmin;
-   z-index: 5
+ .AccountSettings {
+   color: #fff;
+   display: flex;
+   flex-direction: column
```

#### 160. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5427-L5434` → after: `L949-L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L949-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L949-L950) · [Before (L5427-L5434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5427-L5434)

```diff
- .LBTableWrapper {
-   background-color: #303a59;
-   border-radius: 0;
-   margin: 2vmin 2% 2%;
-   max-height: 41vmin;
-   overflow-y: auto;
-   position: relative;
-   width: 96%
+ .AccountSettings .AccountSettingsLockable {
+   display: contents
```

#### 161. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5437-L5443` → after: `L953-L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L953-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L953-L955) · [Before (L5437-L5443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5437-L5443)

```diff
- .LBTable {
-   border-collapse: collapse;
-   font-size: 2.7vmin;
-   position: relative;
-   text-align: left;
-   width: 100%;
-   z-index: 1
+ .AccountSettings .AccountSettingsLockable.AccountSettingsLocked>* {
+   filter: brightness(.5);
+   pointer-events: none
```

#### 162. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5446-L5447` → after: `L958-L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L958-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L958-L967) · [Before (L5446-L5447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5446-L5447)

```diff
- .LBTableTHead {
-   background-color: #394980
+ .AccountSettings .AccountSettingsInGameWarning {
+   --boxBackground: #ffb914;
+   align-items: center;
+   color: #000;
+   display: flex;
+   font-size: 1rem;
+   font-weight: 700;
+   justify-content: center;
+   padding: .5rem;
+   text-align: center
```

#### 163. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5450-L5451` → after: `L970-L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L970-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L970-L973) · [Before (L5450-L5451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5450-L5451)

```diff
- .LBTableTH {
-   padding: 1vmin 1vmin 1vmin 2vmin
+ .AccountSettings .AccountSettingsLabel {
+   font-size: 1.25rem;
+   font-weight: 600;
+   margin-bottom: 1rem
```

#### 164. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5454-L5455` → after: `L976-L980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L976-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L976-L980) · [Before (L5454-L5455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5454-L5455)

```diff
- .LBTableTD {
-   padding: .5vmin .5vmin .5vmin 2vmin
+ .AccountSettings .SetAccountNameDiv .AccountSettingsNameLabel {
+   align-items: center;
+   display: flex;
+   gap: 1rem;
+   justify-content: space-between
```

#### 165. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5458-L5459` → after: `L983-L989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L983-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L983-L989) · [Before (L5458-L5459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5458-L5459)

```diff
- .LBTableTR+.LBTableTR {
-   border-top: 1px solid #0f0f0f
+ .AccountSettings .SetAccountNameDiv .AccountSettingsNameLabel .AccountSettingsViewProfile {
+   align-items: center;
+   color: #ffb914;
+   display: inline-flex;
+   font-size: 1rem;
+   gap: .3em;
+   text-decoration: none
```

#### 166. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5462-L5463` → after: `L992-L997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L992-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L992-L997) · [Before (L5462-L5463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5462-L5463)

```diff
- .LBTableTRYou {
-   background-color: #2671d7
+ @media(pointer:coarse) {
+   .AccountSettings .SetAccountNameDiv .AccountSettingsNameLabel .AccountSettingsViewProfile {
+     box-sizing: border-box;
+     min-height: 44px;
+     min-width: 44px
+   }
```

#### 167. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5466-L5467` → after: `L1000-L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1000-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1000-L1003) · [Before (L5466-L5467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5466-L5467)

```diff
- .LBTablePlaceTH {
-   width: 10%
+ @media(hover:hover) {
+   .AccountSettings .SetAccountNameDiv .AccountSettingsNameLabel .AccountSettingsViewProfile:hover {
+     color: #ffce5b
+   }
```

#### 168. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5470-L5471` → after: `L1006-L1007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1006-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1006-L1007) · [Before (L5470-L5471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5470-L5471)

```diff
- .LBTablePlayerTH {
-   width: 50%
+ .AccountSettings .SetAccountNameDiv .AccountSettingsNameLabel .AccountSettingsViewProfile.pad-focused {
+   color: #ffce5b
```

#### 169. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5474-L5475` → after: `L1010-L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1010-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1010-L1013) · [Before (L5474-L5475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5474-L5475)

```diff
- .LBTableValueTH {
-   width: 40%
+ @media(hover:none) {
+   .AccountSettings .SetAccountNameDiv .AccountSettingsNameLabel .AccountSettingsViewProfile:active {
+     color: #ffce5b
+   }
```

#### 170. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5478-L5479` → after: `L1016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1016) · [Before (L5478-L5479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5478-L5479)

```diff
- .LoaderContainer {
-   align-items: center;
+ .AccountSettings .SetAccountNameDiv .EnterAccNameDivWrapper {
```

#### 171. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5481-L5488` → after: `L1018-L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1018-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1018-L1019) · [Before (L5481-L5488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5481-L5488)

```diff
-   font-size: 3rem;
-   justify-content: center;
-   padding: 2rem
- }
- 
- .LBIncreaseWrapper {
-   height: 20vmin;
-   width: 100%
+   flex-wrap: wrap;
+   gap: .5rem 1rem
```

#### 172. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5491` → after: `L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1022) · [Before (L5491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5491)

```diff
- .LBIncreaseDiv {
+ .AccountSettings .SetAccountNameDiv .EnterAccNameDivWrapper .EnterAccNameInputRow {
```

#### 173. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5493-L5510` → after: `L1024-L1025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1024-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1024-L1025) · [Before (L5493-L5510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5493-L5510)

```diff
-   margin: auto;
-   padding-top: 7vmin;
-   width: -moz-fit-content;
-   width: fit-content
- }
- 
- .TriangleUp {
-   border-bottom: 3vmin solid #07cc00;
-   border-left: 1.5vmin solid transparent;
-   border-right: 1.5vmin solid transparent;
-   height: 0;
-   margin-right: 1.5vmin;
-   margin-top: 1.3vmin;
-   width: 0
- }
- 
- ... (2 more removed lines; see GitHub link above)
+   flex: 1000 1 18rem;
+   min-width: 0
```

#### 174. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5513-L5521` → after: `L1028-L1030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1028-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1028-L1030) · [Before (L5513-L5521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5513-L5521)

```diff
- .SettingsMenu {
-   color: #fff;
-   display: flex;
-   flex: 1 0 1rem;
-   overflow: hidden;
-   pointer-events: all;
-   position: relative;
-   width: 100%;
-   z-index: 2
+ .AccountSettings .SetAccountNameDiv .EnterAccNameDivWrapper input {
+   border-bottom-right-radius: 0;
+   border-top-right-radius: 0
```

#### 175. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5524` → after: `L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1033) · [Before (L5524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5524)

```diff
- .SettingsMenu .SettingsMenuRight {
+ .AccountSettings .SetAccountNameDiv .EnterAccNameDivWrapper .ChooseRandomNameButton {
```

#### 176. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5527-L5529` → after: `L1038-L1040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1038-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1038-L1040) · [Before (L5527-L5529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5527-L5529)

```diff
-   flex-direction: column;
-   font-size: 1.25rem;
-   overflow-y: scroll
+   flex-shrink: 0;
+   font-size: 2rem;
+   justify-content: center
```

#### 177. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5532` → after: `L1043-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1043-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1043-L1044) · [Before (L5532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5532)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner {
+ .AccountSettings .SetAccountNameDiv .EnterAccNameDivWrapper .EnterName {
+   background-color: #394980;
```

#### 178. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5537-L5548` → after: `L1047-L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1047-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1047-L1049) · [Before (L5537-L5548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5537-L5548)

```diff
-   gap: .5rem;
-   max-width: 60rem;
-   padding: 2rem;
-   width: 100%
- }
- 
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBox {
-   background-color: #303a59;
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   opacity: 1;
-   padding: 1rem
+   font-size: 2rem;
+   min-width: 0;
+   padding: .5rem
```

#### 179. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5551-L5552` → after: `L1052-L1055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1052-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1052-L1055) · [Before (L5551-L5552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5551-L5552)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBox.SettingBoxWarning {
-   border: 1px solid #ffb914
+ @media(orientation:portrait)and (max-width:450px) {
+   .AccountSettings .SetAccountNameDiv .EnterAccNameDivWrapper .EnterName {
+     font-size: 1.5rem
+   }
```

#### 180. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5555-L5556` → after: `L1058-L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1058-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1058-L1062) · [Before (L5555-L5556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5555-L5556)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBox.SettingBoxFeatured {
-   border-color: #ffb914
+ .AccountSettings .SetAccountNameDiv .EnterAccNameDivWrapper .EnterName.NoInput {
+   align-items: center;
+   background-color: rgba(0, 0, 0, .15);
+   display: flex;
+   justify-content: center
```

#### 181. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5559-L5561` → after: `L1065-L1067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1065-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1065-L1067) · [Before (L5559-L5561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5559-L5561)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBox.SettingBoxDisabled {
-   opacity: .5;
-   pointer-events: none
+ .AccountSettings .SetAccountNameDiv .EnterAccNameDivWrapper .EnterName::placeholder {
+   color: #d2d2d2;
+   opacity: 1
```

#### 182. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5564` → after: `L1070-L1071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1070-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1070-L1071) · [Before (L5564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5564)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBoxGroup {
+ .AccountSettings .SetAccountNameDiv .EnterAccNameDivWrapper .ChooseNameButton {
+   align-items: center;
```

#### 183. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5566-L5573` → after: `L1073-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1073-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1073-L1075) · [Before (L5566-L5573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5566-L5573)

```diff
-   flex-direction: column;
-   gap: 0
- }
- 
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBoxGroup>.SettingBox:first-of-type {
-   border-bottom: none;
-   border-bottom-left-radius: 0;
-   border-bottom-right-radius: 0
+   flex: 1 0 10rem;
+   font-size: 1.5rem;
+   justify-content: center
```

#### 184. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5576-L5579` → after: `L1078-L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1078-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1078-L1082) · [Before (L5576-L5579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5576-L5579)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBoxGroup>.SettingBox:not(:first-of-type):not(:last-of-type) {
-   border-bottom: none;
-   border-radius: 0;
-   border-top: none
+ .AccountSettings .SetAccountNameDiv .ChooseAccNameError {
+   color: #f39898;
+   font-size: 1rem;
+   padding: .5rem;
+   text-shadow: 1px 1px 3px #000
```

#### 185. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5581-L5585` → after: `L1084-L1086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1084-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1084-L1086) · [Before (L5581-L5585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5581-L5585)

```diff
- 
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBoxGroup>.SettingBox:last-of-type {
-   border-top: none;
-   border-top-left-radius: 0;
-   border-top-right-radius: 0
+ 
+ .AccountSettings .AccountSettingsSocialLinks .PlayerProfileSocialLinksList {
+   max-width: none
```

#### 186. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5588-L5589` → after: `L1089-L1095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1089-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1089-L1095) · [Before (L5588-L5589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5588-L5589)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .VerticalChunkLoadSlider .rangeslider {
-   width: 35%
+ .AccountSettings .AccountSettingsLoginDivider {
+   background-color: #a4a4a4;
+   height: .1rem;
+   margin-bottom: 1rem;
+   margin-left: 12.5%;
+   margin-top: 1rem;
+   width: 75%
```

#### 187. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5592-L5598` → after: `L1098-L1099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1098-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1098-L1099) · [Before (L5592-L5598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5592-L5598)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingsBoxWarning {
-   background-color: #ffb914;
-   border: 1px solid #ffb914;
-   color: #000;
-   font-size: 1rem;
-   padding: .4rem .5rem;
-   text-shadow: 0 0 0 #000
+ .AccountSettings .AccountSettingsSignedInButton {
+   font-size: 1.4rem
```

#### 188. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5601-L5603` → after: `L1102-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1102-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1102-L1103) · [Before (L5601-L5603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5601-L5603)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightFooter {
-   border-top: 2px solid hsla(0, 0%, 95%, .1);
-   box-sizing: border-box;
+ .AccountSettings .AccountSettingsSignedInButton .ButtonBody {
+   align-items: center;
```

#### 189. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5605-L5607` → after: `L1105-L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1105-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1105-L1106) · [Before (L5605-L5607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5605-L5607)

```diff
-   justify-content: flex-end;
-   padding: .5rem 1rem;
-   width: 100%
+   justify-content: center;
+   padding: .5rem 0
```

#### 190. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5610-L5611` → after: `L1109-L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1109-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1109-L1111) · [Before (L5610-L5611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5610-L5611)

```diff
- .SettingBoxWithButton {
-   gap: .5rem 1rem
+ .AccountSettings .AccountSettingsPaymentHistory .AccountSettingsPaymentHistoryError {
+   color: #f39898;
+   font-size: 1rem
```

#### 191. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5614-L5616` → after: `L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1114) · [Before (L5614-L5616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5614-L5616)

```diff
- .SegmentedSettingRow,
- .SettingBoxWithButton {
-   align-items: center;
+ .AccountSettings .AccountSettingsPaymentHistory .PaymentHistoryList {
```

#### 192. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5618-L5619` → after: `L1116-L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1116-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1116-L1122) · [Before (L5618-L5619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5618-L5619)

```diff
-   flex-wrap: wrap;
-   justify-content: space-between
+   flex-direction: column;
+   gap: .75rem;
+   list-style: none;
+   margin: 0;
+   max-height: 20rem;
+   overflow-y: auto;
+   padding: 0
```

#### 193. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5622` → after: `L1125-L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1125-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1125-L1128) · [Before (L5622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5622)

```diff
- .SegmentedSettingRow {
+ .AccountSettings .AccountSettingsPaymentHistory .PaymentHistoryEntry {
+   align-items: center;
+   display: flex;
+   font-size: 1rem;
```

#### 194. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5626-L5628` → after: `L1132-L1133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1132-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1132-L1133) · [Before (L5626-L5628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5626-L5628)

```diff
- .CheckboxContainer {
-   color: #fff;
-   cursor: pointer
+ .AccountSettings .AccountSettingsPaymentHistory .PaymentHistoryEntry .PaymentEntryIcon {
+   width: 2rem
```

#### 195. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5631-L5632` → after: `L1136-L1138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1136-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1136-L1138) · [Before (L5631-L5632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5631-L5632)

```diff
- .CheckboxContainer .CheckboxInputAndText {
-   display: flex
+ .AccountSettings .AccountSettingsPaymentHistory .PaymentHistoryEntry .CosmeticPackGrantedIcon {
+   height: 2rem;
+   width: 2rem
```

#### 196. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5635-L5638` → after: `L1141-L1143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1141-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1141-L1143) · [Before (L5635-L5638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5635-L5638)

```diff
- .CheckboxContainer .CheckboxInputAndText .CheckboxText {
-   font-size: 1.25rem;
-   margin-left: 1rem;
-   text-align: left
+ .AccountSettings .AccountSettingsPaymentHistory .PaymentHistoryEntryDate {
+   color: #d2d2d2;
+   font-size: .85rem
```

#### 197. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5641-L5645` → after: `L1146-L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1146-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1146-L1151) · [Before (L5641-L5645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5641-L5645)

```diff
- .CheckboxContainer .CheckboxInputAndText .CheckboxDescription {
-   color: #cfcfcf;
-   font-size: .9rem;
-   margin-left: 1rem;
-   text-align: left
+ .AccountSettings .AccountSettingsHyperRank .AccountSettingsLabelHyperRank {
+   align-items: center;
+   color: #ffb914;
+   display: flex;
+   flex-wrap: wrap;
+   gap: .5rem
```

#### 198. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5648-L5650` → after: `L1154-L1155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1154-L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1154-L1155) · [Before (L5648-L5650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5648-L5650)

```diff
- .SettingsTextDiv {
-   font-size: 1.25rem;
-   margin-top: .7rem
+ .AccountSettings .AccountSettingsHyperRank .AccountSettingsLabelHyperRank .AccountSettingsHyperRankTimeLeft {
+   color: #d2d2d2
```

#### 199. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5653-L5654` → after: `L1158-L1161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1158-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1158-L1161) · [Before (L5653-L5654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5653-L5654)

```diff
- .SettingsTextInputCircleInfo {
-   margin-left: .7rem
+ .AccountSettings .AccountSettingsHyperRank .AccountSettingsHyperRankRetired {
+   color: #ffd572;
+   display: block;
+   margin-top: .5rem
```

#### 200. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5657-L5662` → after: `L1164-L1165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1164-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1164-L1165) · [Before (L5657-L5662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5657-L5662)

```diff
- .SettingsTextInput {
-   font-size: 1.1rem;
-   margin-top: 1rem;
-   padding: .8rem;
-   text-align: start;
-   width: 25rem
+ .AccountSettings .AccountSettingsHyperRank .RankSubscriptionManage {
+   margin-top: 1rem
```

#### 201. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5665-L5666` → after: `L1168-L1174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1168-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1168-L1174) · [Before (L5665-L5666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5665-L5666)

```diff
- .SliderText {
-   color: #fff
+ .AccountSettings .AccountSettingsHyperRank .AccountSettingsHyperRankProlongContainer {
+   align-items: stretch;
+   display: flex;
+   flex-wrap: wrap;
+   gap: .5rem;
+   margin-top: 1rem;
+   max-width: 100%
```

#### 202. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5669-L5670` → after: `L1177-L1178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1177-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1177-L1178) · [Before (L5669-L5670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5669-L5670)

```diff
- .SettingsSlider {
-   margin: auto
+ .AccountSettings .AccountSettingsHyperRank .AccountSettingsHyperRankProlongContainer .AccountSettingsHyperRankProlong {
+   font-size: 1.5rem
```

#### 203. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5673` → after: `L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1181) · [Before (L5673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5673)

```diff
- .SliderHeader {
+ .AccountSettings .AccountSettingsHyperRank .AccountSettingsHyperRankProlongContainer .AccountSettingsHyperRankProlong .ButtonBody {
```

#### 204. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5676-L5684` → after: `L1184-L1186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1184-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1184-L1186) · [Before (L5676-L5684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5676-L5684)

```diff
-   gap: .75rem;
-   justify-content: space-between;
-   min-height: 2rem
- }
- 
- @media(pointer:coarse) {
-   .SliderHeader {
-     min-height: 44px
-   }
+   justify-content: center;
+   text-align: center;
+   white-space: normal
```

#### 205. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5687-L5688` → after: `L1189-L1193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1189-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1189-L1193) · [Before (L5687-L5688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5687-L5688)

```diff
- .SliderHeader .SliderText {
-   min-width: 0
+ .AccountSettings .AccountSettingsHyperRank .AccountSettingsHyperRankSubscribe .StoreSubscribe {
+   align-items: stretch;
+   display: flex;
+   flex-direction: column;
+   gap: .5rem
```

#### 206. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5691-L5693` → after: `L1196-L1199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1196-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1196-L1199) · [Before (L5691-L5693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5691-L5693)

```diff
- .SliderHeader .SecondaryButton {
-   flex-shrink: 0;
-   font-size: 1rem
+ .AccountSettings .AccountSettingsHyperRank .AccountSettingsHyperRankSubscribe .StoreCta .NewButton {
+   font-size: 1.5rem;
+   font-weight: 800;
+   width: 100%
```

#### 207. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5697` → after: `L1203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1203) · [Before (L5697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5697)

```diff
-   .SliderHeader .SecondaryButton {
+   .AccountSettings .AccountSettingsHyperRank .AccountSettingsHyperRankSubscribe .StoreCta .NewButton {
```

#### 208. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5699-L5700` → after: `L1205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1205) · [Before (L5699-L5700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5699-L5700)

```diff
-     min-height: 44px;
-     min-width: 44px
+     min-height: 44px
```

#### 209. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5704-L5705` → after: `L1209-L1211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1209-L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1209-L1211) · [Before (L5704-L5705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5704-L5705)

```diff
- .SliderDiv {
-   margin: auto
+ .AccountSettings .AccountSettingsHyperRank .AccountSettingsHyperRankSubscribe .StoreSubscribeCta {
+   margin-top: max(.6rem, 12px);
+   position: relative
```

#### 210. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5708-L5709` → after: `L1214-L1227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1214-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1214-L1227) · [Before (L5708-L5709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5708-L5709)

```diff
- .SliderCapped .rangeslider {
-   background-image: linear-gradient(to right, transparent calc(16px + (100% - 32px)*var(--slider-selectable)), hsla(0, 0%, 51%, .5) calc(16px + (100% - 32px)*var(--slider-selectable)))
+ .AccountSettings .AccountSettingsHyperRank .AccountSettingsHyperRankSubscribe .StoreSubscribeSave {
+   background-color: #1dd06d;
+   color: #171d33;
+   font-size: .8rem;
+   font-weight: 800;
+   padding: .1rem .6rem;
+   pointer-events: none;
+   position: absolute;
+   right: .5rem;
+   text-shadow: none;
+   top: 0;
+   transform: translateY(-55%);
+   white-space: nowrap;
+   z-index: 2
```

#### 211. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5712-L5714` → after: `L1230-L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1230-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1230-L1232) · [Before (L5712-L5714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5712-L5714)

```diff
- .SettingNote {
-   color: #cfcfcf;
-   font-size: 1rem
+ .AccountSettings .AccountSettingsHyperRank .AccountSettingsHyperRankProlongError {
+   color: #f39898;
+   margin-top: .5rem
```

#### 212. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5717-L5718` → after: `L1235-L1240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1235-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1235-L1240) · [Before (L5717-L5718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5717-L5718)

```diff
- .CheckboxContainer .SettingNote {
-   margin-top: .4rem
+ .AccountSettings .AccountSettingsDeleteAccountGroup .AccountSettingsDeleteAccount {
+   align-items: center;
+   display: flex;
+   flex-direction: column;
+   gap: 1rem;
+   justify-content: center
```

#### 213. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5721-L5726` → after: `L1243-L1249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1243-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1243-L1249) · [Before (L5721-L5726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5721-L5726)

```diff
- .rangeslider {
-   background: #1a1f2e;
-   border-radius: 0;
-   margin: 20px 0;
-   position: relative;
-   touch-action: none
+ .AccountSettings .AccountSettingsDeleteAccountGroup .AccountSettingsDeleteAccount .AccountSettingsDeleteAccountButtonTitle {
+   align-items: center;
+   display: flex;
+   font-size: 1rem;
+   justify-content: center;
+   opacity: .7;
+   text-align: center
```

#### 214. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5729-L5733` → after: `L1252-L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1252-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1252-L1256) · [Before (L5729-L5733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5729-L5733)

```diff
- .rangeslider,
- .rangeslider .rangeslider__fill {
-   border-radius: 0;
-   box-shadow: inset 0 1px 3px rgba(0, 0, 0, .4);
-   display: block
+ .AccountSettings .AccountSettingsDeleteAccountGroup .AccountSettingsDeleteAccount .AccountSettingsDeleteAccountButtonContainer {
+   align-items: center;
+   display: flex;
+   flex-direction: column;
+   justify-content: center
```

#### 215. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5736-L5743` → after: `L1259-L1265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1259-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1259-L1265) · [Before (L5736-L5743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5736-L5743)

```diff
- .rangeslider .rangeslider__handle {
-   background: #f2f2f2;
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   box-shadow: 0 1px 3px rgba(0, 0, 0, .4), 0 -1px 3px rgba(0, 0, 0, .4);
-   cursor: pointer;
-   display: inline-block;
-   position: absolute
+ .AccountSettings .AccountSettingsDeleteAccountGroup .AccountSettingsDeleteAccount .AccountSettingsDeleteAccountButtonContainer .AccountSettingsDeleteAccountButton {
+   align-items: center;
+   display: flex;
+   font-size: 1rem;
+   height: 2.1rem;
+   justify-content: center;
+   min-width: 7rem
```

#### 216. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5747` → after: `L1269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1269) · [Before (L5747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5747)

```diff
-   .rangeslider .rangeslider__handle:before {
+   .AccountSettings .AccountSettingsDeleteAccountGroup .AccountSettingsDeleteAccount .AccountSettingsDeleteAccountButtonContainer .AccountSettingsDeleteAccountButton:before {
```

#### 217. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5754-L5755` → after: `L1276-L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1276-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1276-L1279) · [Before (L5754-L5755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5754-L5755)

```diff
- .rangeslider .rangeslider__handle .rangeslider__active {
-   opacity: 1
+ .AccountSettings .AccountSettingsDeleteAccountGroup .AccountSettingsDeleteAccount .AccountSettingsDeleteAccountButtonContainer .AccountSettingsDeleteAccountButton .ButtonBody {
+   overflow: hidden;
+   padding: 0 1rem;
+   position: static
```

#### 218. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5758-L5769` → after: `L1282-L1288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1282-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1282-L1288) · [Before (L5758-L5769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5758-L5769)

```diff
- .rangeslider .rangeslider__handle-tooltip {
-   background-color: #394980;
-   color: #fff;
-   display: inline-block;
-   font-size: 14px;
-   font-weight: 400;
-   height: 40px;
-   left: 50%;
-   position: absolute;
-   text-align: center;
-   transform: translate3d(-50%, 0, 0);
-   width: 40px
+ .AccountSettings .AccountSettingsDeleteAccountGroup .AccountSettingsDeleteAccount .AccountSettingsDeleteAccountButtonContainer .AccountSettingsDeleteAccountButton .DeletingAccountLoader {
+   align-items: center;
+   background-color: rgba(0, 0, 0, .5);
+   display: flex;
+   inset: 0 0 calc(var(--boxStripDepth)*-1);
+   justify-content: center;
+   position: absolute
```

#### 219. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5772-L5775` → after: `L1291-L1295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1291-L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1291-L1295) · [Before (L5772-L5775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5772-L5775)

```diff
- .rangeslider .rangeslider__handle-tooltip span {
-   display: inline-block;
-   line-height: 100%;
-   margin-top: 12px
+ .AccountSettings .AccountSettingsDeleteAccountGroup .AccountSettingsDeleteAccount .AccountSettingsDeleteAccountButtonContainer .DeleteAccountError {
+   color: #f39898;
+   font-size: 1rem;
+   padding-top: .75rem;
+   text-shadow: 1px 1px 3px #000
```

#### 220. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5778-L5782` → after: `L1298-L1303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1298-L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1298-L1303) · [Before (L5778-L5782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5778-L5782)

```diff
- .rangeslider .rangeslider__handle-tooltip:after {
-   content: " ";
-   height: 0;
-   position: absolute;
-   width: 0
+ .RankSubscriptionManage {
+   align-items: flex-start;
+   display: flex;
+   flex-direction: column;
+   font-size: 1.4rem;
+   gap: .6rem
```

#### 221. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5785-L5786` → after: `L1306-L1307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1306-L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1306-L1307) · [Before (L5785-L5786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5785-L5786)

```diff
- .rangeslider-horizontal {
-   height: 12px
+ .RankSubscriptionManage .RankSubscriptionManageStatus {
+   color: #fff
```

#### 222. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5789-L5792` → after: `L1310-L1311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1310-L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1310-L1311) · [Before (L5789-L5792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5789-L5792)

```diff
- .rangeslider-horizontal .rangeslider__fill {
-   background-color: #2e80ee;
-   height: 100%;
-   top: 0
+ .RankSubscriptionManage .RankSubscriptionManageWarning {
+   color: #ffd572
```

#### 223. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5795-L5799` → after: `L1314-L1317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1314-L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1314-L1317) · [Before (L5795-L5799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5795-L5799)

```diff
- .rangeslider-horizontal .rangeslider__handle {
-   height: 30px;
-   top: 50%;
-   transform: translate3d(-50%, -50%, 0);
-   width: 30px
+ .RankSubscriptionManage .RankSubscriptionManageActions {
+   display: flex;
+   flex-wrap: wrap;
+   gap: .6rem
```

#### 224. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5802-L5811` → after: `L1320-L1322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1320-L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1320-L1322) · [Before (L5802-L5811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5802-L5811)

```diff
- .rangeslider-horizontal .rangeslider__handle:after {
-   background-color: #cfcfcf;
-   box-shadow: inset 0 1px 3px rgba(0, 0, 0, .4), inset 0 -1px 3px rgba(0, 0, 0, .4);
-   content: " ";
-   height: 16px;
-   left: 50%;
-   position: absolute;
-   top: 50%;
-   transform: translate(-50%, -50%);
-   width: 16px
+ .RankSubscriptionManage .RankSubscriptionManageError,
+ .RankSubscriptionManage.RankSubscriptionManageError {
+   color: #f39898
```

#### 225. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5814-L5815` → after: `L1325-L1326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1325-L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1325-L1326) · [Before (L5814-L5815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5814-L5815)

```diff
- .rangeslider-horizontal .rangeslider__handle-tooltip {
-   top: -55px
+ .PlayerProfile.PlayerProfilePortrait .PlayerProfileSocialLinksList {
+   grid-template-columns: 1fr
```

#### 226. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5818-L5824` → after: `L1329-L1332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1329-L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1329-L1332) · [Before (L5818-L5824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5818-L5824)

```diff
- .rangeslider-horizontal .rangeslider__handle-tooltip:after {
-   border-left: 8px solid transparent;
-   border-right: 8px solid transparent;
-   border-top: 8px solid #394980;
-   bottom: -8px;
-   left: 50%;
-   transform: translate3d(-50%, 0, 0)
+ .PlayerProfileSocialLinks {
+   display: flex;
+   flex-direction: column;
+   gap: .75rem
```

#### 227. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5827-L5831` → after: `L1335-L1363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1335-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1335-L1363) · [Before (L5827-L5831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5827-L5831)

```diff
- .rangeslider-vertical {
-   background-color: transparent;
-   height: 150px;
-   margin: 20px auto;
-   max-width: 10px
+ .PlayerProfileSocialLinks .PlayerProfileSocialLinksList {
+   grid-gap: .6rem;
+   display: grid;
+   gap: .6rem;
+   grid-template-columns: repeat(auto-fill, minmax(max(min(100%, 18rem), (100% - .6rem)/2), 1fr));
+   max-width: 50rem
+ }
+ 
+ .PlayerProfileSocialLinks .PlayerProfileSocialLink {
+   align-items: center;
+   color: #fff;
+   display: flex;
+   gap: .85rem;
+   min-height: 3.9rem;
+   padding: 0 .85rem;
+   position: relative;
+ ... (13 more added lines; see GitHub link above)
```

#### 228. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5834-L5836` → after: `L1366-L1375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1366-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1366-L1375) · [Before (L5834-L5836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5834-L5836)

```diff
- .rangeslider-vertical .rangeslider__fill,
- .rangeslider-vertical .rangeslider__handle {
-   position: absolute
+ .PlayerProfileSocialLinks .PlayerProfileSocialLink .PlayerProfileSocialLinkIcon {
+   align-items: center;
+   color: #fff;
+   display: flex;
+   flex-shrink: 0;
+   font-size: 1.2rem;
+   height: 2.5rem;
+   justify-content: center;
+   overflow: hidden;
+   width: 2.5rem
```

#### 229. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5839-L5842` → after: `L1378-L1379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1378-L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1378-L1379) · [Before (L5839-L5842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5839-L5842)

```diff
- .rangeslider-vertical .rangeslider__fill {
-   background-color: #2e80ee;
-   bottom: 0;
-   box-shadow: none;
+ .PlayerProfileSocialLinks .PlayerProfileSocialLink .PlayerProfileSocialLinkIcon svg:not(.YoutubeIcon) {
+   height: 100%;
```

#### 230. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5846-L5850` → after: `L1383-L1386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1383-L1386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1383-L1386) · [Before (L5846-L5850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5846-L5850)

```diff
- .rangeslider-vertical .rangeslider__handle {
-   box-shadow: none;
-   height: 10px;
-   left: -10px;
-   width: 30px
+ .PlayerProfileSocialLinks .PlayerProfileSocialLink .PlayerProfileSocialLinkIcon.PlayerProfileSocialLinkIconYoutube {
+   min-width: 2.5rem;
+   overflow: visible;
+   width: auto
```

#### 231. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5853-L5856` → after: `L1389-L1393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1389-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1389-L1393) · [Before (L5853-L5856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5853-L5856)

```diff
- .rangeslider-vertical .rangeslider__handle-tooltip {
-   left: -100%;
-   top: 50%;
-   transform: translate3d(-50%, -50%, 0)
+ .PlayerProfileSocialLinks .PlayerProfileSocialLink .PlayerProfileSocialLinkText {
+   display: flex;
+   flex: 1 1;
+   flex-direction: column;
+   min-width: 0
```

#### 232. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5859-L5864` → after: `L1396-L1398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1396-L1398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1396-L1398) · [Before (L5859-L5864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5859-L5864)

```diff
- .rangeslider-vertical .rangeslider__handle-tooltip:after {
-   border-bottom: 8px solid transparent;
-   border-left: 8px solid #394980;
-   border-top: 8px solid transparent;
-   left: 100%;
-   top: 12px
+ .PlayerProfileSocialLinks .PlayerProfileSocialLink .PlayerProfileSocialLinkText .PlayerProfileSocialLinkName {
+   font-weight: 800;
+   word-break: break-word
```

#### 233. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5867-L5868` → after: `L1401-L1402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1401-L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1401-L1402) · [Before (L5867-L5868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5867-L5868)

```diff
- .rangeslider-reverse.rangeslider-horizontal .rangeslider__fill {
-   right: 0
+ .PlayerProfileSocialLinks .PlayerProfileSocialLink .PlayerProfileSocialLinkText .PlayerProfileSocialLinkCount {
+   font-size: .85rem
```

#### 234. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5871-L5873` → after: `L1405-L1408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1405-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1405-L1408) · [Before (L5871-L5873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5871-L5873)

```diff
- .rangeslider-reverse.rangeslider-vertical .rangeslider__fill {
-   bottom: inherit;
-   top: 0
+ .PlayerProfileSocialLinks .PlayerProfileSocialLink .PlayerProfileSocialLinkArrow {
+   flex-shrink: 0;
+   font-size: .9rem;
+   opacity: .7
```

#### 235. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5876-L5877` → after: `L1411-L1424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1411-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1411-L1424) · [Before (L5876-L5877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5876-L5877)

```diff
- .rangeslider__labels {
-   position: relative
+ .PlayerProfileSocialLinks .PlayerProfileSocialLink .PlayerProfileSocialLinkEditButton {
+   --boxBackground: rgba(0, 0, 0, .2);
+   align-items: center;
+   box-sizing: border-box;
+   color: #fff;
+   cursor: pointer;
+   display: flex;
+   flex-shrink: 0;
+   font-size: .95rem;
+   height: 2rem;
+   justify-content: center;
+   padding: 0;
+   transition: background-color .2s;
+   width: 2rem
```

#### 236. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5880-L5888` → after: `L1427-L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1427-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1427-L1430) · [Before (L5880-L5888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5880-L5888)

```diff
- .rangeslider-vertical .rangeslider__labels {
-   height: 100%;
-   left: 10px;
-   list-style-type: none;
-   margin: 0 0 0 24px;
-   padding: 0;
-   position: relative;
-   text-align: left;
-   width: 250px
+ @media(hover:hover) {
+   .PlayerProfileSocialLinks .PlayerProfileSocialLink .PlayerProfileSocialLinkEditButton:hover {
+     --boxBackground: rgba(57, 73, 128, .6)
+   }
```

#### 237. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5891-L5893` → after: `L1433-L1434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1433-L1434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1433-L1434) · [Before (L5891-L5893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5891-L5893)

```diff
- .rangeslider-vertical .rangeslider__labels .rangeslider__label-item {
-   position: absolute;
-   transform: translate3d(0, -50%, 0)
+ .PlayerProfileSocialLinks .PlayerProfileSocialLink .PlayerProfileSocialLinkEditButton.pad-focused {
+   --boxBackground: rgba(57, 73, 128, .6)
```

#### 238. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5896-L5905` → after: `L1437-L1440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1437-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1437-L1440) · [Before (L5896-L5905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5896-L5905)

```diff
- .rangeslider-vertical .rangeslider__labels .rangeslider__label-item:before {
-   background: #000;
-   content: "";
-   height: 2px;
-   left: -14px;
-   position: absolute;
-   top: 50%;
-   transform: translateY(-50%);
-   width: 10px;
-   z-index: -1
+ @media(hover:none) {
+   .PlayerProfileSocialLinks .PlayerProfileSocialLink .PlayerProfileSocialLinkEditButton:active {
+     --boxBackground: rgba(57, 73, 128, .6)
+   }
```

#### 239. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5908` → after: `L1443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1443) · [Before (L5908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5908)

```diff
- .rangeslider__labels .rangeslider__label-item {
+ .PlayerProfileSocialLinks .PlayerProfileSocialLinkUnlinked {
```

#### 240. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5910-L5914` → after: `L1445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1445) · [Before (L5910-L5914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5910-L5914)

```diff
-   display: inline-block;
-   font-size: 14px;
-   position: absolute;
-   top: 10px;
-   transform: translate3d(-50%, 0, 0)
+   opacity: .85
```

#### 241. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5917-L5920` → after: `L1448-L1451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1448-L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1448-L1451) · [Before (L5917-L5920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5917-L5920)

```diff
- .AlternativeDomainsTitle {
-   color: #f2f2f2;
-   font-size: 1.4rem;
-   margin-bottom: 1rem
+ @media(hover:hover) {
+   .PlayerProfileSocialLinks .PlayerProfileSocialLinkUnlinked:hover {
+     opacity: 1
+   }
```

#### 242. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5923-L5926` → after: `L1454-L1455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1454-L1455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1454-L1455) · [Before (L5923-L5926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5923-L5926)

```diff
- .AlternativeDomainsList {
-   display: flex;
-   flex-wrap: wrap;
-   gap: .75rem
+ .PlayerProfileSocialLinks .PlayerProfileSocialLinkUnlinked.pad-focused {
+   opacity: 1
```

#### 243. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5929-L5936` → after: `L1458-L1460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1458-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1458-L1460) · [Before (L5929-L5936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5929-L5936)

```diff
- @media(forced-colors:active) {
-   .rangeslider {
-     border: 1px solid CanvasText
-   }
- 
-   .rangeslider .rangeslider__fill {
-     background-color: Highlight;
-     forced-color-adjust: none
+ @media(hover:none) {
+   .PlayerProfileSocialLinks .PlayerProfileSocialLinkUnlinked:active {
+     opacity: 1
```

#### 244. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5939-L5943` → after: `L1464-L1465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1464-L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1464-L1465) · [Before (L5939-L5943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5939-L5943)

```diff
-   .rangeslider .rangeslider__handle {
-     background: ButtonText;
-     border-color: Canvas;
-     forced-color-adjust: none
-   }
+ .DeleteAccountSubtitle .DeleteAccountSubtitleNote {
+   padding-top: 1rem
```

#### 245. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5946-L5947` → after: `L1468-L1472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1468-L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1468-L1472) · [Before (L5946-L5947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5946-L5947)

```diff
- .GameBackgroundScreen.InviteLinkBoxBackgroundScreen {
-   z-index: 7
+ .DeleteAccountSubtitle .DeleteAccountSubtitleLinks {
+   margin: .75rem auto 0;
+   max-width: 100%;
+   text-align: left;
+   width: 24rem
```

#### 246. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5950` → after: `L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1475) · [Before (L5950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5950)

```diff
- .InviteLinkBox {
+ .BlockedAndIgnoredPlayers .BlockedAndIgnoredPlayersError {
```

#### 247. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5952-L5955` → after: `L1477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1477) · [Before (L5952-L5955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5952-L5955)

```diff
-   background-color: #22283b;
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
+   color: #f39898;
```

#### 248. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5957-L5965` → after: `L1479-L1480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1479-L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1479-L1480) · [Before (L5957-L5965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5957-L5965)

```diff
-   flex-direction: column;
-   font-size: 1.25rem;
-   max-width: 75vw;
-   padding: 2rem
- }
- 
- .InviteLinkBoxHeader {
-   font-size: 2rem;
-   margin-bottom: 2.5rem
+   font-size: 1rem;
+   gap: .75rem
```

#### 249. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5968-L5971` → after: `L1483-L1485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1483-L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1483-L1485) · [Before (L5968-L5971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5968-L5971)

```diff
- .InviteLinkBoxDescription {
-   font-size: 1.25rem;
-   line-height: 1.5em;
-   text-align: center
+ .BlockedAndIgnoredPlayers .BlockedAndIgnoredPlayersEmpty {
+   color: #d2d2d2;
+   font-size: 1rem
```

#### 250. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5974-L5976` → after: `L1488-L1496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1488-L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1488-L1496) · [Before (L5974-L5976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5974-L5976)

```diff
- .InviteLinkBoxSubheader {
-   font-size: 1.75rem;
-   margin-bottom: .75rem
+ .BlockedAndIgnoredPlayers .BlockedAndIgnoredPlayersList {
+   display: flex;
+   flex-direction: column;
+   gap: .5rem;
+   list-style: none;
+   margin: 0;
+   max-height: 20rem;
+   overflow-y: auto;
+   padding: 0
```

#### 251. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5979` → after: `L1499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1499) · [Before (L5979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5979)

```diff
- .CopyTextRow {
+ .BlockedAndIgnoredPlayers .BlockedAndIgnoredPlayersList .BlockedAndIgnoredPlayer {
```

#### 252. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L5993-L5998` → after: `L1503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1503) · [Before (L5993-L5998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L5993-L5998)

```diff
-   margin-right: 1.5rem;
-   overflow-x: auto;
-   padding: .5rem;
-   -webkit-user-select: all;
-   user-select: all;
-   white-space: nowrap
+   gap: .75rem
```

#### 253. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6001-L6002` → after: `L1506-L1509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1506-L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1506-L1509) · [Before (L6001-L6002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6001-L6002)

```diff
- .CopyTextRow .CopyTextRowButton {
-   flex-shrink: 0
+ .BlockedAndIgnoredPlayers .BlockedAndIgnoredPlayersList .BlockedAndIgnoredPlayer .BlockedAndIgnoredPlayerName {
+   min-width: 0;
+   overflow: hidden;
+   text-overflow: ellipsis
```

#### 254. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6005-L6010` → after: `L1512-L1513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1512-L1513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1512-L1513) · [Before (L6005-L6010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6005-L6010)

```diff
- @media(pointer:coarse) {
-   .CopyTextRow .CopyTextRowButton {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .BlockedAndIgnoredPlayers .BlockedAndIgnoredPlayersList .BlockedAndIgnoredPlayer .DarkBlueButton {
+   margin-left: auto
```

#### 255. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6013-L6014` → after: `L1516-L1517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1516-L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1516-L1517) · [Before (L6013-L6014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6013-L6014)

```diff
- .GameBackgroundScreen.WorldSocialBackgroundScreen {
-   z-index: 10
+ .SettingsMenuInviteHeader {
+   margin-bottom: .5rem
```

#### 256. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6017-L6020` → after: `L1520-L1521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1520-L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1520-L1521) · [Before (L6017-L6020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6017-L6020)

```diff
- .WorldSocialPopup {
-   background-color: #303a59;
-   box-sizing: border-box;
-   color: #fff;
+ .SettingsMenuLanguageOption {
+   align-items: center;
```

#### 257. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6022-L6030` → after: `L1523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1523) · [Before (L6022-L6030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6022-L6030)

```diff
-   flex-direction: column;
-   gap: .75rem;
-   max-height: calc(100vh - max(1rem, 10vh) - 1rem);
-   max-height: calc(100dvh - max(1rem, 10dvh) - 1rem);
-   overflow-x: hidden;
-   overflow-y: auto;
-   padding: 1rem 1.25rem 1.25rem;
-   text-align: left;
-   width: min(38rem, 94vw)
+   gap: 1rem
```

#### 258. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6033-L6034` → after: `L1526-L1533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1526-L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1526-L1533) · [Before (L6033-L6034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6033-L6034)

```diff
- .WorldSocialPopup:focus {
-   outline: none
+ .SettingsMenuLanguageOption img {
+   -ms-interpolation-mode: nearest-neighbor;
+   height: 1.2rem;
+   image-rendering: optimizeSpeed;
+   image-rendering: -o-crisp-edges;
+   image-rendering: pixelated;
+   image-rendering: optimize-contrast;
+   width: 1.8rem
```

#### 259. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6037-L6042` → after: `L1536-L1537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1536-L1537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1536-L1537) · [Before (L6037-L6042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6037-L6042)

```diff
- .WorldSocialPopup {
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
-   scrollbar-color: #3c4b68 #22283b;
-   scrollbar-width: thin
+ .SettingsMenuLanguageOptionCode {
+   color: #949494
```

#### 260. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6045-L6047` → after: `L1540-L1544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1540-L1544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1540-L1544) · [Before (L6045-L6047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6045-L6047)

```diff
- .WorldSocialPopup::-webkit-scrollbar {
-   height: 6px;
-   width: 6px
+ .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .PushNotificationSettings {
+   align-items: flex-start;
+   display: flex;
+   flex-direction: column;
+   gap: .5rem
```

#### 261. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6050-L6051` → after: `L1547-L1549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1547-L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1547-L1549) · [Before (L6050-L6051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6050-L6051)

```diff
- .WorldSocialPopup::-webkit-scrollbar-track {
-   background-color: #22283b
+ .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .PushNotificationSettingsTargets,
+ .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .PushNotificationSettingsText {
+   color: #d2d2d2
```

#### 262. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6054-L6056` → after: `L1552-L1554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1552-L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1552-L1554) · [Before (L6054-L6056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6054-L6056)

```diff
- .WorldSocialPopup::-webkit-scrollbar-thumb {
-   background-color: #3c4b68;
-   border-radius: 0
+ .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .PushNotificationSettingsTargets {
+   margin: 0;
+   padding-left: 1.25rem
```

#### 263. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6059-L6061` → after: `L1557-L1558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1557-L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1557-L1558) · [Before (L6059-L6061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6059-L6061)

```diff
- .WorldSocialPopup {
-   align-self: flex-start;
-   margin-top: max(1rem, 10dvh)
+ .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .DailyDropSettingFailed .SettingNote {
+   color: #f39898
```

#### 264. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6064-L6069` → after: `L1561-L1562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1561-L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1561-L1562) · [Before (L6064-L6069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6064-L6069)

```diff
- @media(max-width:600px)and (orientation:portrait) {
-   .WorldSocialPopup {
-     margin-top: max(10dvh, calc(max(var(--notchTop), .25rem) + var(--InGameHeaderRowsHeight, 2.5rem) + .25rem));
-     max-height: calc(66vh - max(10vh, calc(max(var(--notchTop), .25rem) + calc(var(--InGameHeaderRowsHeight, 2.5rem) + .25rem))));
-     max-height: calc(66dvh - max(10dvh, calc(max(var(--notchTop), .25rem) + calc(var(--InGameHeaderRowsHeight, 2.5rem) + .25rem))))
-   }
+ .NotificationSettingLevelsInfo {
+   text-align: left
```

#### 265. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6072-L6080` → after: `L1565-L1571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1565-L1571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1565-L1571) · [Before (L6072-L6080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6072-L6080)

```diff
- @media(max-height:500px)and (orientation:landscape) {
-   .WorldSocialPopup {
-     gap: .5rem;
-     margin-top: calc(var(--InGameHeaderRowsHeight, 2.5rem) + .25rem);
-     max-height: calc(100vh - var(--InGameHeaderRowsHeight, 2.5rem) - .75rem);
-     max-height: calc(100dvh - var(--InGameHeaderRowsHeight, 2.5rem) - .75rem);
-     padding: .6rem .9rem .9rem;
-     width: min(44rem, 96vw)
-   }
+ .CrosshairStage {
+   isolation: isolate;
+   overflow: hidden;
+   position: relative;
+   touch-action: none;
+   -webkit-user-select: none;
+   user-select: none
```

#### 266. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6083-L6084` → after: `L1574-L1576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1574-L1576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1574-L1576) · [Before (L6083-L6084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6083-L6084)

```diff
- .WorldSocialPopup .WorldSocialManageLobby {
-   align-self: center
+ .CrosshairStage .CrosshairStageHold {
+   inset: 0;
+   position: absolute
```

#### 267. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6087-L6088` → after: `L1579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1579) · [Before (L6087-L6088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6087-L6088)

```diff
- .WorldSocialPopup .WorldSocialHeader {
-   align-items: center;
+ .CrosshairBackdrops {
```

#### 268. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6090-L6091` → after: `L1581-L1582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1581-L1582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1581-L1582) · [Before (L6090-L6091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6090-L6091)

```diff
-   gap: 1rem;
-   justify-content: space-between
+   flex-wrap: wrap;
+   gap: max(.4rem, 5px)
```

#### 269. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6094-L6096` → after: `L1585-L1588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1585-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1585-L1588) · [Before (L6094-L6096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6094-L6096)

```diff
- .WorldSocialPopup .WorldSocialHeader .WorldSocialTitle {
-   font-size: 2rem;
-   margin: 0
+ .CrosshairBackdropSwatch {
+   border: 2px solid hsla(0, 0%, 100%, .35);
+   cursor: pointer;
+   padding: 0
```

#### 270. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6099-L6100` → after: `L1591-L1593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1591-L1593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1591-L1593) · [Before (L6099-L6100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6099-L6100)

```diff
- .WorldSocialPopup .WorldSocialHeader .WorldSocialClose .NewButton {
-   overflow: visible
+ .CrosshairBackdropSwatch.Selected {
+   border-color: #fff;
+   box-shadow: 0 0 0 2px #ffb914
```

#### 271. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6103-L6108` → after: `L1596-L1598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1596-L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1596-L1598) · [Before (L6103-L6108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6103-L6108)

```diff
- @media(pointer:coarse) {
-   .WorldSocialPopup .WorldSocialHeader .WorldSocialClose .NewButton:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
-     position: absolute
-   }
+ .CrosshairBackdropSwatch {
+   height: max(1.9rem, 28px);
+   width: max(1.9rem, 28px)
```

#### 272. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6111-L6118` → after: `L1601-L1609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1601-L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1601-L1609) · [Before (L6111-L6118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6111-L6118)

```diff
- .WorldSocialPopup .WorldSocialLoadFailed {
-   background: none;
-   background-color: rgba(57, 73, 128, .4);
-   border: none;
-   border-radius: 0;
-   box-sizing: content-box;
-   color: inherit;
-   color: #cfcfcf;
+ .CrosshairPresets {
+   grid-gap: .5rem;
+   display: grid;
+   gap: .5rem;
+   grid-template-columns: repeat(auto-fill, minmax(5.5rem, 1fr))
+ }
+ 
+ .CrosshairPreset {
+   border: 2px solid hsla(0, 0%, 100%, .35);
```

#### 273. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6121-L6127` → after: `L1625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1625) · [Before (L6121-L6127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6121-L6127)

```diff
-   letter-spacing: inherit;
-   line-height: inherit;
-   margin: 0;
-   padding: .5rem .75rem;
-   text-align: inherit;
-   text-shadow: inherit;
-   text-transform: inherit
+   overflow: hidden
```

#### 274. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6130-L6132` → after: `L1628-L1637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1628-L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1628-L1637) · [Before (L6130-L6132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6130-L6132)

```diff
- .WorldSocialPopup .WorldSocialLoadFailed:focus-visible {
-   outline: 2px solid #ffb914;
-   outline-offset: 2px
+ .CrosshairPreset .CrosshairPresetStage {
+   height: 4.5rem;
+   overflow: hidden;
+   pointer-events: none;
+   position: relative
+ }
+ 
+ .CrosshairPreset .CrosshairPresetName {
+   font-size: .95rem;
+   padding: .25rem
```

#### 275. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6135` → after: `L1640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1640) · [Before (L6135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6135)

```diff
- .WorldSocialPopup .WorldSocialSection {
+ .CrosshairShare {
```

#### 276. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6138` → after: `L1643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1643) · [Before (L6138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6138)

```diff
-   gap: .5rem
+   gap: .6rem
```

#### 277. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6141` → after: `L1646-L1647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1646-L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1646-L1647) · [Before (L6141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6141)

```diff
- .WorldSocialPopup .WorldSocialSection .WorldSocialLoading {
+ .CrosshairShare .CrosshairShareRow {
+   align-items: center;
```

#### 278. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6143-L6144` → after: `L1649-L1650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1649-L1650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1649-L1650) · [Before (L6143-L6144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6143-L6144)

```diff
-   justify-content: center;
-   padding: 1rem
+   flex-wrap: wrap;
+   gap: .75rem
```

#### 279. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6147-L6152` → after: `L1653-L1656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1653-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1653-L1656) · [Before (L6147-L6152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6147-L6152)

```diff
- @media(pointer:coarse) {
-   .WorldSocialPopup .WorldSocialSection .PlayerRows .PlayerRow {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .CrosshairShare .CrosshairPaste {
+   align-self: stretch;
+   flex: 1 1 12rem;
+   min-width: 0
```

#### 280. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6155-L6156` → after: `L1659-L1665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1659-L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1659-L1665) · [Before (L6155-L6156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6155-L6156)

```diff
- .WorldSocialPopup .WorldSocialSection .PlayerRows .WorldSocialCanJoin {
-   color: #1dd06d
+ .CrosshairShare .CrosshairCode {
+   background: #171d33;
+   border: 1px solid hsla(0, 0%, 96%, .1);
+   color: #fff;
+   font-family: monospace;
+   font-size: 1.1rem;
+   padding: .45rem .6rem
```

#### 281. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6159-L6161` → after: `L1668-L1669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1668-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1668-L1669) · [Before (L6159-L6161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6159-L6161)

```diff
- .WorldSocialPopup .WorldSocialSection .PlayerRows .WorldSocialInvite {
-   flex-shrink: 0;
-   font-size: 1.1rem
+ .CrosshairShare>[aria-live]:empty {
+   margin-top: -.6rem
```

#### 282. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6164-L6169` → after: `L1672-L1674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1672-L1674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1672-L1674) · [Before (L6164-L6169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6164-L6169)

```diff
- @media(pointer:coarse) {
-   .WorldSocialPopup .WorldSocialSection .PlayerRows .WorldSocialInvite {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .CrosshairShare .CrosshairShareNote {
+   color: #1dd06d;
+   font-size: 1rem
```

#### 283. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6172-L6186` → after: `L1677-L1678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1677-L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1677-L1678) · [Before (L6172-L6186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6172-L6186)

```diff
- .WorldSocialPopup .WorldSocialSection .SocialSectionTitle .SocialSectionTitleMeta .WorldSocialMoreRequests {
-   background: none;
-   border: none;
-   box-sizing: content-box;
-   color: inherit;
-   color: #cfcfcf;
-   cursor: pointer;
-   font: inherit;
-   letter-spacing: inherit;
-   line-height: inherit;
-   margin: 0;
-   padding: 0;
-   text-align: inherit;
-   text-shadow: inherit;
-   text-transform: inherit
+ .CrosshairShare .CrosshairShareNote.Error {
+   color: #ffb914
```

#### 284. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6189-L6192` → after: `L1681-L1684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1681-L1684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1681-L1684) · [Before (L6189-L6192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6189-L6192)

```diff
- @media(hover:hover) {
-   .WorldSocialPopup .WorldSocialSection .SocialSectionTitle .SocialSectionTitleMeta .WorldSocialMoreRequests:hover {
-     color: #fff
-   }
+ .CrosshairCategory .CrosshairPreviewSticky {
+   position: sticky;
+   top: 0;
+   z-index: 2
```

#### 285. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6195-L6196` → after: `L1687-L1688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1687-L1688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1687-L1688) · [Before (L6195-L6196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6195-L6196)

```diff
- .WorldSocialPopup .WorldSocialSection .SocialSectionTitle .SocialSectionTitleMeta .WorldSocialMoreRequests.pad-focused {
-   color: #fff
+ .CrosshairCategory .CrosshairPreviewStage {
+   height: clamp(8rem, 24vh, 13rem)
```

#### 286. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6199-L6202` → after: `L1691-L1702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1691-L1702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1691-L1702) · [Before (L6199-L6202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6199-L6202)

```diff
- @media(hover:none) {
-   .WorldSocialPopup .WorldSocialSection .SocialSectionTitle .SocialSectionTitleMeta .WorldSocialMoreRequests:active {
-     color: #fff
-   }
+ .CrosshairCategory .CrosshairPreviewBar {
+   align-items: center;
+   background: linear-gradient(transparent, rgba(0, 0, 0, .5));
+   bottom: 0;
+   display: flex;
+   flex-wrap: wrap;
+   gap: .5rem;
+   justify-content: space-between;
+   left: 0;
+   padding: .5rem;
+   position: absolute;
+   right: 0
```

#### 287. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6205-L6207` → after: `L1705-L1706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1705-L1706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1705-L1706) · [Before (L6205-L6207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6205-L6207)

```diff
- .WorldSocialPopup .WorldSocialSection .SocialSectionTitle .SocialSectionTitleMeta .WorldSocialMoreRequests:focus-visible {
-   outline: 2px solid #ffb914;
-   outline-offset: 2px
+ .CrosshairCategory .CrosshairPreviewBar .CrosshairFullScreenButton {
+   background-color: rgba(0, 0, 0, .55)
```

#### 288. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6210-L6212` → after: `L1709-L1715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1709-L1715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1709-L1715) · [Before (L6210-L6212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6210-L6212)

```diff
- .WorldSocialPopup .WorldSocialSection .SocialSectionTitle .SocialSectionTitleMeta .WorldSocialMoreRequests:disabled {
-   color: #838383;
-   cursor: default
+ .CrosshairBackdropSwatch.CrosshairGameSwatch {
+   align-items: center;
+   background: rgba(0, 0, 0, .55);
+   color: #fff;
+   display: flex;
+   font-size: 1rem;
+   justify-content: center
```

#### 289. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6215-L6217` → after: `L1718-L1726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1718-L1726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1718-L1726) · [Before (L6215-L6217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6215-L6217)

```diff
- .WorldSocialPopup .WorldSocialSection .SocialSectionTitle .SocialSectionTitleMeta .WorldSocialMoreRequests {
-   margin-left: .6rem;
-   position: relative
+ .CrosshairFullScreen {
+   color: #fff;
+   inset: 0;
+   pointer-events: all;
+   position: fixed;
+   touch-action: none;
+   -webkit-user-select: none;
+   user-select: none;
+   z-index: 21
```

#### 290. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6220-L6225` → after: `L1729-L1738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1729-L1738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1729-L1738) · [Before (L6220-L6225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6220-L6225)

```diff
- @media(pointer:coarse) {
-   .WorldSocialPopup .WorldSocialSection .SocialSectionTitle .SocialSectionTitleMeta .WorldSocialMoreRequests:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
-     position: absolute
-   }
+ .CrosshairFullScreen .CrosshairFullScreenPanel {
+   --boxBackground: rgba(34, 44, 77, .95);
+   bottom: max(var(--notchBottom), 1rem);
+   display: flex;
+   flex-direction: column;
+   overflow: hidden;
+   position: absolute;
+   right: max(var(--notchRight), 1rem);
+   top: max(var(--notchTop), 1rem);
+   width: min(26rem, 40vw)
```

#### 291. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6228-L6231` → after: `L1741-L1742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1741-L1742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1741-L1742) · [Before (L6228-L6231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6228-L6231)

```diff
- .WorldSocialPopup .WorldSocialSection .WorldSocialEmpty {
-   color: #cfcfcf;
-   padding: .5rem;
-   text-align: center
+ .CrosshairFullScreen .CrosshairFullScreenPanel.Collapsed {
+   bottom: auto
```

#### 292. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6234-L6235` → after: `L1745-L1746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1745-L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1745-L1746) · [Before (L6234-L6235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6234-L6235)

```diff
- .WorldSocialLinkRow {
-   align-items: center;
+ .CrosshairFullScreen .CrosshairFullScreenBar {
+   align-items: flex-start;
```

#### 293. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6238` → after: `L1749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1749) · [Before (L6238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6238)

```diff
-   min-height: 2.75rem
+   padding: .6rem
```

#### 294. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6241-L6245` → after: `L1752-L1754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1752-L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1752-L1754) · [Before (L6241-L6245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6241-L6245)

```diff
- .WorldSocialLinkRow.WorldSocialLinkRowMessage {
-   background-color: rgba(57, 73, 128, .4);
-   border-radius: 0;
-   color: #cfcfcf;
-   padding: .5rem .75rem
+ .CrosshairFullScreen .CrosshairFullScreenBar .CrosshairBackdrops {
+   flex: 1 1;
+   min-width: 0
```

#### 295. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6248-L6250` → after: `L1757-L1760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1757-L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1757-L1760) · [Before (L6248-L6250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6248-L6250)

```diff
- .WorldSocialLinkRow .WorldSocialCodeLabel {
-   color: #cfcfcf;
-   white-space: nowrap
+ .CrosshairFullScreen .CrosshairFullScreenBar .CrosshairBackdropSwatch,
+ .CrosshairFullScreen .CrosshairFullScreenBar .CrosshairFullScreenDone,
+ .CrosshairFullScreen .CrosshairFullScreenBar .CrosshairPanelToggle {
+   flex: none
```

#### 296. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6253-L6266` → after: `L1763-L1770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1763-L1770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1763-L1770) · [Before (L6253-L6266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6253-L6266)

```diff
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
-   text-overflow: ellipsis
+ .CrosshairFullScreen .CrosshairFullScreenFields {
+   display: flex;
+   flex-direction: column;
+   font-size: 1.1rem;
+   gap: .5rem;
+   overflow-y: auto;
+   padding: 0 .6rem .6rem;
+   touch-action: pan-y
```

#### 297. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6269-L6270` → after: `L1773-L1776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1773-L1776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1773-L1776) · [Before (L6269-L6270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6269-L6270)

```diff
- .WorldSocialLinkRow .WorldSocialLink:focus {
-   border-color: #ffb914
+ .CrosshairFullScreen .CrosshairFullScreenFields .SettingBox {
+   background-color: #2e3a66;
+   border: 1px solid #101010;
+   padding: .75rem
```

#### 298. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6273-L6276` → after: `L1779-L1781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1779-L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1779-L1781) · [Before (L6273-L6276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6273-L6276)

```diff
- @media(pointer:coarse) {
-   .WorldSocialLinkRow .WorldSocialLink {
-     height: 44px
-   }
+ .CrosshairFullScreen .CrosshairFullScreenFields .SettingBoxGroup {
+   display: flex;
+   flex-direction: column
```

#### 299. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6279-L6281` → after: `L1784-L1787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1784-L1787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1784-L1787) · [Before (L6279-L6281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6279-L6281)

```diff
- .WorldSocialLinkRow .WorldSocialCopy {
-   flex-shrink: 0;
-   white-space: nowrap
+ .CrosshairFullScreen .CrosshairFullScreenFields .SettingBoxGroup>.SettingBox:not(:first-of-type) {
+   border-top: none;
+   border-top-left-radius: 0;
+   border-top-right-radius: 0
```

#### 300. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6284-L6289` → after: `L1790-L1793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1790-L1793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1790-L1793) · [Before (L6284-L6289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6284-L6289)

```diff
- @media(pointer:coarse) {
-   .WorldSocialLinkRow .WorldSocialCopy {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .CrosshairFullScreen .CrosshairFullScreenFields .SettingBoxGroup>.SettingBox:not(:last-of-type) {
+   border-bottom: none;
+   border-bottom-left-radius: 0;
+   border-bottom-right-radius: 0
```

#### 301. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6292-L6296` → after: `L1796-L1804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1796-L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1796-L1804) · [Before (L6292-L6296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6292-L6296)

```diff
- .WorldSocialTiles {
-   grid-gap: .5rem;
-   display: grid;
-   gap: .5rem;
-   grid-template-columns: repeat(4, minmax(0, 1fr))
+ @media(orientation:portrait) {
+   .CrosshairFullScreen .CrosshairFullScreenPanel {
+     bottom: max(var(--notchBottom), .5rem);
+     left: max(var(--notchLeft), .5rem);
+     max-height: 42vh;
+     right: max(var(--notchRight), .5rem);
+     top: auto;
+     width: auto
+   }
```

#### 302. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6299-L6302` → after: `L1807-L1811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1807-L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1807-L1811) · [Before (L6299-L6302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6299-L6302)

```diff
- @media(max-width:600px)and (orientation:portrait) {
-   .WorldSocialTiles {
-     grid-template-columns: repeat(2, minmax(0, 1fr))
-   }
+ .TexturePackList {
+   grid-gap: 10px;
+   display: grid;
+   gap: 10px;
+   grid-template-columns: repeat(3, 1fr)
```

#### 303. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6305-L6311` → after: `L1814-L1816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1814-L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1814-L1816) · [Before (L6305-L6311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6305-L6311)

```diff
- .WorldSocialTiles .WorldSocialTile {
-   align-items: center;
-   background: none;
-   background-color: rgba(57, 73, 128, .4);
-   border: 3px solid transparent;
-   border-radius: 0;
-   box-sizing: content-box;
+ .TexturePackList .TexturePack {
+   --boxEdgeWidth: 2px;
+   aspect-ratio: 3/2;
```

#### 304. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6315-L6336` → after: `L1819-L1820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1819-L1820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1819-L1820) · [Before (L6315-L6336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6315-L6336)

```diff
-   display: flex;
-   flex-direction: column;
-   font: inherit;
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
- ... (6 more removed lines; see GitHub link above)
+   overflow: hidden;
+   position: relative
```

#### 305. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6340-L6341` → after: `L1824-L1825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1824-L1825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1824-L1825) · [Before (L6340-L6341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6340-L6341)

```diff
-   .WorldSocialTiles .WorldSocialTile:hover {
-     background-color: rgba(57, 73, 128, .6)
+   .TexturePackList .TexturePack:hover {
+     --boxEdgeColour: rgba(255, 185, 20, .5)
```

#### 306. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6345-L6346` → after: `L1829-L1830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1829-L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1829-L1830) · [Before (L6345-L6346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6345-L6346)

```diff
- .WorldSocialTiles .WorldSocialTile.pad-focused {
-   background-color: rgba(57, 73, 128, .6)
+ .TexturePackList .TexturePack.pad-focused {
+   --boxEdgeColour: rgba(255, 185, 20, .5)
```

#### 307. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6350-L6351` → after: `L1834-L1835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1834-L1835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1834-L1835) · [Before (L6350-L6351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6350-L6351)

```diff
-   .WorldSocialTiles .WorldSocialTile:active {
-     background-color: rgba(57, 73, 128, .6)
+   .TexturePackList .TexturePack:active {
+     --boxEdgeColour: rgba(255, 185, 20, .5)
```

#### 308. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6355-L6366` → after: `L1839-L1840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1839-L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1839-L1840) · [Before (L6355-L6366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6355-L6366)

```diff
- .WorldSocialTiles .WorldSocialTile:focus-visible {
-   outline: 2px solid #ffb914;
-   outline-offset: 2px
- }
- 
- .WorldSocialTiles .WorldSocialTile.WorldSocialTileSelected {
-   background-color: #394980;
-   border-color: #ffb914
- }
- 
- .WorldSocialTiles .WorldSocialTile.WorldSocialTileSelected .WorldSocialTileIcon {
-   color: #ffb914
+ .TexturePackList .TexturePack.Selected {
+   --boxEdgeColour: #ffb914
```

#### 309. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6369-L6374` → after: `L1843-L1844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1843-L1844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1843-L1844) · [Before (L6369-L6374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6369-L6374)

```diff
- @media(max-height:500px)and (orientation:landscape), (max-width:600px)and (orientation:portrait) {
-   .WorldSocialTiles .WorldSocialTile {
-     flex-direction: row;
-     padding: .4rem .5rem;
-     text-align: left
-   }
+ .TexturePackList .TexturePack.Disabled {
+   filter: grayscale(1)
```

#### 310. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6377-L6379` → after: `L1847-L1854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1847-L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1847-L1854) · [Before (L6377-L6379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6377-L6379)

```diff
- .WorldSocialTiles .WorldSocialTile .WorldSocialTileIcon {
-   color: #cfcfcf;
-   font-size: 1.25rem
+ .TexturePackList .TexturePack .TexturePackBg {
+   background-position: 50%;
+   background-size: cover;
+   height: 100%;
+   left: 0;
+   position: absolute;
+   top: 0;
+   width: 100%
```

#### 311. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6382` → after: `L1857-L1859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1857-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1857-L1859) · [Before (L6382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6382)

```diff
- .WorldSocialTiles .WorldSocialTile .WorldSocialTileText {
+ .TexturePackList .TexturePack .TexturePackName {
+   align-items: center;
+   background-color: rgba(0, 0, 0, .4);
```

#### 312. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6384-L6387` → after: `L1861-L1869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1861-L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1861-L1869) · [Before (L6384-L6387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6384-L6387)

```diff
-   flex-direction: column;
-   gap: .1rem;
-   min-width: 0;
-   overflow-wrap: break-word;
+   font-size: 1.4rem;
+   font-weight: 700;
+   height: 100%;
+   justify-content: center;
+   left: 0;
+   position: absolute;
+   text-align: center;
+   top: 0;
+   white-space: pre-line;
```

#### 313. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6391-L6392` → after: `L1873-L1878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1873-L1878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1873-L1878) · [Before (L6391-L6392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6391-L6392)

```diff
- .WorldSocialTiles .WorldSocialTile .WorldSocialTileText .WorldSocialTileTitle {
-   font-weight: 700
+ .TexturePackList .TexturePack .TexturePackAuthor {
+   bottom: .2rem;
+   font-size: 1rem;
+   opacity: .6;
+   position: absolute;
+   right: .5rem
```

#### 314. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6395-L6398` → after: `L1881-L1887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1881-L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1881-L1887) · [Before (L6395-L6398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6395-L6398)

```diff
- .WorldSocialTiles .WorldSocialTile .WorldSocialTileText .WorldSocialTileDescription {
-   color: #cfcfcf;
-   font-size: .8rem;
-   font-weight: 700
+ .CustomTexturePackContainer {
+   border: 1px solid #ffb914;
+   box-sizing: border-box;
+   flex-shrink: 0;
+   margin-top: 2rem;
+   overflow: hidden;
+   width: 100%
```

#### 315. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6401-L6402` → after: `L1890-L1895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1890-L1895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1890-L1895) · [Before (L6401-L6402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6401-L6402)

```diff
- .WhitelistTickRow {
-   cursor: pointer
+ .CustomTexturePackContainer .CustomTextureWarning {
+   background-color: #ffb914;
+   color: #000;
+   font-size: 1rem;
+   padding: .4rem .5rem;
+   text-shadow: 0 0 0 #000
```

#### 316. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6405-L6406` → after: `L1898-L1903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1898-L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1898-L1903) · [Before (L6405-L6406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6405-L6406)

```diff
- .WhitelistTickRow .WhitelistTickRowActions {
-   display: contents
+ .CustomTexturePackContainer .CustomTextureError {
+   background-color: #e94646;
+   color: #fff;
+   font-size: 1rem;
+   padding: .4rem .5rem;
+   text-shadow: 0 0 0 #000
```

#### 317. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6409` → after: `L1906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1906) · [Before (L6409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6409)

```diff
- .WhitelistTickRow .WhitelistTickRowTick {
+ .CustomTexturePackContainer .CustomTextureFolderUpload {
```

#### 318. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6415-L6430` → after: `L1912-L1913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1912-L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1912-L1913) · [Before (L6415-L6430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6415-L6430)

```diff
-   padding: 0 .5rem
- }
- 
- @media(pointer:coarse) {
-   .WhitelistTickRow .WhitelistTickRowTick {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
- }
- 
- .PlayerNameField {
-   align-items: center;
-   display: flex;
-   font-size: 1.2rem;
-   position: relative
+   min-height: 8rem;
+   padding: 2rem 1rem
```

#### 319. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6433-L6446` → after: `L1916-L1920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1916-L1920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1916-L1920) · [Before (L6433-L6446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6433-L6446)

```diff
- .PlayerNameField .AddFriendBodyOverlay {
-   align-items: center;
-   background-color: rgba(0, 0, 0, .75);
-   display: flex;
-   height: 100%;
-   justify-content: center;
-   left: 0;
-   opacity: 1;
-   position: absolute;
-   text-align: center;
-   top: 0;
-   transition: opacity .2s;
-   width: 100%;
-   z-index: 3
+ .CustomTexturePackContainer .CustomTextureFolderUpload .CustomTextureFolderUploadIcon {
+   font-size: 3rem;
+   opacity: .4;
+   text-shadow: 0 0 0 #000;
+   transition: opacity .3s
```

#### 320. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6449-L6451` → after: `L1923-L1925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1923-L1925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1923-L1925) · [Before (L6449-L6451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6449-L6451)

```diff
- .PlayerNameField .AddFriendBodyOverlay.AddFriendBodyOverlayEnter {
-   opacity: 0;
-   pointer-events: none
+ .CustomTexturePackContainer .CustomTextureFolderUpload .CustomTextureFolderUploadIcon.Active {
+   color: #5899f1;
+   opacity: 1
```

#### 321. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6454-L6455` → after: `L1928-L1931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1928-L1931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1928-L1931) · [Before (L6454-L6455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6454-L6455)

```diff
- .PlayerNameField .AddFriendBodyOverlay.AddFriendBodyOverlayLoading {
-   font-size: 2rem
+ .CustomTexturePackContainer .CustomTextureFolderUpload .CustomTextureFolderUploadInstructions {
+   color: #d2d2d2;
+   font-size: 1.2rem;
+   text-align: center
```

#### 322. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6458-L6460` → after: `L1934-L1935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1934-L1935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1934-L1935) · [Before (L6458-L6460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6458-L6460)

```diff
- .PlayerNameField .AddFriendBodyOverlay.AddFriendBodyOverlaySuccess {
-   color: #1dd06d;
-   font-size: 2rem
+ .CustomTexturePackContainer .CustomTextureFolderUpload .CustomTextureFolderUploadInstructions.Active {
+   color: #fff
```

#### 323. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6463-L6469` → after: `L1938-L1939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1938-L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1938-L1939) · [Before (L6463-L6469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6463-L6469)

```diff
- .PlayerNameField .AddFriendBodyOverlay.AddFriendBodyOverlayBecameFriends,
- .PlayerNameField .AddFriendBodyOverlay.AddFriendBodyOverlayError {
-   background-color: rgba(0, 0, 0, .92);
-   font-size: 1.05rem;
-   font-weight: 700;
-   line-height: 1.15;
-   padding: 0 .5rem
+ .CustomTexturePackContainer .CustomTextureFolderUpload.ActiveDrag .CustomTextureFolderUploadIcon {
+   opacity: 1
```

#### 324. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6472-L6473` → after: `L1942-L1943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1942-L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1942-L1943) · [Before (L6472-L6473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6472-L6473)

```diff
- .PlayerNameField .AddFriendBodyOverlay.AddFriendBodyOverlayBecameFriends {
-   color: #1dd06d
+ .CustomTexturePackContainer .CustomTextureFolderUpload.ActiveDrag .CustomTextureFolderUploadInstructions {
+   color: #fff
```

#### 325. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6476-L6477` → after: `L1946-L1948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1946-L1948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1946-L1948) · [Before (L6476-L6477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6476-L6477)

```diff
- .PlayerNameField .AddFriendBodyOverlay.AddFriendBodyOverlayError {
-   color: #ff8a80
+ .CustomTexturePackContainer .CustomTextureFolderUpload.Disabled {
+   opacity: .5;
+   pointer-events: none
```

#### 326. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6480-L6481` → after: `L1951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1951) · [Before (L6480-L6481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6480-L6481)

```diff
- .PlayerNameField .PlayerSearch {
-   align-items: stretch;
+ .PackPickButtons {
```

#### 327. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6483-L6484` → after: `L1953-L1955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1953-L1955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1953-L1955) · [Before (L6483-L6484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6483-L6484)

```diff
-   flex-grow: 1;
-   min-width: 0
+   flex-wrap: wrap;
+   gap: .75rem;
+   justify-content: center
```

#### 328. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6487-L6493` → after: `L1958-L1962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1958-L1962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1958-L1962) · [Before (L6487-L6493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6487-L6493)

```diff
- .PlayerNameField .PlayerSearch .PlayerSearchInput {
-   border-bottom-right-radius: 0;
-   border-top-right-radius: 0;
-   box-shadow: none;
-   flex: 1 1 auto;
-   font-size: 1.2rem;
-   min-width: 0
+ .ReplayViewerCategory .ReplayViewerCategoryRecordingRow {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   gap: 1rem
```

#### 329. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6496-L6501` → after: `L1965-L1967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1965-L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1965-L1967) · [Before (L6496-L6501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6496-L6501)

```diff
- @media(pointer:coarse) {
-   .PlayerNameField .PlayerSearch .PlayerSearchInput {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .ReplayViewerCategory .ReplayViewerCategoryRecordingIndicator {
+   font-size: 1.1rem;
+   margin: 0
```

#### 330. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6504-L6513` → after: `L1970-L1974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1970-L1974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1970-L1974) · [Before (L6504-L6513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6504-L6513)

```diff
- .PlayerNameField .PlayerSearch .PlayerSearchInputButton {
-   align-items: center;
-   border-bottom-left-radius: 0;
-   border-top-left-radius: 0;
-   box-shadow: none;
-   display: flex;
-   flex: 0 1 auto;
-   height: 2.4rem;
-   justify-content: center;
-   min-width: 0
+ .ReplayViewerCategory .ReplayViewerCategoryHint {
+   color: #d2d2d2;
+   font-size: .95rem;
+   line-height: 1.35;
+   margin-top: .75rem
```

#### 331. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6516-L6521` → after: `L1977-L1979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1977-L1979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1977-L1979) · [Before (L6516-L6521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6516-L6521)

```diff
- @media(pointer:coarse) {
-   .PlayerNameField .PlayerSearch .PlayerSearchInputButton {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .ReplayViewerCategory .ReplayViewerCategoryTutorialTitle {
+   font-size: 1.1rem;
+   margin-bottom: .75rem
```

#### 332. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6524-L6531` → after: `L1982-L1987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1982-L1987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1982-L1987) · [Before (L6524-L6531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6524-L6531)

```diff
- .PlayerNameField .PlayerSearch .PlayerSearchInputButton .ButtonBody {
-   align-items: center;
-   display: flex;
-   gap: .4rem;
-   overflow-x: hidden;
-   padding: 0 .8rem;
-   text-overflow: ellipsis;
-   white-space: nowrap
+ .ReplayViewerCategory .ReplayViewerCategoryTutorial {
+   aspect-ratio: 16/9;
+   border: none;
+   display: block;
+   max-width: 40rem;
+   width: 100%
```

#### 333. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6534-L6536` → after: `L1990-L1991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1990-L1991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1990-L1991) · [Before (L6534-L6536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6534-L6536)

```diff
- .GameBackgroundScreen.WriteOnBoardBg {
-   flex-direction: column;
-   z-index: 8
+ .ReplayViewerCategory .ReplayViewerCategoryButton {
+   min-width: 12rem
```

#### 334. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6539` → after: `L1994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1994) · [Before (L6539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6539)

```diff
- .GameBackgroundScreen.WriteOnBoardBg .WriteOnBoardWrapper {
+ .ReplayViewerCategory .ReplayViewerCategoryButton .ButtonBody {
```

#### 335. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6542` → after: `L1997-L2000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R1997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L1997-L2000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L1997-L2000) · [Before (L6542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6542)

```diff
-   justify-content: center
+   flex-direction: row;
+   gap: .75rem;
+   justify-content: center;
+   padding: 1rem
```

#### 336. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6545-L6552` → after: `L2003-L2008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R2003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L2003-L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L2003-L2008) · [Before (L6545-L6552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6545-L6552)

```diff
- .GameBackgroundScreen.WriteOnBoardBg .WriteOnBoardImg {
-   -ms-interpolation-mode: nearest-neighbor;
-   height: 30rem;
-   image-rendering: optimizeSpeed;
-   image-rendering: -o-crisp-edges;
-   image-rendering: pixelated;
-   image-rendering: optimize-contrast;
-   width: 40rem
+ .PlayerFeedbackForm {
+   display: flex;
+   flex-direction: column;
+   gap: .75rem;
+   text-align: left;
+   width: 100%
```

#### 337. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6555-L6556` → after: `L2011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R2011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L2011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L2011) · [Before (L6555-L6556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6555-L6556)

```diff
- .GameBackgroundScreen.WriteOnBoardBg .WriteOnBoardTextArea {
-   background: none;
+ .PlayerFeedbackForm .PlayerFeedbackFieldset {
```

#### 338. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6558-L6574` → after: `L2013-L2015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R2013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L2013-L2015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L2013-L2015) · [Before (L6558-L6574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6558-L6574)

```diff
-   color: #000;
-   font-family: Jetbrains Mono, monospace;
-   font-weight: bolder;
-   height: 30rem;
-   line-height: 1.3em;
-   outline: none;
-   position: absolute;
-   resize: none;
-   tab-size: 4;
-   text-align: center;
-   white-space: pre-wrap;
-   width: 38rem
- }
- 
- .GameBackgroundScreen.WriteOnBoardBg .WriteOnBoardTextArea:focus-visible {
-   outline: 2px solid #ffb914;
- ... (1 more removed lines; see GitHub link above)
+   margin: 0;
+   min-width: 0;
+   padding: 0
```

#### 339. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6577-L6579` → after: `L2018-L2021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R2018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L2018-L2021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L2018-L2021) · [Before (L6577-L6579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6577-L6579)

```diff
- .GameBackgroundScreen.WriteOnBoardBg .WriteOnBoardTextSizeHeader {
-   font-size: 2rem;
-   margin-top: 2rem
+ .PlayerFeedbackForm .PlayerFeedbackFields {
+   display: flex;
+   flex-direction: column;
+   gap: .75rem
```

#### 340. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6582` → after: `L2024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R2024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L2024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L2024) · [Before (L6582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6582)

```diff
- .GameBackgroundScreen.WriteOnBoardBg .WriteOnBoardTextSizeButtons {
+ .PlayerFeedbackForm .PlayerFeedbackFields .PlayerFeedbackRow {
```

#### 341. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6585` → after: `L2027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R2027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L2027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L2027) · [Before (L6585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6585)

```diff
-   justify-content: center
+   gap: 1rem
```

#### 342. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6588-L6590` → after: `L2030-L2033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R2030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L2030-L2033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L2030-L2033) · [Before (L6588-L6590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6588-L6590)

```diff
- .GameBackgroundScreen.WriteOnBoardBg .WriteOnBoardTextSizeButton {
-   font-size: 1rem;
-   margin: 1rem
+ @media(pointer:coarse) {
+   .PlayerFeedbackForm .PlayerFeedbackFields .PlayerFeedbackRow {
+     min-height: 44px
+   }
```

#### 343. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6593-L6594` → after: `L2036-L2041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R2036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L2036-L2041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L2036-L2041) · [Before (L6593-L6594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6593-L6594)

```diff
- .GameBackgroundScreen.WriteOnBoardBg .WriteOnBoardTextSizeButton .ButtonBody {
-   padding: .7rem 1.4rem
+ @media(orientation:portrait)and (max-width:600px) {
+   .PlayerFeedbackForm .PlayerFeedbackFields .PlayerFeedbackRow {
+     align-items: stretch;
+     flex-direction: column;
+     gap: .25rem
+   }
```

#### 344. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6597-L6599` → after: `L2044-L2047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R2044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L2044-L2047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L2044-L2047) · [Before (L6597-L6599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6597-L6599)

```diff
- .WriteOnNameTagCloseButton {
-   font-size: 2rem;
-   margin-top: 2rem
+ .PlayerFeedbackForm .PlayerFeedbackFields .PlayerFeedbackRow .PlayerFeedbackLabel {
+   color: #d2d2d2;
+   flex-shrink: 0;
+   width: 6rem
```

#### 345. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6602-L6606` → after: `L2050-L2053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R2050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L2050-L2053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L2050-L2053) · [Before (L6602-L6606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6602-L6606)

```diff
- .NameTagTrim {
-   max-height: 5rem;
-   max-width: 38rem;
-   overflow: hidden;
-   position: relative
+ @media(orientation:portrait)and (max-width:600px) {
+   .PlayerFeedbackForm .PlayerFeedbackFields .PlayerFeedbackRow .PlayerFeedbackLabel {
+     width: auto
+   }
```

#### 346. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6609-L6612` → after: `L2056-L2060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R2056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L2056-L2060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L2056-L2060) · [Before (L6609-L6612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6609-L6612)

```diff
- .BookNavButton {
-   font-size: 1.5rem;
-   margin-top: .5rem;
-   text-align: center
+ .PlayerFeedbackForm .PlayerFeedbackFields .PlayerFeedbackRow .Dropdown-root,
+ .PlayerFeedbackForm .PlayerFeedbackFields .PlayerFeedbackRow .SegmentedToggle,
+ .PlayerFeedbackForm .PlayerFeedbackFields .PlayerFeedbackRow .SegmentedToggle .SegmentedToggleOption {
+   flex: 1 1;
+   min-width: 0
```

#### 347. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6615-L6616` → after: `L2063-L2064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R2063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L2063-L2064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L2063-L2064) · [Before (L6615-L6616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6615-L6616)

```diff
- .BookNavButton .ButtonBody {
-   padding: 1rem 2rem
+ .PlayerFeedbackForm .PlayerFeedbackFields .PlayerFeedbackRow .Dropdown-root .BloxdDropdownControl {
+   padding-right: 2.5em
```

#### 348. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6619-L6620` → after: `L2067-L2072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R2067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L2067-L2072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L2067-L2072) · [Before (L6619-L6620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6619-L6620)

```diff
- .BookNavigationWrapper {
-   flex-direction: row
+ .PlayerFeedbackForm .PlayerFeedbackFields .PlayerFeedbackRow .Dropdown-root .Dropdown-placeholder {
+   min-width: 0;
+   overflow-x: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap;
+   width: auto
```

#### 349. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L6623-L6628` → after: `L2075-L2083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R2075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L2075-L2083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/css/138.css#L2075-L2083) · [Before (L6623-L6628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/css/138.css#L6623-L6628)

```diff
- .BookNavigationWrapper,
- .WriteOnBookWrapper {
-   align-items: center;
-   display: flex;
-   flex-wrap: wrap;
-   justify-content: center
+ @media(pointer:coarse) {
+ 
+   .PlayerFeedbackForm .PlayerFeedbackFields .PlayerFeedbackRow .Dropdown-root .BloxdDropdownControl,
+   .PlayerFeedbackForm .PlayerFeedbackFields .PlayerFeedbackRow .Dropdown-root .Dropdown-option {
+     align-items: center;
+     box-sizing: border-box;
+     display: flex;
+     min-height: 44px
+   }
```
