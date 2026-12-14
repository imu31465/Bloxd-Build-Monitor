# Changed — Bundle Modifications Report (Part 001 / 098)

- **Updated at**: `2026-12-15T01:45 JST`
- **Part**: `1 / 98` (**369** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [Part 002 →](part-002.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/css/105.css` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/css/105.css` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6d3375c7d765ac3c002793574694ef30cb9fec848e41c097440655dc603c530c)

#### 1. `bundles/bloxd.io/chunks/css/105.css` (Changed code · before: `L2-L9` → after: `L305-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6d3375c7d765ac3c002793574694ef30cb9fec848e41c097440655dc603c530cR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6d3375c7d765ac3c002793574694ef30cb9fec848e41c097440655dc603c530c) · [After (L305-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/105.css#L305-L328) · [Before (L2-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/105.css#L2-L9)

```diff
-   color: #fff;
-   display: flex;
-   flex: 1 0 1rem;
-   overflow: hidden;
-   pointer-events: all;
-   position: relative;
-   width: 100%;
-   z-index: 2
+   box-sizing: border-box;
+   display: flex;
+   flex: 1 1;
+   flex-direction: column;
+   min-height: 0;
+   overflow-y: auto;
+   padding: 2rem
+ }
+ 
+ @media(max-height:500px), (max-width:700px), (orientation:portrait) {
+   .SettingsMenu {
+     padding: 1rem
+   }
+ }
+ 
+ .SettingsMenu {
+ ... (8 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/css/105.css` (Changed code · before: `L13` → after: `L332-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6d3375c7d765ac3c002793574694ef30cb9fec848e41c097440655dc603c530cR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6d3375c7d765ac3c002793574694ef30cb9fec848e41c097440655dc603c530c) · [After (L332-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/105.css#L332-L347) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/105.css#L13)

```diff
-   align-items: center;
+   align-self: center;
+   width: min(100%, 48rem)
+ }
+ 
+ @media(max-height:500px) {
+   .SettingsMenu .SettingsMenuRight {
+     width: min(100%, 70rem)
+   }
+ }
+ 
+ .SettingsMenu .SettingsMenuRight {
+   font-size: 1.25rem;
+   position: relative
+ }
+ 
+ .SettingsMenu .SettingsMenuRight .SettingsSections {
```

#### 3. `bundles/bloxd.io/chunks/css/105.css` (Changed code · before: `L16-L17` → after: `L350-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6d3375c7d765ac3c002793574694ef30cb9fec848e41c097440655dc603c530cR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6d3375c7d765ac3c002793574694ef30cb9fec848e41c097440655dc603c530c) · [After (L350-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/105.css#L350-L362) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/105.css#L16-L17)

```diff
-   font-size: 1.25rem;
-   overflow-y: scroll
+   gap: 2rem;
+   isolation: isolate
+ }
+ 
+ .SettingsMenu .SettingsMenuRight .SettingsSections .SettingsSection {
+   display: flex;
+   flex-direction: column;
+   gap: 1rem;
+   scroll-margin-top: 1rem
+ }
+ 
+ .SettingsMenu .SettingsMenuRight .SettingsSections .SettingsSectionPending {
+   min-height: 50vh
```

#### 4. `bundles/bloxd.io/chunks/css/105.css` (Changed code · before: `L32-L35` → after: `L375-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6d3375c7d765ac3c002793574694ef30cb9fec848e41c097440655dc603c530cR375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6d3375c7d765ac3c002793574694ef30cb9fec848e41c097440655dc603c530c) · [After (L375-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/105.css#L375-L378) · [Before (L32-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/105.css#L32-L35)

```diff
-   --boxEdgeWidth: var(--oldUiEdge, 1px);
-   --boxRimWidth: var(--oldUiFlat, 0.15rem);
-   --boxStripDepth: var(--oldUiFlat, calc(0.25rem - 1px));
-   --boxLift: var(--oldUiFlat, 0.15rem);
+   --boxEdgeWidth: 1px;
+   --boxRimWidth: 0.15rem;
+   --boxStripDepth: calc(0.25rem - 1px);
+   --boxLift: 0.15rem;
```

#### 5. `bundles/bloxd.io/chunks/css/105.css` (Changed code · before: `L54` → after: `L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6d3375c7d765ac3c002793574694ef30cb9fec848e41c097440655dc603c530cR397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6d3375c7d765ac3c002793574694ef30cb9fec848e41c097440655dc603c530c) · [After (L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/105.css#L397) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/105.css#L54)

```diff
-   box-shadow: inset 0 0 0 var(--boxRimWidth) var(--boxRimColour), 0 max(0px, -1*var(--boxOffset)) 0 calc(var(--boxEdgeWidth)*-1) var(--boxStripColour), 0 max(0px, -1*var(--boxOffset)) 0 0 var(--boxEdgeColour), var(--oldUiDropShadow, 0 0 transparent);
+   box-shadow: inset 0 0 0 var(--boxRimWidth) var(--boxRimColour), 0 max(0px, -1*var(--boxOffset)) 0 calc(var(--boxEdgeWidth)*-1) var(--boxStripColour), 0 max(0px, -1*var(--boxOffset)) 0 0 var(--boxEdgeColour);
```

#### 6. `bundles/bloxd.io/chunks/css/105.css` (Changed code · before: `L76` → after: `L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6d3375c7d765ac3c002793574694ef30cb9fec848e41c097440655dc603c530cR419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6d3375c7d765ac3c002793574694ef30cb9fec848e41c097440655dc603c530c) · [After (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/105.css#L419) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/105.css#L76)

```diff
-   box-shadow: inset var(--oldUiFlat, .15rem) 0 0 0 hsla(0, 0%, 96%, .12), inset calc(var(--oldUiFlat, .15rem)*-1) 0 0 0 hsla(0, 0%, 96%, .12)
+   box-shadow: inset .15rem 0 0 0 hsla(0, 0%, 96%, .12), inset -.15rem 0 0 0 hsla(0, 0%, 96%, .12)
```

#### 7. `bundles/bloxd.io/chunks/css/105.css` (Changed code · before: `L80` → after: `L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6d3375c7d765ac3c002793574694ef30cb9fec848e41c097440655dc603c530cR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6d3375c7d765ac3c002793574694ef30cb9fec848e41c097440655dc603c530c) · [After (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/105.css#L423) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/105.css#L80)

```diff
-   box-shadow: inset var(--oldUiFlat, .15rem) 0 0 0 hsla(0, 0%, 96%, .12), inset calc(var(--oldUiFlat, .15rem)*-1) 0 0 0 hsla(0, 0%, 96%, .12), inset 0 var(--oldUiFlat, .15rem) 0 0 hsla(0, 0%, 96%, .12)
+   box-shadow: inset .15rem 0 0 0 hsla(0, 0%, 96%, .12), inset -.15rem 0 0 0 hsla(0, 0%, 96%, .12), inset 0 .15rem 0 0 hsla(0, 0%, 96%, .12)
```

#### 8. `bundles/bloxd.io/chunks/css/105.css` (Changed code · before: `L84` → after: `L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6d3375c7d765ac3c002793574694ef30cb9fec848e41c097440655dc603c530cR427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6d3375c7d765ac3c002793574694ef30cb9fec848e41c097440655dc603c530c) · [After (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/105.css#L427) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/105.css#L84)

```diff
-   box-shadow: inset var(--oldUiFlat, .15rem) 0 0 0 hsla(0, 0%, 96%, .12), inset calc(var(--oldUiFlat, .15rem)*-1) 0 0 0 hsla(0, 0%, 96%, .12), inset 0 calc(var(--oldUiFlat, .15rem)*-1) 0 0 hsla(0, 0%, 96%, .12)
+   box-shadow: inset .15rem 0 0 0 hsla(0, 0%, 96%, .12), inset -.15rem 0 0 0 hsla(0, 0%, 96%, .12), inset 0 -.15rem 0 0 hsla(0, 0%, 96%, .12)
```

#### 9. `bundles/bloxd.io/chunks/css/105.css` (Changed code · before: `L88` → after: `L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6d3375c7d765ac3c002793574694ef30cb9fec848e41c097440655dc603c530cR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6d3375c7d765ac3c002793574694ef30cb9fec848e41c097440655dc603c530c) · [After (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/105.css#L431) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/105.css#L88)

```diff
-   box-shadow: inset 0 0 0 var(--boxRimWidth) var(--boxRimColour), 0 max(0px, -1*var(--boxOffset)) 0 calc(var(--boxEdgeWidth)*-1) var(--boxStripColour), 0 max(0px, -1*var(--boxOffset)) 0 0 var(--boxEdgeColour), var(--oldUiDropShadow, 0 0 transparent)
+   box-shadow: inset 0 0 0 var(--boxRimWidth) var(--boxRimColour), 0 max(0px, -1*var(--boxOffset)) 0 calc(var(--boxEdgeWidth)*-1) var(--boxStripColour), 0 max(0px, -1*var(--boxOffset)) 0 0 var(--boxEdgeColour)
```

#### 10. `bundles/bloxd.io/chunks/css/105.css` (Changed code · before: `L99-L100` → after: `L442-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6d3375c7d765ac3c002793574694ef30cb9fec848e41c097440655dc603c530cR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6d3375c7d765ac3c002793574694ef30cb9fec848e41c097440655dc603c530c) · [After (L442-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/105.css#L442-L447) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/105.css#L99-L100)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .VerticalChunkLoadSlider .rangeslider {
-   width: 35%
+ .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBoxGroup>.SettingBox+.SettingBox:not(.SettingBoxWarning):not(.SettingsBoxWarning) {
+   border-top: 1px solid hsla(0, 0%, 96%, .1)
+ }
+ 
+ .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingsSliderDiv .rangeslider {
+   margin: 1.25rem 0 .75rem
```

#### 11. `bundles/bloxd.io/chunks/css/105.css` (Changed code · before: `L118` → after: `L467-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6d3375c7d765ac3c002793574694ef30cb9fec848e41c097440655dc603c530cR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6d3375c7d765ac3c002793574694ef30cb9fec848e41c097440655dc603c530c) · [After (L467-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/105.css#L467-L469) · [Before (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/105.css#L118)

```diff
-   width: 100%
+   position: sticky;
+   width: 100%;
+   z-index: 3
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/109.css` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/css/109.css` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4ec4d8bddbfd9b01b50c766c3b6de3fd3680e5fe4f3996d480e73518533dbf59)

#### 1. `bundles/bloxd.io/chunks/css/109.css` (Changed code · before: `L86` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4ec4d8bddbfd9b01b50c766c3b6de3fd3680e5fe4f3996d480e73518533dbf59R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4ec4d8bddbfd9b01b50c766c3b6de3fd3680e5fe4f3996d480e73518533dbf59) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/109.css#L89) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/109.css#L86)

```diff
-   scroll-padding-top: calc(var(--docs-unit)*3.75 + var(--docs-unit)*1);
+   scroll-padding-top: calc(var(--docs-unit)*3.75 + var(--docs-unit)*1 + var(--docs-inset-top));
```

#### 2. `bundles/bloxd.io/chunks/css/109.css` (Changed code · before: `L92` → after: `L95-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4ec4d8bddbfd9b01b50c766c3b6de3fd3680e5fe4f3996d480e73518533dbf59R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4ec4d8bddbfd9b01b50c766c3b6de3fd3680e5fe4f3996d480e73518533dbf59) · [After (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/109.css#L95-L97) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/109.css#L92)

```diff
-   height: 100%
+   --docs-inset-top: 0px;
+   height: 100%;
+   padding: 0
```

#### 3. `bundles/bloxd.io/chunks/css/109.css` (Changed code · before: `L177-L178` → after: `L182-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4ec4d8bddbfd9b01b50c766c3b6de3fd3680e5fe4f3996d480e73518533dbf59R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4ec4d8bddbfd9b01b50c766c3b6de3fd3680e5fe4f3996d480e73518533dbf59) · [After (L182-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/109.css#L182-L183) · [Before (L177-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/109.css#L177-L178)

```diff
-   height: calc(var(--docs-unit)*3.75);
-   padding: 0 calc(var(--docs-unit)*1.25);
+   height: calc(var(--docs-unit)*3.75 + var(--docs-inset-top));
+   padding: var(--docs-inset-top) calc(var(--docs-unit)*1.25) 0;
```

#### 4. `bundles/bloxd.io/chunks/css/109.css` (Changed code · before: `L342` → after: `L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4ec4d8bddbfd9b01b50c766c3b6de3fd3680e5fe4f3996d480e73518533dbf59R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4ec4d8bddbfd9b01b50c766c3b6de3fd3680e5fe4f3996d480e73518533dbf59) · [After (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/109.css#L347) · [Before (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/109.css#L342)

```diff
-   max-height: calc(100dvh - var(--docs-unit)*3.75);
+   max-height: calc(100dvh - var(--docs-unit)*3.75 - var(--docs-inset-top));
```

#### 5. `bundles/bloxd.io/chunks/css/109.css` (Changed code · before: `L347` → after: `L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4ec4d8bddbfd9b01b50c766c3b6de3fd3680e5fe4f3996d480e73518533dbf59R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4ec4d8bddbfd9b01b50c766c3b6de3fd3680e5fe4f3996d480e73518533dbf59) · [After (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/109.css#L352) · [Before (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/109.css#L347)

```diff
-   top: calc(var(--docs-unit)*3.75)
+   top: calc(var(--docs-unit)*3.75 + var(--docs-inset-top))
```

#### 6. `bundles/bloxd.io/chunks/css/109.css` (Changed code · before: `L686` → after: `L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4ec4d8bddbfd9b01b50c766c3b6de3fd3680e5fe4f3996d480e73518533dbf59R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4ec4d8bddbfd9b01b50c766c3b6de3fd3680e5fe4f3996d480e73518533dbf59) · [After (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/109.css#L691) · [Before (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/109.css#L686)

```diff
-     padding: 0 calc(var(--docs-unit)*.75)
+     padding: var(--docs-inset-top) calc(var(--docs-unit)*.75) 0
```

#### 7. `bundles/bloxd.io/chunks/css/109.css` (Changed code · before: `L717` → after: `L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4ec4d8bddbfd9b01b50c766c3b6de3fd3680e5fe4f3996d480e73518533dbf59R722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4ec4d8bddbfd9b01b50c766c3b6de3fd3680e5fe4f3996d480e73518533dbf59) · [After (L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/109.css#L722) · [Before (L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/109.css#L717)

```diff
-     padding: calc(var(--docs-unit)*1.25) calc(var(--docs-unit)*.75);
+     padding: calc(var(--docs-unit)*1.25) calc(var(--docs-unit)*.75) calc(var(--docs-unit)*1.25 + var(--browserNotchBottom)) calc(var(--docs-unit)*.75 + var(--browserNotchLeft));
```

#### 8. `bundles/bloxd.io/chunks/css/109.css` (Changed code · before: `L719` → after: `L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4ec4d8bddbfd9b01b50c766c3b6de3fd3680e5fe4f3996d480e73518533dbf59R724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4ec4d8bddbfd9b01b50c766c3b6de3fd3680e5fe4f3996d480e73518533dbf59) · [After (L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/109.css#L724) · [Before (L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/109.css#L719)

```diff
-     top: calc(var(--docs-unit)*3.75);
+     top: calc(var(--docs-unit)*3.75 + var(--docs-inset-top));
```

#### 9. `bundles/bloxd.io/chunks/css/109.css` (Changed code · before: `L737` → after: `L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4ec4d8bddbfd9b01b50c766c3b6de3fd3680e5fe4f3996d480e73518533dbf59R742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4ec4d8bddbfd9b01b50c766c3b6de3fd3680e5fe4f3996d480e73518533dbf59) · [After (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/109.css#L742) · [Before (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/109.css#L737)

```diff
-     inset: calc(var(--docs-unit)*3.75) 0 0 0;
+     inset: calc(var(--docs-unit)*3.75 + var(--docs-inset-top)) 0 0 0;
```

#### 10. `bundles/bloxd.io/chunks/css/109.css` (Changed code · before: `L1348` → after: `L1353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4ec4d8bddbfd9b01b50c766c3b6de3fd3680e5fe4f3996d480e73518533dbf59R1353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4ec4d8bddbfd9b01b50c766c3b6de3fd3680e5fe4f3996d480e73518533dbf59) · [After (L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/109.css#L1353) · [Before (L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/109.css#L1348)

```diff
-   top: calc(var(--docs-unit)*4.25);
+   top: calc(var(--docs-unit)*4.25 + var(--docs-inset-top, 0px));
```

#### 11. `bundles/bloxd.io/chunks/css/109.css` (Changed code · before: `L1663` → after: `L1668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4ec4d8bddbfd9b01b50c766c3b6de3fd3680e5fe4f3996d480e73518533dbf59R1668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4ec4d8bddbfd9b01b50c766c3b6de3fd3680e5fe4f3996d480e73518533dbf59) · [After (L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/109.css#L1668) · [Before (L1663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/109.css#L1663)

```diff
-   top: calc(var(--docs-unit)*5)
+   top: calc(var(--docs-unit)*5 + var(--docs-inset-top, 0px))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/115.css` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/css/115.css` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2f3d7fc8dbc3bcb2150a437aeb49d532e2dc8e75526fdb6dc37a0e865b909e98)

#### 1. `bundles/bloxd.io/chunks/css/115.css` (Changed code · before: `L461` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2f3d7fc8dbc3bcb2150a437aeb49d532e2dc8e75526fdb6dc37a0e865b909e98R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2f3d7fc8dbc3bcb2150a437aeb49d532e2dc8e75526fdb6dc37a0e865b909e98) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/115.css#L688) · [Before (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/115.css#L461)

```diff
-   border-color: var(--studioTopRankColour)
+   --boxEdgeColour: var(--studioTopRankColour)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/136.css` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/css/136.css` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ea7f9fa52a4abe8b23f130fecdca0605752f33919aee67a71fb59a74cf880053)

#### 1. `bundles/bloxd.io/chunks/css/136.css` (Changed code · before: `L1-L6` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ea7f9fa52a4abe8b23f130fecdca0605752f33919aee67a71fb59a74cf880053R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ea7f9fa52a4abe8b23f130fecdca0605752f33919aee67a71fb59a74cf880053) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/136.css#L1-L2) · [Before (L1-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/136.css#L1-L6)

```diff
- .Table {
-   border-collapse: collapse;
-   width: 100%
- }
- 
- .MatchStat {
+ .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup {
+   display: flex;
```

#### 2. `bundles/bloxd.io/chunks/css/136.css` (Changed code · before: `L8-L58` → after: `L4-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ea7f9fa52a4abe8b23f130fecdca0605752f33919aee67a71fb59a74cf880053R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ea7f9fa52a4abe8b23f130fecdca0605752f33919aee67a71fb59a74cf880053) · [After (L4-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/136.css#L4-L39) · [Before (L8-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/136.css#L8-L58)

```diff
-   padding: .35rem .5rem
- }
- 
- .MatchStat,
- .MatchStat b {
-   align-items: center;
-   display: flex
- }
- 
- .MatchStat b {
-   gap: .3rem
- }
- 
- .MatchStat b.Gold {
-   color: #ffb914
- }
- ... (35 more removed lines; see GitHub link above)
+   max-height: 90vh;
+   max-height: 90dvh;
+   overflow: hidden;
+   position: relative
+ }
+ 
+ @media(orientation:portrait)and (max-width:600px) {
+   .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup {
+     box-sizing: border-box;
+     max-width: none;
+     width: calc(100vw - 2rem)
+   }
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby {
+   display: flex;
+ ... (20 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/css/136.css` (Changed code · before: `L67-L68` → after: `L43-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ea7f9fa52a4abe8b23f130fecdca0605752f33919aee67a71fb59a74cf880053R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ea7f9fa52a4abe8b23f130fecdca0605752f33919aee67a71fb59a74cf880053) · [After (L43-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/136.css#L43-L63) · [Before (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/136.css#L67-L68)

```diff
-   font-size: 1.1rem;
-   max-height: 100%;
+   gap: 4rem;
+   height: 100%;
+   justify-content: center;
+   left: 0;
+   padding: 2rem 0;
+   position: absolute;
+   top: 0;
+   width: 100%;
+   z-index: 10
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbySuccessOverlay .CreateCustomLobbySuccessTitle {
+   align-items: center;
+   animation-delay: .2s;
+   background-color: rgba(179, 130, 14, .2);
+   color: #ffb914;
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/css/136.css` (Changed code · before: `L70-L75` → after: `L65-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ea7f9fa52a4abe8b23f130fecdca0605752f33919aee67a71fb59a74cf880053R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ea7f9fa52a4abe8b23f130fecdca0605752f33919aee67a71fb59a74cf880053) · [After (L65-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/136.css#L65-L78) · [Before (L70-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/136.css#L70-L75)

```diff
-   width: min(58rem, 100%)
- }
- 
- .MatchBoardOverlay .MatchBoard .MatchBoardHeader {
-   align-items: center;
-   background: #2e3a66;
+   width: 14rem
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbySuccessOverlay .CreateCustomLobbySuccessTitle .Confetti {
+   font-size: 6rem
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbySuccessOverlay .CreateCustomLobbySuccessTitle .Confetti .ConfettiParticle {
+   animation-delay: .2s
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbySuccessOverlay .CreateCustomLobbySuccessButtons {
+   align-items: center;
+   animation-delay: .5s;
```

#### 5. `bundles/bloxd.io/chunks/css/136.css` (Changed code · before: `L78-L105` → after: `L81-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ea7f9fa52a4abe8b23f130fecdca0605752f33919aee67a71fb59a74cf880053R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ea7f9fa52a4abe8b23f130fecdca0605752f33919aee67a71fb59a74cf880053) · [After (L81-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/136.css#L81-L93) · [Before (L78-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/136.css#L78-L105)

```diff
-   padding: .4rem .4rem .4rem .9rem
- }
- 
- .MatchBoardOverlay .MatchBoard .MatchBoardHeader h2 {
-   align-items: center;
-   display: flex;
-   font-size: 1.3rem;
-   gap: .5em;
-   margin: 0;
-   white-space: nowrap
- }
- 
- .MatchBoardOverlay .MatchBoard .MatchBoardHeader .MatchBoardMeta {
-   color: #d2d2d2;
-   display: flex;
-   font-size: 1rem;
- ... (12 more removed lines; see GitHub link above)
+   justify-content: center
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbySuccessOverlay .CreateCustomLobbySuccessButtons .NewButton {
+   font-size: 3rem
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .PopupHeader {
+   margin-bottom: 1.5rem
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyBody {
+   flex: 0 1 auto;
```

#### 6. `bundles/bloxd.io/chunks/css/136.css` (Changed code · before: `L112` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ea7f9fa52a4abe8b23f130fecdca0605752f33919aee67a71fb59a74cf880053R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ea7f9fa52a4abe8b23f130fecdca0605752f33919aee67a71fb59a74cf880053) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/136.css#L102) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/136.css#L112)

```diff
- .MatchBoardOverlay .MatchBoard .MatchBoardColumns::-webkit-scrollbar {
+ .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyBody::-webkit-scrollbar {
```

#### 7. `bundles/bloxd.io/chunks/css/136.css` (Changed code · before: `L117` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ea7f9fa52a4abe8b23f130fecdca0605752f33919aee67a71fb59a74cf880053R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ea7f9fa52a4abe8b23f130fecdca0605752f33919aee67a71fb59a74cf880053) · [After (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/136.css#L107) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/136.css#L117)

```diff
- .MatchBoardOverlay .MatchBoard .MatchBoardColumns::-webkit-scrollbar-track {
+ .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyBody::-webkit-scrollbar-track {
```

#### 8. `bundles/bloxd.io/chunks/css/136.css` (Changed code · before: `L121` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ea7f9fa52a4abe8b23f130fecdca0605752f33919aee67a71fb59a74cf880053R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ea7f9fa52a4abe8b23f130fecdca0605752f33919aee67a71fb59a74cf880053) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/136.css#L111) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/136.css#L121)

```diff
- .MatchBoardOverlay .MatchBoard .MatchBoardColumns::-webkit-scrollbar-thumb {
+ .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyBody::-webkit-scrollbar-thumb {
```

#### 9. `bundles/bloxd.io/chunks/css/136.css` (Changed code · before: `L126-L144` → after: `L116-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ea7f9fa52a4abe8b23f130fecdca0605752f33919aee67a71fb59a74cf880053R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ea7f9fa52a4abe8b23f130fecdca0605752f33919aee67a71fb59a74cf880053) · [After (L116-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/136.css#L116-L243) · [Before (L126-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/136.css#L126-L144)

```diff
- .MatchBoardOverlay .MatchBoard .MatchBoardColumn+.MatchBoardColumn {
-   border-left: 1px solid #101010
- }
- 
- .MatchBoardOverlay .MatchBoard .MatchBoardTable {
-   border-collapse: collapse;
-   table-layout: fixed;
-   width: 100%
- }
- 
- .MatchBoardOverlay .MatchBoard .MatchBoardTable td,
- .MatchBoardOverlay .MatchBoard .MatchBoardTable th {
-   padding: .3em .6em;
-   text-align: right;
-   white-space: nowrap
- }
- ... (3 more removed lines; see GitHub link above)
+ .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyBody.CreateCustomLobbyBodyMoreAbove {
+   mask-image: linear-gradient(180deg, transparent 0, #000 1.5rem, #000 100%, transparent);
+   -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 1.5rem, #000 100%, transparent)
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyBody.CreateCustomLobbyBodyMoreBelow {
+   mask-image: linear-gradient(180deg, transparent 0, #000 0, #000 calc(100% - 2rem), transparent);
+   -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 0, #000 calc(100% - 2rem), transparent)
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyBody.CreateCustomLobbyBodyMoreAbove.CreateCustomLobbyBodyMoreBelow {
+   mask-image: linear-gradient(180deg, transparent 0, #000 1.5rem, #000 calc(100% - 2rem), transparent);
+   -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 1.5rem, #000 calc(100% - 2rem), transparent)
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyBody .CreateCustomLobbyFields {
+ ... (112 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/css/136.css` (Changed code · before: `L146-L160` → after: `L245-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ea7f9fa52a4abe8b23f130fecdca0605752f33919aee67a71fb59a74cf880053R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ea7f9fa52a4abe8b23f130fecdca0605752f33919aee67a71fb59a74cf880053) · [After (L245-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/136.css#L245-L275) · [Before (L146-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/136.css#L146-L160)

```diff
-   width: auto
- }
- 
- .MatchBoardOverlay .MatchBoard .MatchBoardTable td:not(:first-child),
- .MatchBoardOverlay .MatchBoard .MatchBoardTable th:not(:first-child) {
-   width: 2.6em
- }
- 
- .MatchBoardOverlay .MatchBoard .MatchBoardTable td:last-child,
- .MatchBoardOverlay .MatchBoard .MatchBoardTable th:last-child {
-   width: 3.6em
- }
- 
- .MatchBoardOverlay .MatchBoard .MatchBoardTable thead th {
-   background: #222c4d;
+   width: 100%
+ }
+ 
+ .SchematicListContainer {
+   background-color: #2e3a66;
+   padding: .5rem;
+   width: 100%
+ }
+ 
+ .SchematicListContainer.SchematicListContainerDisabled {
+   filter: brightness(.6);
+   pointer-events: none
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicListWindow {
+   display: flex;
+ ... (15 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/css/136.css` (Changed code · before: `L407-L472` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ea7f9fa52a4abe8b23f130fecdca0605752f33919aee67a71fb59a74cf880053R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ea7f9fa52a4abe8b23f130fecdca0605752f33919aee67a71fb59a74cf880053) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/136.css#L278) · [Before (L407-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/136.css#L407-L472)

```diff
-   gap: 1em;
-   grid-column: 1/-1;
-   min-height: 44px;
-   padding: .9em 1em;
-   transition: transform .1s
- }
- 
- @media(hover:hover) {
-   .ShopHyperOffer:hover {
-     transform: scale(1.01)
-   }
- }
- 
- .ShopHyperOffer.pad-focused {
-   transform: scale(1.01)
- }
- ... (50 more removed lines; see GitHub link above)
+   margin: 2rem
```

#### 12. `bundles/bloxd.io/chunks/css/136.css` (Changed code · before: `L551-L577` → after: `L357-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ea7f9fa52a4abe8b23f130fecdca0605752f33919aee67a71fb59a74cf880053R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ea7f9fa52a4abe8b23f130fecdca0605752f33919aee67a71fb59a74cf880053) · [After (L357-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/136.css#L357-L367) · [Before (L551-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/136.css#L551-L577)

```diff
- .MapVoteStrip .MapVoteCards[hidden] {
-   display: none
- }
- 
- .MapVoteStrip .MapAddPrice {
-   font-feature-settings: "tnum";
-   align-items: center;
-   display: inline-flex;
-   flex-shrink: 0;
-   font-variant-numeric: tabular-nums;
-   font-weight: 800;
-   gap: .25em
- }
- 
- .MapVoteStrip .MapAddPrice .PremiumCurrencyIcon {
-   height: 1.1em;
- ... (11 more removed lines; see GitHub link above)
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

#### 13. `bundles/bloxd.io/chunks/css/136.css` (Changed code · before: `L579-L582` → after: `L369-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ea7f9fa52a4abe8b23f130fecdca0605752f33919aee67a71fb59a74cf880053R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ea7f9fa52a4abe8b23f130fecdca0605752f33919aee67a71fb59a74cf880053) · [After (L369-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/136.css#L369-L411) · [Before (L579-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/136.css#L579-L582)

```diff
-   display: flex;
-   flex-shrink: 0;
-   font: inherit;
-   font-size: .9em;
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
+ ... (27 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/css/136.css` (Changed code · before: `L801-L803` → after: `L416-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ea7f9fa52a4abe8b23f130fecdca0605752f33919aee67a71fb59a74cf880053R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ea7f9fa52a4abe8b23f130fecdca0605752f33919aee67a71fb59a74cf880053) · [After (L416-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/136.css#L416-L417) · [Before (L801-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/136.css#L801-L803)

```diff
-   pointer-events: none;
-   position: fixed;
-   right: 0;
+   position: absolute;
+   text-align: center;
```

#### 15. `bundles/bloxd.io/chunks/css/136.css` (Changed code · before: `L805-L829` → after: `L419-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ea7f9fa52a4abe8b23f130fecdca0605752f33919aee67a71fb59a74cf880053R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ea7f9fa52a4abe8b23f130fecdca0605752f33919aee67a71fb59a74cf880053) · [After (L419-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/136.css#L419-L432) · [Before (L805-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/136.css#L805-L829)

```diff
-   z-index: 3
- }
- 
- .MapVoteOverlay.Touch {
-   z-index: 6
- }
- 
- @media(orientation:portrait)and (max-width:600px) {
-   .MapVoteOverlay.Touch {
-     align-items: flex-start;
-     padding-inline: 4px;
-     z-index: 7
-   }
- }
- 
- @media(orientation:landscape)and (max-height:500px) {
- ... (9 more removed lines; see GitHub link above)
+   white-space: pre-line;
+   width: 100%
+ }
+ 
+ .TexturePackList .TexturePack .TexturePackAuthor {
+   bottom: .2rem;
+   font-size: 1rem;
+   opacity: .6;
+   position: absolute;
+   right: .5rem
+ }
+ 
+ .CustomTexturePackContainer {
+   border: 1px solid #ffb914;
```

#### 16. `bundles/bloxd.io/chunks/css/136.css` (Changed code · before: `L832-L854` → after: `L451-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ea7f9fa52a4abe8b23f130fecdca0605752f33919aee67a71fb59a74cf880053R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ea7f9fa52a4abe8b23f130fecdca0605752f33919aee67a71fb59a74cf880053) · [After (L451-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/136.css#L451-L478) · [Before (L832-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/136.css#L832-L854)

```diff
-   font-size: max(1rem, 10px, var(--vote-width)/70);
-   pointer-events: auto;
-   width: var(--vote-width)
- }
- 
- .MapVoteStrip .MapVoteHeader {
-   align-items: center;
-   background: #394980;
-   display: flex;
-   gap: .7em;
-   padding: .3em .4em .3em .7em
- }
- 
- .MapVoteStrip .MapVoteHeader .MapVoteTitle {
-   font-weight: 800;
-   margin-right: auto;
- ... (7 more removed lines; see GitHub link above)
+   font-size: 1rem;
+   padding: .4rem .5rem;
+   text-shadow: 0 0 0 #000
+ }
+ 
+ .CustomTexturePackContainer .CustomTextureFolderUpload {
+   align-items: center;
+   display: flex;
+   flex-direction: column;
+   gap: 1rem;
+   justify-content: center;
+   min-height: 8rem;
+   padding: 2rem 1rem
+ }
+ 
+ .CustomTexturePackContainer .CustomTextureFolderUpload .CustomTextureFolderUploadIcon {
+ ... (12 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/css/136.css` (Changed code · before: `L856-L865` → after: `L480-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ea7f9fa52a4abe8b23f130fecdca0605752f33919aee67a71fb59a74cf880053R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ea7f9fa52a4abe8b23f130fecdca0605752f33919aee67a71fb59a74cf880053) · [After (L480-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/136.css#L480-L619) · [Before (L856-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/136.css#L856-L865)

```diff
-   flex: 1 1;
-   font-size: .85em;
-   min-width: 0;
-   overflow: hidden;
-   text-overflow: ellipsis;
-   white-space: nowrap
- }
- 
- .MapVoteStrip .MapVoteHeader .MapVoteHide {
-   align-items: center;
+   font-size: 1.2rem;
+   text-align: center
+ }
+ 
+ .CustomTexturePackContainer .CustomTextureFolderUpload .CustomTextureFolderUploadInstructions.Active {
+   color: #fff
+ }
+ 
+ .CustomTexturePackContainer .CustomTextureFolderUpload.ActiveDrag .CustomTextureFolderUploadIcon {
+   opacity: 1
+ }
+ 
+ .CustomTexturePackContainer .CustomTextureFolderUpload.ActiveDrag .CustomTextureFolderUploadInstructions {
+   color: #fff
+ }
+ 
+ ... (124 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/css/136.css` (Changed code · before: `L880-L881` → after: `L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ea7f9fa52a4abe8b23f130fecdca0605752f33919aee67a71fb59a74cf880053R628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ea7f9fa52a4abe8b23f130fecdca0605752f33919aee67a71fb59a74cf880053) · [After (L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/136.css#L628) · [Before (L880-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/136.css#L880-L881)

```diff
-   padding: .2em .5em;
-   position: relative;
+   padding: 0;
```

#### 19. `bundles/bloxd.io/chunks/css/136.css` (Changed code · before: `L888` → after: `L635-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ea7f9fa52a4abe8b23f130fecdca0605752f33919aee67a71fb59a74cf880053R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ea7f9fa52a4abe8b23f130fecdca0605752f33919aee67a71fb59a74cf880053) · [After (L635-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/136.css#L635-L639) · [Before (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/136.css#L888)

```diff
-   .MapVoteStrip .MapVoteHeader .MapVoteHide:before {
+ 
+   .BloxdForm.GamemodeForm .SectionBody .MapType:before,
+   .BloxdForm.GamemodeForm .SectionBody .WorldGamemode:before,
+   .BloxdForm.MapTypeForm .SectionBody .MapType:before,
+   .BloxdForm.MapTypeForm .SectionBody .WorldGamemode:before {
```

#### 20. `bundles/bloxd.io/chunks/css/136.css` (Changed code · before: `L890` → after: `L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ea7f9fa52a4abe8b23f130fecdca0605752f33919aee67a71fb59a74cf880053R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ea7f9fa52a4abe8b23f130fecdca0605752f33919aee67a71fb59a74cf880053) · [After (L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/136.css#L641) · [Before (L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/136.css#L890)

```diff
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     inset: min(0px, (100% - 44px)/2) max(.5rem/-2, min(0px, (100% - 44px)/2)) min(0px, (100% - 44px)/2);
```

#### 21. `bundles/bloxd.io/chunks/css/136.css` (Changed code · before: `L895-L1014` → after: `L646-L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ea7f9fa52a4abe8b23f130fecdca0605752f33919aee67a71fb59a74cf880053R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ea7f9fa52a4abe8b23f130fecdca0605752f33919aee67a71fb59a74cf880053) · [After (L646-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/136.css#L646-L662) · [Before (L895-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/136.css#L895-L1014)

```diff
- @media(hover:hover) {
-   .MapVoteStrip .MapVoteHeader .MapVoteHide:hover {
-     color: #fff
-   }
- }
- 
- .MapVoteStrip .MapVoteHeader .MapVoteHide.pad-focused {
-   color: #fff
- }
- 
- @media(hover:none) {
-   .MapVoteStrip .MapVoteHeader .MapVoteHide:active {
-     color: #fff
-   }
- }
- 
- ... (104 more removed lines; see GitHub link above)
+ .BloxdForm.GamemodeForm .SectionBody .MapType,
+ .BloxdForm.GamemodeForm .SectionBody .WorldGamemode,
+ .BloxdForm.MapTypeForm .SectionBody .MapType,
+ .BloxdForm.MapTypeForm .SectionBody .WorldGamemode {
+   align-items: center;
+   background-image: linear-gradient(rgba(0, 0, 0, .5), rgba(0, 0, 0, .5)), var(--background-image);
+   background-position: 50%;
+   background-size: cover;
+   border: 3px solid transparent;
+   border-radius: 0;
+   cursor: pointer;
+   display: flex;
+   height: 3rem;
+   justify-content: center;
+   padding: 1rem;
+   position: relative;
+ ... (1 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/css/136.css` (Changed code · before: `L1018-L1190` → after: `L666-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ea7f9fa52a4abe8b23f130fecdca0605752f33919aee67a71fb59a74cf880053R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ea7f9fa52a4abe8b23f130fecdca0605752f33919aee67a71fb59a74cf880053) · [After (L666-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/136.css#L666-L686) · [Before (L1018-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/136.css#L1018-L1190)

```diff
-   .MapVoteStrip.Touch {
-     --vote-width: 100cqw;
-     font-size: clamp(12px, var(--vote-width)/26, 16px)
-   }
- 
-   .MapVoteStrip.Touch .MapVoteCard {
-     display: grid;
-     grid-template-columns: minmax(0, 1fr) auto;
-     grid-template-rows: minmax(0, 1fr) auto auto
-   }
- 
-   .MapVoteStrip.Touch .MapVoteCard .MapVoteCardImage {
-     align-self: stretch;
-     grid-column: 1/-1
-   }
- 
- ... (157 more removed lines; see GitHub link above)
+ 
+   .BloxdForm.GamemodeForm .SectionBody .MapType,
+   .BloxdForm.GamemodeForm .SectionBody .WorldGamemode,
+   .BloxdForm.MapTypeForm .SectionBody .MapType,
+   .BloxdForm.MapTypeForm .SectionBody .WorldGamemode {
+     font-size: 1.25rem;
+     padding: .5rem
+   }
+ }
+ 
+ .BloxdForm.GamemodeForm .SectionBody .MapType.Selected,
+ .BloxdForm.GamemodeForm .SectionBody .WorldGamemode.Selected,
+ .BloxdForm.MapTypeForm .SectionBody .MapType.Selected,
+ .BloxdForm.MapTypeForm .SectionBody .WorldGamemode.Selected {
+   border-color: #ffb914
+ }
+ ... (5 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/css/136.css` (Changed code · before: `L1194-L1656` → after: `L690-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ea7f9fa52a4abe8b23f130fecdca0605752f33919aee67a71fb59a74cf880053R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ea7f9fa52a4abe8b23f130fecdca0605752f33919aee67a71fb59a74cf880053) · [After (L690-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/136.css#L690-L717) · [Before (L1194-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/136.css#L1194-L1656)

```diff
- .MapVoteStrip .MapVoteCard.Mine .MapVoteCardBar i {
-   background: #ffb914
- }
- 
- .MapVoteStrip .MapVoteCard .MapVoteCardImage {
-   aspect-ratio: 2/1;
-   background: #171d33;
-   overflow: hidden;
-   position: relative
- }
- 
- .MapVoteStrip .MapVoteCard .MapVoteCardImage .SchematicImageContainer {
-   inset: 0;
-   position: absolute;
-   z-index: auto
- }
- ... (447 more removed lines; see GitHub link above)
+ .BloxdForm.MapTypeForm .SectionBody {
+   grid-template-columns: repeat(auto-fill, minmax(14.4rem, 1fr))
+ }
+ 
+ .BloxdForm.GamemodeForm.BasicOptions .SectionBody,
+ .BloxdForm.MapTypeForm.BasicOptions .SectionBody {
+   grid-auto-columns: minmax(0, 1fr);
+   grid-auto-flow: column;
+   grid-template-columns: none
+ }
+ 
+ .BloxdForm.GamemodeForm.BasicOptions .SectionBody .WorldGamemode {
+   height: 6rem
+ }
+ 
+ @media(orientation:portrait)and (max-width:600px) {
+ ... (12 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/137.css` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/css/137.css` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-558c8eca3102a47b016d80ec0a7017912ada11e6db48da687bbf9da6da2431b3)

#### 1. `bundles/bloxd.io/chunks/css/137.css` (Changed code · before: `L1-L2` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-558c8eca3102a47b016d80ec0a7017912ada11e6db48da687bbf9da6da2431b3R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-558c8eca3102a47b016d80ec0a7017912ada11e6db48da687bbf9da6da2431b3) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/137.css#L1) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/137.css#L1-L2)

```diff
- .SchematicPage {
-   box-sizing: border-box;
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicListWindow {
```

#### 2. `bundles/bloxd.io/chunks/css/137.css` (Changed code · before: `L5-L138` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-558c8eca3102a47b016d80ec0a7017912ada11e6db48da687bbf9da6da2431b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-558c8eca3102a47b016d80ec0a7017912ada11e6db48da687bbf9da6da2431b3) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/137.css#L4-L17) · [Before (L5-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/137.css#L5-L138)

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
- ... (118 more removed lines; see GitHub link above)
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
+ .SchematicList .NoSchematicsText {
```

#### 3. `bundles/bloxd.io/chunks/css/137.css` (Changed code · before: `L141-L676` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-558c8eca3102a47b016d80ec0a7017912ada11e6db48da687bbf9da6da2431b3R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-558c8eca3102a47b016d80ec0a7017912ada11e6db48da687bbf9da6da2431b3) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/137.css#L20) · [Before (L141-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/137.css#L141-L676)

```diff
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
- .BloxdForm .SectionBody.SectionBodyHasWarning {
- ... (520 more removed lines; see GitHub link above)
+   margin: 2rem
```

#### 4. `bundles/bloxd.io/chunks/css/137.css` (Changed code · before: `L1643-L1644` → after: `L250-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-558c8eca3102a47b016d80ec0a7017912ada11e6db48da687bbf9da6da2431b3R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-558c8eca3102a47b016d80ec0a7017912ada11e6db48da687bbf9da6da2431b3) · [After (L250-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/137.css#L250-L357) · [Before (L1643-L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/137.css#L1643-L1644)

```diff
- .LabeledInput.GameCategory .GameCategoryOptions {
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
+ ... (92 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/css/137.css` (Changed code · before: `L1647-L1656` → after: `L413-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-558c8eca3102a47b016d80ec0a7017912ada11e6db48da687bbf9da6da2431b3R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-558c8eca3102a47b016d80ec0a7017912ada11e6db48da687bbf9da6da2431b3) · [After (L413-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/137.css#L413-L544) · [Before (L1647-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/137.css#L1647-L1656)

```diff
-   display: flex;
-   flex-wrap: wrap;
-   gap: .4rem;
-   max-width: 32rem;
-   padding: .4rem
- }
- 
- .LabeledInput.GameCategory .GameCategoryOptions .SecondaryButton {
-   font-size: 1.1rem
- }
+   border-top-right-radius: 0;
+   box-sizing: border-box
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicUploadContainer .SchematicUploadButton .ButtonBody {
+   padding: 1rem
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .OtherOptions {
+   align-items: center;
+   display: flex;
+   gap: 1rem;
+   justify-content: space-between;
+   width: 100%
+ }
+ 
+ ... (116 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/139.css` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/css/139.css` (247 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c)

#### 1. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L1-L24` → after: `L1-L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1-L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1-L3) · [Before (L1-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L1-L24)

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
- ... (8 more removed lines; see GitHub link above)
+ .Table {
+   border-collapse: collapse;
+   width: 100%
```

#### 2. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L27-L39` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L6-L8) · [Before (L27-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L27-L39)

```diff
- .ControlsTutorialDiv {
-   background-color: rgba(46, 58, 102, .5);
-   bottom: 5rem;
-   color: #fff;
-   display: flex;
-   flex-direction: row;
-   font-size: 3rem;
-   gap: 2rem;
-   left: 50%;
-   padding: 1rem;
-   position: absolute;
-   transform: translateX(-50%);
-   z-index: 7
+ .MatchStat {
+   flex-direction: column;
+   padding: .35rem .5rem
```

#### 3. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L42-L43` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L11-L14) · [Before (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L42-L43)

```diff
- .ControlsTutorialDiv.Covered {
-   visibility: hidden
+ .MatchStat,
+ .MatchStat b {
+   align-items: center;
+   display: flex
```

#### 4. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L46-L48` → after: `L17-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L17-L18) · [Before (L46-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L46-L48)

```diff
- .ControlsTutorialDiv .KeyHeader {
-   margin-bottom: 1rem;
-   text-align: center
+ .MatchStat b {
+   gap: .3rem
```

#### 5. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L51-L52` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L21-L22) · [Before (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L51-L52)

```diff
- .ControlsTutorialDiv .WasdKeysTopRow {
-   margin: auto
+ .MatchStat b.Gold {
+   color: #ffb914
```

#### 6. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L55-L58` → after: `L25-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L25-L28) · [Before (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L55-L58)

```diff
- .ControlsTutorialDiv .WasdKeysBottomRow {
-   display: flex;
-   flex-direction: row;
-   gap: .5rem
+ .MatchStat span {
+   color: #d2d2d2;
+   font-size: .75rem;
+   text-transform: uppercase
```

#### 7. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L61-L64` → after: `L31-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L31-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L31-L37) · [Before (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L61-L64)

```diff
- .ControlsTutorialDiv .KeyControlDiv {
-   display: flex;
-   flex-direction: column;
-   gap: .5rem
+ .MatchResultsTitle {
+   animation: MatchResultsTitlePop .5s cubic-bezier(.2, .8, .2, 1.2) both;
+   color: var(--result);
+   font-size: min(5.5rem, 12vw, 14vh);
+   letter-spacing: .06em;
+   line-height: 1;
+   text-transform: uppercase
```

#### 8. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L67-L68` → after: `L40-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L40-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L40-L43) · [Before (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L67-L68)

```diff
- .ControlsTutorialDiv .KeyControlDiv .ControllerButtonRepresentation {
-   --pad-glyph-size: 1em
+ @media(orientation:landscape)and (max-height:500px) {
+   .MatchResultsTitle {
+     font-size: min(3.6rem, 16vh)
+   }
```

#### 9. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L71-L76` → after: `L46-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L46-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L46-L49) · [Before (L71-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L71-L76)

```diff
- @media(min-height:800px) {
-   .BottomCentre:has(>.MiddleTextBottom .MiddleText)>.ControlsTutorialDiv {
-     align-self: center;
-     margin-bottom: 1rem;
-     position: static;
-     transform: none
+ @keyframes MatchResultsTitlePop {
+   0% {
+     opacity: 0;
+     transform: scale(1.4)
```

#### 10. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L80-L82` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L53-L54) · [Before (L80-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L80-L82)

```diff
- .TouchHand {
-   filter: drop-shadow(.2rem .25rem 0 rgba(0, 0, 0, .32));
-   position: absolute
+ .GameBackgroundScreen.MatchBoardOverlay {
+   z-index: 9
```

#### 11. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L85-L87` → after: `L57-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L57-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L57-L60) · [Before (L85-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L85-L87)

```diff
- .TouchHand path {
-   fill: #fff;
-   stroke: #1d2540
+ .MatchBoardOverlay {
+   background: rgba(23, 29, 51, .6);
+   box-sizing: border-box;
+   padding: max(var(--notchTop), .75rem) max(var(--notchRight), .75rem) max(var(--notchBottom), .75rem) max(var(--notchLeft), .75rem)
```

#### 12. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L90-L91` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L63) · [Before (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L90-L91)

```diff
- .TouchControlsCard {
-   background-color: rgba(40, 51, 90, .85);
+ .MatchBoardOverlay .MatchBoard {
```

#### 13. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L94-L108` → after: `L66-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L66-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L66-L70) · [Before (L94-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L94-L108)

```diff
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
-   top: 22%;
-   transform: translateX(-50%);
-   width: max-content;
-   z-index: 7
+   flex-direction: column;
+   font-size: 1.1rem;
+   max-height: 100%;
+   text-align: left;
+   width: min(58rem, 100%)
```

#### 14. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L111-L112` → after: `L73-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L73-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L73-L78) · [Before (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L111-L112)

```diff
- .TouchControlsCard.Covered {
-   visibility: hidden
+ .MatchBoardOverlay .MatchBoard .MatchBoardHeader {
+   align-items: center;
+   background: #2e3a66;
+   display: flex;
+   gap: 1rem;
+   padding: .4rem .4rem .4rem .9rem
```

#### 15. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L115` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L81) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L115)

```diff
- .TouchControlsCard .TouchCardTile {
+ .MatchBoardOverlay .MatchBoard .MatchBoardHeader h2 {
```

#### 16. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L118-L120` → after: `L84-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L84-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L84-L87) · [Before (L118-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L118-L120)

```diff
-   flex-direction: column;
-   gap: .5rem;
-   width: 6.5rem
+   font-size: 1.3rem;
+   gap: .5em;
+   margin: 0;
+   white-space: nowrap
```

#### 17. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L123-L127` → after: `L90-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L90-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L90-L96) · [Before (L123-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L123-L127)

```diff
- .TouchControlsCard .TouchCardPicture {
-   background-color: rgba(57, 73, 128, .4);
-   height: 5.5rem;
-   position: relative;
-   width: 5.5rem
+ .MatchBoardOverlay .MatchBoard .MatchBoardHeader .MatchBoardMeta {
+   color: #d2d2d2;
+   display: flex;
+   font-size: 1rem;
+   gap: 1rem;
+   margin-left: auto;
+   white-space: nowrap
```

#### 18. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L130-L137` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L99-L100) · [Before (L130-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L130-L137)

```diff
- .TouchControlsCard .TouchCardPicture .TouchCardMark {
-   border: 3px solid #d2d2d2;
-   height: 2.4rem;
-   left: 50%;
-   position: absolute;
-   top: 50%;
-   transform: translate(-50%, -50%);
-   width: 2.4rem
+ .MatchBoardOverlay .MatchBoard .MatchBoardHeader .MatchBoardClose {
+   flex: none
```

#### 19. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L140-L143` → after: `L103-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L103-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L103-L109) · [Before (L140-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L140-L143)

```diff
- .TouchControlsCard .TouchCardPicture .TouchHand {
-   left: 45%;
-   top: 45%;
-   width: 2.8rem
+ .MatchBoardOverlay .MatchBoard .MatchBoardColumns {
+   display: grid;
+   grid-template-columns: repeat(auto-fit, minmax(min(100%, 22rem), 1fr));
+   min-height: 0;
+   overflow-y: auto;
+   scrollbar-color: #3c4b68 #1d2540;
+   scrollbar-width: thin
```

#### 20. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L146-L149` → after: `L112-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L112-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L112-L114) · [Before (L146-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L146-L149)

```diff
- .TouchControlsCard .TouchCardPicture.Stick .TouchCardMark {
-   border-radius: 50%;
-   height: 4rem;
-   width: 4rem
+ .MatchBoardOverlay .MatchBoard .MatchBoardColumns::-webkit-scrollbar {
+   height: 6px;
+   width: 6px
```

#### 21. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L152-L156` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L117-L118) · [Before (L152-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L152-L156)

```diff
- .TouchControlsCard .TouchCardPicture.Swipe .TouchCardMark {
-   border-style: dashed;
-   border-width: 2px;
-   height: 0;
-   width: 4.4rem
+ .MatchBoardOverlay .MatchBoard .MatchBoardColumns::-webkit-scrollbar-track {
+   background-color: #1d2540
```

#### 22. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L159-L160` → after: `L121-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L121-L123) · [Before (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L159-L160)

```diff
- .TouchControlsCard .TouchCardPicture.Hold .TouchCardMark {
-   border-color: #ffd572
+ .MatchBoardOverlay .MatchBoard .MatchBoardColumns::-webkit-scrollbar-thumb {
+   background-color: #3c4b68;
+   border-radius: 0
```

#### 23. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L163-L164` → after: `L126-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L126-L127) · [Before (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L163-L164)

```diff
- .TouchControlsCard .TouchCardPicture.Jump .TouchCardMark {
-   background-color: #1d2540
+ .MatchBoardOverlay .MatchBoard .MatchBoardColumn+.MatchBoardColumn {
+   border-left: 1px solid #101010
```

#### 24. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L167-L172` → after: `L130-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L130-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L130-L133) · [Before (L167-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L167-L172)

```diff
- .TouchControlsCard .TouchCardPicture.Jump .TouchCardMark:after {
-   content: "⇧";
-   font-size: 1.6rem;
-   inset: 0;
-   line-height: 2.1rem;
-   position: absolute
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable {
+   border-collapse: collapse;
+   table-layout: fixed;
+   width: 100%
```

#### 25. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L175-L179` → after: `L136-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L136-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L136-L140) · [Before (L175-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L175-L179)

```diff
- .TouchControlsCoach {
-   inset: 0;
-   pointer-events: none;
-   position: fixed;
-   z-index: 7
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable td,
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable th {
+   padding: .3em .6em;
+   text-align: right;
+   white-space: nowrap
```

#### 26. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L182-L183` → after: `L143-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L143-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L143-L146) · [Before (L182-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L182-L183)

```diff
- .TouchControlsCoach.Covered {
-   visibility: hidden
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable td:first-child,
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable th:first-child {
+   text-align: left;
+   width: auto
```

#### 27. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L186-L190` → after: `L149-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L149-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L149-L151) · [Before (L186-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L186-L190)

```diff
- .TouchControlsCoach .TouchCoachTarget {
-   height: 7rem;
-   position: absolute;
-   transform: translate(-50%, -50%);
-   width: 7rem
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable td:not(:first-child),
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable th:not(:first-child) {
+   width: 2.6em
```

#### 28. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L193-L197` → after: `L154-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L154-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L154-L156) · [Before (L193-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L193-L197)

```diff
- .TouchControlsCoach .TouchCoachRipple {
-   animation: TouchCoachRipple 1.4s ease-out infinite;
-   border: 4px solid #ffce5b;
-   inset: 0;
-   position: absolute
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable td:last-child,
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable th:last-child {
+   width: 3.6em
```

#### 29. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L200-L203` → after: `L159-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L159-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L159-L162) · [Before (L200-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L200-L203)

```diff
- .TouchControlsCoach .TouchHand {
-   left: 40%;
-   top: 40%;
-   width: 4.5rem
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable thead th {
+   background: #222c4d;
+   color: #d2d2d2;
+   font-size: .8em
```

#### 30. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L206-L218` → after: `L165-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L165-L166) · [Before (L206-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L206-L218)

```diff
- .TouchControlsCoach .TouchCoachLabel {
-   background-color: rgba(40, 51, 90, .85);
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
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable thead th abbr {
+   text-decoration: none
```

#### 31. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L221-L223` → after: `L169-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L169-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L169-L175) · [Before (L221-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L221-L223)

```diff
- .TouchControlsCoach .TouchCoachLabel .TouchCoachCount {
-   color: #ffd572;
-   margin-right: .7rem
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable thead th .MatchBoardTeam {
+   align-items: center;
+   color: #fff;
+   display: flex;
+   font-size: 1.25em;
+   gap: .5em;
+   justify-content: space-between
```

#### 32. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L226-L228` → after: `L178-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L178-L179) · [Before (L226-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L226-L228)

```diff
- .TouchControlsCoach.Step-move .TouchCoachTarget {
-   height: 4.5rem;
-   width: 4.5rem
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable thead th .MatchBoardTeam b {
+   font-size: 1.3em
```

#### 33. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L231-L234` → after: `L182-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L182-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L182-L183) · [Before (L231-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L231-L234)

```diff
- .TouchControlsCoach.Step-move .TouchCoachTarget .TouchHand {
-   animation: TouchCoachPointLeft 1.2s ease-in-out infinite;
-   left: 0;
-   top: 0
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable thead th .MatchBoardTeam .MatchBoardYou {
+   color: #d2d2d2
```

#### 34. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L237-L239` → after: `L186-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L186-L187) · [Before (L237-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L237-L239)

```diff
- .TouchControlsCoach.Step-look .TouchCoachTarget {
-   left: 68%;
-   top: 45%
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable.Team thead th {
+   background: color-mix(in srgb, var(--team) 55%, #171d33)
```

#### 35. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L242-L244` → after: `L190-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L190-L191) · [Before (L242-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L242-L244)

```diff
- .TouchControlsCoach.Step-look .TouchCoachTarget .TouchCoachRipple {
-   left: -3.5rem;
-   width: 14rem
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable tbody tr:nth-of-type(2n) {
+   background: rgba(57, 73, 128, .4)
```

#### 36. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L247-L248` → after: `L194-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L194-L195) · [Before (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L247-L248)

```diff
- .TouchControlsCoach.Step-look .TouchCoachTarget .TouchHand {
-   animation: TouchCoachSwipe 1.8s ease-in-out infinite
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable tbody tr.Dead .MatchBoardName {
+   color: #949494
```

#### 37. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L251-L253` → after: `L198-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L198-L199) · [Before (L251-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L251-L253)

```diff
- .TouchControlsCoach.Step-break .TouchCoachTarget {
-   left: 58%;
-   top: 46%
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable tbody tr.Dead .MatchBoardName .ProfilePicture {
+   filter: grayscale(1) brightness(.6)
```

#### 38. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L256-L257` → after: `L202-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L202-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L202-L204) · [Before (L256-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L256-L257)

```diff
- .TouchControlsCoach.Step-break .TouchCoachTarget .TouchHand {
-   animation: TouchCoachHold 1.6s ease-in-out infinite
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable tbody tr.Mine {
+   background: rgba(255, 185, 20, .15);
+   box-shadow: inset .3rem 0 0 #ffb914
```

#### 39. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L260-L261` → after: `L207-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L207-L208) · [Before (L260-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L260-L261)

```diff
- .TouchControlsCoach.Step-done .TouchCoachLabel .TouchCoachCount {
-   color: #1dd06d
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable tbody tr.Mine .MatchBoardNameText {
+   color: #ffce5b
```

#### 40. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L264-L273` → after: `L211-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L211-L212) · [Before (L264-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L264-L273)

```diff
- @keyframes TouchCoachRipple {
-   0% {
-     opacity: 1;
-     transform: scale(.6)
-   }
- 
-   to {
-     opacity: 0;
-     transform: scale(1.3)
-   }
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable td {
+   font-weight: 700
```

#### 41. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L276-L285` → after: `L215-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L215-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L215-L219) · [Before (L276-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L276-L285)

```diff
- @keyframes TouchCoachPointLeft {
- 
-   0%,
-   to {
-     transform: rotate(-90deg) translateY(0)
-   }
- 
-   50% {
-     transform: rotate(-90deg) translateY(-.8rem)
-   }
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable .MatchBoardName {
+   align-items: center;
+   display: flex;
+   gap: .5em;
+   min-width: 0
```

#### 42. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L288-L297` → after: `L222-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L222-L223) · [Before (L288-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L288-L297)

```diff
- @keyframes TouchCoachSwipe {
- 
-   0%,
-   to {
-     transform: translateX(-4rem)
-   }
- 
-   50% {
-     transform: translateX(4rem)
-   }
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable .MatchBoardName .ProfilePicture {
+   flex: none
```

#### 43. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L300` → after: `L226-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L226-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L226-L230) · [Before (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L300)

```diff
- @keyframes TouchCoachHold {
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable .MatchBoardName .MatchBoardNameText {
+   overflow-x: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
+ }
```

#### 44. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L302-L305` → after: `L232-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L232-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L232-L236) · [Before (L302-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L302-L305)

```diff
-   0%,
-   to {
-     transform: scale(1)
-   }
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable .MatchBoardName .MatchBoardNote {
+   color: #d2d2d2;
+   flex: none;
+   font-size: .75em
+ }
```

#### 45. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L307-L310` → after: `L238-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L238-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L238-L245) · [Before (L307-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L307-L310)

```diff
-   30%,
-   80% {
-     transform: scale(.85)
-   }
+ .MatchBoardOverlay .MatchBoard .MatchBoardFooter {
+   border-top: 1px solid #101010;
+   color: #adadad;
+   display: flex;
+   font-size: .85rem;
+   gap: 1rem;
+   justify-content: space-between;
+   padding: .4rem .9rem
```

#### 46. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L313-L320` → after: `L248-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L248-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L248-L251) · [Before (L313-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L313-L320)

```diff
- .StarterGoalsCard {
-   background-color: rgba(40, 51, 90, .85);
-   color: #fff;
-   font-size: 1rem;
-   max-height: 100%;
-   max-width: calc(100vw - 2rem);
-   overflow: hidden;
-   padding: .5rem .7rem;
+ .LobbyStatusContainer {
+   display: flex;
+   justify-content: center;
+   left: 0;
```

#### 47. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L322` → after: `L253-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L253-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L253-L256) · [Before (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L322)

```diff
-   width: 16rem
+   position: absolute;
+   right: 0;
+   top: .6rem;
+   z-index: 6
```

#### 48. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L325-L326` → after: `L259-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L259-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L259-L261) · [Before (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L325-L326)

```diff
- .StarterGoalsCard .StarterGoalsHeader {
-   color: #ffd572;
+ .LobbyStatusContainer .LobbyStatus {
+   align-items: center;
+   color: #fff;
```

#### 49. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L328-L331` → after: `L263-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L263-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L263-L266) · [Before (L328-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L328-L331)

```diff
-   font-size: .9rem;
-   font-weight: 700;
-   justify-content: space-between;
-   text-transform: uppercase
+   flex-direction: column;
+   font-weight: 800;
+   gap: .35rem;
+   max-width: 60vw
```

#### 50. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L334` → after: `L269-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L269-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L269-L270) · [Before (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L334)

```diff
- .StarterGoalsCard .StarterGoalsStep {
+ .LobbyStatusContainer .LobbyStatus .LobbyCountdown,
+ .LobbyStatusContainer .LobbyStatus .LobbyStatusRow {
```

#### 51. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L336-L338` → after: `L272-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L272-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L272-L275) · [Before (L336-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L336-L338)

```diff
-   animation: StarterGoalsNew .8s ease-out 1;
-   display: flex;
-   font-weight: 700;
+   display: flex
+ }
+ 
+ .LobbyStatusContainer .LobbyStatus .LobbyCountdown {
```

#### 52. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L340` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L277) · [Before (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L340)

```diff
-   margin-top: .35rem
+   padding: .2rem 1rem
```

#### 53. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L343-L346` → after: `L280-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L280-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L280-L285) · [Before (L343-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L343-L346)

```diff
- .StarterGoalsCard .StarterGoalsIcon {
-   flex: none;
-   height: 2.2rem;
-   width: 2.2rem
+ .LobbyStatusContainer .LobbyStatus .LobbyCountdown .LobbyCountdownLead {
+   align-items: center;
+   display: flex;
+   font-size: max(1.1rem, 12px);
+   gap: .4rem;
+   text-shadow: -1px -1px 0 #171d33, -1px 0 0 #171d33, -1px 1px 0 #171d33, 0 -1px 0 #171d33, 0 0 0 #171d33, 0 1px 0 #171d33, 1px -1px 0 #171d33, 1px 0 0 #171d33, 1px 1px 0 #171d33
```

#### 54. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L349-L353` → after: `L288-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L288-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L288-L290) · [Before (L349-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L349-L353)

```diff
- .StarterGoalsCard .StarterGoalsHint {
-   color: #f6f6f6;
-   font-size: .85rem;
-   font-weight: 400;
-   margin-top: .1rem
+ .LobbyStatusContainer .LobbyStatus .LobbyCountdown .LobbyCountdownLead .svg-inline--fa,
+ .LobbyStatusContainer .LobbyStatus .LobbyCountdown .LobbyCountdownLead.svg-inline--fa {
+   paint-order: stroke fill
```

#### 55. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L356-L357` → after: `L293-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L293-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L293-L298) · [Before (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L356-L357)

```diff
- .StarterGoalsCard.AllDone .StarterGoalsHeader {
-   color: #1dd06d
+ .LobbyStatusContainer .LobbyStatus .LobbyCountdown .LobbyCountdownLead .svg-inline--fa path:only-of-type,
+ .LobbyStatusContainer .LobbyStatus .LobbyCountdown .LobbyCountdownLead.svg-inline--fa path:only-of-type {
+   stroke: #171d33;
+   vector-effect: non-scaling-stroke;
+   stroke-width: 2px;
+   stroke-linejoin: round
```

#### 56. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L360-L363` → after: `L301-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L301-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L301-L303) · [Before (L360-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L360-L363)

```diff
- @keyframes StarterGoalsNew {
-   30% {
-     transform: scale(1.06)
-   }
+ .LobbyStatusContainer .LobbyStatus .LobbyCountdown .LobbyCountdownLead:after {
+   color: #d2d2d2;
+   content: "·"
```

#### 57. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L366-L369` → after: `L306-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L306-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L306-L311) · [Before (L366-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L366-L369)

```diff
- @keyframes HelperSlideKeyFrame {
-   0% {
-     transform: translateY(calc(-100% - 30px))
-   }
+ .LobbyStatusContainer .LobbyStatus .LobbyCountdown .LobbyCountdownLabel {
+   color: #d2d2d2;
+   font-size: max(.85rem, 10px);
+   letter-spacing: .08em;
+   text-transform: uppercase
+ }
```

#### 58. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L371-L373` → after: `L313-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L313-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L313-L318) · [Before (L371-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L371-L373)

```diff
-   33% {
-     transform: translateY(0)
-   }
+ .LobbyStatusContainer .LobbyStatus .LobbyCountdown .LobbyCountdownTime {
+   font-feature-settings: "tnum";
+   font-size: max(1.8rem, 18px);
+   font-variant-numeric: tabular-nums;
+   text-shadow: -1px -1px 0 #171d33, -1px 0 0 #171d33, -1px 1px 0 #171d33, 0 -1px 0 #171d33, 0 0 0 #171d33, 0 1px 0 #171d33, 1px -1px 0 #171d33, 1px 0 0 #171d33, 1px 1px 0 #171d33
+ }
```

#### 59. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L375-L377` → after: `L320-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L320-L322) · [Before (L375-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L375-L377)

```diff
-   to {
-     transform: translateY(0)
-   }
+ .LobbyStatusContainer .LobbyStatus .LobbyCountdown .LobbyCountdownTime .svg-inline--fa,
+ .LobbyStatusContainer .LobbyStatus .LobbyCountdown .LobbyCountdownTime.svg-inline--fa {
+   paint-order: stroke fill
```

#### 60. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L380-L383` → after: `L325-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L325-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L325-L331) · [Before (L380-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L380-L383)

```diff
- @keyframes HelperSlideKeyFrameReverse {
-   0% {
-     transform: translateY(0)
-   }
+ .LobbyStatusContainer .LobbyStatus .LobbyCountdown .LobbyCountdownTime .svg-inline--fa path:only-of-type,
+ .LobbyStatusContainer .LobbyStatus .LobbyCountdown .LobbyCountdownTime.svg-inline--fa path:only-of-type {
+   stroke: #171d33;
+   vector-effect: non-scaling-stroke;
+   stroke-width: 2px;
+   stroke-linejoin: round
+ }
```

#### 61. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L385-L387` → after: `L333-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L333-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L333-L335) · [Before (L385-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L385-L387)

```diff
-   66% {
-     transform: translateY(0)
-   }
+ .LobbyStatusContainer .LobbyStatus .LobbyCountdown .LobbyCountdownTime.Soon {
+   color: #1dd06d
+ }
```

#### 62. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L389-L391` → after: `L337-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L337-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L337-L340) · [Before (L389-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L389-L391)

```diff
-   to {
-     transform: translateY(calc(-100% - 30px))
-   }
+ .LobbyStatusContainer .LobbyStatus .LobbyStatusRow {
+   font-size: max(1rem, 11px);
+   gap: .8rem;
+   padding: .3rem .5rem
```

#### 63. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L394-L397` → after: `L343-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L343-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L343-L348) · [Before (L394-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L394-L397)

```diff
- @keyframes ExpandNotification {
-   0% {
-     transform: scaleX(.05)
-   }
+ .LobbyStatusContainer .LobbyStatus .LobbyStatusRow .LobbyTeamHint {
+   color: #d2d2d2;
+   font-weight: 700;
+   min-width: 0;
+   text-align: center
+ }
```

#### 64. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L399-L401` → after: `L350-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L350-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L350-L359) · [Before (L399-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L399-L401)

```diff
-   33% {
-     transform: scaleX(.05)
-   }
+ .LobbyStatusContainer .LobbyStatus .LobbyStatusRow .LobbyPad {
+   align-items: center;
+   border: 2px solid transparent;
+   color: var(--team);
+   display: flex;
+   flex-shrink: 0;
+   gap: .4rem;
+   padding: .15rem .5rem;
+   text-shadow: -1px -1px 0 #171d33, -1px 0 0 #171d33, -1px 1px 0 #171d33, 0 -1px 0 #171d33, 0 0 0 #171d33, 0 1px 0 #171d33, 1px -1px 0 #171d33, 1px 0 0 #171d33, 1px 1px 0 #171d33
+ }
```

#### 65. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L403-L405` → after: `L361-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L361-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L361-L363) · [Before (L403-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L403-L405)

```diff
-   66% {
-     transform: scaleX(1)
-   }
+ .LobbyStatusContainer .LobbyStatus .LobbyStatusRow .LobbyPad .svg-inline--fa,
+ .LobbyStatusContainer .LobbyStatus .LobbyStatusRow .LobbyPad.svg-inline--fa {
+   paint-order: stroke fill
```

#### 66. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L408-L411` → after: `L366-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L366-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L366-L372) · [Before (L408-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L408-L411)

```diff
- @keyframes CloseNotification {
-   0% {
-     transform: scaleX(1)
-   }
+ .LobbyStatusContainer .LobbyStatus .LobbyStatusRow .LobbyPad .svg-inline--fa path:only-of-type,
+ .LobbyStatusContainer .LobbyStatus .LobbyStatusRow .LobbyPad.svg-inline--fa path:only-of-type {
+   stroke: #171d33;
+   vector-effect: non-scaling-stroke;
+   stroke-width: 2px;
+   stroke-linejoin: round
+ }
```

#### 67. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L413-L415` → after: `L374-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L374-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L374-L377) · [Before (L413-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L413-L415)

```diff
-   33% {
-     transform: scaleX(1)
-   }
+ .LobbyStatusContainer .LobbyStatus .LobbyStatusRow .LobbyPad.Mine {
+   background: #394980;
+   border-color: var(--team)
+ }
```

#### 68. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L417-L419` → after: `L379-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L379-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L379-L382) · [Before (L417-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L417-L419)

```diff
-   66% {
-     transform: scaleX(1)
-   }
+ .LobbyStatusContainer .LobbyStatus .LobbyStatusRow .LobbyPad .LobbyPadCount {
+   font-feature-settings: "tnum";
+   color: #fff;
+   font-variant-numeric: tabular-nums
```

#### 69. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L422-L425` → after: `L385-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L385-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L385-L387) · [Before (L422-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L422-L425)

```diff
- @keyframes textAppear {
-   0% {
-     opacity: 0
-   }
+ .LobbyStatusContainer .LobbyStatus .LobbyStatusRow .LobbyPad.Full .LobbyPadCount {
+   color: #f39898
+ }
```

#### 70. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L427-L429` → after: `L389-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L389-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L389-L396) · [Before (L427-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L427-L429)

```diff
-   66% {
-     opacity: 0
-   }
+ .LobbyStatusContainer .LobbyStatus .LobbyStatusRow .LobbyPlayers {
+   font-feature-settings: "tnum";
+   align-items: center;
+   display: flex;
+   font-variant-numeric: tabular-nums;
+   gap: .5rem;
+   padding: 0 .4rem
+ }
```

#### 71. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L431-L433` → after: `L398-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L398-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L398-L411) · [Before (L431-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L431-L433)

```diff
-   to {
-     opacity: 1
-   }
+ .ShopHyperOffer {
+   align-items: center;
+   background-image: linear-gradient(100deg, #312998, #463bd9 45%, #2e80ee);
+   border-width: 2px;
+   box-sizing: border-box;
+   color: #fff;
+   cursor: pointer;
+   display: flex;
+   font-size: 1rem;
+   gap: 1em;
+   grid-column: 1/-1;
+   min-height: 44px;
+   padding: .9em 1em;
+   transition: transform .1s
```

#### 72. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L436-L438` → after: `L414-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L414-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L414-L416) · [Before (L436-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L436-L438)

```diff
- @keyframes textDisappear {
-   0% {
-     opacity: 1
+ @media(hover:hover) {
+   .ShopHyperOffer:hover {
+     transform: scale(1.01)
```

#### 73. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L441-L443` → after: `L420-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L420-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L420-L422) · [Before (L441-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L441-L443)

```diff
-   33% {
-     opacity: 0
-   }
+ .ShopHyperOffer.pad-focused {
+   transform: scale(1.01)
+ }
```

#### 74. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L445-L446` → after: `L424-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L424-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L424-L426) · [Before (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L445-L446)

```diff
-   to {
-     opacity: 0
+ @media(hover:none) {
+   .ShopHyperOffer:active {
+     transform: scale(1.01)
```

#### 75. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L450-L453` → after: `L430-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L430-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L430-L434) · [Before (L450-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L450-L453)

```diff
- .Divider {
-   border-style: solid;
-   border-width: 2px;
-   width: 0
+ .ShopHyperOffer .ShopHyperOfferLogo {
+   filter: brightness(0) invert(1);
+   flex-shrink: 0;
+   height: 2.6em;
+   width: 2.6em
```

#### 76. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L456-L463` → after: `L437-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L437-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L437-L442) · [Before (L456-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L456-L463)

```diff
- .TopRightHelperBox {
-   align-items: center;
-   display: flex;
-   flex-direction: row;
-   font-weight: 600;
-   justify-content: flex-end;
-   overflow: hidden;
-   z-index: 2
+ .ShopHyperOffer .ShopHyperOfferTitle {
+   flex-grow: 1;
+   font-size: 1.4em;
+   font-weight: 800;
+   min-width: 0;
+   text-align: start
```

#### 77. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L466-L470` → after: `L445-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L445-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L445-L452) · [Before (L466-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L466-L470)

```diff
- .LeftSide {
-   height: 100%;
-   position: relative;
-   text-align: center;
-   width: 27%
+ .ShopHyperOffer .ShopHyperOfferButton {
+   background-color: #f6f6f6;
+   color: #312998;
+   flex-shrink: 0;
+   font-size: 1.1em;
+   font-weight: 800;
+   padding: .5em 1em;
+   white-space: nowrap
```

#### 78. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L473-L478` → after: `L455-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L455-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L455-L460) · [Before (L473-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L473-L478)

```diff
- .HelperIcon {
-   color: #fff;
-   left: 50%;
-   position: absolute;
-   top: 50%;
-   transform: translateY(-50%) translateX(-50%)
+ .ShopHyperOffer.Compact {
+   border-width: 1px;
+   font-size: .85em;
+   gap: .4em;
+   min-height: 0;
+   padding: .2em .6em .2em .4em
```

#### 79. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L481-L488` → after: `L463-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L463-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L463-L465) · [Before (L481-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L481-L488)

```diff
- .RightSide {
-   background-color: rgba(40, 51, 90, .85);
-   height: 100%;
-   overflow: hidden;
-   position: relative;
-   text-overflow: clip;
-   transform-origin: left center;
-   width: 73%
+ .ShopHyperOffer.Compact .ShopHyperOfferLogo {
+   height: 1.3em;
+   width: 1.3em
```

#### 80. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L491-L498` → after: `L468-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L468-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L468-L472) · [Before (L491-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L491-L498)

```diff
- .HelperText {
-   color: #fff;
-   padding: 10px;
-   position: absolute;
-   text-align: center;
-   top: 50%;
-   transform: translateY(-50%);
-   width: calc(100% - 20px)
+ .ShopHyperOffer.Compact .ShopHyperOfferTitle {
+   font-size: 1em;
+   overflow: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 81. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L501-L502` → after: `L475-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L475-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L475-L481) · [Before (L501-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L501-L502)

```diff
- html {
-   --touch-hotbar-right-reserve: calc(var(--hud-inset-right) + var(--root-font-size)*1.5*12.75 + var(--root-font-size)*1.5*0.25 + 4px)
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup {
+   display: flex;
+   gap: .5rem;
+   max-height: 75vh;
+   max-width: 55rem;
+   min-width: 40rem;
+   text-align: left
```

#### 82. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L505-L508` → after: `L484-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L484-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L484-L488) · [Before (L505-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L505-L508)

```diff
- @media(orientation:landscape)and (max-height:500px) {
-   html {
-     --touch-hotbar-right-reserve: calc(var(--hud-inset-right) + var(--root-font-size)*1.5*12.75 + var(--root-font-size)*1.5*1.5)
-   }
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicPopupBody {
+   display: flex;
+   flex-direction: column;
+   gap: .5rem;
+   overflow-y: auto
```

#### 83. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L511-L514` → after: `L491-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L491-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L491-L495) · [Before (L511-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L511-L514)

```diff
- @property --touch-hotbar-ends-spare {
-   syntax: "<length>";
-   inherits: false;
-   initial-value: 0
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicPopupSubtitle {
+   color: #d2d2d2;
+   font-size: 1rem;
+   font-weight: 700;
+   margin: 1rem 0 0
```

#### 84. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L517-L520` → after: `L498-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L498-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L498-L499) · [Before (L517-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L517-L520)

```diff
- @property --touch-hotbar-open-ends-spare {
-   syntax: "<length>";
-   inherits: false;
-   initial-value: -1px
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicPopupSubtitle.Hidden {
+   display: none
```

#### 85. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L523-L526` → after: `L502-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L502-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L502-L508) · [Before (L523-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L523-L526)

```diff
- @property --touch-hotbar-row-reach {
-   syntax: "<length>";
-   inherits: false;
-   initial-value: 0
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicPopupSchematicListContainer {
+   --boxEdgeColour: #2e3a66;
+   border-width: 2px;
+   box-sizing: border-box;
+   overflow-y: auto;
+   padding: .5rem;
+   width: 100%
```

#### 86. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L529-L530` → after: `L511-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L511-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L511-L520) · [Before (L529-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L529-L530)

```diff
- html.TouchHotbar {
-   --touch-hotbar-row-reach: calc(calc(max(12px, var(--hud-safe-bottom, 0px)) + calc(-1 * var(--hud-hotbar-dy, 0) * var(--hud-viewport-height))) + max(clamp(40px, 5.5rem, 52px), min(max(min(24px, min(calc(5.5 * var(--root-font-size)), (100vw - calc(var(--hud-inset-left) + var(--hu … [truncated]
+ .SchematicImageContainer {
+   align-items: center;
+   display: flex;
+   font-size: 2rem;
+   height: 100%;
+   justify-content: center;
+   left: 0;
+   top: 0;
+   width: 100%;
+   z-index: 1
```

#### 87. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L533-L536` → after: `L523-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L523-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L523-L524) · [Before (L533-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L533-L536)

```diff
- @media(orientation:portrait) {
-   html.TouchHotbar {
-     --touch-hotbar-row-reach: calc(calc(max(12px, var(--hud-safe-bottom, 0px)) + calc(-1 * var(--hud-hotbar-dy, 0) * var(--hud-viewport-height))) + max(clamp(40px, 5.5rem, 52px), min(max(min(24px, min(calc(5.5 * var(--root-font-size)), calc(calc(100vw - var(--hud-inset-left) - va … [truncated]
-   }
+ .SchematicImageContainer .LogoLoaderOuter {
+   border-color: #a4a4a4 #f6f6f6 #f6f6f6
```

#### 88. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L539-L540` → after: `L527-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L527-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L527-L535) · [Before (L539-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L539-L540)

```diff
- html.TouchHotbarKeysAbove {
-   --touch-hotbar-row-reach: calc(calc(max(12px, var(--hud-safe-bottom, 0px)) + calc(-1 * var(--hud-hotbar-dy, 0) * var(--hud-viewport-height))) + min(max(min(24px, min(calc(5.5 * var(--root-font-size)), (100vw - calc(var(--hud-inset-left) + var(--hud-inset-right) + 2 * max(calc(c … [truncated]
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

#### 89. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L543-L554` → after: `L538-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L538-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L538-L543) · [Before (L543-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L543-L554)

```diff
- @media(orientation:portrait) {
-   html.TouchHotbarKeysAbove {
-     --touch-hotbar-row-reach: calc(calc(max(12px, var(--hud-safe-bottom, 0px)) + calc(-1 * var(--hud-hotbar-dy, 0) * var(--hud-viewport-height))) + min(max(min(24px, min(calc(5.5 * var(--root-font-size)), calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem)  … [truncated]
-   }
- 
-   html.TouchHotbar {
-     --touch-cluster-row-reach: calc(max(12px, var(--hud-safe-bottom, 0px)) + max(clamp(40px, 5.5rem, 52px), min(max(min(24px, min(calc(5.5 * var(--root-font-size)), calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - calc(1.8 * var(--root-font-size)) - (0 … [truncated]
-   }
- 
-   html.TouchHotbarKeysAbove {
-     --touch-cluster-row-reach: calc(max(12px, var(--hud-safe-bottom, 0px)) + min(max(min(24px, min(calc(5.5 * var(--root-font-size)), calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - calc(1.8 * var(--root-font-size)) - (0px)) / 10)), min(calc(5.5 * var … [truncated]
-   }
+ .SchematicImageContainer .SchematicImage.SchematicImageFadeIn {
+   animation-duration: .3s;
+   animation-fill-mode: backwards;
+   animation-iteration-count: 1;
+   animation-name: fadeIn;
+   isolation: isolate
```

#### 90. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L557-L559` → after: `L546-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L546-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L546-L548) · [Before (L557-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L557-L559)

```diff
- html.TouchHotbar {
-   --hotbar-ends-width: calc((clamp(40px, 5.5rem, 52px) + 10px)*2);
-   --touch-hotbar-default-width: calc(10 * min(max(min(24px, min(calc(5.5 * var(--root-font-size)), (100vw - calc(calc(158px + var(--notchLeft) + var(--hud-inset-left) - var(--hud-auto-inset-left)) + var(--touch-hotbar-right-reserve)) - calc(1.8 * var(--root-font-size)) - (var(--h … [truncated]
+ .SchematicImageContainer .SchematicImageError {
+   color: #d2d2d2;
+   opacity: .4
```

#### 91. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L562-L565` → after: `L551-L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L551-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L551-L552) · [Before (L562-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L562-L565)

```diff
- @media(orientation:portrait) {
-   html.TouchHotbar {
-     --touch-hotbar-default-width: calc(10*min(max(min(24px, min(calc(5.5 * var(--root-font-size)), calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - calc(1.8 * var(--root-font-size)) - (var(--hotbar-ends-width))) / 10)), min(calc(5.5 * var(--root-font-s … [truncated]
-   }
+ .MapVoteStrip .MapVoteCards[hidden] {
+   display: none
```

#### 92. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L568-L569` → after: `L555-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L555-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L555-L562) · [Before (L568-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L568-L569)

```diff
- html.TouchHotbar.TouchHotbarKeysAbove {
-   --hotbar-ends-width: 0px
+ .MapVoteStrip .MapAddPrice {
+   font-feature-settings: "tnum";
+   align-items: center;
+   display: inline-flex;
+   flex-shrink: 0;
+   font-variant-numeric: tabular-nums;
+   font-weight: 800;
+   gap: .25em
```

#### 93. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L572-L573` → after: `L565-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L565-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L565-L567) · [Before (L572-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L572-L573)

```diff
- html.TouchHotbar body {
-   --touch-hotbar-slots-top: calc(calc(max(12px, var(--hud-inset-bottom)) + calc(-1 * var(--hud-hotbar-dy, 0) * var(--hud-viewport-height))) + min(max(min(24px, min(calc(5.5 * var(--root-font-size)), (100vw - calc(var(--hud-inset-left) + var(--hud-inset-right) + 2 * max(calc(calc( … [truncated]
+ .MapVoteStrip .MapAddPrice .PremiumCurrencyIcon {
+   height: 1.1em;
+   width: 1.1em
```

#### 94. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L576-L579` → after: `L570-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L570-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L570-L593) · [Before (L576-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L576-L579)

```diff
- @media(orientation:portrait) {
-   html.TouchHotbar body {
-     --touch-hotbar-slots-top: calc(calc(max(12px, var(--hud-inset-bottom)) + calc(-1 * var(--hud-hotbar-dy, 0) * var(--hud-viewport-height))) + min(max(min(24px, min(calc(5.5 * var(--root-font-size)), calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - ca … [truncated]
-   }
+ .MapVoteStrip .MapVoteHeader .MapAddHeaderButton {
+   align-items: center;
+   background: none;
+   background: rgba(57, 73, 128, .4);
+   border: none;
+   box-sizing: content-box;
+   color: inherit;
+   color: #fff;
+   cursor: pointer;
+   display: flex;
+   flex-shrink: 0;
+   font: inherit;
+   font-size: .9em;
+   font-weight: 700;
+   gap: .35em;
+   letter-spacing: inherit;
+ ... (8 more added lines; see GitHub link above)
```

#### 95. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L582-L584` → after: `L596-L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L596-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L596-L600) · [Before (L582-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L582-L584)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   html.TouchHotbar body {
-     --touch-hotbar-slots-top: calc(calc(max(12px, var(--hud-inset-bottom)) + calc(-1 * var(--hud-hotbar-dy, 0) * var(--hud-viewport-height))) + min(max(min(24px, min(calc(5.5 * var(--root-font-size)), calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - ca … [truncated]
+ @media(pointer:coarse) {
+   .MapVoteStrip .MapVoteHeader .MapAddHeaderButton:before {
+     content: "";
+     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     position: absolute
```

#### 96. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L588-L589` → after: `L604-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L604-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L604-L606) · [Before (L588-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L588-L589)

```diff
- html.TouchHotbar body {
-   --touch-hotbar-bars-reach: calc(var(--touch-hotbar-slots-top) + 4.9rem + 2px)
+ .MapVoteStrip .MapVoteHeader .MapAddHeaderButton:disabled {
+   cursor: default;
+   opacity: .7
```

#### 97. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L592-L594` → after: `L609-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L609-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L609-L611) · [Before (L592-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L592-L594)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   html.TouchHotbarKeysAbove body {
-     --touch-hotbar-keys-above-reach: calc(var(--touch-hotbar-slots-top) + 166px + clamp(40px, 5.5rem, 52px)*2)
+ @media(hover:hover) {
+   .MapVoteStrip .MapVoteHeader .MapAddHeaderButton:hover {
+     background: #171d33
```

#### 98. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L598-L600` → after: `L615-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L615-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L615-L616) · [Before (L598-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L598-L600)

```diff
- html.TouchHotbarKeysAbove.TouchHotbarHasBag body,
- html.TouchHotbarKeysAbove.TouchHotbarHasShop body {
-   --touch-hotbar-open-keys-reach: calc(var(--touch-hotbar-slots-top) + 10px + 1.9rem + clamp(40px, 5.5rem, 52px)*2)
+ .MapVoteStrip .MapVoteHeader .MapAddHeaderButton.pad-focused {
+   background: #171d33
```

#### 99. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L603-L607` → after: `L619-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L619-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L619-L621) · [Before (L603-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L603-L607)

```diff
- @media(orientation:portrait)and (max-width:600px) {
- 
-   html.TouchHotbarKeysAbove.TouchHotbarHasBag body,
-   html.TouchHotbarKeysAbove.TouchHotbarHasShop body {
-     --touch-hotbar-open-keys-reach: calc(var(--touch-hotbar-slots-top) + 4.9rem + 12px + clamp(40px, 5.5rem, 52px)*2)
+ @media(hover:none) {
+   .MapVoteStrip .MapVoteHeader .MapAddHeaderButton:active {
+     background: #171d33
```

#### 100. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L611-L613` → after: `L625-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L625-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L625-L628) · [Before (L611-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L611-L613)

```diff
- :root {
-   --touch-hotbar-ends-spare: calc(min(max(min(24px, min(calc(5.5 * var(--root-font-size)), (100vw - calc(calc(158px + var(--notchLeft) + var(--hud-inset-left) - var(--hud-auto-inset-left)) + var(--touch-hotbar-right-reserve)) - calc(1.8 * var(--root-font-size)) - (calc(2 * (clamp … [truncated]
- }
+ @container mapVoteStrip (max-width: 33em) {
+   .MapVoteStrip .MapVoteHeader:has(.ShopHyperOffer):has(.MapAddHeaderButton) .ShopHyperOffer {
+     grid-area: 2/1
+   }
```

#### 101. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L615-L617` → after: `L630-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L630-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L630-L631) · [Before (L615-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L615-L617)

```diff
- @media(orientation:portrait) {
-   :root {
-     --touch-hotbar-ends-spare: calc(min(max(min(24px, min(calc(5.5 * var(--root-font-size)), calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - calc(1.8 * var(--root-font-size)) - (calc(2 * (clamp(40px, 5.5rem, 52px) + 10px)))) / 10)), min(calc(5.5 * var … [truncated]
+   .MapVoteStrip .MapVoteHeader:has(.ShopHyperOffer):has(.MapAddHeaderButton) .MapVoteHide {
+     justify-self: end
```

#### 102. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L621-L623` → after: `L634-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L634-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L634-L635) · [Before (L621-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L621-L623)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   :root {
-     --touch-hotbar-ends-spare: -1px
+   .MapVoteStrip .MapVoteHeader:has(.ShopHyperOffer):has(.MapAddHeaderButton) .MapVoteHide:before {
+     bottom: 0
```

#### 103. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L627-L628` → after: `L638-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L638-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L638-L642) · [Before (L627-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L627-L628)

```diff
- :root {
-   --touch-hotbar-open-ends-spare: -1px
+   .MapVoteStrip .MapVoteHeader:has(.ShopHyperOffer):has(.MapAddHeaderButton) .MapAddHeaderButton {
+     grid-area: 2/2;
+     justify-self: end;
+     margin: 0 0 .4em .4em
+   }
```

#### 104. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L631-L634` → after: `L645-L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L645-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L645-L660) · [Before (L631-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L631-L634)

```diff
- @media(orientation:landscape)and (max-height:500px) {
-   :root {
-     --touch-hotbar-open-ends-spare: calc(min(max(min(24px, min(calc(5.5 * var(--root-font-size)), (100vw - calc(calc(158px + var(--notchLeft) + var(--hud-inset-left) - var(--hud-auto-inset-left)) + var(--touch-hotbar-right-reserve)) - calc(1.8 * var(--root-font-size)) - (calc(2 * … [truncated]
-   }
+ .MapVoteStrip .MapVoteCard .MapVoteCardImage .MapVoteCardAdded {
+   align-items: center;
+   background: #3fd2f2;
+   bottom: .4em;
+   color: #171d33;
+   display: flex;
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

#### 105. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L637-L643` → after: `L663-L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L663-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L663-L666) · [Before (L637-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L637-L643)

```diff
- html.TouchHotbar .BottomMiddleElements {
-   --hotbar-slot: min(max(min(24px, min(calc(5.5 * var(--root-font-size)), (100vw - calc(var(--hud-inset-left) + var(--hud-inset-right) + 2 * max(calc(calc(158px + var(--notchLeft) + var(--hud-inset-left) - var(--hud-auto-inset-left)) - var(--hud-inset-left)), var(--touch-keys-bas … [truncated]
-   --hotbar-slots-width: calc(var(--hotbar-slot)*10 + 1.8rem);
-   --hotbar-row-shift: calc(clamp(min(calc((var(--hotbar-slots-width) + var(--hotbar-ends-width)) / 2), calc(100vw - var(--hud-inset-left) - var(--hud-inset-right)) / 2), min(max(calc(100vw - var(--hud-inset-left) - var(--hud-inset-right)) / 2, calc(calc(158px + var(--notchLeft) + … [truncated]
-   left: calc(-.75rem + var(--hotbar-row-shift) + var(--hud-hotbar-dx, 0)*100vw);
-   position: relative;
-   top: calc(var(--hud-hotbar-dy, 0)*var(--hud-viewport-height))
+ .MapVoteStrip .MapVoteCard .MapVoteCardImage .MapVoteCardAdded .MapVoteCardAddedText {
+   min-width: 0;
+   overflow: hidden;
+   text-overflow: ellipsis
```

#### 106. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L646-L650` → after: `L669-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L669-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L669-L670) · [Before (L646-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L646-L650)

```diff
- @media(orientation:portrait) {
-   html.TouchHotbar .BottomMiddleElements {
-     --hotbar-slot: min(max(min(24px, min(calc(var(--root-font-size)*5.5), calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem - var(--root-font-size)*1.8 - var(--hotbar-ends-width))/10)), min(calc(var(--root-font-size)*5.5), calc(100vw - var(--hud-inset-left) - v … [truncated]
-     --hotbar-row-shift: 0px
-   }
+ .MapVoteStrip .MapAddPicker .MapAddPickerHeader {
+   background: transparent
```

#### 107. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L653-L656` → after: `L673-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L673-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L673-L681) · [Before (L653-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L653-L656)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   html.TouchHotbar .BottomMiddleElements {
-     --hotbar-slot: min(max(min(24px, min(calc(var(--root-font-size)*5.5), calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem - var(--root-font-size)*1.8)/10)), min(calc(var(--root-font-size)*5.5), calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5 … [truncated]
-   }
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

#### 108. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L659-L660` → after: `L684-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L684-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L684-L691) · [Before (L659-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L659-L660)

```diff
- html.TouchHotbar:not(.TouchHotbarKeysAbove) .BottomMiddleElements {
-   min-height: calc(clamp(40px, 5.5rem, 52px) + max(0px, 12px - var(--hud-inset-bottom)))
+ .MapVoteStrip .MapAddPicker .MapAddPickerMap {
+   box-sizing: content-box;
+   cursor: pointer;
+   display: flex;
+   flex-direction: column;
+   min-width: 0;
+   overflow: hidden;
+   text-align: left
```

#### 109. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L663-L667` → after: `L694-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L694-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L694-L699) · [Before (L663-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L663-L667)

```diff
- @media(min-width:601px), (orientation:landscape) {
-   html.TouchHotbar.TouchHotbarKeysAbove .BottomMiddleElements {
-     --hotbar-keys-reach: calc(clamp(40px, 5.5rem, 52px) + 8px);
-     padding-top: calc(clamp(40px, 5.5rem, 52px)*2 + 10px)
-   }
+ .MapVoteStrip .MapAddPicker .MapAddPickerMap .MapAddPickerMapImage {
+   aspect-ratio: 2/1;
+   background: #171d33;
+   display: block;
+   overflow: hidden
+ }
```

#### 110. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L669-L671` → after: `L701-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L701-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L701-L706) · [Before (L669-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L669-L671)

```diff
-   html.TouchHotbar.TouchHotbarKeysAbove .BottomMiddleElements>.BottomScreenMessage {
-     margin-bottom: calc(clamp(40px, 5.5rem, 52px)*2 + 6px)
-   }
+ .MapVoteStrip .MapAddPicker .MapAddPickerMap .MapAddPickerMapImage img {
+   display: block;
+   height: 100%;
+   object-fit: cover;
+   width: 100%
+ }
```

#### 111. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L673-L676` → after: `L708-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L708-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L708-L715) · [Before (L673-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L673-L676)

```diff
-   html.TouchHotbar.TouchHotbarKeysAbove:not(.HudMove-inventory):not(.HudLocked-inventory) .BottomMiddleElements:not(.TouchInventoryOpen),
-   html.TouchHotbar.TouchHotbarKeysAbove:not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop):not(.HudMove-bag) .BottomMiddleElements.TouchInventoryOpen:not(.KeysAboveUp):not(:has(.ShieldBar)) {
-     --hotbar-keys-reach: calc(var(--touch-keys-above-shift, 0px) + clamp(40px, 5.5rem, 52px) + 8px)
-   }
+ .MapVoteStrip .MapAddPicker .MapAddPickerMap .MapAddPickerMapName {
+   font-size: .9em;
+   font-weight: 800;
+   overflow: hidden;
+   padding: .25em .45em;
+   text-overflow: ellipsis;
+   white-space: nowrap
+ }
```

#### 112. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L678-L680` → after: `L717-L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L717-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L717-L720) · [Before (L678-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L678-L680)

```diff
-   html.TouchHotbar.TouchHotbarKeysAbove:not(.HudMove-inventory):not(.HudLocked-inventory) .BottomMiddleElements:not(.TouchInventoryOpen) .HotBarContainer.Touch.KeysAbove .TouchInventoryKeys,
-   html.TouchHotbar.TouchHotbarKeysAbove:not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop):not(.HudMove-bag) .BottomMiddleElements.TouchInventoryOpen:not(.KeysAboveUp):not(:has(.ShieldBar)) .HotBarContainer.Touch.KeysAbove .TouchInventoryKeys {
-     left: var(--touch-keys-above-shift, 0)
+ @media(hover:hover) {
+   .MapVoteStrip .MapAddPicker .MapAddPickerMap:hover {
+     --boxBackground: #394980;
+     --boxEdgeColour: #d2d2d2
```

#### 113. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L683-L685` → after: `L724-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L724-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L724-L727) · [Before (L683-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L683-L685)

```diff
-   html.TouchHotbar.TouchHotbarKeysAbove:not(.HudMove-inventory):not(.HudLocked-inventory) .BottomMiddleElements.KeysAboveUp:not(.TouchInventoryOpen) {
-     padding-top: calc(clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-shop-scale, 1)) + 10px + clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-bag-scale, 1)) + .5rem)
-   }
+ .MapVoteStrip .MapAddPicker .MapAddPickerMap.pad-focused {
+   --boxBackground: #394980;
+   --boxEdgeColour: #d2d2d2
+ }
```

#### 114. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L687-L688` → after: `L729-L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L729-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L729-L732) · [Before (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L687-L688)

```diff
-   html.TouchHotbar.TouchHotbarKeysAbove:not(.HudMove-inventory):not(.HudLocked-inventory) .BottomMiddleElements.KeysAboveUp:not(.TouchInventoryOpen)>.BottomScreenMessage {
-     margin-bottom: calc(clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-shop-scale, 1)) + 14px + clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-bag-scale, 1)))
+ @media(hover:none) {
+   .MapVoteStrip .MapAddPicker .MapAddPickerMap:active {
+     --boxBackground: #394980;
+     --boxEdgeColour: #d2d2d2
```

#### 115. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L691-L694` → after: `L736-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L736-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L736-L738) · [Before (L691-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L691-L694)

```diff
-   html.TouchHotbar.TouchHotbarKeysAbove:not(.HudMove-inventory):not(.HudLocked-inventory) .BottomMiddleElements.KeysAboveUp:not(.TouchInventoryOpen) .HotBarContainer.Touch .TouchInventoryKeys,
-   html.TouchHotbar.TouchHotbarKeysAbove:not(.HudMove-inventory):not(.HudLocked-inventory) .BottomMiddleElements.KeysAboveUp:not(.TouchInventoryOpen) .HotBarContainer.Touch .TouchInventoryKeys.NoAuraBar {
-     bottom: calc(100% + var(--touch-keys-above-rise, 0px))
-   }
+ .MapVoteStrip.Touch .MapVoteHeader .MapAddHeaderButton {
+   align-self: stretch;
+   min-height: 32px
```

#### 116. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L697-L698` → after: `L741-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L741-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L741-L742) · [Before (L697-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L697-L698)

```diff
- .BottomMiddleElements.TouchInventoryOpen {
-   z-index: 16
+ .MapVoteStrip.Touch .MapVoteHeader:has(.MapAddHeaderButton) .ShopHyperOffer {
+   align-self: stretch
```

#### 117. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L701-L704` → after: `L745-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L745-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L745-L746) · [Before (L701-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L701-L704)

```diff
- .BottomMiddleElements.TouchInventoryOpen .HotBarRow>:not(.HotBarContainer),
- .BottomMiddleElements.TouchInventoryOpen .SelectedItemName,
- .BottomMiddleElements.TouchInventoryOpen>:not(.HotBarRow, .BottomScreenStatBarList, .AuraBarWrapper) {
-   visibility: hidden
+ .MapVoteStrip.Touch .MapAddPicker .MapAddPickerMaps {
+   grid-template-columns: repeat(auto-fill, minmax(7em, 1fr))
```

#### 118. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L708-L709` → after: `L750-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L750-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L750-L754) · [Before (L708-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L708-L709)

```diff
-   .BottomMiddleElements.TouchInventoryOpen>.BottomScreenStatBarList {
-     visibility: hidden
+   .MapVoteStrip.Touch .MapAddPicker {
+     display: flex;
+     flex: 1 1;
+     flex-direction: column;
+     min-height: min-content
```

#### 119. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L713-L714` → after: `L757-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L757-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L757-L767) · [Before (L713-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L713-L714)

```diff
- .HotBarContainer.Touch.PopupOpen .TouchInventoryKeys {
-   visibility: hidden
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

#### 120. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L717-L718` → after: `L770-L775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L770-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L770-L775) · [Before (L717-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L717-L718)

```diff
- .HotBarContainer.Touch {
-   margin-bottom: max(0px, 12px - var(--hud-inset-bottom))
+ .MapAddConfirmCard {
+   align-items: center;
+   display: flex;
+   flex-direction: column;
+   gap: .4rem;
+   text-align: center
```

#### 121. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L721-L724` → after: `L778-L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L778-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L778-L781) · [Before (L721-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L721-L724)

```diff
- .HotBarContainer.Touch .HotBar {
-   align-items: center;
-   height: auto;
-   width: auto
+ .MapAddConfirmCard img {
+   aspect-ratio: 2/1;
+   object-fit: cover;
+   width: min(16rem, 70vw)
```

#### 122. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L727-L732` → after: `L784-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L784-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L784-L785) · [Before (L727-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L727-L732)

```diff
- .HotBarContainer.Touch .HotBar .HotBarGameItemsContainer .InvenItem {
-   --item-amount-room: calc(var(--hotbar-slot, 5.5rem) - 0.5rem);
-   height: calc(var(--hotbar-slot, 5.5rem) - .5rem);
-   transform-origin: 50% 100%;
-   transition: transform .12s;
-   width: calc(var(--hotbar-slot, 5.5rem) - .5rem)
+ .MapAddConfirmCard .MapAddConfirmName {
+   font-weight: 800
```

#### 123. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L735-L738` → after: `L788-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L788-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L788-L790) · [Before (L735-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L735-L738)

```diff
- .HotBarContainer.Touch .HotBar .HotBarGameItemsContainer .InvenItem.Selected {
-   contain: size layout style;
-   transform: scale(1.1);
-   z-index: 1
+ .MapAddConfirmCard .MapAddConfirmText {
+   color: #d2d2d2;
+   font-size: .9em
```

#### 124. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L741-L744` → after: `L793-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L793-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L793-L800) · [Before (L741-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L741-L744)

```diff
- .HotBarContainer.Touch .HotBar .HotBarGameItemsContainer .InvenItem.Selected:before {
-   background: linear-gradient(#f5c542, #f5c542) 0 0/9px 3px no-repeat, linear-gradient(#f5c542, #f5c542) 0 0/3px 9px no-repeat, linear-gradient(#f5c542, #f5c542) 100% 0/9px 3px no-repeat, linear-gradient(#f5c542, #f5c542) 100% 0/3px 9px no-repeat, linear-gradient(#f5c542, #f5c542 … [truncated]
-   content: "";
-   inset: calc(-.25rem - 4px);
+ .MapVoteOverlay {
+   container-type: size;
+   align-items: center;
+   align-items: safe center;
+   display: flex;
+   height: 100%;
+   justify-content: center;
+   left: 0;
```

#### 125. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L746` → after: `L802-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L802-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L802-L805) · [Before (L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L746)

```diff
-   position: absolute
+   position: fixed;
+   right: 0;
+   top: 0;
+   z-index: 3
```

#### 126. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L749-L754` → after: `L808-L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L808-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L808-L810) · [Before (L749-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L749-L754)

```diff
- @media(forced-colors:active) {
-   .HotBarContainer.Touch .HotBar .HotBarGameItemsContainer .InvenItem.Selected:before {
-     background: linear-gradient(Highlight, Highlight) 0 0/9px 3px no-repeat, linear-gradient(Highlight, Highlight) 0 0/3px 9px no-repeat, linear-gradient(Highlight, Highlight) 100% 0/9px 3px no-repeat, linear-gradient(Highlight, Highlight) 100% 0/3px 9px no-repeat, linear-gradien … [truncated]
-     color: CanvasText;
-     forced-color-adjust: none
-   }
+ .MapVoteOverlay.Touch {
+   z-index: 6
+ }
```

#### 127. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L756-L757` → after: `L812-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L812-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L812-L816) · [Before (L756-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L756-L757)

```diff
-   .HotBarContainer.Touch .HotBar .HotBarGameItemsContainer .InvenItem.Selected:before>* {
-     forced-color-adjust: auto
+ @media(orientation:portrait)and (max-width:600px) {
+   .MapVoteOverlay.Touch {
+     align-items: flex-start;
+     padding-inline: 4px;
+     z-index: 7
```

#### 128. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L761-L762` → after: `L820-L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L820-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L820-L824) · [Before (L761-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L761-L762)

```diff
- .HotBarContainer.Touch .HotBar .HotBarGameItemsContainer .InvenItem.Selected:first-child:before {
-   left: -.25rem
+ @media(orientation:landscape)and (max-height:500px) {
+   .MapVoteOverlay.Touch {
+     padding-inline: max(4px, env(safe-area-inset-left)) max(4px, env(safe-area-inset-right));
+     z-index: 7
+   }
```

#### 129. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L765-L766` → after: `L827-L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L827-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L827-L834) · [Before (L765-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L765-L766)

```diff
- .HotBarContainer.Touch .HotBar .HotBarGameItemsContainer .InvenItem.Selected:last-child:before {
-   right: -.25rem
+ .MapVoteStrip {
+   --vote-width: min(72vw, max(280cqh, 40rem));
+   container: mapVoteStrip/inline-size;
+   box-sizing: border-box;
+   color: #fff;
+   font-size: max(1rem, 10px, var(--vote-width)/70);
+   pointer-events: auto;
+   width: var(--vote-width)
```

#### 130. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L769-L771` → after: `L837-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L837-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L837-L839) · [Before (L769-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L769-L771)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys {
-   --key-gap-reach: 5px;
-   align-items: flex-end;
+ .MapVoteStrip .MapVoteHeader {
+   align-items: center;
+   background: #394980;
```

#### 131. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L773-L776` → after: `L841-L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L841-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L841-L842) · [Before (L773-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L773-L776)

```diff
-   inset: auto calc(var(--locked-ends-shift, 0px) - clamp(40px, 5.5rem, 52px) - 10px + var(--locked-row-unshift, 0px)) 0 calc(var(--locked-ends-shift, 0px) - clamp(40px, 5.5rem, 52px) - 10px - var(--locked-row-unshift, 0px));
-   pointer-events: none;
-   position: absolute;
-   z-index: 1
+   gap: .7em;
+   padding: .3em .4em .3em .7em
```

#### 132. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L779-L783` → after: `L845-L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L845-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L845-L851) · [Before (L779-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L779-L783)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey {
-   --own-gap-reach: calc(var(--key-gap-reach)/var(--key-scale, 1));
-   font-size: calc(clamp(40px, 5.5rem, 52px)*.5);
-   height: clamp(40px, 5.5rem, 52px);
-   width: clamp(40px, 5.5rem, 52px)
+ .MapVoteStrip .MapVoteHeader .MapVoteTitle {
+   font-weight: 800;
+   margin-right: auto;
+   min-width: 0;
+   overflow: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 133. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L786-L789` → after: `L854-L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L854-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L854-L855) · [Before (L786-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L786-L789)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey>.UiItemIcon {
-   align-items: center;
-   align-self: stretch;
-   display: flex;
+ .MapVoteStrip .MapVoteHeader .MapVoteHint {
+   color: #d2d2d2;
```

#### 134. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L791-L792` → after: `L857-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L857-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L857-L861) · [Before (L791-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L791-L792)

```diff
-   justify-content: center;
-   margin: -2px
+   font-size: .85em;
+   min-width: 0;
+   overflow: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 135. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L795` → after: `L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L864) · [Before (L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L795)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey {
+ .MapVoteStrip .MapVoteHeader .MapVoteHide {
```

#### 136. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L797-L801` → after: `L866-L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L866-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L866-L871) · [Before (L797-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L797-L801)

```diff
-   background-color: #ffb914;
-   border: 2px solid #101010;
-   box-shadow: inset 0 1.5px 0 #ffd060, 0 3px 0 #171d33;
-   box-sizing: border-box;
-   color: #fff;
+   background: none;
+   border: none;
+   box-sizing: content-box;
+   color: inherit;
+   color: #d2d2d2;
+   cursor: pointer;
```

#### 137. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L803-L825` → after: `L873-L884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L873-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L873-L884) · [Before (L803-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L803-L825)

```diff
-   flex-direction: column;
-   justify-content: center;
-   pointer-events: auto;
-   text-shadow: -1px -1px 0 #000, -1px 0 0 #000, -1px 1px 0 #000, 0 -1px 0 #000, 0 0 0 #000, 0 1px 0 #000, 1px -1px 0 #000, 1px 0 0 #000, 1px 1px 0 #000
- }
- 
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey .svg-inline--fa,
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey.svg-inline--fa {
-   paint-order: stroke fill
- }
- 
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey .svg-inline--fa path:only-of-type,
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey.svg-inline--fa path:only-of-type {
-   stroke: #000;
-   vector-effect: non-scaling-stroke;
-   stroke-width: 2px;
- ... (7 more removed lines; see GitHub link above)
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

#### 138. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L828-L830` → after: `L887-L892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L887-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L887-L892) · [Before (L828-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L828-L830)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey>.UiItemIcon {
-   margin-right: calc(var(--own-gap-reach)*-1 - 2px);
-   padding-right: var(--own-gap-reach)
+ @media(pointer:coarse) {
+   .MapVoteStrip .MapVoteHeader .MapVoteHide:before {
+     content: "";
+     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     position: absolute
+   }
```

#### 139. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L833-L834` → after: `L895-L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L895-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L895-L898) · [Before (L833-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L833-L834)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey[data-pressing] {
-   transition: none
+ @media(hover:hover) {
+   .MapVoteStrip .MapVoteHeader .MapVoteHide:hover {
+     color: #fff
+   }
```

#### 140. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L837` → after: `L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L901) · [Before (L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L837)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey[data-pressing] .ScaleOnHover {
+ .MapVoteStrip .MapVoteHeader .MapVoteHide.pad-focused {
```

#### 141. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L841-L890` → after: `L905-L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L905-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L905-L908) · [Before (L841-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L841-L890)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey.ShopKeyGlow {
-   animation: shopKeyGlow 1.4s ease-in-out 3
- }
- 
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.BagKey {
-   align-items: center;
-   background-color: #2e80ee;
-   border: 2px solid #101010;
-   box-shadow: inset 0 1.5px 0 #75abf4, 0 3px 0 #171d33;
-   box-sizing: border-box;
-   color: #fff;
-   display: flex;
-   flex-direction: column;
-   justify-content: center;
-   pointer-events: auto;
-   text-shadow: -1px -1px 0 #000, -1px 0 0 #000, -1px 1px 0 #000, 0 -1px 0 #000, 0 0 0 #000, 0 1px 0 #000, 1px -1px 0 #000, 1px 0 0 #000, 1px 1px 0 #000
- ... (34 more removed lines; see GitHub link above)
+ @media(hover:none) {
+   .MapVoteStrip .MapVoteHeader .MapVoteHide:active {
+     color: #fff
+   }
```

#### 142. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L893-L898` → after: `L911-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L911-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L911-L914) · [Before (L893-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L893-L898)

```diff
- .HotBarContainer.Touch.KeysAbove .TouchInventoryKeys {
-   --key-gap-reach: 3px;
-   align-items: flex-start;
-   flex-direction: column;
-   gap: 6px;
-   inset: auto auto calc(100% + 4px + 1.9rem) 0
+ .MapVoteStrip .MapVoteHeader .ShopHyperOffer {
+   flex: 0 1 auto;
+   min-width: 0;
+   position: relative
```

#### 143. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L901-L902` → after: `L917-L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L917-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L917-L922) · [Before (L901-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L901-L902)

```diff
- .HotBarContainer.Touch.KeysAbove .TouchInventoryKeys.NoAuraBar {
-   bottom: calc(100% + 4px)
+ @media(pointer:coarse) {
+   .MapVoteStrip .MapVoteHeader .ShopHyperOffer:before {
+     content: "";
+     inset: min(0px, (100% - 44px)/2) max(.7em/-2, min(0px, (100% - 44px)/2)) min(0px, (100% - 44px)/2);
+     position: absolute
+   }
```

#### 144. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L905-L910` → after: `L925-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L925-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L925-L930) · [Before (L905-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L905-L910)

```diff
- @media(orientation:portrait)and (max-width:600px) {
- 
-   .HotBarContainer.Touch.KeysAbove .TouchInventoryKeys,
-   .HotBarContainer.Touch.KeysAbove .TouchInventoryKeys.NoAuraBar {
-     bottom: calc(100% + 160px);
-     left: 0
+ @container mapVoteStrip (max-width: 33em) {
+   .MapVoteStrip .MapVoteHeader:has(.ShopHyperOffer) {
+     grid-row-gap: 0;
+     display: grid;
+     grid-template-columns: minmax(0, 1fr) auto;
+     row-gap: 0
```

#### 145. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L913-L914` → after: `L933-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L933-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L933-L934) · [Before (L913-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L913-L914)

```diff
-   .HotBarContainer.Touch.KeysAbove .TouchInventoryKeys.InventoryOpen {
-     bottom: calc(100% + 4.9rem + 6px)
+   .MapVoteStrip .MapVoteHeader:has(.ShopHyperOffer) .MapVoteHint {
+     display: none
```

#### 146. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L917-L918` → after: `L937-L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L937-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L937-L939) · [Before (L917-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L917-L918)

```diff
-   .HotBarContainer.Touch.KeysAbove .TouchInventoryKeys.InventoryOpen.NoAuraBar {
-     bottom: calc(100% + 3rem + 6px)
+   .MapVoteStrip .MapVoteHeader:has(.ShopHyperOffer) .MapVoteTitle {
+     grid-area: 1/1;
+     margin-right: 0
```

#### 147. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L938-L941` → after: `L942-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L942-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L942-L943) · [Before (L938-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L938-L941)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   .HotBarContainer.Touch .SelectedItemName {
-     left: 0;
-     width: calc(var(--hotbar-slots-width, 42rem) - min(10px, 2.9vw)*13.25 + .75rem - 4px)
+   .MapVoteStrip .MapVoteHeader:has(.ShopHyperOffer) .MapVoteHide {
+     grid-area: 1/2
```

#### 148. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L953-L955` → after: `L946-L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L946-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L946-L950) · [Before (L953-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L953-L955)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   .BottomMiddleElements.NameOverSlots .HotBarContainer.Touch .SelectedItemName.NoAuraBar {
-     width: min(var(--hotbar-slots-width, 42rem) - 13.25*min(10px, 2.9vw) + .75rem - 4px, var(--selected-name-room))
+   .MapVoteStrip .MapVoteHeader:has(.ShopHyperOffer) .ShopHyperOffer {
+     grid-area: 2/1/3/3;
+     justify-self: start;
+     margin: 0 0 .4em;
+     max-width: 100%
```

#### 149. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L959-L1022` → after: `L954-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L954-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L954-L960) · [Before (L959-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L959-L1022)

```diff
- .HudHide-bag .HotBarContainer.Touch .TouchInventoryKey.BagKey,
- .HudHide-inventory .HotBarContainer.Touch .TouchInventoryKeys,
- .HudHide-shop .HotBarContainer.Touch .TouchInventoryKey.ShopKey {
-   visibility: hidden
- }
- 
- .HotBarContainer.Touch .TouchInventoryKeys {
-   --shop-key-scale: calc(var(--hud-inventory-scale, 1)*var(--hud-shop-scale, 1) + var(--hud-inventory-scale, var(--hud-shop-scale))*0);
-   --bag-key-scale: calc(var(--hud-inventory-scale, 1)*var(--hud-bag-scale, 1) + var(--hud-inventory-scale, var(--hud-bag-scale))*0)
- }
- 
- .HotBarContainer.Touch .TouchInventoryKeys.InventoryOpen {
-   --shop-ring-clear-x: 0px;
-   --shop-ring-clear-y: 0px;
-   --shop-ring-clear-on: initial
- }
- ... (48 more removed lines; see GitHub link above)
+ .MapVoteStrip .MapVoteHyperLine {
+   color: #3fd2f2;
+   font-weight: 800;
+   overflow: hidden;
+   padding: .4em .7em 0;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 150. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L1025-L1026` → after: `L963-L968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L963-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L963-L968) · [Before (L1025-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L1025-L1026)

```diff
- .HotBarContainer.Touch.KeysAbove .TouchInventoryKey.ShopKey {
-   translate: calc(var(--shop-ring-clear-x, 0px) + var(--touch-shop-onscreen-x, 0px)) calc(calc(clamp(40px, 5.5rem, 52px) + 6px - max(var(--bag-key-scale, var(--shop-ring-clear-on, var(--touch-shop-onscreen-on))) * clamp(40px, 5.5rem, 52px) + 6px, 36px)) + var(--shop-ring-clear-y, … [truncated]
+ .MapVoteStrip .MapVoteCards {
+   grid-gap: .5em;
+   display: grid;
+   gap: .5em;
+   grid-template-columns: repeat(var(--map-cards), minmax(0, 1fr));
+   padding: .5em
```

#### 151. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L1029-L1032` → after: `L971-L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L971-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L971-L973) · [Before (L1029-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L1029-L1032)

```diff
- .HudLocked-inventory .HotBarContainer.Touch:not(.KeysAbove) .TouchInventoryKeys {
-   --locked-ends-shift: calc((var(--hotbar-slots-width) - var(--locked-ends-width))/2);
-   --locked-row-unshift: calc(var(--hotbar-row-shift, 0px) - calc(clamp(min(calc((var(--locked-ends-width) + var(--hotbar-ends-width)) / 2), calc(100vw - var(--hud-inset-left) - var(--hud-inset-right)) / 2), min(max(calc(100vw - var(--hud-inset-left) - var(--hud-inset-right)) / 2, … [truncated]
-   --locked-ends-width: calc(10 * min(max(min(24px, min(calc(5.5 * var(--root-font-size)), (100vw - calc(var(--hud-inset-left) + var(--hud-inset-right) + 2 * max(calc(calc(158px + var(--notchLeft) + var(--hud-inset-left) - var(--hud-auto-inset-left)) - var(--hud-inset-left)), var( … [truncated]
+ .MapVoteStrip.Touch {
+   --vote-width: min(48rem, 46vw);
+   font-size: max(1rem, 11px)
```

#### 152. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L1036-L1073` → after: `L977-L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L977-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L977-L978) · [Before (L1036-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L1036-L1073)

```diff
-   .HudLocked-inventory .HotBarContainer.Touch:not(.KeysAbove) .TouchInventoryKeys {
-     --locked-ends-width: calc(10*min(max(min(24px, min(calc(5.5 * var(--root-font-size)), calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - calc(1.8 * var(--root-font-size)) - (var(--hotbar-ends-width))) / 10)), min(calc(5.5 * var(--root-font-size)), ca … [truncated]
-     --locked-row-unshift: 0px
-   }
- }
- 
- .HudMove-inventory .HotBarContainer.Touch .TouchInventoryKeys {
-   translate: calc(var(--hud-inventory-dx, 0)*100vw) calc(var(--hud-inventory-dy, 0)*var(--hud-viewport-height))
- }
- 
- .HudMove-shop .HotBarContainer.Touch .TouchInventoryKey.ShopKey {
-   translate: calc(var(--touch-shop-onscreen-x, 0px) + var(--hud-shop-dx, 0)*100vw) calc(var(--touch-shop-onscreen-y, 0px) + var(--hud-shop-dy, 0)*var(--hud-viewport-height))
- }
- 
- .HudMove-bag .HotBarContainer.Touch .TouchInventoryKey.BagKey {
-   translate: calc(var(--touch-bag-onscreen-x, 0px) + var(--hud-bag-dx, 0)*100vw) calc(var(--touch-bag-onscreen-y, 0px) + var(--hud-bag-dy, 0)*var(--hud-viewport-height))
- ... (22 more removed lines; see GitHub link above)
+   .MapVoteStrip.Touch {
+     --vote-width: 94vw
```

#### 153. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L1077-L1090` → after: `L982-L983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L982-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L982-L983) · [Before (L1077-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L1077-L1090)

```diff
- html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop) .BottomMiddleElements:not(.TouchInventoryOpen) {
-   padding-top: calc(clamp(40px, 5.5rem, 52px) + 4px)
- }
- 
- html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop) .BottomMiddleElements:not(.TouchInventoryOpen)>.BottomScreenMessage {
-   margin-bottom: clamp(40px, 5.5rem, 52px)
- }
- 
- html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop) .BottomMiddleElements:not(.TouchInventoryOpen) {
-   padding-top: calc(clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-shop-scale, 1)) + 4px)
- }
- 
- html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop) .BottomMiddleElements:not(.TouchInventoryOpen).ShopOverSlots {
-   --hotbar-keys-reach: calc(var(--touch-shop-above-shift, 0px) + clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-shop-scale, 1)) + 8px)
+ .MapVoteStrip.Touch .MapVoteHeader .MapVoteHint {
+   display: none
```

#### 154. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L1093-L1094` → after: `L986-L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L986-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L986-L987) · [Before (L1093-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L1093-L1094)

```diff
- html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop) .BottomMiddleElements:not(.TouchInventoryOpen).ShopAboveUp {
-   padding-top: calc(clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-shop-scale, 1)) + 4px + .5rem)
+ .MapVoteStrip.Touch .MapVoteHeader {
+   padding-block: 0
```

#### 155. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L1097-L1098` → after: `L990-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L990-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L990-L992) · [Before (L1097-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L1097-L1098)

```diff
- html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop) .BottomMiddleElements:not(.TouchInventoryOpen):not(.ShopOverSlots):not(.ShopAboveUp) {
-   padding-top: calc(clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-shop-scale, 1)) + 4px + clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-bag-scale, 1)) - clamp(40px, 5.5rem, 52px))
+ .MapVoteStrip.Touch .MapVoteHeader .MapVoteHide {
+   align-self: stretch;
+   min-height: 32px
```

#### 156. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L1101-L1102` → after: `L995-L997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L995-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L995-L997) · [Before (L1101-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L1101-L1102)

```diff
- html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop) .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen) {
-   top: 0
+ .MapVoteStrip.Touch .MapVoteCards {
+   gap: .4em;
+   padding: .4em
```

#### 157. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L1105-L1110` → after: `L1000-L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1000-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1000-L1001) · [Before (L1105-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L1105-L1110)

```diff
- html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop) .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen) .TouchInventoryKey.ShopKey {
-   --touch-shop-above: 1;
-   --key-gap-reach: 0px;
-   bottom: calc(clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-bag-scale, 1)) + 6px + var(--shop-ring-clear-y, 0px)*-1);
-   position: absolute;
-   right: 0
+ .MapVoteStrip.Touch .MapVoteCard .MapVoteCardImage .MapVoteCardVoteLabel {
+   display: none
```

#### 158. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L1113-L1117` → after: `L1004-L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1004-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1004-L1005) · [Before (L1113-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L1113-L1117)

```diff
- html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop) .BottomMiddleElements.ShopOverSlots .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen) .TouchInventoryKey.ShopKey {
-   bottom: calc(100% + 4px + 1.9rem);
-   left: calc(clamp(40px, 5.5rem, 52px) + 10px + var(--touch-shop-above-shift, 0px));
-   right: auto;
-   transform-origin: 0 100%
+ .MapVoteStrip.Touch .MapVoteCard .MapVoteCardInfo {
+   padding: .2em .4em
```

#### 159. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L1120-L1121` → after: `L1008-L1009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1008-L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1008-L1009) · [Before (L1120-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L1120-L1121)

```diff
- html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop) .BottomMiddleElements.ShopOverSlots .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen) .TouchInventoryKey.ShopKey>.UiItemIcon:after {
-   inset: var(--key-tap-growth) var(--key-tap-growth) 0 0
+ .MapVoteStrip.Touch .MapVoteCard .MapVoteCardBar {
+   margin: 0 .4em
```

#### 160. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L1124-L1126` → after: `L1012-L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1012-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1012-L1014) · [Before (L1124-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L1124-L1126)

```diff
- html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop) .BottomMiddleElements.ShopAboveUp .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen) .TouchInventoryKey.ShopKey,
- html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop) .BottomMiddleElements.ShopAboveUp .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen).NoAuraBar .TouchInventoryKey.ShopKey {
-   bottom: calc(100% + var(--touch-shop-above-rise, 0px) + var(--shop-ring-clear-y, 0px)*-1)
+ .MapVoteStrip.Touch .MapVoteCard .MapVoteCardFooter {
+   min-height: 0;
+   padding: .15em .4em .25em
```

#### 161. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L1129-L1131` → after: `L1017-L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1017-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1017-L1020) · [Before (L1129-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L1129-L1131)

```diff
- @media(orientation:landscape)and (max-height:500px) {
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory).HudMove-shop .BottomMiddleElements:not(.TouchInventoryOpen) {
-     padding-top: calc(clamp(40px, 5.5rem, 52px) + 4px)
+ @media(orientation:portrait)and (max-width:600px) {
+   .MapVoteStrip.Touch {
+     --vote-width: 100cqw;
+     font-size: clamp(12px, var(--vote-width)/26, 16px)
```

#### 162. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L1134-L1135` → after: `L1023-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1023-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1023-L1026) · [Before (L1134-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L1134-L1135)

```diff
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory).HudMove-shop .BottomMiddleElements:not(.TouchInventoryOpen)>.BottomScreenMessage {
-     margin-bottom: clamp(40px, 5.5rem, 52px)
+   .MapVoteStrip.Touch .MapVoteCard {
+     display: grid;
+     grid-template-columns: minmax(0, 1fr) auto;
+     grid-template-rows: minmax(0, 1fr) auto auto
```

#### 163. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L1138-L1139` → after: `L1029-L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1029-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1029-L1031) · [Before (L1138-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L1138-L1139)

```diff
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory).HudMove-shop .BottomMiddleElements:not(.TouchInventoryOpen) {
-     padding-top: calc(clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-shop-scale, 1)) + 4px)
+   .MapVoteStrip.Touch .MapVoteCard .MapVoteCardImage {
+     align-self: stretch;
+     grid-column: 1/-1
```

#### 164. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L1142-L1143` → after: `L1034-L1035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1034-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1034-L1035) · [Before (L1142-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L1142-L1143)

```diff
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory).HudMove-shop .BottomMiddleElements:not(.TouchInventoryOpen).ShopOverSlots {
-     --hotbar-keys-reach: calc(var(--touch-shop-above-shift, 0px) + clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-shop-scale, 1)) + 8px)
+   .MapVoteStrip.Touch .MapVoteCard .MapVoteCardInfo {
+     display: contents
```

#### 165. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L1146-L1147` → after: `L1038-L1045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1038-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1038-L1045) · [Before (L1146-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L1146-L1147)

```diff
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory).HudMove-shop .BottomMiddleElements:not(.TouchInventoryOpen).ShopAboveUp {
-     padding-top: calc(clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-shop-scale, 1)) + 4px + .5rem)
+   .MapVoteStrip.Touch .MapVoteCard .MapVoteCardInfo .MapVoteCardName {
+     -webkit-box-orient: vertical;
+     -webkit-line-clamp: 2;
+     display: -webkit-box;
+     grid-column: 1/-1;
+     line-height: 1.2;
+     padding: .2em .4em 0;
+     white-space: normal
```

#### 166. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L1150-L1151` → after: `L1048-L1050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1048-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1048-L1050) · [Before (L1150-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L1150-L1151)

```diff
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory).HudMove-shop .BottomMiddleElements:not(.TouchInventoryOpen):not(.ShopOverSlots):not(.ShopAboveUp) {
-     padding-top: calc(clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-shop-scale, 1)) + 4px + clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-bag-scale, 1)) - clamp(40px, 5.5rem, 52px))
+   .MapVoteStrip.Touch .MapVoteCard .MapVoteCardInfo .MapVoteCardVotes {
+     grid-area: 3/2;
+     padding: 0 .4em .2em
```

#### 167. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L1154-L1155` → after: `L1053-L1056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1053-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1053-L1056) · [Before (L1154-L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L1154-L1155)

```diff
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory).HudMove-shop .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen) {
-     top: 0
+   .MapVoteStrip.Touch .MapVoteCard .MapVoteCardBar {
+     align-self: center;
+     grid-area: 3/1;
+     margin: 0 0 .2em .4em
```

#### 168. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L1158-L1163` → after: `L1059-L1060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1059-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1059-L1060) · [Before (L1158-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L1158-L1163)

```diff
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory).HudMove-shop .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen) .TouchInventoryKey.ShopKey {
-     --touch-shop-above: 1;
-     --key-gap-reach: 0px;
-     bottom: calc(clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-bag-scale, 1)) + 6px + var(--shop-ring-clear-y, 0px)*-1);
-     position: absolute;
-     right: 0
+   .MapVoteStrip.Touch .MapVoteCard .MapVoteCardFooter {
+     display: none
```

#### 169. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L1166-L1170` → after: `L1063-L1064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1063-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1063-L1064) · [Before (L1166-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L1166-L1170)

```diff
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory).HudMove-shop .BottomMiddleElements.ShopOverSlots .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen) .TouchInventoryKey.ShopKey {
-     bottom: calc(100% + 4px + 1.9rem);
-     left: calc(clamp(40px, 5.5rem, 52px) + 10px + var(--touch-shop-above-shift, 0px));
-     right: auto;
-     transform-origin: 0 100%
+   .MapVoteStrip.Touch .MapVoteCard .MapVoteCardImage {
+     aspect-ratio: 1
```

#### 170. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L1173-L1174` → after: `L1068-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1068-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1068-L1075) · [Before (L1173-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L1173-L1174)

```diff
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory).HudMove-shop .BottomMiddleElements.ShopOverSlots .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen) .TouchInventoryKey.ShopKey>.UiItemIcon:after {
-     inset: var(--key-tap-growth) var(--key-tap-growth) 0 0
+ @media(orientation:landscape)and (max-height:500px) {
+   .MapVoteStrip.Touch {
+     --vote-width: 100cqw;
+     display: flex;
+     flex-direction: column;
+     font-size: clamp(11px, var(--vote-width)/40, 16px);
+     height: 100cqh;
+     min-height: min-content
```

#### 171. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L1177-L1179` → after: `L1078-L1081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1078-L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1078-L1081) · [Before (L1177-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L1177-L1179)

```diff
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory).HudMove-shop .BottomMiddleElements.ShopAboveUp .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen) .TouchInventoryKey.ShopKey,
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory).HudMove-shop .BottomMiddleElements.ShopAboveUp .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen).NoAuraBar .TouchInventoryKey.ShopKey {
-     bottom: calc(100% + var(--touch-shop-above-rise, 0px) + var(--shop-ring-clear-y, 0px)*-1)
+   .MapVoteStrip.Touch .MapVoteCard {
+     display: grid;
+     grid-template-columns: minmax(0, 1fr) auto;
+     grid-template-rows: minmax(0, 1fr) auto auto
```

#### 172. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L1183-L1186` → after: `L1084-L1086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1084-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1084-L1086) · [Before (L1183-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L1183-L1186)

```diff
- @keyframes shopKeyGlow {
-   50% {
-     filter: drop-shadow(0 0 .8rem #ffb914);
-     outline: 3px solid #fff
+   .MapVoteStrip.Touch .MapVoteCard .MapVoteCardImage {
+     align-self: stretch;
+     grid-column: 1/-1
```

#### 173. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L1190-L1194` → after: `L1089-L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1089-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1089-L1090) · [Before (L1190-L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L1190-L1194)

```diff
- @keyframes newItemSparkle {
- 
-   0%,
-   to {
-     transform: scale(1)
+   .MapVoteStrip.Touch .MapVoteCard .MapVoteCardInfo {
+     display: contents
```

#### 174. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L1197-L1198` → after: `L1093-L1100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1093-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1093-L1100) · [Before (L1197-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L1197-L1198)

```diff
-   50% {
-     transform: scale(1.3)
+   .MapVoteStrip.Touch .MapVoteCard .MapVoteCardInfo .MapVoteCardName {
+     -webkit-box-orient: vertical;
+     -webkit-line-clamp: 2;
+     display: -webkit-box;
+     grid-column: 1/-1;
+     line-height: 1.2;
+     padding: .2em .4em 0;
+     white-space: normal
```

#### 175. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L1217-L1219` → after: `L1103-L1105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1103-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1103-L1105) · [Before (L1217-L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L1217-L1219)

```diff
- @media(hover:hover) {
-   .InvenItem:not(.HoverDisabled, :where(html.PadHidesCursor) *):hover {
-     background-color: color-mix(in Oklab, var(--InventoryItemColor) 90%, #fff)
+   .MapVoteStrip.Touch .MapVoteCard .MapVoteCardInfo .MapVoteCardVotes {
+     grid-area: 3/2;
+     padding: 0 .4em .2em
```

#### 176. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L1223-L1229` → after: `L1108-L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1108-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1108-L1111) · [Before (L1223-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L1223-L1229)

```diff
- .InvenItem:not(.HoverDisabled, :where(html.PadHidesCursor) *).pad-focused {
-   background-color: color-mix(in Oklab, var(--InventoryItemColor) 90%, #fff)
- }
- 
- @media(hover:none) {
-   .InvenItem:not(.HoverDisabled, :where(html.PadHidesCursor) *):active {
-     background-color: color-mix(in Oklab, var(--InventoryItemColor) 90%, #fff)
+   .MapVoteStrip.Touch .MapVoteCard .MapVoteCardBar {
+     align-self: center;
+     grid-area: 3/1;
+     margin: 0 0 .2em .4em
```

#### 177. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L1237-L1239` → after: `L1114-L1115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1114-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1114-L1115) · [Before (L1237-L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L1237-L1239)

```diff
- @media(hover:hover) {
-   .InvenItem.Highlighted:not(.HoverDisabled, :where(html.PadHidesCursor) *):hover {
-     background-color: color-mix(in Oklab, var(--InventoryItemColor) 60%, #fff)
+   .MapVoteStrip.Touch .MapVoteCard .MapVoteCardFooter {
+     display: none
```

#### 178. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L1247-L1249` → after: `L1118-L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1118-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1118-L1120) · [Before (L1247-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L1247-L1249)

```diff
- @media(hover:none) {
-   .InvenItem.Highlighted:not(.HoverDisabled, :where(html.PadHidesCursor) *):active {
-     background-color: color-mix(in Oklab, var(--InventoryItemColor) 60%, #fff)
+   .MapVoteStrip.Touch .MapVoteCards {
+     flex: 1 1;
+     grid-template-rows: minmax(min-content, 1fr)
```

#### 179. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L1275-L1282` → after: `L1123-L1125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1123-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1123-L1125) · [Before (L1275-L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L1275-L1282)

```diff
- .InvenItem .InvenItemNewDot:after {
-   background-color: #fff;
-   inset: .13rem
- }
- 
- @media(prefers-reduced-motion:reduce) {
-   .InvenItem .InvenItemNewDot {
-     animation: none
+   .MapVoteStrip.Touch .MapVoteCard .MapVoteCardImage {
+     aspect-ratio: auto;
+     contain: size
```

#### 180. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L1286-L1338` → after: `L1129-L1130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1129-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1129-L1130) · [Before (L1286-L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L1286-L1338)

```diff
- .InvenItem .ItemAmount {
-   font-size: min(max(9px, var(--inven-item-dim, 4rem)*.35), (var(--item-amount-room, var(--inven-item-dim, 4rem)) - min(5px, max(1px, var(--item-amount-room, var(--inven-item-dim, 4rem)) - 23px)) - 2px)/(.6*var(--item-amount-chars, 1)));
-   right: min(5px, max(1px, var(--item-amount-room, var(--inven-item-dim, 4rem)) - 23px))
- }
- 
- .InvenItem .HotbarItemNumber {
-   font-size: .95rem;
-   left: .2rem;
-   line-height: 1.2;
-   pointer-events: none;
-   position: absolute;
-   top: 0
- }
- 
- .InvenItem .InvenItemUnfilled {
-   -ms-interpolation-mode: nearest-neighbor;
- ... (37 more removed lines; see GitHub link above)
+ .MapVoteStrip .MapVoteCard {
+   cursor: pointer;
```

#### 181. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L1341-L1342` → after: `L1133-L1134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1133-L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1133-L1134) · [Before (L1341-L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L1341-L1342)

```diff
-   min-height: 0;
-   overflow-wrap: break-word;
+   min-width: 0;
+   overflow: hidden;
```

#### 182. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L1344-L12628` → after: `L1136-L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1136-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1136-L1137) · [Before (L1344-L12628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L1344-L12628)

```diff
-   word-break: break-word;
-   z-index: 5
- }
- 
- .Chat.UnderTouchInventory:not(.Chatting) .ChatMessages,
- .Chat.UnderTouchInventory:not(.Chatting) .ChatMessages * {
-   visibility: hidden
- }
- 
- .Chat .ChatIcons {
-   bottom: -.5rem;
-   display: flex;
-   pointer-events: none;
-   position: absolute;
-   transform: translateY(100%);
-   z-index: 1
- ... (11269 more removed lines; see GitHub link above)
+   text-align: left;
+   transition: background-color .12s, border-color .12s
```

#### 183. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L12632-L12634` → after: `L1141-L1143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1141-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1141-L1143) · [Before (L12632-L12634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L12632-L12634)

```diff
-   .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets .ReplayKeyframePopoverPreset:hover {
-     border-color: #ffce5b;
-     color: #f6f6f6
+   .MapVoteStrip .MapVoteCard:not(.Mine):hover {
+     --boxBackground: #394980;
+     --boxEdgeColour: #d2d2d2
```

#### 184. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L12643-L12646` → after: `L1146-L1149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1146-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1146-L1149) · [Before (L12643-L12646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L12643-L12646)

```diff
- @media(hover:none) {
-   .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets .ReplayKeyframePopoverPreset:active {
-     border-color: #ffce5b;
-     color: #f6f6f6
+   .MapVoteStrip .MapVoteCard:not(.Mine):hover .MapVoteCardImage .SchematicImageContainer,
+   .MapVoteStrip .MapVoteCard:not(.Mine):hover .MapVoteCardImage img {
+     filter: brightness(1.12);
+     transform: scale(1.06)
```

#### 185. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L12714-L12720` → after: `L1152-L1154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1152-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1152-L1154) · [Before (L12714-L12720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L12714-L12720)

```diff
- .CubicBezierEasingEditor .CubicBezierEasingEditorCanvas {
-   border: 1px solid #3c4b68;
-   cursor: crosshair;
-   display: block;
-   touch-action: none;
-   -webkit-user-select: none;
-   user-select: none
+   .MapVoteStrip .MapVoteCard:not(.Mine):hover .MapVoteCardImage .MapVoteCardVoteLabel {
+     opacity: 1
+   }
```

#### 186. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L12723-L12728` → after: `L1157-L1159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1157-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1157-L1159) · [Before (L12723-L12728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L12723-L12728)

```diff
- .CubicBezierEasingEditor .CubicBezierEasingEditorReadout {
-   color: #adadad;
-   font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
-   font-size: 11px;
-   text-align: center;
-   word-break: break-all
+ .MapVoteStrip .MapVoteCard:not(.Mine).pad-focused {
+   --boxBackground: #394980;
+   --boxEdgeColour: #d2d2d2
```

#### 187. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L12731-L12737` → after: `L1162-L1165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1162-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1162-L1165) · [Before (L12731-L12737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L12731-L12737)

```diff
- .ReplayTimelineMoments {
-   --replay-moment-size: 14px;
-   --replay-moment-spacing: var(--replay-moment-size);
-   --replay-moment-bottom: 1px;
-   inset: 0;
-   pointer-events: none;
-   position: absolute
+ .MapVoteStrip .MapVoteCard:not(.Mine).pad-focused .MapVoteCardImage .SchematicImageContainer,
+ .MapVoteStrip .MapVoteCard:not(.Mine).pad-focused .MapVoteCardImage img {
+   filter: brightness(1.12);
+   transform: scale(1.06)
```

#### 188. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L12740-L12757` → after: `L1168-L1169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1168-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1168-L1169) · [Before (L12740-L12757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L12740-L12757)

```diff
- .ReplayTimelineMoment {
-   align-items: center;
-   border: 1px solid #1d2540;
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
- ... (2 more removed lines; see GitHub link above)
+ .MapVoteStrip .MapVoteCard:not(.Mine).pad-focused .MapVoteCardImage .MapVoteCardVoteLabel {
+   opacity: 1
```

#### 189. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L12760-L12768` → after: `L1172-L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1172-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1172-L1175) · [Before (L12760-L12768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L12760-L12768)

```diff
- @media(pointer:coarse) {
-   .ReplayTimelineMoment:before {
-     bottom: calc(-1px - var(--replay-moment-bottom));
-     content: "";
-     height: var(--replay-detail-track-height);
-     left: 50%;
-     position: absolute;
-     transform: translateX(-50%);
-     width: 44px
+ @media(hover:none) {
+   .MapVoteStrip .MapVoteCard:not(.Mine):active {
+     --boxBackground: #394980;
+     --boxEdgeColour: #d2d2d2
```

#### 190. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L12772-L12775` → after: `L1178-L1182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1178-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1178-L1182) · [Before (L12772-L12775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L12772-L12775)

```diff
- .ReplayTimelineMoment[data-tone=good] {
-   background: #1dd06d;
-   color: #1d2540
- }
+   .MapVoteStrip .MapVoteCard:not(.Mine):active .MapVoteCardImage .SchematicImageContainer,
+   .MapVoteStrip .MapVoteCard:not(.Mine):active .MapVoteCardImage img {
+     filter: brightness(1.12);
+     transform: scale(1.06)
+   }
```

#### 191. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L12777-L12779` → after: `L1184-L1186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1184-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1184-L1186) · [Before (L12777-L12779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L12777-L12779)

```diff
- .ReplayTimelineMoment[data-tone=bad] {
-   background: #e94646;
-   color: #fff
+   .MapVoteStrip .MapVoteCard:not(.Mine):active .MapVoteCardImage .MapVoteCardVoteLabel {
+     opacity: 1
+   }
```

#### 192. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L12782-L12784` → after: `L1189-L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1189-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1189-L1191) · [Before (L12782-L12784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L12782-L12784)

```diff
- .ReplayTimelineMoment[data-tone=neutral] {
-   background: #d2d2d2;
-   color: #1d2540
+ .MapVoteStrip .MapVoteCard.Mine {
+   --boxEdgeColour: #ffb914;
+   cursor: default
```

#### 193. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L12787-L12791` → after: `L1194-L1195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1194-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1194-L1195) · [Before (L12787-L12791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L12787-L12791)

```diff
- @media(hover:hover) {
-   .ReplayTimelineMoment:hover {
-     outline: 2px solid #f6f6f6;
-     z-index: 6
-   }
+ .MapVoteStrip .MapVoteCard.Mine .MapVoteCardBar i {
+   background: #ffb914
```

#### 194. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L12794-L12796` → after: `L1198-L1202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1198-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1198-L1202) · [Before (L12794-L12796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L12794-L12796)

```diff
- .ReplayTimelineMoment:focus-visible {
-   outline: 2px solid #f6f6f6;
-   z-index: 6
+ .MapVoteStrip .MapVoteCard .MapVoteCardImage {
+   aspect-ratio: 2/1;
+   background: #171d33;
+   overflow: hidden;
+   position: relative
```

#### 195. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L12799-L12800` → after: `L1205-L1208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1205-L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1205-L1208) · [Before (L12799-L12800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L12799-L12800)

```diff
- .ReplayMomentTooltip {
-   text-align: left
+ .MapVoteStrip .MapVoteCard .MapVoteCardImage .SchematicImageContainer {
+   inset: 0;
+   position: absolute;
+   z-index: auto
```

#### 196. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L12803-L12806` → after: `L1211-L1215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1211-L1215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1211-L1215) · [Before (L12803-L12806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L12803-L12806)

```diff
- .ReplayMomentTooltip .ReplayMomentTooltipTime {
-   font-feature-settings: "tnum";
-   color: #adadad;
-   font-variant-numeric: tabular-nums
+ .MapVoteStrip .MapVoteCard .MapVoteCardImage img {
+   display: block;
+   height: 100%;
+   object-fit: cover;
+   width: 100%
```

#### 197. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L12809-L12810` → after: `L1218-L1220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1218-L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1218-L1220) · [Before (L12809-L12810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L12809-L12810)

```diff
- .SegmentedToggle.ReplayMomentScope {
-   margin-right: auto
+ .MapVoteStrip .MapVoteCard .MapVoteCardImage .SchematicImageContainer,
+ .MapVoteStrip .MapVoteCard .MapVoteCardImage img {
+   transition: transform .2s, filter .2s
```

#### 198. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L12813-L12815` → after: `L1223-L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1223-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1223-L1230) · [Before (L12813-L12815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L12813-L12815)

```diff
- .SegmentedToggle.ReplayMomentScope .ReplayMomentScopeName {
-   display: inline-block;
-   max-width: 10rem;
+ .MapVoteStrip .MapVoteCard .MapVoteCardImage .MapVoteCardVoteLabel {
+   background: #ffb914;
+   color: #171d33;
+   font-weight: 900;
+   left: 50%;
+   letter-spacing: .05em;
+   max-width: calc(100% - .8em);
+   opacity: 0;
```

#### 199. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L12818` → after: `L1236-L1239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1236-L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1236-L1239) · [Before (L12818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L12818)

```diff
-   vertical-align: bottom;
+   text-transform: uppercase;
+   top: 50%;
+   transform: translate(-50%, -50%);
+   transition: opacity .12s;
```

#### 200. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L12822-L12827` → after: `L1243-L1249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1243-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1243-L1249) · [Before (L12822-L12827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L12822-L12827)

```diff
- @media not all and (pointer:coarse) {
-   .SegmentedToggle.ReplayMomentScope .SegmentedToggleOption {
-     font-size: .75rem;
-     min-width: 0;
-     padding: .125rem .5rem
-   }
+ .MapVoteStrip .MapVoteCard .MapVoteCardImage .MapVoteCardMutation,
+ .MapVoteStrip .MapVoteCard .MapVoteCardImage .MapVoteCardNew {
+   font-size: .75em;
+   font-weight: 900;
+   left: .4em;
+   padding: .05em .4em;
+   position: absolute
```

#### 201. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L12830-L12844` → after: `L1252-L1254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1252-L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1252-L1254) · [Before (L12830-L12844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L12830-L12844)

```diff
- @media(max-height:720px), (max-width:1100px) {
-   .ReplayTimelineMoments {
-     --replay-moment-size: 12px;
-     --replay-moment-bottom: 0px
-   }
- 
-   .ReplayTimelineMoment {
-     font-size: 7px
-   }
- 
-   @media not all and (pointer:coarse) {
-     .SegmentedToggle.ReplayMomentScope .SegmentedToggleOption {
-       font-size: .65rem
-     }
-   }
+ .MapVoteStrip .MapVoteCard .MapVoteCardImage .MapVoteCardNew {
+   background: linear-gradient(125deg, #14924c, #1dd06d);
+   top: .4em
```

#### 202. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L12847-L12850` → after: `L1257-L1262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1257-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1257-L1262) · [Before (L12847-L12850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L12847-L12850)

```diff
- @media(pointer:coarse) {
-   .ReplayTimelineMoments {
-     --replay-moment-spacing: 44px
-   }
+ .MapVoteStrip .MapVoteCard .MapVoteCardImage .MapVoteCardMutation {
+   background: #ffb914;
+   bottom: .4em;
+   color: #171d33;
+   letter-spacing: .05em;
+   text-transform: uppercase
```

#### 203. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L12853-L12854` → after: `L1265-L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1265-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1265-L1274) · [Before (L12853-L12854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L12853-L12854)

```diff
- .ReplayFreecamTouchControls {
-   z-index: 1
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

#### 204. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L12857-L12861` → after: `L1277-L1281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1277-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1277-L1281) · [Before (L12857-L12861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L12857-L12861)

```diff
- .ReplayFreecamTouchControls,
- .ReplayFreecamTouchControls .ReplayFreecamJoystickWrap {
-   inset: 0;
-   pointer-events: none;
-   position: absolute
+ .MapVoteStrip .MapVoteCard .MapVoteCardInfo {
+   align-items: center;
+   display: flex;
+   gap: .4em;
+   padding: .35em .5em .25em
```

#### 205. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L12864-L12865` → after: `L1284-L1289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1284-L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1284-L1289) · [Before (L12864-L12865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L12864-L12865)

```diff
- .ReplayFreecamTouchControls .ReplayFreecamJoystickWrap .JoystickZone {
-   pointer-events: auto
+ .MapVoteStrip .MapVoteCard .MapVoteCardInfo .MapVoteCardName {
+   font-weight: 800;
+   min-width: 0;
+   overflow: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 206. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L12868-L12869` → after: `L1292-L1300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1292-L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1292-L1300) · [Before (L12868-L12869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L12868-L12869)

```diff
- .ReplayFreecamTouchControls .ReplayFreecamVerticalButtons {
-   --touch-unit: 1rem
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

#### 207. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L12872-L12875` → after: `L1303-L1307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1303-L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1303-L1307) · [Before (L12872-L12875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L12872-L12875)

```diff
- @supports(width:1cqw) {
-   .ReplayFreecamTouchControls .ReplayFreecamVerticalButtons {
-     --touch-unit: clamp(1rem, 6cqw, 1.5rem)
-   }
+ .MapVoteStrip .MapVoteCard .MapVoteCardBar {
+   background: #171d33;
+   height: .3em;
+   margin: 0 .5em;
+   position: relative
```

#### 208. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L12878-L12883` → after: `L1310-L1313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1310-L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1310-L1313) · [Before (L12878-L12883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L12878-L12883)

```diff
- .ReplayFreecamTouchControls .ReplayFreecamVerticalButtons {
-   bottom: 50vh;
-   display: flex;
-   flex-direction: column;
-   gap: calc(var(--touch-unit)*.75);
-   pointer-events: none;
+ .MapVoteStrip .MapVoteCard .MapVoteCardBar i {
+   background: #5899f1;
+   bottom: 0;
+   left: 0;
```

#### 209. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L12885-L12886` → after: `L1315-L1316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1315-L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1315-L1316) · [Before (L12885-L12886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L12885-L12886)

```diff
-   right: calc(var(--touch-unit)*1.25);
-   transform: translateY(50%)
+   top: 0;
+   transition: width .3s
```

#### 210. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L12889` → after: `L1319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1319) · [Before (L12889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L12889)

```diff
- .ReplayFreecamTouchControls .ReplayFreecamVerticalButton {
+ .MapVoteStrip .MapVoteCard .MapVoteCardFooter {
```

#### 211. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L12894-L12903` → after: `L1322-L1324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1322-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1322-L1324) · [Before (L12894-L12903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L12894-L12903)

```diff
-   height: calc(var(--touch-unit)*3.5);
-   justify-content: center;
-   padding: 0;
-   pointer-events: auto;
-   position: relative;
-   text-shadow: -1px -1px 0 #000, -1px 0 0 #000, -1px 1px 0 #000, 0 -1px 0 #000, 0 0 0 #000, 0 1px 0 #000, 1px -1px 0 #000, 1px 0 0 #000, 1px 1px 0 #000;
-   touch-action: none;
-   -webkit-user-select: none;
-   user-select: none;
-   width: calc(var(--touch-unit)*3.5)
+   gap: .4em;
+   min-height: 1.6em;
+   padding: .25em .5em .35em
```

#### 212. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L12906-L12908` → after: `L1327-L1331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1327-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1327-L1331) · [Before (L12906-L12908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L12906-L12908)

```diff
- .ReplayFreecamTouchControls .ReplayFreecamVerticalButton .svg-inline--fa,
- .ReplayFreecamTouchControls .ReplayFreecamVerticalButton.svg-inline--fa {
-   paint-order: stroke fill
+ .MapVoteStrip .MapVoteCard .MapVoteCardFooter .MapVoteCardHeads {
+   display: flex;
+   font-size: .9em;
+   gap: .15em;
+   min-width: 0
```

#### 213. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L12911-L12916` → after: `L1334-L1357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1334-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1334-L1357) · [Before (L12911-L12916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L12911-L12916)

```diff
- .ReplayFreecamTouchControls .ReplayFreecamVerticalButton .svg-inline--fa path:only-of-type,
- .ReplayFreecamTouchControls .ReplayFreecamVerticalButton.svg-inline--fa path:only-of-type {
-   stroke: #000;
-   vector-effect: non-scaling-stroke;
-   stroke-width: 2px;
-   stroke-linejoin: round
+ .MapVoteStrip .MapVoteCard .MapVoteCardFooter .MapVoteCardHeads .ProfilePicture {
+   transform: translateY(-.25em)
+ }
+ 
+ .MapVoteStrip .MapVoteCard .MapVoteCardFooter .MapVoteCardChance {
+   font-feature-settings: "tnum";
+   color: #d2d2d2;
+   flex-shrink: 0;
+   font-size: .8em;
+   font-variant-numeric: tabular-nums;
+   margin-left: auto
+ }
+ 
+ .MapVoteChip {
+   align-items: center;
+   color: #fff;
+ ... (8 more added lines; see GitHub link above)
```

#### 214. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L12920` → after: `L1361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1361) · [Before (L12920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L12920)

```diff
-   .ReplayFreecamTouchControls .ReplayFreecamVerticalButton:before {
+   .MapVoteChip:before {
```

#### 215. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L12927-L12928` → after: `L1368-L1374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1368-L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1368-L1374) · [Before (L12927-L12928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L12927-L12928)

```diff
- .ReplayFreecamTouchControls .ReplayFreecamVerticalButton:active {
-   background-color: rgba(29, 37, 64, .85)
+ .MapVoteChip .MapVoteChipLabel {
+   color: #d2d2d2;
+   font-weight: 700
+ }
+ 
+ .MapVoteChip .MapVoteChipVote {
+   font-weight: 800
```

#### 216. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L12931-L12932` → after: `L1377-L1384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1377-L1384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1377-L1384) · [Before (L12931-L12932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L12931-L12932)

```diff
- .TouchKeysRound .ReplayFreecamTouchControls .ReplayFreecamVerticalButton {
-   border-radius: 50%
+ .MapVoteChip .MapVoteChipShop {
+   align-items: center;
+   border-left: 1px solid hsla(0, 0%, 96%, .1);
+   color: #d2d2d2;
+   display: flex;
+   font-size: .85em;
+   gap: .4rem;
+   padding-left: .6rem
```

#### 217. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L12935-L12938` → after: `L1387-L1390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1387-L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1387-L1390) · [Before (L12935-L12938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L12935-L12938)

```diff
- .ReplayFreecamTouchControls .ReplayFreecamVerticalIcon {
-   color: #fff;
-   font-size: calc(var(--touch-unit)*2);
-   pointer-events: none
+ @media(hover:hover) {
+   .MapVoteChip:hover {
+     --boxBackground: #394980
+   }
```

#### 218. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L12941-L12946` → after: `L1393-L1394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1393-L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1393-L1394) · [Before (L12941-L12946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L12941-L12946)

```diff
- .SpectatorViewCatcher {
-   inset: 0;
-   pointer-events: auto;
-   position: absolute;
-   touch-action: none;
-   z-index: 0
+ .MapVoteChip.pad-focused {
+   --boxBackground: #394980
```

#### 219. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L12949-L12956` → after: `L1397-L1400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1397-L1400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1397-L1400) · [Before (L12949-L12956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L12949-L12956)

```diff
- .SpectatorBannerLayer {
-   align-items: center;
-   display: flex;
-   flex-direction: column;
-   inset: 0;
-   pointer-events: none;
-   position: absolute;
-   z-index: 6
+ @media(hover:none) {
+   .MapVoteChip:active {
+     --boxBackground: #394980
+   }
```

#### 220. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L12959-L12962` → after: `L1403-L1407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1403-L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1403-L1407) · [Before (L12959-L12962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L12959-L12962)

```diff
- .SpectatorRibbon {
-   background: linear-gradient(90deg, transparent, rgba(23, 29, 51, .6) 15%, rgba(23, 29, 51, .6) 85%, transparent);
-   margin-top: calc(var(--InGameHeaderRowsHeight, 2.5rem) + .25rem);
-   padding: .4rem 2.5rem
+ .ClientGameOverHotbar {
+   height: 0;
+   pointer-events: none;
+   position: relative;
+   width: 0
```

#### 221. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L12965` → after: `L1410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1410) · [Before (L12965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L12965)

```diff
- .SpectatorRibbon .SpectatorRibbonTitle {
+ .ClientGameCentreSlot {
```

#### 222. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L12969` → after: `L1413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1413) · [Before (L12969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L12969)

```diff
-   font-size: 1.9rem;
+   flex-direction: column;
```

#### 223. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L12971-L12972` → after: `L1415-L1416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1415-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1415-L1416) · [Before (L12971-L12972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L12971-L12972)

```diff
-   letter-spacing: .08em;
-   text-transform: uppercase
+   pointer-events: none;
+   transform: translateX(-50%)
```

#### 224. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L12975-L12983` → after: `L1419-L1422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1419-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1419-L1422) · [Before (L12975-L12983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L12975-L12983)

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
+ .ClientGameCentreSlot.OverHotbar {
+   bottom: 1rem;
+   left: 0;
+   position: absolute
```

#### 225. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L12986-L12993` → after: `L1425-L1429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1425-L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1425-L1429) · [Before (L12986-L12993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L12986-L12993)

```diff
- .SpectatorControlsBar {
-   align-items: center;
-   display: flex;
-   flex-direction: row;
-   flex-wrap: wrap;
-   gap: max(12px, .75rem);
-   justify-content: center;
-   pointer-events: auto
+ .ClientGameCentreSlot.AboveCrosshair,
+ .ClientGameCentreSlot.BelowCrosshair {
+   left: 50%;
+   position: fixed;
+   z-index: 2
```

#### 226. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L12996-L12997` → after: `L1432-L1433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1432-L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1432-L1433) · [Before (L12996-L12997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L12996-L12997)

```diff
- .SpectatorControlsBar .SpectatorButton {
-   font-size: max(13px, .95rem)
+ .ClientGameCentreSlot.Hidden {
+   visibility: hidden
```

#### 227. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L13000-L13005` → after: `L1436-L1437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1436-L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1436-L1437) · [Before (L13000-L13005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L13000-L13005)

```diff
- @media(pointer:coarse) {
-   .SpectatorControlsBar .SpectatorButton:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) max(max(12px, .75rem)/-2, min(0px, (100% - 44px)/2)) min(0px, (100% - 44px)/2);
-     position: absolute
-   }
+ .ClientGameCentreSlot.AboveCrosshair {
+   bottom: calc(50% + max(1.5rem, 28px))
```

#### 228. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L13008-L13009` → after: `L1440-L1441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1440-L1441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1440-L1441) · [Before (L13008-L13009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L13008-L13009)

```diff
- .SpectatorControlsBar .SpectatorButton .ButtonBody {
-   overflow: hidden
+ .ClientGameCentreSlot.BelowCrosshair {
+   top: calc(50% + max(2rem, 28px))
```

#### 229. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L13012-L13018` → after: `L1444-L1449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1444-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1444-L1449) · [Before (L13012-L13018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L13012-L13018)

```diff
- .SpectatorControlsBar .SpectatorButtonInner {
-   align-items: center;
-   display: flex;
-   gap: .4rem;
-   justify-content: center;
-   min-height: max(34px, 2.2rem);
-   white-space: nowrap
+ .MatchCountdownRing {
+   display: grid;
+   height: 4.4rem;
+   place-items: center;
+   position: relative;
+   width: 4.4rem
```

#### 230. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L13021-L13023` → after: `L1452-L1455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1452-L1455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1452-L1455) · [Before (L13021-L13023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L13021-L13023)

```diff
- .SpectatorControlsBar .SpectatorButtonKey {
-   font-size: .75rem;
-   margin-bottom: 0
+ .MatchCountdownRing>svg {
+   inset: 0;
+   position: absolute;
+   transform: rotate(-90deg)
```

#### 231. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L13026-L13027` → after: `L1458-L1460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1458-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1458-L1460) · [Before (L13026-L13027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L13026-L13027)

```diff
- .SpectatorControlsBar .SpectatorIconButton .ButtonBody {
-   padding: 0
+ .MatchCountdownRing circle {
+   fill: none;
+   stroke-width: 4
```

#### 232. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L13030-L13032` → after: `L1463-L1465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1463-L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1463-L1465) · [Before (L13030-L13032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L13030-L13032)

```diff
- .SpectatorControlsBar .SpectatorIconButton .SpectatorButtonInner {
-   min-height: max(30px, 1.9rem);
-   width: max(30px, 1.9rem)
+ .MatchCountdownRing .MatchCountdownRingTrack {
+   fill: #171d33;
+   stroke: hsla(0, 0%, 96%, .1)
```

#### 233. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L13035-L13036` → after: `L1468-L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1468-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1468-L1470) · [Before (L13035-L13036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L13035-L13036)

```diff
- .SpectatorControlsBar .SpectatorPlayAgain {
-   font-size: max(15px, 1.15rem)
+ .MatchCountdownRing .MatchCountdownRingFill {
+   stroke: #fff;
+   transition: stroke-dashoffset 1s linear
```

#### 234. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L13039-L13040` → after: `L1473-L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1473-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1473-L1475) · [Before (L13039-L13040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L13039-L13040)

```diff
- .SpectatorControlsBar .SpectatorPlayAgain .SpectatorButtonInner {
-   min-height: max(40px, 2.6rem)
+ .MatchCountdownRing b {
+   font-size: 1.8rem;
+   position: relative
```

#### 235. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L13142-L13156` → after: `L1577-L1579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1577-L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1577-L1579) · [Before (L13142-L13156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L13142-L13156)

```diff
- .LobbyLeaderboardContainer {
-   box-sizing: border-box;
-   flex: 1 0 1rem;
-   overflow: auto;
-   padding-top: 1.5rem;
-   width: 100%
- }
- 
- .LobbyLeaderboardContainer .LobbyLeaderboard::-webkit-scrollbar,
- .LobbyLeaderboardContainer::-webkit-scrollbar {
-   height: 1.5vmin;
-   max-height: 12px
- }
- 
- .LobbyLeaderboardContainer .LobbyLeaderboard {
+ .MatchDeathCard {
+   --team: #f39898;
+   --cardWidth: 36rem;
```

#### 236. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L13158-L13184` → after: `L1581-L1585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1581-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1581-L1585) · [Before (L13158-L13184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L13158-L13184)

```diff
-   font-size: 1.25rem;
-   width: 100%
- }
- 
- .LobbyManage .LobbyLeaderboardContainer .LobbyLeaderboard {
-   overflow-x: auto
- }
- 
- .LobbyLeaderboardContainer .LobbyLeaderboard table {
-   flex: none;
-   min-width: 100%;
-   width: max-content
- }
- 
- .LobbyLeaderboardContainer .LobbyLeaderboard table thead th {
-   font-size: 1.25rem;
- ... (11 more removed lines; see GitHub link above)
+   flex-direction: column;
+   font-size: 1rem;
+   gap: .6rem;
+   text-align: left;
+   width: min(var(--cardWidth), 90vw)
```

#### 237. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L13187-L13189` → after: `L1588-L1590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1588-L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1588-L1590) · [Before (L13187-L13189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L13187-L13189)

```diff
- @media(hover:hover) {
-   .LobbyLeaderboardContainer .LobbyLeaderboard table tbody tr:hover {
-     background-color: #b3820e
+ @media(min-width:926px) {
+   .MatchDeathCard {
+     width: clamp(22rem, 100vw - 2*(300px + 2rem) - 2rem - 8px, var(--cardWidth))
```

#### 238. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L13193-L13194` → after: `L1594-L1600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1594-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1594-L1600) · [Before (L13193-L13194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L13193-L13194)

```diff
- .LobbyLeaderboardContainer .LobbyLeaderboard table tbody tr.pad-focused {
-   background-color: #b3820e
+ .MatchDeathCard .MatchDeathKiller {
+   grid-gap: .9em;
+   align-items: center;
+   display: grid;
+   gap: .9em;
+   grid-template-columns: auto minmax(0, 1fr) auto;
+   padding: .7em .9em
```

#### 239. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L13197-L13200` → after: `L1603-L1605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1603-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1603-L1605) · [Before (L13197-L13200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L13197-L13200)

```diff
- @media(hover:none) {
-   .LobbyLeaderboardContainer .LobbyLeaderboard table tbody tr:active {
-     background-color: #b3820e
-   }
+ .MatchDeathCard .MatchDeathKiller .MatchCountdownRing {
+   height: 4.4em;
+   width: 4.4em
```

#### 240. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L13203-L13204` → after: `L1608-L1609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1608-L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1608-L1609) · [Before (L13203-L13204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L13203-L13204)

```diff
- .LobbyLeaderboardContainer .LobbyLeaderboard table tbody tr:nth-of-type(2n) td .LobbyLeaderboardValueBg {
-   background-color: rgba(57, 73, 128, .54)
+ .MatchDeathCard .MatchDeathKiller .MatchCountdownRing b {
+   font-size: 1.8em
```

#### 241. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L13207-L13208` → after: `L1612-L1617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1612-L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1612-L1617) · [Before (L13207-L13208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L13207-L13208)

```diff
- .LobbyLeaderboardContainer .LobbyLeaderboard table tbody tr:nth-of-type(2n) td:nth-of-type(2n) .LobbyLeaderboardValueBg {
-   background-color: rgba(57, 73, 128, .48)
+ .MatchDeathCard .MatchDeathHead {
+   display: grid;
+   font-size: 2.4em;
+   height: 1.5em;
+   place-items: center;
+   width: 1.5em
```

#### 242. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L13211-L13214` → after: `L1620-L1625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1620-L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1620-L1625) · [Before (L13211-L13214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L13211-L13214)

```diff
- .LobbyLeaderboardContainer .LobbyLeaderboard table tbody tr td {
-   font-size: 1.4rem;
-   padding: .2em .6em;
-   position: relative
+ .MatchDeathCard .MatchDeathHead.MatchDeathSkull {
+   background: #171d33;
+   color: #f39898;
+   font-size: 1.8em;
+   height: 2em;
+   width: 2em
```

#### 243. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L13217-L13218` → after: `L1628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1628) · [Before (L13217-L13218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L13217-L13218)

```diff
- .LobbyLeaderboardContainer .LobbyLeaderboard table tbody tr td .PlayerPfpAndName {
-   align-items: center;
+ .MatchDeathCard .MatchDeathWho {
```

#### 244. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L13220-L13229` → after: `L1630-L1632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1630-L1632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1630-L1632) · [Before (L13220-L13229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L13220-L13229)

```diff
-   gap: .5em;
-   justify-content: center
- }
- 
- .LobbyLeaderboardContainer .LobbyLeaderboard table tbody tr td:nth-of-type(2n) .LobbyLeaderboardValueBg {
-   background-color: rgba(57, 73, 128, .64)
- }
- 
- .LobbyLeaderboardContainer .LobbyLeaderboard table tbody tr td.LobbyLeaderboardValueHighlighted .LobbyLeaderboardValueText {
-   color: #ffce5b
+   flex-direction: column;
+   gap: .15em;
+   min-width: 0
```

#### 245. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L13232-L13237` → after: `L1635-L1639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1635-L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1635-L1639) · [Before (L13232-L13237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L13232-L13237)

```diff
- .LobbyLeaderboardContainer .LobbyLeaderboard table tbody tr td .LobbyLeaderboardValueText {
-   margin: 0 auto;
-   max-width: 24em;
-   position: relative;
-   text-align: center;
-   z-index: 2
+ .MatchDeathCard .MatchDeathWho .MatchDeathEyebrow {
+   color: #f39898;
+   font-size: .8em;
+   letter-spacing: .1em;
+   text-transform: uppercase
```

#### 246. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L13240-L13247` → after: `L1642-L1647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1642-L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1642-L1647) · [Before (L13240-L13247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L13240-L13247)

```diff
- .LobbyLeaderboardContainer .LobbyLeaderboard table tbody tr td .LobbyLeaderboardValueBg {
-   background-color: rgba(57, 73, 128, .72);
-   height: 100%;
-   left: 0;
-   position: absolute;
-   top: 0;
-   width: 100%;
-   z-index: 1
+ .MatchDeathCard .MatchDeathWho .MatchDeathName {
+   color: var(--teamText, var(--team));
+   font-size: 1.7em;
+   overflow-x: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 247. `bundles/bloxd.io/chunks/css/139.css` (Changed code · before: `L13250-L13252` → after: `L1650-L1655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72cR1650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-49e8cc6a5fb85742fe8bd7ad25d0b46bfe44bcfa9c9b01448529c5df87e9f72c) · [After (L1650-L1655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/139.css#L1650-L1655) · [Before (L13250-L13252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/139.css#L13250-L13252)

```diff
- .Table {
-   border-collapse: collapse;
-   width: 100%
+ .MatchDeathCard .MatchDeathWho .MatchDeathDetail {
+   align-items: center;
+   color: #d2d2d2;
+   display: flex;
+   font-size: .95em;
+   gap: .4em
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/140.css` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/css/140.css` (109 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9)

#### 1. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L1` → after: `L1-L9696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L1-L9696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L1-L9696) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L1)

```diff
- .BloxdForm .SectionTitle {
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
+ ... (9680 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L4-L5` → after: `L9699-L10163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R9699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L9699-L10163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L9699-L10163) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L4-L5)

```diff
-   padding-bottom: .5rem;
-   text-align: left
+   font-variant-numeric: tabular-nums;
+   font-weight: 700;
+   min-width: 2.5rem;
+   text-align: center
+ }
+ 
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerTickLabel {
+   font-feature-settings: "tnum";
+   color: #adadad;
+   font-size: .75rem;
+   font-variant-numeric: tabular-nums;
+   font-weight: 700
+ }
+ 
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerEmptyState {
+   color: #adadad;
+ ... (449 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L8-L9` → after: `L10166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10166) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L8-L9)

```diff
- .BloxdForm .SectionBody {
-   --boxEdgeColour: #2e3a66;
+ .ReplayViewerActionButton .ButtonBody {
```

#### 4. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L13` → after: `L10169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10169) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L13)

```diff
-   flex-wrap: wrap;
+   flex-direction: row;
```

#### 5. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L15-L16` → after: `L10171-L10175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10171-L10175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10171-L10175) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L15-L16)

```diff
-   padding: .5rem;
-   position: relative
+   justify-content: space-between;
+   overflow: visible;
+   text-overflow: unset;
+   white-space: normal;
+   width: 100%
```

#### 6. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L19-L22` → after: `L10178-L10189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10178-L10189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10178-L10189) · [Before (L19-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L19-L22)

```diff
- .BloxdForm .SectionBody.SectionBodyHasWarning {
-   --boxEdgeColour: #ffb914;
-   border-bottom-left-radius: 0;
-   border-bottom-right-radius: 0
+ .ReplayViewerActionButton .KeyboardButtonRepresentation {
+   font-size: .65rem
+ }
+ 
+ .ReplayViewerActionButton span {
+   flex-grow: 1;
+   font-size: .85rem;
+   text-align: center
+ }
+ 
+ .ReplayViewerMediaButton {
+   padding: .5rem
```

#### 7. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L25` → after: `L10192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10192) · [Before (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L25)

```diff
- .BloxdForm .SectionBody .SectionBodyOverlay {
+ .ReplayViewerMediaButton .ButtonBody {
```

#### 8. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L33-L39` → after: `L10198-L10200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10198-L10200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10198-L10200) · [Before (L33-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L33-L39)

```diff
-   left: 0;
-   pointer-events: none;
-   position: absolute;
-   right: 0;
-   top: 0;
-   transition: background-color .2s;
-   z-index: 2
+   overflow: visible;
+   text-overflow: unset;
+   white-space: normal
```

#### 9. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L42-L45` → after: `L10203-L10204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10203-L10204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10203-L10204) · [Before (L42-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L42-L45)

```diff
- .BloxdForm .SectionBody .SectionBodyOverlay.SectionBodyOverlayLoading,
- .BloxdForm .SectionBody .SectionBodyOverlay.SectionBodyOverlaySuccess {
-   background-color: rgba(0, 0, 0, .75);
-   pointer-events: all
+ .ReplayViewerMediaButton .KeyboardButtonRepresentation {
+   font-size: .5rem
```

#### 10. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L48-L50` → after: `L10207-L10208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10207-L10208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10207-L10208) · [Before (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L48-L50)

```diff
- .BloxdForm .SectionBody .SectionBodyOverlay.SectionBodyOverlaySuccess .svg-inline--fa {
-   color: #ffb914;
-   font-size: 3rem
+ .ReplayViewerMediaButton svg {
+   font-size: 1.75rem
```

#### 11. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L53-L55` → after: `L10211-L10214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10211-L10214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10211-L10214) · [Before (L53-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L53-L55)

```diff
- .BloxdForm .SectionBody .SectionBodyOverlay.SectionBodyOverlayError {
-   background-color: rgba(0, 0, 0, .75);
-   pointer-events: all
+ .ReplayViewerMediaButton.Compact {
+   font-size: 1.5rem;
+   line-height: .75;
+   padding: .5rem .5rem .75rem
```

#### 12. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L58-L60` → after: `L10217-L10219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10217-L10219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10217-L10219) · [Before (L58-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L58-L60)

```diff
- .BloxdForm .SectionBody .SectionBodyOverlay.SectionBodyOverlayError .svg-inline--fa {
-   color: #f39898;
-   font-size: 3rem
+ .ReplayViewerMediaButton.Compact .ButtonBody {
+   gap: .75rem;
+   overflow-y: hidden
```

#### 13. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L63-L70` → after: `L10222-L10224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10222-L10224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10222-L10224) · [Before (L63-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L63-L70)

```diff
- .BloxdForm .SectionBodyWarning {
-   background-color: #ffb914;
-   border-bottom-left-radius: 0;
-   border-bottom-right-radius: 0;
-   color: #000;
-   font-size: 1rem;
-   padding: .5rem 0 .5rem .5rem;
-   text-shadow: none
+ .ReplayViewerMediaButton.Compact .KeyboardButtonRepresentation {
+   font-size: .75rem;
+   line-height: 1.2
```

#### 14. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L73-L77` → after: `L10227-L10228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10227-L10228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10227-L10228) · [Before (L73-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L73-L77)

```diff
- .LabeledInput {
-   align-items: stretch;
-   display: flex;
-   min-height: 3rem;
-   transition: filter .2s
+ .ReplayViewerCompactButton {
+   font-size: .8rem
```

#### 15. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L80-L82` → after: `L10231-L10239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10231-L10239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10231-L10239) · [Before (L80-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L80-L82)

```diff
- .LabeledInput.DisabledLabelInput {
-   filter: brightness(.6);
-   pointer-events: none
+ .ReplayViewerPopover {
+   --boxBackground: rgba(23, 29, 51, .97);
+   color: #f6f6f6;
+   padding: 12px;
+   pointer-events: auto;
+   position: fixed;
+   transform: translate(-50%, -100%);
+   visibility: hidden;
+   z-index: 15
```

#### 16. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L85-L86` → after: `L10242-L10243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10242-L10243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10242-L10243) · [Before (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L85-L86)

```diff
- .LabeledInput.DisabledLabelInput .rc-checkbox-disabled {
-   filter: none
+ .ReplayViewerPopover.Positioned {
+   visibility: visible
```

#### 17. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L89-L91` → after: `L10246-L10247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10246-L10247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10246-L10247) · [Before (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L89-L91)

```diff
- .LabeledInput .LabeledInputTooltip {
-   font-size: 1.2rem;
-   max-width: 25rem
+ .ReplayViewerPopover.Below {
+   transform: translate(-50%)
```

#### 18. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L94-L104` → after: `L10250-L10251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10250-L10251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10250-L10251) · [Before (L94-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L94-L104)

```diff
- .LabeledInput .Label {
-   align-items: center;
-   border-bottom-right-radius: 0;
-   border-right: none;
-   border-top-right-radius: 0;
-   color: #d2d2d2;
-   display: flex;
-   font-size: 1.2rem;
-   gap: .4rem;
-   justify-content: center;
-   padding: .2rem .5rem
+ .ReplayViewerPopover.ReplayKeyframePopover {
+   width: min(360px, 100vw - 24px)
```

#### 19. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L107-L109` → after: `L10254-L10259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10254-L10259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10254-L10259) · [Before (L107-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L107-L109)

```diff
- .LabeledInput .Label.ClickableLabel {
-   cursor: pointer;
-   position: relative
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverHeader {
+   align-items: baseline;
+   display: flex;
+   gap: 12px;
+   justify-content: space-between;
+   margin-bottom: 10px
```

#### 20. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L112-L117` → after: `L10262-L10265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10262-L10265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10262-L10265) · [Before (L112-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L112-L117)

```diff
- @media(pointer:coarse) {
-   .LabeledInput .Label.ClickableLabel:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
-     position: absolute
-   }
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverTitle {
+   color: #ffce5b;
+   font-size: 14px;
+   font-weight: 700
```

#### 21. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L120-L128` → after: `L10268-L10270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10268-L10270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10268-L10270) · [Before (L120-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L120-L128)

```diff
- .LabeledInput .TextInput,
- .LabeledInput input[type=number] {
-   background-color: #2e3a66;
-   border-bottom-left-radius: 0;
-   border-top-left-radius: 0;
-   box-shadow: none;
-   font-size: 1.2rem;
-   padding: .5rem;
-   text-align: left
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverTick {
+   color: #adadad;
+   font-size: 12px
```

#### 22. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L131-L132` → after: `L10273-L10277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10273-L10277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10273-L10277) · [Before (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L131-L132)

```diff
- .LabeledInput input[type=number] {
-   width: 7rem
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 {
+   display: flex;
+   flex-direction: column;
+   gap: 6px;
+   margin-bottom: 10px
```

#### 23. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L135-L145` → after: `L10280-L10285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10280-L10285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10280-L10285) · [Before (L135-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L135-L145)

```diff
- .LabeledInput .BloxdDropdownControl {
-   align-items: center;
-   background-color: #2e3a66;
-   border-bottom-left-radius: 0;
-   border-top-left-radius: 0;
-   box-shadow: none;
-   display: flex;
-   font-size: 1.2rem;
-   height: 100%;
-   padding: 0 2rem 0 .5rem;
-   text-align: left
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 .ReplayKeyframePopoverVec3Label {
+   color: #adadad;
+   font-size: 11px;
+   font-weight: 700;
+   letter-spacing: .05em;
+   text-transform: uppercase
```

#### 24. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L148-L150` → after: `L10288-L10291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10288-L10291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10288-L10291) · [Before (L148-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L148-L150)

```diff
- .LabeledInput .Dropdown-option {
-   font-size: 1.2rem;
-   text-align: left
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 .ReplayKeyframePopoverVec3Inputs {
+   display: flex;
+   flex-direction: column;
+   gap: 6px
```

#### 25. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L153` → after: `L10294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10294) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L153)

```diff
- .LabeledInput .OtherInput {
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 .ReplayKeyframePopoverVec3Inputs .ReplayKeyframePopoverAxis {
```

#### 26. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L155-L157` → after: `L10296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10296) · [Before (L155-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L155-L157)

```diff
-   border-bottom-left-radius: 0;
-   border-top-left-radius: 0;
-   cursor: pointer;
+   color: #949494;
```

#### 27. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L159-L160` → after: `L10298-L10300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10298-L10300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10298-L10300) · [Before (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L159-L160)

```diff
-   justify-content: center;
-   padding: 0 1rem
+   flex-direction: row;
+   font-size: 11px;
+   gap: 8px
```

#### 28. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L163-L166` → after: `L10303-L10306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10303-L10306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10303-L10306) · [Before (L163-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L163-L166)

```diff
- .SwitchContainer {
-   align-items: center;
-   cursor: pointer;
-   display: inline-flex
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 .ReplayKeyframePopoverVec3Inputs .ReplayKeyframePopoverAxis>span {
+   color: #adadad;
+   flex: 0 0 14px;
+   font-weight: 700
```

#### 29. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L169-L171` → after: `L10309-L10317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10309-L10317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10309-L10317) · [Before (L169-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L169-L171)

```diff
- .SwitchContainer.SwitchContainerDisabled {
-   cursor: default;
-   pointer-events: none
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 .ReplayKeyframePopoverVec3Inputs .ReplayKeyframePopoverAxis input {
+   background: rgba(40, 51, 90, .85);
+   border: 1px solid #3c4b68;
+   color: #f6f6f6;
+   flex: 1 1;
+   font-size: 13px;
+   height: 30px;
+   min-width: 0;
+   padding: 0 8px
```

#### 30. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L174` → after: `L10320-L10325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10320-L10325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10320-L10325) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L174)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup {
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 .ReplayKeyframePopoverVec3Inputs .ReplayKeyframePopoverAxis input:focus {
+   border-color: #ffce5b;
+   outline: none
+ }
+ 
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing {
```

#### 31. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L177-L180` → after: `L10328-L10329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10328-L10329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10328-L10329) · [Before (L177-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L177-L180)

```diff
-   max-height: 90vh;
-   max-height: 90dvh;
-   overflow: hidden;
-   position: relative
+   gap: 8px;
+   margin-bottom: 10px
```

#### 32. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L183-L188` → after: `L10332-L10337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10332-L10337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10332-L10337) · [Before (L183-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L183-L188)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup {
-     box-sizing: border-box;
-     max-width: none;
-     width: calc(100vw - 2rem)
-   }
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingLabel {
+   color: #adadad;
+   font-size: 11px;
+   font-weight: 700;
+   letter-spacing: .05em;
+   text-transform: uppercase
```

#### 33. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L191` → after: `L10340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10340) · [Before (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L191)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby {
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets {
```

#### 34. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L193-L196` → after: `L10342-L10343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10342-L10343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10342-L10343) · [Before (L193-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L193-L196)

```diff
-   flex-direction: column;
-   max-width: 75vw;
-   min-height: 0;
-   width: 80rem
+   flex-wrap: wrap;
+   gap: 4px
```

#### 35. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L199-L202` → after: `L10346-L10359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10346-L10359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10346-L10359) · [Before (L199-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L199-L202)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby {
-     max-width: none;
-     width: 100%
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets .ReplayKeyframePopoverPreset {
+   background: rgba(40, 51, 90, .85);
+   border: 1px solid #3c4b68;
+   color: #d2d2d2;
+   cursor: pointer;
+   font-size: 11px;
+   height: 26px;
+   padding: 0 8px
+ }
+ 
+ @media(hover:hover) {
+   .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets .ReplayKeyframePopoverPreset:hover {
+     border-color: #ffce5b;
+     color: #f6f6f6
```

#### 36. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L206-L207` → after: `L10363-L10365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10363-L10365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10363-L10365) · [Before (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L206-L207)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby.CreateCustomLobbySuccess .CreateCustomLobbyBody {
-   overflow: hidden
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets .ReplayKeyframePopoverPreset.pad-focused {
+   border-color: #ffce5b;
+   color: #f6f6f6
```

#### 37. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L210-L213` → after: `L10368-L10381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10368-L10381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10368-L10381) · [Before (L210-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L210-L213)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbySuccessOverlay {
-   align-items: center;
-   background-color: #1d2540;
-   box-sizing: border-box;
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
+ }
+ 
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverActions {
```

#### 38. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L215-L224` → after: `L10383-L10389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10383-L10389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10383-L10389) · [Before (L215-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L215-L224)

```diff
-   flex-direction: column;
-   gap: 4rem;
-   height: 100%;
-   justify-content: center;
-   left: 0;
-   padding: 2rem 0;
-   position: absolute;
-   top: 0;
-   width: 100%;
-   z-index: 10
+   flex-wrap: wrap;
+   gap: 6px;
+   justify-content: flex-end
+ }
+ 
+ .ReplayViewerPopover.ReplayTimelineSelectionPopover {
+   padding: 8px
```

#### 39. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L227` → after: `L10392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10392) · [Before (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L227)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbySuccessOverlay .CreateCustomLobbySuccessTitle {
+ .ReplayViewerPopover.ReplayTimelineSelectionPopover .ReplayTimelineSelectionPopoverActions {
```

#### 40. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L233-L238` → after: `L10395-L10414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10395-L10414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10395-L10414) · [Before (L233-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L233-L238)

```diff
-   font-size: 12rem;
-   height: 14rem;
-   justify-content: center;
-   position: relative;
-   text-align: left;
-   width: 14rem
+   flex-wrap: wrap;
+   gap: 6px
+ }
+ 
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
+ ... (4 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L241-L242` → after: `L10417-L10420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10417-L10420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10417-L10420) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L241-L242)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbySuccessOverlay .CreateCustomLobbySuccessTitle .Confetti {
-   font-size: 6rem
+ .ReplayViewerPopover.ReplayUiVisibilityPopover .ReplayUiVisibilityPopoverChecks {
+   display: flex;
+   flex-direction: column;
+   gap: 8px
```

#### 42. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L245-L246` → after: `L10423-L10429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10423-L10429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10423-L10429) · [Before (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L245-L246)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbySuccessOverlay .CreateCustomLobbySuccessTitle .Confetti .ConfettiParticle {
-   animation-delay: .2s
+ .ReplayViewerPopover.ReplayUiVisibilityPopover .ReplayUiVisibilityPopoverCheck {
+   align-items: center;
+   color: #f6f6f6;
+   cursor: pointer;
+   display: flex;
+   font-size: 13px;
+   gap: 8px
```

#### 43. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L249` → after: `L10432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10432) · [Before (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L249)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbySuccessOverlay .CreateCustomLobbySuccessButtons {
+ .CubicBezierEasingEditor {
```

#### 44. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L253-L254` → after: `L10435-L10436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10435-L10436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10435-L10436) · [Before (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L253-L254)

```diff
-   gap: 1rem;
-   justify-content: center
+   flex-direction: column;
+   gap: 8px
```

#### 45. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L257-L258` → after: `L10439-L10445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10439-L10445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10439-L10445) · [Before (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L257-L258)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbySuccessOverlay .CreateCustomLobbySuccessButtons .NewButton {
-   font-size: 3rem
+ .CubicBezierEasingEditor .CubicBezierEasingEditorCanvas {
+   border: 1px solid #3c4b68;
+   cursor: crosshair;
+   display: block;
+   touch-action: none;
+   -webkit-user-select: none;
+   user-select: none
```

#### 46. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L261-L262` → after: `L10448-L10453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10448-L10453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10448-L10453) · [Before (L261-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L261-L262)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .PopupHeader {
-   margin-bottom: 1.5rem
+ .CubicBezierEasingEditor .CubicBezierEasingEditorReadout {
+   color: #adadad;
+   font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
+   font-size: 11px;
+   text-align: center;
+   word-break: break-all
```

#### 47. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L265-L272` → after: `L10456-L10462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10456-L10462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10456-L10462) · [Before (L265-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L265-L272)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyBody {
-   flex: 0 1 auto;
-   min-height: 0;
-   overflow-x: hidden;
-   overflow-y: auto;
-   scroll-padding-block: 1.5rem 2rem;
-   scrollbar-color: #3c4b68 #1d2540;
-   scrollbar-width: thin
+ .ReplayTimelineMoments {
+   --replay-moment-size: 14px;
+   --replay-moment-spacing: var(--replay-moment-size);
+   --replay-moment-bottom: 1px;
+   inset: 0;
+   pointer-events: none;
+   position: absolute
```

#### 48. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L275-L277` → after: `L10465-L10482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10465-L10482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10465-L10482) · [Before (L275-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L275-L277)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyBody::-webkit-scrollbar {
-   height: 6px;
-   width: 6px
+ .ReplayTimelineMoment {
+   align-items: center;
+   border: 1px solid #1d2540;
+   bottom: var(--replay-moment-bottom);
+   cursor: pointer;
+   display: flex;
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
+ ... (2 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L280-L281` → after: `L10485-L10494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10485-L10494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10485-L10494) · [Before (L280-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L280-L281)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyBody::-webkit-scrollbar-track {
-   background-color: #1d2540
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

#### 50. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L284-L286` → after: `L10497-L10499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10497-L10499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10497-L10499) · [Before (L284-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L284-L286)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyBody::-webkit-scrollbar-thumb {
-   background-color: #3c4b68;
-   border-radius: 0
+ .ReplayTimelineMoment[data-tone=good] {
+   background: #1dd06d;
+   color: #1d2540
```

#### 51. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L289-L291` → after: `L10502-L10504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10502-L10504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10502-L10504) · [Before (L289-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L289-L291)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyBody.CreateCustomLobbyBodyMoreAbove {
-   mask-image: linear-gradient(180deg, transparent 0, #000 1.5rem, #000 100%, transparent);
-   -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 1.5rem, #000 100%, transparent)
+ .ReplayTimelineMoment[data-tone=bad] {
+   background: #e94646;
+   color: #fff
```

#### 52. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L294-L296` → after: `L10507-L10509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10507-L10509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10507-L10509) · [Before (L294-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L294-L296)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyBody.CreateCustomLobbyBodyMoreBelow {
-   mask-image: linear-gradient(180deg, transparent 0, #000 0, #000 calc(100% - 2rem), transparent);
-   -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 0, #000 calc(100% - 2rem), transparent)
+ .ReplayTimelineMoment[data-tone=neutral] {
+   background: #d2d2d2;
+   color: #1d2540
```

#### 53. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L299-L301` → after: `L10512-L10516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10512-L10516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10512-L10516) · [Before (L299-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L299-L301)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyBody.CreateCustomLobbyBodyMoreAbove.CreateCustomLobbyBodyMoreBelow {
-   mask-image: linear-gradient(180deg, transparent 0, #000 1.5rem, #000 calc(100% - 2rem), transparent);
-   -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 1.5rem, #000 calc(100% - 2rem), transparent)
+ @media(hover:hover) {
+   .ReplayTimelineMoment:hover {
+     outline: 2px solid #f6f6f6;
+     z-index: 6
+   }
```

#### 54. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L304-L308` → after: `L10519-L10521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10519-L10521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10519-L10521) · [Before (L304-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L304-L308)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyBody .CreateCustomLobbyFields {
-   align-items: stretch;
-   display: flex;
-   flex-direction: column;
-   gap: 2rem
+ .ReplayTimelineMoment:focus-visible {
+   outline: 2px solid #f6f6f6;
+   z-index: 6
```

#### 55. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L311-L312` → after: `L10524-L10525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10524-L10525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10524-L10525) · [Before (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L311-L312)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .NameInput {
-   max-width: 100%
+ .ReplayMomentTooltip {
+   text-align: left
```

#### 56. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L315-L316` → after: `L10528-L10531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10528-L10531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10528-L10531) · [Before (L315-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L315-L316)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .NameInput .TextInput {
-   min-width: 0
+ .ReplayMomentTooltip .ReplayMomentTooltipTime {
+   font-feature-settings: "tnum";
+   color: #adadad;
+   font-variant-numeric: tabular-nums
```

#### 57. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L319-L320` → after: `L10534-L10535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10534-L10535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10534-L10535) · [Before (L319-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L319-L320)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby:not(.AdvancedMode) .NameInput {
-   width: 100%
+ .SegmentedToggle.ReplayMomentScope {
+   margin-right: auto
```

#### 58. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L323-L324` → after: `L10538-L10544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10538-L10544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10538-L10544) · [Before (L323-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L323-L324)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby:not(.AdvancedMode) .NameInput .TextInput {
-   flex: 1 1 auto
+ .SegmentedToggle.ReplayMomentScope .ReplayMomentScopeName {
+   display: inline-block;
+   max-width: 10rem;
+   overflow: hidden;
+   text-overflow: ellipsis;
+   vertical-align: bottom;
+   white-space: nowrap
```

#### 59. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L327-L329` → after: `L10547-L10552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10547-L10552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10547-L10552) · [Before (L327-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L327-L329)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby:not(.AdvancedMode) .NameInput .Label,
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby:not(.AdvancedMode) .NameInput .TextInput {
-   font-size: 2rem
+ @media not all and (pointer:coarse) {
+   .SegmentedToggle.ReplayMomentScope .SegmentedToggleOption {
+     font-size: .75rem;
+     min-width: 0;
+     padding: .125rem .5rem
+   }
```

#### 60. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L332` → after: `L10555-L10559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10555-L10559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10555-L10559) · [Before (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L332)

```diff
- @media(orientation:portrait)and (max-width:600px) {
+ @media(max-height:720px), (max-width:1100px) {
+   .ReplayTimelineMoments {
+     --replay-moment-size: 12px;
+     --replay-moment-bottom: 0px
+   }
```

#### 61. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L334-L336` → after: `L10561-L10562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10561-L10562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10561-L10562) · [Before (L334-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L334-L336)

```diff
-   .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby:not(.AdvancedMode) .NameInput .Label,
-   .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby:not(.AdvancedMode) .NameInput .TextInput {
-     font-size: 1.6rem
+   .ReplayTimelineMoment {
+     font-size: 7px
```

#### 62. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L340-L349` → after: `L10565-L10569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10565-L10569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10565-L10569) · [Before (L340-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L340-L349)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyError {
-   align-items: center;
-   background-color: rgba(208, 44, 44, .1);
-   color: #f39898;
-   display: flex;
-   font-size: 1.25rem;
-   justify-content: center;
-   min-width: 0;
-   padding: 0 1rem;
-   text-align: left
+   @media not all and (pointer:coarse) {
+     .SegmentedToggle.ReplayMomentScope .SegmentedToggleOption {
+       font-size: .65rem
+     }
+   }
```

#### 63. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L352-L362` → after: `L10572-L10575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10572-L10575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10572-L10575) · [Before (L352-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L352-L362)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyFooter {
-   align-items: center;
-   border-top: 2px solid hsla(0, 0%, 96%, .1);
-   display: flex;
-   flex: none;
-   flex-wrap: wrap;
-   gap: .5rem 1rem;
-   margin-top: 1rem;
-   min-width: 0;
-   padding-top: 1rem;
-   text-align: left
+ @media(pointer:coarse) {
+   .ReplayTimelineMoments {
+     --replay-moment-spacing: 44px
+   }
```

#### 64. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L365-L366` → after: `L10578-L10579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10578-L10579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10578-L10579) · [Before (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L365-L366)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyFooter .CreateCustomLobbyAdvancedToggle .ClickableOtherInput {
-   position: relative
+ .ReplayFreecamTouchControls {
+   z-index: 1
```

#### 65. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L369-L374` → after: `L10582-L10586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10582-L10586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10582-L10586) · [Before (L369-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L369-L374)

```diff
- @media(pointer:coarse) {
-   .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyFooter .CreateCustomLobbyAdvancedToggle .ClickableOtherInput:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
-     position: absolute
-   }
+ .ReplayFreecamTouchControls,
+ .ReplayFreecamTouchControls .ReplayFreecamJoystickWrap {
+   inset: 0;
+   pointer-events: none;
+   position: absolute
```

#### 66. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L377-L378` → after: `L10589-L10590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10589-L10590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10589-L10590) · [Before (L377-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L377-L378)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyFooter .CreateCustomLobbyError {
-   flex-basis: 100%
+ .ReplayFreecamTouchControls .ReplayFreecamJoystickWrap .JoystickZone {
+   pointer-events: auto
```

#### 67. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L381-L385` → after: `L10593-L10594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10593-L10594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10593-L10594) · [Before (L381-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L381-L385)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyFooter .CreateCustomLobbyButton {
-   align-items: center;
-   display: inline-flex;
-   height: 3rem;
-   justify-content: center
+ .ReplayFreecamTouchControls .ReplayFreecamVerticalButtons {
+   --touch-unit: 1rem
```

#### 68. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L388-L392` → after: `L10597-L10599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10597-L10599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10597-L10599) · [Before (L388-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L388-L392)

```diff
- @media(pointer:coarse) {
-   .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyFooter .CreateCustomLobbyButton:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
-     position: absolute
+ @supports(width:1cqw) {
+   .ReplayFreecamTouchControls .ReplayFreecamVerticalButtons {
+     --touch-unit: clamp(1rem, 6cqw, 1.5rem)
```

#### 69. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L396-L398` → after: `L10603-L10611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10603-L10611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10603-L10611) · [Before (L396-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L396-L398)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyFooter .CreateCustomLobbyButton .ButtonBody {
-   overflow: hidden;
-   padding: 0 1rem
+ .ReplayFreecamTouchControls .ReplayFreecamVerticalButtons {
+   bottom: 50vh;
+   display: flex;
+   flex-direction: column;
+   gap: calc(var(--touch-unit)*.75);
+   pointer-events: none;
+   position: absolute;
+   right: calc(var(--touch-unit)*1.25);
+   transform: translateY(50%)
```

#### 70. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L401-L402` → after: `L10614-L10628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10614-L10628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10614-L10628) · [Before (L401-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L401-L402)

```diff
- .CustomLobbyDescription {
-   width: 100%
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

#### 71. `bundles/bloxd.io/chunks/css/140.css` (Changed code · before: `L405-L406` → after: `L10631-L10633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9R10631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3c3673697293fbd72fc8112b5c43f03b818a94131865a0f245ce2177d6a6ebb9) · [After (L10631-L10633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/css/140.css#L10631-L10633) · [Before (L405-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/css/140.css#L405-L406)

```diff
- .CustomLobbyDescription .TextInput {
-   flex-grow: 1
+ .ReplayFreecamTouchControls .ReplayFreecamVerticalButton .svg-inline--fa,
+ .ReplayFreecamTouchControls .ReplayFreecamVerticalButton.svg-inline--fa {
+   paint-order: stroke fill
```
