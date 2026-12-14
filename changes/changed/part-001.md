# Changed — Bundle Modifications Report (Part 001 / 119)

- **Updated at**: `2026-12-14T23:24 JST`
- **Part**: `1 / 119` (**391** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [Part 002 →](part-002.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/105.css` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/css/105.css` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a864f0a55241a768e467bc14996d7acfab7203d8202c37ca3cc664c8b7534cbf)

#### 1. `bundles/preprod.bloxd.io/chunks/css/105.css` (Changed code · before: `L32-L35` → after: `L32-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a864f0a55241a768e467bc14996d7acfab7203d8202c37ca3cc664c8b7534cbfR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a864f0a55241a768e467bc14996d7acfab7203d8202c37ca3cc664c8b7534cbf) · [After (L32-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/105.css#L32-L35) · [Before (L32-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/105.css#L32-L35)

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

#### 2. `bundles/preprod.bloxd.io/chunks/css/105.css` (Changed code · before: `L54` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a864f0a55241a768e467bc14996d7acfab7203d8202c37ca3cc664c8b7534cbfR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a864f0a55241a768e467bc14996d7acfab7203d8202c37ca3cc664c8b7534cbf) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/105.css#L54) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/105.css#L54)

```diff
-   box-shadow: inset 0 0 0 var(--boxRimWidth) var(--boxRimColour), 0 max(0px, -1*var(--boxOffset)) 0 calc(var(--boxEdgeWidth)*-1) var(--boxStripColour), 0 max(0px, -1*var(--boxOffset)) 0 0 var(--boxEdgeColour), var(--oldUiDropShadow, 0 0 transparent);
+   box-shadow: inset 0 0 0 var(--boxRimWidth) var(--boxRimColour), 0 max(0px, -1*var(--boxOffset)) 0 calc(var(--boxEdgeWidth)*-1) var(--boxStripColour), 0 max(0px, -1*var(--boxOffset)) 0 0 var(--boxEdgeColour);
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/105.css` (Changed code · before: `L76` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a864f0a55241a768e467bc14996d7acfab7203d8202c37ca3cc664c8b7534cbfR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a864f0a55241a768e467bc14996d7acfab7203d8202c37ca3cc664c8b7534cbf) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/105.css#L76) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/105.css#L76)

```diff
-   box-shadow: inset var(--oldUiFlat, .15rem) 0 0 0 hsla(0, 0%, 96%, .12), inset calc(var(--oldUiFlat, .15rem)*-1) 0 0 0 hsla(0, 0%, 96%, .12)
+   box-shadow: inset .15rem 0 0 0 hsla(0, 0%, 96%, .12), inset -.15rem 0 0 0 hsla(0, 0%, 96%, .12)
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/105.css` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a864f0a55241a768e467bc14996d7acfab7203d8202c37ca3cc664c8b7534cbfR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a864f0a55241a768e467bc14996d7acfab7203d8202c37ca3cc664c8b7534cbf) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/105.css#L80) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/105.css#L80)

```diff
-   box-shadow: inset var(--oldUiFlat, .15rem) 0 0 0 hsla(0, 0%, 96%, .12), inset calc(var(--oldUiFlat, .15rem)*-1) 0 0 0 hsla(0, 0%, 96%, .12), inset 0 var(--oldUiFlat, .15rem) 0 0 hsla(0, 0%, 96%, .12)
+   box-shadow: inset .15rem 0 0 0 hsla(0, 0%, 96%, .12), inset -.15rem 0 0 0 hsla(0, 0%, 96%, .12), inset 0 .15rem 0 0 hsla(0, 0%, 96%, .12)
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/105.css` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a864f0a55241a768e467bc14996d7acfab7203d8202c37ca3cc664c8b7534cbfR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a864f0a55241a768e467bc14996d7acfab7203d8202c37ca3cc664c8b7534cbf) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/105.css#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/105.css#L84)

```diff
-   box-shadow: inset var(--oldUiFlat, .15rem) 0 0 0 hsla(0, 0%, 96%, .12), inset calc(var(--oldUiFlat, .15rem)*-1) 0 0 0 hsla(0, 0%, 96%, .12), inset 0 calc(var(--oldUiFlat, .15rem)*-1) 0 0 hsla(0, 0%, 96%, .12)
+   box-shadow: inset .15rem 0 0 0 hsla(0, 0%, 96%, .12), inset -.15rem 0 0 0 hsla(0, 0%, 96%, .12), inset 0 -.15rem 0 0 hsla(0, 0%, 96%, .12)
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/105.css` (Changed code · before: `L88` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a864f0a55241a768e467bc14996d7acfab7203d8202c37ca3cc664c8b7534cbfR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a864f0a55241a768e467bc14996d7acfab7203d8202c37ca3cc664c8b7534cbf) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/105.css#L88) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/105.css#L88)

```diff
-   box-shadow: inset 0 0 0 var(--boxRimWidth) var(--boxRimColour), 0 max(0px, -1*var(--boxOffset)) 0 calc(var(--boxEdgeWidth)*-1) var(--boxStripColour), 0 max(0px, -1*var(--boxOffset)) 0 0 var(--boxEdgeColour), var(--oldUiDropShadow, 0 0 transparent)
+   box-shadow: inset 0 0 0 var(--boxRimWidth) var(--boxRimColour), 0 max(0px, -1*var(--boxOffset)) 0 calc(var(--boxEdgeWidth)*-1) var(--boxStripColour), 0 max(0px, -1*var(--boxOffset)) 0 0 var(--boxEdgeColour)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/109.css` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/css/109.css` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-15367369a0cc6adfb410517247d8290baeb2d69d853a5cd49b7cca695deb3453)

#### 1. `bundles/preprod.bloxd.io/chunks/css/109.css` (Changed code · before: `L86` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-15367369a0cc6adfb410517247d8290baeb2d69d853a5cd49b7cca695deb3453R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-15367369a0cc6adfb410517247d8290baeb2d69d853a5cd49b7cca695deb3453) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/109.css#L89) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/109.css#L86)

```diff
-   scroll-padding-top: calc(var(--docs-unit)*3.75 + var(--docs-unit)*1);
+   scroll-padding-top: calc(var(--docs-unit)*3.75 + var(--docs-unit)*1 + var(--docs-inset-top));
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/109.css` (Changed code · before: `L92` → after: `L95-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-15367369a0cc6adfb410517247d8290baeb2d69d853a5cd49b7cca695deb3453R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-15367369a0cc6adfb410517247d8290baeb2d69d853a5cd49b7cca695deb3453) · [After (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/109.css#L95-L97) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/109.css#L92)

```diff
-   height: 100%
+   --docs-inset-top: 0px;
+   height: 100%;
+   padding: 0
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/109.css` (Changed code · before: `L177-L178` → after: `L182-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-15367369a0cc6adfb410517247d8290baeb2d69d853a5cd49b7cca695deb3453R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-15367369a0cc6adfb410517247d8290baeb2d69d853a5cd49b7cca695deb3453) · [After (L182-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/109.css#L182-L183) · [Before (L177-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/109.css#L177-L178)

```diff
-   height: calc(var(--docs-unit)*3.75);
-   padding: 0 calc(var(--docs-unit)*1.25);
+   height: calc(var(--docs-unit)*3.75 + var(--docs-inset-top));
+   padding: var(--docs-inset-top) calc(var(--docs-unit)*1.25) 0;
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/109.css` (Changed code · before: `L342` → after: `L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-15367369a0cc6adfb410517247d8290baeb2d69d853a5cd49b7cca695deb3453R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-15367369a0cc6adfb410517247d8290baeb2d69d853a5cd49b7cca695deb3453) · [After (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/109.css#L347) · [Before (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/109.css#L342)

```diff
-   max-height: calc(100dvh - var(--docs-unit)*3.75);
+   max-height: calc(100dvh - var(--docs-unit)*3.75 - var(--docs-inset-top));
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/109.css` (Changed code · before: `L347` → after: `L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-15367369a0cc6adfb410517247d8290baeb2d69d853a5cd49b7cca695deb3453R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-15367369a0cc6adfb410517247d8290baeb2d69d853a5cd49b7cca695deb3453) · [After (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/109.css#L352) · [Before (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/109.css#L347)

```diff
-   top: calc(var(--docs-unit)*3.75)
+   top: calc(var(--docs-unit)*3.75 + var(--docs-inset-top))
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/109.css` (Changed code · before: `L686` → after: `L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-15367369a0cc6adfb410517247d8290baeb2d69d853a5cd49b7cca695deb3453R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-15367369a0cc6adfb410517247d8290baeb2d69d853a5cd49b7cca695deb3453) · [After (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/109.css#L691) · [Before (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/109.css#L686)

```diff
-     padding: 0 calc(var(--docs-unit)*.75)
+     padding: var(--docs-inset-top) calc(var(--docs-unit)*.75) 0
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/109.css` (Changed code · before: `L717` → after: `L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-15367369a0cc6adfb410517247d8290baeb2d69d853a5cd49b7cca695deb3453R722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-15367369a0cc6adfb410517247d8290baeb2d69d853a5cd49b7cca695deb3453) · [After (L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/109.css#L722) · [Before (L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/109.css#L717)

```diff
-     padding: calc(var(--docs-unit)*1.25) calc(var(--docs-unit)*.75);
+     padding: calc(var(--docs-unit)*1.25) calc(var(--docs-unit)*.75) calc(var(--docs-unit)*1.25 + var(--browserNotchBottom)) calc(var(--docs-unit)*.75 + var(--browserNotchLeft));
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/109.css` (Changed code · before: `L719` → after: `L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-15367369a0cc6adfb410517247d8290baeb2d69d853a5cd49b7cca695deb3453R724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-15367369a0cc6adfb410517247d8290baeb2d69d853a5cd49b7cca695deb3453) · [After (L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/109.css#L724) · [Before (L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/109.css#L719)

```diff
-     top: calc(var(--docs-unit)*3.75);
+     top: calc(var(--docs-unit)*3.75 + var(--docs-inset-top));
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/109.css` (Changed code · before: `L737` → after: `L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-15367369a0cc6adfb410517247d8290baeb2d69d853a5cd49b7cca695deb3453R742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-15367369a0cc6adfb410517247d8290baeb2d69d853a5cd49b7cca695deb3453) · [After (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/109.css#L742) · [Before (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/109.css#L737)

```diff
-     inset: calc(var(--docs-unit)*3.75) 0 0 0;
+     inset: calc(var(--docs-unit)*3.75 + var(--docs-inset-top)) 0 0 0;
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/109.css` (Changed code · before: `L1348` → after: `L1353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-15367369a0cc6adfb410517247d8290baeb2d69d853a5cd49b7cca695deb3453R1353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-15367369a0cc6adfb410517247d8290baeb2d69d853a5cd49b7cca695deb3453) · [After (L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/109.css#L1353) · [Before (L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/109.css#L1348)

```diff
-   top: calc(var(--docs-unit)*4.25);
+   top: calc(var(--docs-unit)*4.25 + var(--docs-inset-top, 0px));
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/109.css` (Changed code · before: `L1663` → after: `L1668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-15367369a0cc6adfb410517247d8290baeb2d69d853a5cd49b7cca695deb3453R1668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-15367369a0cc6adfb410517247d8290baeb2d69d853a5cd49b7cca695deb3453) · [After (L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/109.css#L1668) · [Before (L1663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/109.css#L1663)

```diff
-   top: calc(var(--docs-unit)*5)
+   top: calc(var(--docs-unit)*5 + var(--docs-inset-top, 0px))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/115.css` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/css/115.css` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058)

#### 1. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L461` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/115.css#L461) · [Before (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/115.css#L461)

```diff
-   border-color: var(--studioTopRankColour)
+   --boxEdgeColour: var(--studioTopRankColour)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/138.css` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/css/138.css` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2)

#### 1. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L400-L403` → after: `L400-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L400-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/138.css#L400-L403) · [Before (L400-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/138.css#L400-L403)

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

#### 2. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L422` → after: `L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/138.css#L422) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/138.css#L422)

```diff
-   box-shadow: inset 0 0 0 var(--boxRimWidth) var(--boxRimColour), 0 max(0px, -1*var(--boxOffset)) 0 calc(var(--boxEdgeWidth)*-1) var(--boxStripColour), 0 max(0px, -1*var(--boxOffset)) 0 0 var(--boxEdgeColour), var(--oldUiDropShadow, 0 0 transparent);
+   box-shadow: inset 0 0 0 var(--boxRimWidth) var(--boxRimColour), 0 max(0px, -1*var(--boxOffset)) 0 calc(var(--boxEdgeWidth)*-1) var(--boxStripColour), 0 max(0px, -1*var(--boxOffset)) 0 0 var(--boxEdgeColour);
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L444` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/138.css#L444) · [Before (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/138.css#L444)

```diff
-   box-shadow: inset var(--oldUiFlat, .15rem) 0 0 0 hsla(0, 0%, 96%, .12), inset calc(var(--oldUiFlat, .15rem)*-1) 0 0 0 hsla(0, 0%, 96%, .12)
+   box-shadow: inset .15rem 0 0 0 hsla(0, 0%, 96%, .12), inset -.15rem 0 0 0 hsla(0, 0%, 96%, .12)
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L448` → after: `L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/138.css#L448) · [Before (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/138.css#L448)

```diff
-   box-shadow: inset var(--oldUiFlat, .15rem) 0 0 0 hsla(0, 0%, 96%, .12), inset calc(var(--oldUiFlat, .15rem)*-1) 0 0 0 hsla(0, 0%, 96%, .12), inset 0 var(--oldUiFlat, .15rem) 0 0 hsla(0, 0%, 96%, .12)
+   box-shadow: inset .15rem 0 0 0 hsla(0, 0%, 96%, .12), inset -.15rem 0 0 0 hsla(0, 0%, 96%, .12), inset 0 .15rem 0 0 hsla(0, 0%, 96%, .12)
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L452` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/138.css#L452) · [Before (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/138.css#L452)

```diff
-   box-shadow: inset var(--oldUiFlat, .15rem) 0 0 0 hsla(0, 0%, 96%, .12), inset calc(var(--oldUiFlat, .15rem)*-1) 0 0 0 hsla(0, 0%, 96%, .12), inset 0 calc(var(--oldUiFlat, .15rem)*-1) 0 0 hsla(0, 0%, 96%, .12)
+   box-shadow: inset .15rem 0 0 0 hsla(0, 0%, 96%, .12), inset -.15rem 0 0 0 hsla(0, 0%, 96%, .12), inset 0 -.15rem 0 0 hsla(0, 0%, 96%, .12)
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L456` → after: `L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/138.css#L456) · [Before (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/138.css#L456)

```diff
-   box-shadow: inset 0 0 0 var(--boxRimWidth) var(--boxRimColour), 0 max(0px, -1*var(--boxOffset)) 0 calc(var(--boxEdgeWidth)*-1) var(--boxStripColour), 0 max(0px, -1*var(--boxOffset)) 0 0 var(--boxEdgeColour), var(--oldUiDropShadow, 0 0 transparent)
+   box-shadow: inset 0 0 0 var(--boxRimWidth) var(--boxRimColour), 0 max(0px, -1*var(--boxOffset)) 0 calc(var(--boxEdgeWidth)*-1) var(--boxStripColour), 0 max(0px, -1*var(--boxOffset)) 0 0 var(--boxEdgeColour)
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L4701` → after: `L4736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R4736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L4736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/138.css#L4736) · [Before (L4701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/138.css#L4701)

```diff
-   --bwTileW: max(64px, min(var(--bwTileCap), (100cqw - var(--bwLeft) - var(--bwRight) - var(--bwChromeW))/var(--bwCols)));
+   --bwTileW: max(var(--bwTileMinW), min(var(--bwTileCap), (100cqw - var(--bwLeft) - var(--bwRight) - var(--bwChromeW))/var(--bwCols)));
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L4704` → after: `L4739-L4740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R4739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L4739-L4740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/138.css#L4739-L4740) · [Before (L4704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/138.css#L4704)

```diff
-   --bwTileH: max(64px, min(var(--bwRowH), max(var(--bwTileW) * 1.1, 8em)));
+   --bwTileFullH: max(var(--bwTileW) * 1.1, 8em);
+   --bwTileH: max(64px, min(var(--bwRowH), var(--bwTileFullH)));
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L7097` → after: `L7199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/138.css#L7199) · [Before (L7097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/138.css#L7097)

```diff
-   box-shadow: 0 0 1rem rgba(255, 185, 20, .45), inset 0 0 0 var(--boxRimWidth) var(--boxRimColour), 0 max(0px, -1*var(--boxOffset)) 0 calc(var(--boxEdgeWidth)*-1) var(--boxStripColour), 0 max(0px, -1*var(--boxOffset)) 0 0 var(--boxEdgeColour), var(--oldUiDropShadow, 0 0 transpare … [truncated]
+   box-shadow: 0 0 1rem rgba(255, 185, 20, .45), inset 0 0 0 var(--boxRimWidth) var(--boxRimColour), 0 max(0px, -1*var(--boxOffset)) 0 calc(var(--boxEdgeWidth)*-1) var(--boxStripColour), 0 max(0px, -1*var(--boxOffset)) 0 0 var(--boxEdgeColour);
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L7486` → after: `L7588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/138.css#L7588) · [Before (L7486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/138.css#L7486)

```diff
-   background-position: left var(--oldUiFlat, .15rem) top 0, left var(--oldUiFlat, .15rem) bottom calc(.25em + var(--oldUiEdge, .2rem)), left 0 top var(--oldUiFlat, .15rem), right 0 top var(--oldUiFlat, .15rem);
+   background-position: left .15rem top 0, left .15rem bottom calc(.25em + .2rem), left 0 top .15rem, right 0 top .15rem;
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L7488-L7492` → after: `L7590-L7593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7590-L7593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/138.css#L7590-L7593) · [Before (L7488-L7492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/138.css#L7488-L7492)

```diff
-   background-size: calc(100% - var(--oldUiFlat, .15rem)) var(--oldUiFlat, .15rem), calc(100% - var(--oldUiFlat, .15rem)) var(--oldUiFlat, .15rem), var(--oldUiFlat, .15rem) calc(100% - .25em - var(--oldUiEdge, .2rem) - var(--oldUiFlat, .15rem)*2), 0 calc(100% - .25em - var(--oldUi … [truncated]
-   border-width: var(--oldUiEdge, .2rem);
-   border-bottom-width: 0;
-   box-shadow: inset 0 calc(var(--oldUiEdge, .2rem)*-1) 0 0 var(--inputSlabEdge, #101010), inset 0 calc(-.25em + var(--oldUiEdge, .2rem)*-1) 0 0 #1d2540;
-   padding-bottom: calc(.25em + var(--oldUiEdge, .2rem))
+   background-size: calc(100% - .15rem) .15rem, calc(100% - .15rem) .15rem, .15rem calc(100% - .25em - .5rem), 0 calc(100% - .25em - .5rem);
+   border-width: .2rem .2rem 0;
+   box-shadow: inset 0 -.2rem 0 0 var(--inputSlabEdge, #101010), inset 0 calc(-.25em + -.2rem) 0 0 #1d2540;
+   padding-bottom: calc(.25em + .2rem)
```

#### 12. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L7497` → after: `L7598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R7598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L7598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/138.css#L7598) · [Before (L7497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/138.css#L7497)

```diff
-   box-shadow: inset calc(var(--oldUiEdge, .2rem)*-1) 0 0 0 #ffb914, inset 0 calc(var(--oldUiEdge, .2rem)*-1) 0 0 #ffb914, inset 0 calc(-.25em + var(--oldUiEdge, .2rem)*-1) 0 0 #1d2540
+   box-shadow: inset -.2rem 0 0 0 #ffb914, inset 0 -.2rem 0 0 #ffb914, inset 0 calc(-.25em + -.2rem) 0 0 #1d2540
```

#### 13. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L8892-L8894` → after: `L9007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/138.css#L9007) · [Before (L8892-L8894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/138.css#L8892-L8894)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview {
-   --previewStageWidth: min(80vw, 22rem);
-   --previewStageHeight: min(50vh, 24rem);
+ .SeasonPassTrack .SeasonPassTrackRow .SeasonPassTrackUnlockAll {
```

#### 14. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L8897-L8907` → after: `L9010-L9011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9010-L9011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/138.css#L9010-L9011) · [Before (L8897-L8907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/138.css#L8897-L8907)

```diff
-   flex-direction: column;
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
+   flex: none;
+   padding-left: 1rem
```

#### 15. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L8910` → after: `L9014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/138.css#L9014) · [Before (L8910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/138.css#L8910)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewHeader>span {
+ .SeasonPassTrack .SeasonPassTrackRow .SeasonPassTrackUnlockAll .SeasonPassTrackUnlockAllLabel {
```

#### 16. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L8916` → after: `L9018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/138.css#L9018) · [Before (L8916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/138.css#L8916)

```diff
-   padding: .3rem .7rem
+   white-space: nowrap
```

#### 17. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L8919-L8924` → after: `L9021-L9025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9021-L9025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/138.css#L9021-L9025) · [Before (L8919-L8924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/138.css#L8919-L8924)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewHeader .SeasonPassRewardPreviewTier {
-   background-color: #ffb914;
-   box-shadow: inset 0 -.2rem 0 #b3820e;
-   color: #171d33;
-   color: #fff;
-   font-weight: 900
+ @media(max-width:700px)and (orientation:portrait) {
+   .SeasonPassTrack .SeasonPassTrackRow .SeasonPassTrackUnlockAll {
+     justify-content: center;
+     padding: 1rem 0 0
+   }
```

#### 18. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L8927-L8929` → after: `L9028-L9031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9028-L9031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/138.css#L9028-L9031) · [Before (L8927-L8929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/138.css#L8927-L8929)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewHeader .SeasonPassRewardPreviewTrack {
-   background-color: #3c4b68
- }
+ @keyframes rainbowShimmer {
+   0% {
+     transform: translateX(0)
+   }
```

#### 19. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L8931-L8932` → after: `L9033-L9035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9033-L9035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/138.css#L9033-L9035) · [Before (L8931-L8932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/138.css#L8931-L8932)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewHeader .SeasonPassRewardPreviewTrack .HyperRankLogo {
-   height: 1.1rem
+   to {
+     transform: translateX(88.88889%)
+   }
```

#### 20. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L8935-L8940` → after: `L9038-L9041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9038-L9041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/138.css#L9038-L9041) · [Before (L8935-L8940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/138.css#L8935-L8940)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewHeader .SeasonPassRewardPreviewFinalTag {
-   background-color: #3c4b68;
-   border-color: #ffb914;
-   color: #ffce5b;
-   letter-spacing: .06em;
-   text-transform: uppercase
+ @keyframes rainbowShimmerPosition {
+   to {
+     background-position: -200% 0
+   }
```

#### 21. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L8943-L8945` → after: `L9044-L9047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9044-L9047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/138.css#L9044-L9047) · [Before (L8943-L8945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/138.css#L8943-L8945)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview .PopupHeader {
-   margin-bottom: 0
- }
+ @keyframes fadeIn {
+   0% {
+     opacity: 0
+   }
```

#### 22. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L8947-L8959` → after: `L9049-L9051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9049-L9051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/138.css#L9049-L9051) · [Before (L8947-L8959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/138.css#L8947-L8959)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewStage {
-   align-items: center;
-   background: radial-gradient(circle closest-side, #394980, #222c4d);
-   border: 1px solid #101010;
-   box-shadow: inset 0 .3rem 0 hsla(0, 0%, 96%, .1), inset 0 -.35rem 0 rgba(23, 29, 51, .6), .2rem .25rem 0 rgba(0, 0, 0, .32);
-   box-sizing: border-box;
-   display: flex;
-   height: var(--previewStageHeight);
-   isolation: isolate;
-   justify-content: center;
-   overflow: hidden;
-   position: relative;
-   width: var(--previewStageWidth)
+   to {
+     opacity: 1
+   }
```

#### 23. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L8962-L8975` → after: `L9054-L9058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9054-L9058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/138.css#L9054-L9058) · [Before (L8962-L8975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/138.css#L8962-L8975)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewStage:before {
-   aspect-ratio: 1;
-   background: repeating-conic-gradient(rgba(255, 206, 91, .18) 0 9deg, transparent 9deg 22deg);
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
- }
+ @keyframes fadeInScaleUp {
+   0% {
+     opacity: 0;
+     transform: scale(.6)
+   }
```

#### 24. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L8977-L8980` → after: `L9060-L9063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9060-L9063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/138.css#L9060-L9063) · [Before (L8977-L8980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/138.css#L8977-L8980)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview.SeasonPassRewardPreview-hyper .SeasonPassRewardPreviewStage {
-   background: linear-gradient(165deg, #6b62e1, #312998 55%, #171d33);
-   border: 2px solid #b3820e
- }
+   50% {
+     opacity: 1;
+     transform: scale(1.1)
+   }
```

#### 25. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L8982-L8984` → after: `L9065-L9068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9065-L9068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/138.css#L9065-L9068) · [Before (L8982-L8984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/138.css#L8982-L8984)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview.SeasonPassRewardPreviewFinal .SeasonPassRewardPreviewStage {
-   border: 2px solid #ffce5b;
-   box-shadow: 0 0 0 3px #ffb914, 0 0 0 5px #101010, inset 0 .3rem 0 hsla(0, 0%, 96%, .1), .2rem .25rem 0 rgba(0, 0, 0, .32)
+   to {
+     opacity: 1;
+     transform: scale(1)
+   }
```

#### 26. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L8987-L8989` → after: `L9071-L9075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9071-L9075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/138.css#L9071-L9075) · [Before (L8987-L8989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/138.css#L8987-L8989)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview.SeasonPassRewardPreviewFinal .SeasonPassRewardPreviewStage:before {
-   background: repeating-conic-gradient(rgba(255, 206, 91, .3) 0 9deg, transparent 9deg 22deg)
- }
+ @keyframes fadeInScaleUpNoOversize {
+   0% {
+     opacity: 0;
+     transform: scale(.8)
+   }
```

#### 27. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L8991-L8992` → after: `L9077-L9080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9077-L9080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/138.css#L9077-L9080) · [Before (L8991-L8992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/138.css#L8991-L8992)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewStage.SeasonPassRewardPreviewStageGameArt {
-   background: linear-gradient(rgba(23, 29, 51, .6), rgba(23, 29, 51, .6)), var(--previewGameArt) center/cover
+   to {
+     opacity: 1;
+     transform: scale(1)
+   }
```

#### 28. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L8995-L8998` → after: `L9083-L9086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9083-L9086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/138.css#L9083-L9086) · [Before (L8995-L8998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/138.css#L8995-L8998)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewCharacter {
-   height: 100%;
-   width: 100%
- }
+ @keyframes shake {
+   0% {
+     rotate: 3deg
+   }
```

#### 29. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L9000-L9005` → after: `L9088-L9090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9088-L9090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/138.css#L9088-L9090) · [Before (L9000-L9005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/138.css#L9000-L9005)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewCharacter .CharCustomisationPreview,
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewCharacter .CharCustomisationPreviewCanvas {
-   height: 100%;
-   outline: none;
-   width: 100%
- }
+   5% {
+     rotate: -2deg
+   }
```

#### 30. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L9007-L9013` → after: `L9092-L9094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9092-L9094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/138.css#L9092-L9094) · [Before (L9007-L9013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/138.css#L9007-L9013)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewIcon {
-   align-items: center;
-   display: flex;
-   height: 60%;
-   justify-content: center;
-   width: 60%
- }
+   10% {
+     rotate: 2deg
+   }
```

#### 31. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L9015-L9021` → after: `L9096-L9102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9096-L9102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/138.css#L9096-L9102) · [Before (L9015-L9021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/138.css#L9015-L9021)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewIcon .SeasonPassRewardIcon {
-   align-items: center;
-   display: flex;
-   font-size: 7rem;
-   height: 100%;
-   justify-content: center;
-   width: 100%
+   15% {
+     rotate: -3deg
+   }
+ 
+   20% {
+     rotate: 0deg
+   }
```

#### 32. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L9024-L9027` → after: `L9105-L9112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9105-L9112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/138.css#L9105-L9112) · [Before (L9024-L9027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/138.css#L9024-L9027)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewIcon .SeasonPassRewardIcon .SeasonPassRewardIconPreview {
-   height: 100%;
-   object-fit: contain;
-   width: 100%
+ @keyframes loadingShimmer {
+   0% {
+     transform: translateX(-66.6666666667%)
+   }
+ 
+   to {
+     transform: none
+   }
```

#### 33. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L9030-L9032` → after: `L9115-L9124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9115-L9124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/138.css#L9115-L9124) · [Before (L9030-L9032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/138.css#L9030-L9032)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewProfileEffect {
-   height: 8rem;
-   width: 100%
+ @keyframes topRightStackIn {
+   0% {
+     opacity: 0;
+     transform: translateX(1.5rem)
+   }
+ 
+   to {
+     opacity: 1;
+     transform: translateX(0)
+   }
```

#### 34. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L9035-L9037` → after: `L9127-L9128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9127-L9128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/138.css#L9127-L9128) · [Before (L9035-L9037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/138.css#L9035-L9037)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewProfileEffect .CharCustomPart {
-   height: 100%;
-   width: 100%
+ .SeasonGifting .SeasonGiftingExplainer {
+   gap: .9rem
```

#### 35. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L9040` → after: `L9131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/138.css#L9131) · [Before (L9040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/138.css#L9040)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewProfileEffect .ProfilePreview {
+ .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerTitleRow {
```

#### 36. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L9042` → after: `L9133-L9134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9133-L9134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/138.css#L9133-L9134) · [Before (L9042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/138.css#L9042)

```diff
-   font-size: 1.6rem
+   display: flex;
+   gap: .5rem
```

#### 37. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L9045-L9046` → after: `L9137-L9139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9137-L9139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/138.css#L9137-L9139) · [Before (L9045-L9046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/138.css#L9045-L9046)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewProfileEffect .ProfilePreview .ProfilePreviewLeft {
-   transform: none
+ .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerTitleRow .SeasonGiftingExplainerInfo {
+   flex-shrink: 0;
+   font-size: 1.2rem
```

#### 38. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L9049` → after: `L9142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/138.css#L9142) · [Before (L9049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/138.css#L9049)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewDescription {
+ .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerText {
```

#### 39. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L9051` → after: `L9144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/138.css#L9144) · [Before (L9051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/138.css#L9051)

```diff
-   font-size: .95rem;
+   font-size: .9rem;
```

#### 40. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L9053-L9055` → after: `L9146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/138.css#L9146) · [Before (L9053-L9055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/138.css#L9053-L9055)

```diff
-   margin: 0;
-   max-width: var(--previewStageWidth);
-   text-align: center
+   margin: .4rem 0 0
```

#### 41. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L9058-L9059` → after: `L9149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/138.css#L9149) · [Before (L9058-L9059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/138.css#L9058-L9059)

```diff
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonGiftingPrizeTopPlaces {
-   align-items: center;
+ .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerPrizes {
```

#### 42. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L9062` → after: `L9152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/138.css#L9152) · [Before (L9062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/138.css#L9062)

```diff
-   gap: .35rem
+   gap: .3rem
```

#### 43. `bundles/preprod.bloxd.io/chunks/css/138.css` (Changed code · before: `L9065-L9661` → after: `L9155-L9160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2R9155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cac9e61528b860c1e4f140e016dbc0e33d2e5612e6d0ce4567a2392481d69ed2) · [After (L9155-L9160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/138.css#L9155-L9160) · [Before (L9065-L9661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/138.css#L9065-L9661)

```diff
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
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewState.SeasonPassRewardPreviewState-claimable {
-   color: #ffce5b
- }
- ... (581 more removed lines; see GitHub link above)
+ .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerDivider {
+   background-color: hsla(0, 0%, 96%, .1);
+   border: none;
+   height: 2px;
+   margin: .3rem 0;
+   width: 100%
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/139.css` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/css/139.css` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b85db6c4cdf8f5b7c59f57b7d927ac2535299ca3f89302dd6259c2eda97b0f32)

#### 1. `bundles/preprod.bloxd.io/chunks/css/139.css` (Changed code · before: `L600` → after: `L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b85db6c4cdf8f5b7c59f57b7d927ac2535299ca3f89302dd6259c2eda97b0f32R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b85db6c4cdf8f5b7c59f57b7d927ac2535299ca3f89302dd6259c2eda97b0f32) · [After (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/139.css#L600) · [Before (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/139.css#L600)

```diff
-   --touch-hotbar-open-keys-reach: calc(var(--touch-hotbar-slots-top) + 10px + 1.9rem + clamp(40px, 5.5rem, 52px)*2)
+   --touch-hotbar-open-keys-reach: min(calc(var(--touch-hotbar-slots-top) + 10px + 1.9rem + clamp(40px, 5.5rem, 52px)*2), max(var(--touch-hotbar-bars-reach, 0px), var(--touch-hotbar-moved-keys-reach, 100vh)))
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/139.css` (Changed code · before: `L1457` → after: `L1457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b85db6c4cdf8f5b7c59f57b7d927ac2535299ca3f89302dd6259c2eda97b0f32R1457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b85db6c4cdf8f5b7c59f57b7d927ac2535299ca3f89302dd6259c2eda97b0f32) · [After (L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/139.css#L1457) · [Before (L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/139.css#L1457)

```diff
-   font-weight: 600;
+   font-weight: 500;
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/139.css` (Changed code · before: `L5638` → after: `L5642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b85db6c4cdf8f5b7c59f57b7d927ac2535299ca3f89302dd6259c2eda97b0f32R5642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b85db6c4cdf8f5b7c59f57b7d927ac2535299ca3f89302dd6259c2eda97b0f32) · [After (L5642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/139.css#L5642) · [Before (L5638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/139.css#L5638)

```diff
-   background-position: left var(--oldUiFlat, .15rem) top 0, left var(--oldUiFlat, .15rem) bottom calc(.25em + var(--oldUiEdge, .2rem)), left 0 top var(--oldUiFlat, .15rem), right 0 top var(--oldUiFlat, .15rem);
+   background-position: left .15rem top 0, left .15rem bottom calc(.25em + .2rem), left 0 top .15rem, right 0 top .15rem;
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/139.css` (Changed code · before: `L5640-L5644` → after: `L5644-L5647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b85db6c4cdf8f5b7c59f57b7d927ac2535299ca3f89302dd6259c2eda97b0f32R5644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b85db6c4cdf8f5b7c59f57b7d927ac2535299ca3f89302dd6259c2eda97b0f32) · [After (L5644-L5647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/139.css#L5644-L5647) · [Before (L5640-L5644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/139.css#L5640-L5644)

```diff
-   background-size: calc(100% - var(--oldUiFlat, .15rem)) var(--oldUiFlat, .15rem), calc(100% - var(--oldUiFlat, .15rem)) var(--oldUiFlat, .15rem), var(--oldUiFlat, .15rem) calc(100% - .25em - var(--oldUiEdge, .2rem) - var(--oldUiFlat, .15rem)*2), 0 calc(100% - .25em - var(--oldUi … [truncated]
-   border-width: var(--oldUiEdge, .2rem);
-   border-bottom-width: 0;
-   box-shadow: inset 0 calc(var(--oldUiEdge, .2rem)*-1) 0 0 var(--inputSlabEdge, #101010), inset 0 calc(-.25em + var(--oldUiEdge, .2rem)*-1) 0 0 #1d2540;
-   padding-bottom: calc(.25em + var(--oldUiEdge, .2rem))
+   background-size: calc(100% - .15rem) .15rem, calc(100% - .15rem) .15rem, .15rem calc(100% - .25em - .5rem), 0 calc(100% - .25em - .5rem);
+   border-width: .2rem .2rem 0;
+   box-shadow: inset 0 -.2rem 0 0 var(--inputSlabEdge, #101010), inset 0 calc(-.25em + -.2rem) 0 0 #1d2540;
+   padding-bottom: calc(.25em + .2rem)
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/139.css` (Changed code · before: `L5649` → after: `L5652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b85db6c4cdf8f5b7c59f57b7d927ac2535299ca3f89302dd6259c2eda97b0f32R5652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b85db6c4cdf8f5b7c59f57b7d927ac2535299ca3f89302dd6259c2eda97b0f32) · [After (L5652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/139.css#L5652) · [Before (L5649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/139.css#L5649)

```diff
-   box-shadow: inset calc(var(--oldUiEdge, .2rem)*-1) 0 0 0 #ffb914, inset 0 calc(var(--oldUiEdge, .2rem)*-1) 0 0 #ffb914, inset 0 calc(-.25em + var(--oldUiEdge, .2rem)*-1) 0 0 #1d2540
+   box-shadow: inset -.2rem 0 0 0 #ffb914, inset 0 -.2rem 0 0 #ffb914, inset 0 calc(-.25em + -.2rem) 0 0 #1d2540
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/158.css` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/css/158.css` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fac350f89acea3e517663c837d28a2dc890814a201e23cf7bdd6f61471816786)

#### 1. `bundles/preprod.bloxd.io/chunks/css/158.css` (Changed code · before: `L645` → after: `L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fac350f89acea3e517663c837d28a2dc890814a201e23cf7bdd6f61471816786R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fac350f89acea3e517663c837d28a2dc890814a201e23cf7bdd6f61471816786) · [After (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/158.css#L645) · [Before (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/158.css#L645)

```diff
-   background-position: left var(--oldUiFlat, .15rem) top 0, left var(--oldUiFlat, .15rem) bottom calc(.25em + var(--oldUiEdge, .2rem)), left 0 top var(--oldUiFlat, .15rem), right 0 top var(--oldUiFlat, .15rem);
+   background-position: left .15rem top 0, left .15rem bottom calc(.25em + .2rem), left 0 top .15rem, right 0 top .15rem;
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/158.css` (Changed code · before: `L647` → after: `L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fac350f89acea3e517663c837d28a2dc890814a201e23cf7bdd6f61471816786R647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fac350f89acea3e517663c837d28a2dc890814a201e23cf7bdd6f61471816786) · [After (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/158.css#L647) · [Before (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/158.css#L647)

```diff
-   background-size: calc(100% - var(--oldUiFlat, .15rem)) var(--oldUiFlat, .15rem), calc(100% - var(--oldUiFlat, .15rem)) var(--oldUiFlat, .15rem), var(--oldUiFlat, .15rem) calc(100% - .25em - var(--oldUiEdge, .2rem) - var(--oldUiFlat, .15rem)*2), 0 calc(100% - .25em - var(--oldUi … [truncated]
+   background-size: calc(100% - .15rem) .15rem, calc(100% - .15rem) .15rem, .15rem calc(100% - .25em - .5rem), 0 calc(100% - .25em - .5rem);
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/158.css` (Changed code · before: `L650-L652` → after: `L650-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fac350f89acea3e517663c837d28a2dc890814a201e23cf7bdd6f61471816786R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fac350f89acea3e517663c837d28a2dc890814a201e23cf7bdd6f61471816786) · [After (L650-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/158.css#L650-L651) · [Before (L650-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/158.css#L650-L652)

```diff
-   border-width: var(--oldUiEdge, .2rem);
-   border-bottom-width: 0;
-   box-shadow: inset 0 calc(var(--oldUiEdge, .2rem)*-1) 0 0 var(--inputSlabEdge, #101010), inset 0 calc(-.25em + var(--oldUiEdge, .2rem)*-1) 0 0 #1d2540;
+   border-width: .2rem .2rem 0;
+   box-shadow: inset 0 -.2rem 0 0 var(--inputSlabEdge, #101010), inset 0 calc(-.25em + -.2rem) 0 0 #1d2540;
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/158.css` (Changed code · before: `L658` → after: `L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fac350f89acea3e517663c837d28a2dc890814a201e23cf7bdd6f61471816786R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fac350f89acea3e517663c837d28a2dc890814a201e23cf7bdd6f61471816786) · [After (L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/158.css#L657) · [Before (L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/158.css#L658)

```diff
-   padding-bottom: calc(.25em + var(--oldUiEdge, .2rem));
+   padding-bottom: calc(.25em + .2rem);
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/158.css` (Changed code · before: `L666` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fac350f89acea3e517663c837d28a2dc890814a201e23cf7bdd6f61471816786R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fac350f89acea3e517663c837d28a2dc890814a201e23cf7bdd6f61471816786) · [After (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/158.css#L665) · [Before (L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/158.css#L666)

```diff
-   box-shadow: inset calc(var(--oldUiEdge, .2rem)*-1) 0 0 0 #ffb914, inset 0 calc(var(--oldUiEdge, .2rem)*-1) 0 0 #ffb914, inset 0 calc(-.25em + var(--oldUiEdge, .2rem)*-1) 0 0 #1d2540
+   box-shadow: inset -.2rem 0 0 0 #ffb914, inset 0 -.2rem 0 0 #ffb914, inset 0 calc(-.25em + -.2rem) 0 0 #1d2540
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/160.css` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/css/160.css` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ffccedac867fe5194cae92431566b2da8a4f8a1a7a142afac5a6c1725cd2601c)

#### 1. `bundles/preprod.bloxd.io/chunks/css/160.css` (Changed code · before: `L358-L361` → after: `L358-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ffccedac867fe5194cae92431566b2da8a4f8a1a7a142afac5a6c1725cd2601cR358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ffccedac867fe5194cae92431566b2da8a4f8a1a7a142afac5a6c1725cd2601c) · [After (L358-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/160.css#L358-L361) · [Before (L358-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/160.css#L358-L361)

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

#### 2. `bundles/preprod.bloxd.io/chunks/css/160.css` (Changed code · before: `L381` → after: `L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ffccedac867fe5194cae92431566b2da8a4f8a1a7a142afac5a6c1725cd2601cR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ffccedac867fe5194cae92431566b2da8a4f8a1a7a142afac5a6c1725cd2601c) · [After (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/160.css#L381) · [Before (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/160.css#L381)

```diff
-   box-shadow: inset 0 0 0 var(--boxRimWidth) var(--boxRimColour), 0 max(0px, -1*var(--boxOffset)) 0 calc(var(--boxEdgeWidth)*-1) var(--boxStripColour), 0 max(0px, -1*var(--boxOffset)) 0 0 var(--boxEdgeColour), var(--oldUiDropShadow, 0 0 transparent);
+   box-shadow: inset 0 0 0 var(--boxRimWidth) var(--boxRimColour), 0 max(0px, -1*var(--boxOffset)) 0 calc(var(--boxEdgeWidth)*-1) var(--boxStripColour), 0 max(0px, -1*var(--boxOffset)) 0 0 var(--boxEdgeColour);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/161.css` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/css/161.css` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-19ac1b9fd9a830ba6bd917db779641dea86c4f2eb95d5330377138df8c5558da)

#### 1. `bundles/preprod.bloxd.io/chunks/css/161.css` (Changed code · before: `L939-L942` → after: `L1093-L1096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-19ac1b9fd9a830ba6bd917db779641dea86c4f2eb95d5330377138df8c5558daR1093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-19ac1b9fd9a830ba6bd917db779641dea86c4f2eb95d5330377138df8c5558da) · [After (L1093-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/161.css#L1093-L1096) · [Before (L939-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/161.css#L939-L942)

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

#### 2. `bundles/preprod.bloxd.io/chunks/css/161.css` (Changed code · before: `L962` → after: `L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-19ac1b9fd9a830ba6bd917db779641dea86c4f2eb95d5330377138df8c5558daR1116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-19ac1b9fd9a830ba6bd917db779641dea86c4f2eb95d5330377138df8c5558da) · [After (L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/161.css#L1116) · [Before (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/161.css#L962)

```diff
-   box-shadow: inset 0 0 0 var(--boxRimWidth) var(--boxRimColour), 0 max(0px, -1*var(--boxOffset)) 0 calc(var(--boxEdgeWidth)*-1) var(--boxStripColour), 0 max(0px, -1*var(--boxOffset)) 0 0 var(--boxEdgeColour), var(--oldUiDropShadow, 0 0 transparent);
+   box-shadow: inset 0 0 0 var(--boxRimWidth) var(--boxRimColour), 0 max(0px, -1*var(--boxOffset)) 0 calc(var(--boxEdgeWidth)*-1) var(--boxStripColour), 0 max(0px, -1*var(--boxOffset)) 0 0 var(--boxEdgeColour);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/162.css` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/css/162.css` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-98eed6c7eb41cf340283eacb0eaff0040ae1cddeef4b080470937e37b1e5f5ad)

#### 1. `bundles/preprod.bloxd.io/chunks/css/162.css` (Changed code · before: `L358-L361` → after: `L358-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-98eed6c7eb41cf340283eacb0eaff0040ae1cddeef4b080470937e37b1e5f5adR358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-98eed6c7eb41cf340283eacb0eaff0040ae1cddeef4b080470937e37b1e5f5ad) · [After (L358-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/162.css#L358-L361) · [Before (L358-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/162.css#L358-L361)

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

#### 2. `bundles/preprod.bloxd.io/chunks/css/162.css` (Changed code · before: `L381` → after: `L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-98eed6c7eb41cf340283eacb0eaff0040ae1cddeef4b080470937e37b1e5f5adR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-98eed6c7eb41cf340283eacb0eaff0040ae1cddeef4b080470937e37b1e5f5ad) · [After (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/162.css#L381) · [Before (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/162.css#L381)

```diff
-   box-shadow: inset 0 0 0 var(--boxRimWidth) var(--boxRimColour), 0 max(0px, -1*var(--boxOffset)) 0 calc(var(--boxEdgeWidth)*-1) var(--boxStripColour), 0 max(0px, -1*var(--boxOffset)) 0 0 var(--boxEdgeColour), var(--oldUiDropShadow, 0 0 transparent);
+   box-shadow: inset 0 0 0 var(--boxRimWidth) var(--boxRimColour), 0 max(0px, -1*var(--boxOffset)) 0 calc(var(--boxEdgeWidth)*-1) var(--boxStripColour), 0 max(0px, -1*var(--boxOffset)) 0 0 var(--boxEdgeColour);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/168.css` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/css/168.css` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2d2c927aacd9e0c09480dbf2ae4745ea58d51ab28d92cb4a8e7fdb2c36ad5c59)

#### 1. `bundles/preprod.bloxd.io/chunks/css/168.css` (Changed code · before: `L117` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2d2c927aacd9e0c09480dbf2ae4745ea58d51ab28d92cb4a8e7fdb2c36ad5c59R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2d2c927aacd9e0c09480dbf2ae4745ea58d51ab28d92cb4a8e7fdb2c36ad5c59) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/168.css#L117) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/168.css#L117)

```diff
-   background-position: left var(--oldUiFlat, .15rem) top 0, left var(--oldUiFlat, .15rem) bottom calc(.25em + var(--oldUiEdge, .2rem)), left 0 top var(--oldUiFlat, .15rem), right 0 top var(--oldUiFlat, .15rem);
+   background-position: left .15rem top 0, left .15rem bottom calc(.25em + .2rem), left 0 top .15rem, right 0 top .15rem;
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/168.css` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2d2c927aacd9e0c09480dbf2ae4745ea58d51ab28d92cb4a8e7fdb2c36ad5c59R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2d2c927aacd9e0c09480dbf2ae4745ea58d51ab28d92cb4a8e7fdb2c36ad5c59) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/168.css#L119) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/168.css#L119)

```diff
-   background-size: calc(100% - var(--oldUiFlat, .15rem)) var(--oldUiFlat, .15rem), calc(100% - var(--oldUiFlat, .15rem)) var(--oldUiFlat, .15rem), var(--oldUiFlat, .15rem) calc(100% - .25em - var(--oldUiEdge, .2rem) - var(--oldUiFlat, .15rem)*2), 0 calc(100% - .25em - var(--oldUi … [truncated]
+   background-size: calc(100% - .15rem) .15rem, calc(100% - .15rem) .15rem, .15rem calc(100% - .25em - .5rem), 0 calc(100% - .25em - .5rem);
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/168.css` (Changed code · before: `L121-L122` → after: `L121-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2d2c927aacd9e0c09480dbf2ae4745ea58d51ab28d92cb4a8e7fdb2c36ad5c59R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2d2c927aacd9e0c09480dbf2ae4745ea58d51ab28d92cb4a8e7fdb2c36ad5c59) · [After (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/168.css#L121-L122) · [Before (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/168.css#L121-L122)

```diff
-   border-width: 1px 1px 0;
-   box-shadow: inset 0 calc(var(--oldUiEdge, .2rem)*-1) 0 0 var(--inputSlabEdge, #101010), inset 0 calc(-.25em + var(--oldUiEdge, .2rem)*-1) 0 0 #1d2540;
+   border-width: .2rem .2rem 0;
+   box-shadow: inset 0 -.2rem 0 0 var(--inputSlabEdge, #101010), inset 0 calc(-.25em + -.2rem) 0 0 #1d2540;
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/168.css` (Changed code · before: `L128` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2d2c927aacd9e0c09480dbf2ae4745ea58d51ab28d92cb4a8e7fdb2c36ad5c59R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2d2c927aacd9e0c09480dbf2ae4745ea58d51ab28d92cb4a8e7fdb2c36ad5c59) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/168.css#L128) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/168.css#L128)

```diff
-   padding-bottom: calc(.25em + var(--oldUiEdge, .2rem));
+   padding-bottom: calc(.25em + .2rem);
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/168.css` (Changed code · before: `L134` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2d2c927aacd9e0c09480dbf2ae4745ea58d51ab28d92cb4a8e7fdb2c36ad5c59R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2d2c927aacd9e0c09480dbf2ae4745ea58d51ab28d92cb4a8e7fdb2c36ad5c59) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/168.css#L134) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/168.css#L134)

```diff
-   box-shadow: inset calc(var(--oldUiEdge, .2rem)*-1) 0 0 0 #ffb914, inset 0 calc(var(--oldUiEdge, .2rem)*-1) 0 0 #ffb914, inset 0 calc(-.25em + var(--oldUiEdge, .2rem)*-1) 0 0 #1d2540
+   box-shadow: inset -.2rem 0 0 0 #ffb914, inset 0 -.2rem 0 0 #ffb914, inset 0 calc(-.25em + -.2rem) 0 0 #1d2540
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/168.css` (Changed code · before: `L156` → after: `L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2d2c927aacd9e0c09480dbf2ae4745ea58d51ab28d92cb4a8e7fdb2c36ad5c59R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2d2c927aacd9e0c09480dbf2ae4745ea58d51ab28d92cb4a8e7fdb2c36ad5c59) · [After (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/168.css#L156) · [Before (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/168.css#L156)

```diff
-   background-position: left 0 top 0, left 0 bottom calc(.25em + var(--oldUiEdge, .2rem)), left 0 top var(--oldUiFlat, .15rem), right 0 top var(--oldUiFlat, .15rem);
+   background-position: left 0 top 0, left 0 bottom calc(.25em + .2rem), left 0 top .15rem, right 0 top .15rem;
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/168.css` (Changed code · before: `L158-L162` → after: `L158-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2d2c927aacd9e0c09480dbf2ae4745ea58d51ab28d92cb4a8e7fdb2c36ad5c59R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2d2c927aacd9e0c09480dbf2ae4745ea58d51ab28d92cb4a8e7fdb2c36ad5c59) · [After (L158-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/168.css#L158-L161) · [Before (L158-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/168.css#L158-L162)

```diff
-   background-size: 100% var(--oldUiFlat, .15rem), 100% var(--oldUiFlat, .15rem), 0 calc(100% - .25em - var(--oldUiEdge, .2rem) - var(--oldUiFlat, .15rem)*2), 0 calc(100% - .25em - var(--oldUiEdge, .2rem) - var(--oldUiFlat, .15rem)*2);
-   border-width: var(--oldUiEdge, .2rem);
-   border-bottom-width: 0;
-   box-shadow: inset 0 calc(var(--oldUiEdge, .2rem)*-1) 0 0 var(--inputSlabEdge, #101010), inset 0 calc(-.25em + var(--oldUiEdge, .2rem)*-1) 0 0 #1d2540;
-   padding-bottom: calc(.25em + var(--oldUiEdge, .2rem))
+   background-size: 100% .15rem, 100% .15rem, 0 calc(100% - .25em - .5rem), 0 calc(100% - .25em - .5rem);
+   border-width: .2rem .2rem 0;
+   box-shadow: inset 0 -.2rem 0 0 var(--inputSlabEdge, #101010), inset 0 calc(-.25em + -.2rem) 0 0 #1d2540;
+   padding-bottom: calc(.25em + .2rem)
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/168.css` (Changed code · before: `L167` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2d2c927aacd9e0c09480dbf2ae4745ea58d51ab28d92cb4a8e7fdb2c36ad5c59R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-2d2c927aacd9e0c09480dbf2ae4745ea58d51ab28d92cb4a8e7fdb2c36ad5c59) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/168.css#L166) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/168.css#L167)

```diff
-   box-shadow: inset calc(var(--oldUiEdge, .2rem)*-1) 0 0 0 #ffb914, inset 0 calc(var(--oldUiEdge, .2rem)*-1) 0 0 #ffb914, inset 0 calc(-.25em + var(--oldUiEdge, .2rem)*-1) 0 0 #1d2540
+   box-shadow: inset -.2rem 0 0 0 #ffb914, inset 0 -.2rem 0 0 #ffb914, inset 0 calc(-.25em + -.2rem) 0 0 #1d2540
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/240.css` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/css/240.css` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6e6a270766e49c23be70ca72d1078bf3475efdda6c86f7b00c90e93b1316f8c6)

#### 1. `bundles/preprod.bloxd.io/chunks/css/240.css` (Changed code · before: `L204` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6e6a270766e49c23be70ca72d1078bf3475efdda6c86f7b00c90e93b1316f8c6R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6e6a270766e49c23be70ca72d1078bf3475efdda6c86f7b00c90e93b1316f8c6) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/240.css#L204) · [Before (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/240.css#L204)

```diff
-   box-shadow: 0 0 1rem rgba(255, 185, 20, .45), inset 0 0 0 var(--boxRimWidth) var(--boxRimColour), 0 max(0px, -1*var(--boxOffset)) 0 calc(var(--boxEdgeWidth)*-1) var(--boxStripColour), 0 max(0px, -1*var(--boxOffset)) 0 0 var(--boxEdgeColour), var(--oldUiDropShadow, 0 0 transpare … [truncated]
+   box-shadow: 0 0 1rem rgba(255, 185, 20, .45), inset 0 0 0 var(--boxRimWidth) var(--boxRimColour), 0 max(0px, -1*var(--boxOffset)) 0 calc(var(--boxEdgeWidth)*-1) var(--boxStripColour), 0 max(0px, -1*var(--boxOffset)) 0 0 var(--boxEdgeColour)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/248.css` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/css/248.css` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cd80148055298a1040f1890d54377035c308754364cc9343a46726953a5decee)

#### 1. `bundles/preprod.bloxd.io/chunks/css/248.css` (Changed code · before: `L1-L4` → after: `L1-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cd80148055298a1040f1890d54377035c308754364cc9343a46726953a5deceeR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cd80148055298a1040f1890d54377035c308754364cc9343a46726953a5decee) · [After (L1-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/248.css#L1-L107) · [Before (L1-L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/248.css#L1-L4)

```diff
- .DevPhoneTestOverlay {
-   align-items: center;
-   background-color: #1d2540;
-   box-sizing: border-box;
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

#### 2. `bundles/preprod.bloxd.io/chunks/css/248.css` (Changed code · before: `L10-L13` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cd80148055298a1040f1890d54377035c308754364cc9343a46726953a5deceeR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cd80148055298a1040f1890d54377035c308754364cc9343a46726953a5decee) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/248.css#L110) · [Before (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/248.css#L10-L13)

```diff
-   justify-content: center;
-   overflow-y: auto;
-   padding: 2rem;
-   pointer-events: all;
+   overflow: hidden;
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/248.css` (Changed code · before: `L26-L55` → after: `L117-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cd80148055298a1040f1890d54377035c308754364cc9343a46726953a5deceeR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cd80148055298a1040f1890d54377035c308754364cc9343a46726953a5decee) · [After (L117-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/248.css#L117-L486) · [Before (L26-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/248.css#L26-L55)

```diff
- .DevPhoneTestOverlay .DevPhoneTestBody {
-   color: #f6f6f6;
-   font-size: 1.5rem;
-   margin: 0;
-   max-width: 40rem
- }
- 
- .DevPhoneTestOverlay .DevPhoneTestQr {
-   height: min(20rem, 40vh);
-   width: min(20rem, 40vh)
- }
- 
- @keyframes rainbowShimmer {
-   0% {
-     transform: translateX(0)
-   }
- ... (14 more removed lines; see GitHub link above)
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
+   --ring: #ffce5b
+ }
+ 
+ .GemsBought .GemsBoughtBackdrop {
+   animation: gemsBoughtFade .25s ease-out both;
+   background: radial-gradient(circle at 50% 42%, #1c4d8f 0, transparent 60%), #171d33;
+ ... (354 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/248.css` (Changed code · before: `L58-L59` → after: `L489-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cd80148055298a1040f1890d54377035c308754364cc9343a46726953a5deceeR489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cd80148055298a1040f1890d54377035c308754364cc9343a46726953a5decee) · [After (L489-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/248.css#L489-L504) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/248.css#L58-L59)

```diff
- 
-   to {
+ }
+ 
+ @keyframes gemsBoughtFade {
+   0% {
+     opacity: 0
+   }
+ }
+ 
+ @keyframes gemsBoughtRaysTurn {
+   0% {
+     opacity: 0;
+     rotate: -50deg;
+     scale: .6
+   }
+ 
+   20% {
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/248.css` (Changed code · before: `L64-L69` → after: `L509-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cd80148055298a1040f1890d54377035c308754364cc9343a46726953a5deceeR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cd80148055298a1040f1890d54377035c308754364cc9343a46726953a5decee) · [After (L509-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/248.css#L509-L609) · [Before (L64-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/248.css#L64-L69)

```diff
- @keyframes fadeInScaleUp {
-   0% {
-     opacity: 0;
-     transform: scale(.6)
-   }
- 
+ @keyframes gemsBoughtRing {
+   0% {
+     opacity: 1;
+     scale: .3
+   }
+ 
+   to {
+     opacity: 0;
+     scale: 1.8
+   }
+ }
+ 
+ @keyframes gemsBoughtShard {
+   0% {
+     opacity: 0;
+     scale: .4;
+ ... (85 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/248.css` (Changed code · before: `L71-L168` → after: `L611-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cd80148055298a1040f1890d54377035c308754364cc9343a46726953a5deceeR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cd80148055298a1040f1890d54377035c308754364cc9343a46726953a5decee) · [After (L611-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/248.css#L611-L623) · [Before (L71-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/248.css#L71-L168)

```diff
-     opacity: 1;
-     transform: scale(1.1)
-   }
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
- ... (82 more removed lines; see GitHub link above)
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/269.css` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/css/269.css` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ef810086565e1208154f2242442a2e48cf8410127532d75d0cd55eaf70b90e18)

#### 1. `bundles/preprod.bloxd.io/chunks/css/269.css` (Changed code · before: `L1-L3` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ef810086565e1208154f2242442a2e48cf8410127532d75d0cd55eaf70b90e18R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ef810086565e1208154f2242442a2e48cf8410127532d75d0cd55eaf70b90e18) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/269.css#L1-L2) · [Before (L1-L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/269.css#L1-L3)

```diff
- .NotificationToast.AchievementNotificationToast {
-   border-left-color: var(--achievement-colour);
-   border-left-width: .25rem
+ .MobPreview {
+   position: relative
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/269.css` (Changed code · before: `L6-L7` → after: `L5-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ef810086565e1208154f2242442a2e48cf8410127532d75d0cd55eaf70b90e18R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ef810086565e1208154f2242442a2e48cf8410127532d75d0cd55eaf70b90e18) · [After (L5-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/269.css#L5-L10) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/269.css#L6-L7)

```diff
- .NotificationToast.AchievementNotificationToast .NotificationToastIcon .AchievementNotificationToastIcon {
-   font-size: max(1.1rem, 11px)
+ .MobPreview .MobPreviewCanvas {
+   height: 100%;
+   inset: 0;
+   outline: none;
+   position: absolute;
+   width: 100%
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/271.css` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/css/271.css` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-69a4f3f8284d73bc423cace7a4f63bbe8d3e74929de52b3fd3f786e88c41156f)

#### 1. `bundles/preprod.bloxd.io/chunks/css/271.css` (Changed code · before: `L1` → after: `L1-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-69a4f3f8284d73bc423cace7a4f63bbe8d3e74929de52b3fd3f786e88c41156fR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-69a4f3f8284d73bc423cace7a4f63bbe8d3e74929de52b3fd3f786e88c41156f) · [After (L1-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/271.css#L1-L128) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/271.css#L1)

```diff
- .CharCustomisationBody {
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
+ ... (112 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/271.css` (Changed code · before: `L4` → after: `L131-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-69a4f3f8284d73bc423cace7a4f63bbe8d3e74929de52b3fd3f786e88c41156fR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-69a4f3f8284d73bc423cace7a4f63bbe8d3e74929de52b3fd3f786e88c41156f) · [After (L131-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/271.css#L131-L184) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/271.css#L4)

```diff
-   height: 100%;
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
+ .NewPlayerDealPopupPanel .NewPlayerDealPopup .NewPlayerDealPopupSub .svg-inline--fa,
+ ... (38 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/271.css` (Changed code · before: `L8` → after: `L188-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-69a4f3f8284d73bc423cace7a4f63bbe8d3e74929de52b3fd3f786e88c41156fR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-69a4f3f8284d73bc423cace7a4f63bbe8d3e74929de52b3fd3f786e88c41156f) · [After (L188-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/271.css#L188-L645) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/271.css#L8)

```diff
- .CharCustomisationBody .CharCustomisationBodyInner {
+ .NewPlayerDealPopupPanel .NewPlayerDealPopup .NewPlayerDealPacks .NewPlayerDealPack {
+   animation: newPlayerDealSlide .35s cubic-bezier(.2, .9, .3, 1) .28s backwards;
+   background: rgba(57, 73, 128, .4);
+   isolation: isolate
+ }
+ 
+ @media(prefers-reduced-motion:reduce) {
+   .NewPlayerDealPopupPanel .NewPlayerDealPopup .NewPlayerDealPacks .NewPlayerDealPack {
+     animation: none
+   }
+ }
+ 
+ .NewPlayerDealPopupPanel .NewPlayerDealPopup .NewPlayerDealPacks .NewPlayerDealPack~.NewPlayerDealPack {
+   animation-delay: .36s
+ }
+ 
+ ... (442 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/271.css` (Changed code · before: `L11-L13` → after: `L656-L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-69a4f3f8284d73bc423cace7a4f63bbe8d3e74929de52b3fd3f786e88c41156fR656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-69a4f3f8284d73bc423cace7a4f63bbe8d3e74929de52b3fd3f786e88c41156f) · [After (L656-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/271.css#L656-L896) · [Before (L11-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/271.css#L11-L13)

```diff
-   flex-grow: 1;
-   min-height: 0;
-   position: relative;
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
+ ... (225 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/271.css` (Changed code · before: `L17-L75` → after: `L900-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-69a4f3f8284d73bc423cace7a4f63bbe8d3e74929de52b3fd3f786e88c41156fR900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-69a4f3f8284d73bc423cace7a4f63bbe8d3e74929de52b3fd3f786e88c41156f) · [After (L900-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/271.css#L900-L901) · [Before (L17-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/271.css#L17-L75)

```diff
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper {
-   box-sizing: border-box;
-   flex-shrink: 0;
-   height: 100%;
-   isolation: isolate;
-   overflow-y: auto;
-   padding-bottom: 1rem;
-   scrollbar-gutter: stable;
-   width: 46rem
- }
- 
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CharCustomisationSection {
-   content-visibility: auto;
-   contain-intrinsic-size: auto 40rem;
-   padding: 0 1.4rem 1rem
- }
- ... (43 more removed lines; see GitHub link above)
+ .NewPlayerDealBanner .NewPlayerDealBannerHead {
+   align-items: flex-start;
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/271.css` (Changed code · before: `L78-L93` → after: `L904-L945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-69a4f3f8284d73bc423cace7a4f63bbe8d3e74929de52b3fd3f786e88c41156fR904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-69a4f3f8284d73bc423cace7a4f63bbe8d3e74929de52b3fd3f786e88c41156f) · [After (L904-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/271.css#L904-L945) · [Before (L78-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/271.css#L78-L93)

```diff
-   gap: .25rem;
-   margin-bottom: .5rem;
-   padding: .5rem .75rem;
-   width: 100%
- }
- 
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .EmoteLoadoutSummary .EmoteLoadoutSummaryText {
-   font-size: 1.4rem
- }
- 
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .EmoteLoadoutSummary .EmoteLoadoutSummaryHint {
-   color: #d2d2d2;
-   font-size: 1.1rem
- }
- 
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CharCustomisationActions {
+   gap: .35rem
+ }
+ 
+ .NewPlayerDealBanner .NewPlayerDealBannerHead .NewPlayerDealBannerTitle {
+   font-size: 1.8rem;
+   font-weight: 900;
+   line-height: 1.1;
+   text-shadow: -1px -1px 0 #171d33, -1px 0 0 #171d33, -1px 1px 0 #171d33, 0 -1px 0 #171d33, 0 0 0 #171d33, 0 1px 0 #171d33, 1px -1px 0 #171d33, 1px 0 0 #171d33, 1px 1px 0 #171d33
+ }
+ 
+ .NewPlayerDealBanner .NewPlayerDealBannerHead .NewPlayerDealBannerTitle .svg-inline--fa,
+ .NewPlayerDealBanner .NewPlayerDealBannerHead .NewPlayerDealBannerTitle.svg-inline--fa {
+   paint-order: stroke fill
+ }
+ 
+ .NewPlayerDealBanner .NewPlayerDealBannerHead .NewPlayerDealBannerTitle .svg-inline--fa path:only-of-type,
+ ... (26 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/271.css` (Changed code · before: `L95-L156` → after: `L947-L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-69a4f3f8284d73bc423cace7a4f63bbe8d3e74929de52b3fd3f786e88c41156fR947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-69a4f3f8284d73bc423cace7a4f63bbe8d3e74929de52b3fd3f786e88c41156f) · [After (L947-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/271.css#L947-L1010) · [Before (L95-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/271.css#L95-L156)

```diff
-   display: flex;
-   gap: 1rem;
-   justify-content: center;
-   padding-bottom: 1rem;
-   width: 100%
- }
- 
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CharCustomisationGroup {
-   background-color: rgba(57, 73, 128, .4);
-   border: .3rem solid #394980;
-   font-size: .8rem;
-   margin-bottom: .5rem;
-   overflow: hidden;
-   position: relative
- }
- 
- ... (46 more removed lines; see GitHub link above)
+   align-items: safe center
+ }
+ 
+ @media(orientation:portrait)and (max-width:600px) {
+   .NewPlayerDealBanner {
+     gap: .5rem;
+     grid-template-columns: minmax(0, 1fr);
+     grid-template-rows: auto 1fr;
+     padding: .6rem .6rem .9rem
+   }
+ 
+   .NewPlayerDealBanner .NewPlayerDealBannerHead {
+     align-items: center;
+     flex-direction: row;
+     flex-wrap: wrap;
+     gap: .3rem .6rem
+ ... (48 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/271.css` (Changed code · before: `L160-L180` → after: `L1014-L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-69a4f3f8284d73bc423cace7a4f63bbe8d3e74929de52b3fd3f786e88c41156fR1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-69a4f3f8284d73bc423cace7a4f63bbe8d3e74929de52b3fd3f786e88c41156f) · [After (L1014-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/271.css#L1014-L1018) · [Before (L160-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/271.css#L160-L180)

```diff
-   justify-content: center;
-   padding-bottom: .3rem;
-   width: 100%
- }
- 
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CharCustomisationSectionItems .CharCustomPartWrapper.EmoteCustomPartWrapper .EmoteCustomPart .EmoteCustomPartIcon {
-   aspect-ratio: 1/1;
-   background-position: 50%;
-   background-repeat: no-repeat;
-   background-size: contain;
-   width: 100%
- }
- 
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CharCustomisationSectionItems .CharCustomPartWrapper.EmoteCustomPartWrapper .EmoteCustomPart .EmoteCustomPartLabel {
-   color: #ffce5b;
-   font-size: 1rem;
- ... (5 more removed lines; see GitHub link above)
+   gap: 1rem
+ }
+ 
+ .NewPlayerDealAdded .NewPlayerDealAddedHead {
+   align-items: center;
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/271.css` (Changed code · before: `L182-L187` → after: `L1020-L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-69a4f3f8284d73bc423cace7a4f63bbe8d3e74929de52b3fd3f786e88c41156fR1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-69a4f3f8284d73bc423cace7a4f63bbe8d3e74929de52b3fd3f786e88c41156f) · [After (L1020-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/271.css#L1020-L1037) · [Before (L182-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/271.css#L182-L187)

```diff
-   height: 2.5rem;
-   justify-content: center;
-   width: 100%
- }
- 
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CharCustomisationSectionItems .CharCustomPartWrapper.EmoteCustomPartWrapper .EmoteCustomPartToggleContainer .EmoteCustomPartSlotBadge {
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
+   width: 12rem
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.NewPlayerDealGiftNoticePopup {
+   white-space: normal
+ }
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/271.css` (Changed code · before: `L347-L411` → after: `L1041-L1065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-69a4f3f8284d73bc423cace7a4f63bbe8d3e74929de52b3fd3f786e88c41156fR1041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-69a4f3f8284d73bc423cace7a4f63bbe8d3e74929de52b3fd3f786e88c41156f) · [After (L1041-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/271.css#L1041-L1065) · [Before (L347-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/271.css#L347-L411)

```diff
-   gap: .5rem;
-   position: relative;
-   transition: transform .15s, border-color .15s, background-color .15s
- }
- 
- @media(hover:hover) {
-   .CharCustomisationBody .CharCustomisationBodyInner .CharacterPresetsGrid .CharacterPresetCard:hover {
-     transform: scale(1.05)
-   }
- }
- 
- .CharCustomisationBody .CharCustomisationBodyInner .CharacterPresetsGrid .CharacterPresetCard.pad-focused {
-   transform: scale(1.05)
- }
- 
- .CharCustomisationBody .CharCustomisationBodyInner .CharacterPresetsGrid .CharacterPresetCard.CharacterPresetCardActive {
- ... (49 more removed lines; see GitHub link above)
+   gap: .8rem;
+   min-width: 18rem
+ }
+ 
+ .NewPlayerDealGiftNotice .NewPlayerDealGiftNoticeRows {
+   grid-gap: .4rem 1.2rem;
+   align-items: center;
+   display: grid;
+   font-size: 1.2rem;
+   font-weight: 800;
+   gap: .4rem 1.2rem;
+   grid-template-columns: auto auto;
+   text-align: left
+ }
+ 
+ .NewPlayerDealGiftNotice .NewPlayerDealGiftNoticeRows .PremiumCurrencyAmount {
+ ... (9 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/326.css` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/css/326.css` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-66d6880113627d1b6bf2e6b38bae09de4b3f1cf558364736a0b85ff2cace4406)

#### 1. `bundles/preprod.bloxd.io/chunks/css/326.css` (Changed code · before: `L1-L27` → after: `L1-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-66d6880113627d1b6bf2e6b38bae09de4b3f1cf558364736a0b85ff2cace4406R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-66d6880113627d1b6bf2e6b38bae09de4b3f1cf558364736a0b85ff2cace4406) · [After (L1-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/326.css#L1-L212) · [Before (L1-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/326.css#L1-L27)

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
+ ... (196 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/335.css` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/css/335.css` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3fef8c4bdeef26d03718e523904ba61dbdc2f41d14b9c9ddbbb3ba4818eda744)

#### 1. `bundles/preprod.bloxd.io/chunks/css/335.css` (Changed code · before: `L1-L6` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3fef8c4bdeef26d03718e523904ba61dbdc2f41d14b9c9ddbbb3ba4818eda744R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3fef8c4bdeef26d03718e523904ba61dbdc2f41d14b9c9ddbbb3ba4818eda744) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/335.css#L1-L2) · [Before (L1-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/335.css#L1-L6)

```diff
- .PromptGenericPopup.SeasonPassRewardsCreditedPopup {
-   align-items: center;
-   display: flex;
-   flex-direction: column;
-   max-width: min(90vw, 30rem);
-   text-align: center
+ .CodeInsertFlash {
+   animation: CodeInsertFlash 1.5s ease-out forwards
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/335.css` (Changed code · before: `L9-L18` → after: `L5-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3fef8c4bdeef26d03718e523904ba61dbdc2f41d14b9c9ddbbb3ba4818eda744R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-3fef8c4bdeef26d03718e523904ba61dbdc2f41d14b9c9ddbbb3ba4818eda744) · [After (L5-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/335.css#L5-L6) · [Before (L9-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/335.css#L9-L18)

```diff
- .PromptGenericPopup.SeasonPassRewardsCreditedPopup .SeasonPassRewardsCreditedList {
-   color: #ffce5b;
-   display: flex;
-   flex-direction: column;
-   font-size: 1.3rem;
-   font-weight: 800;
-   gap: .3rem;
-   list-style: none;
-   margin: .75rem 0 0;
-   padding: 0
+ .CodeEditorLight .CodeInsertFlash {
+   animation-name: CodeInsertFlashLight
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/clientGame-plots-plotsClient.css` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/css/clientGame-plots-plotsClient.css` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fb42f2d0c4857cfa5f89dadbfa7befe4fcf7c1b9dbf92935b0430a7dd5be8c35)

#### 1. `bundles/preprod.bloxd.io/chunks/css/clientGame-plots-plotsClient.css` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fb42f2d0c4857cfa5f89dadbfa7befe4fcf7c1b9dbf92935b0430a7dd5be8c35R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-fb42f2d0c4857cfa5f89dadbfa7befe4fcf7c1b9dbf92935b0430a7dd5be8c35) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/clientGame-plots-plotsClient.css#L28) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/clientGame-plots-plotsClient.css#L28)

```diff
-   margin: 0 calc(.5rem + env(safe-area-inset-right)) 0 0;
+   margin: 0 .5rem 0 0;
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/clientGame-secretSanta-secretSantaClient.css` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/css/clientGame-secretSanta-secretSantaClient.css` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-14e7dd7c7754d72f5d4ee0389e5eea26a039cca53b06c90a5720238e161e0c03)

#### 1. `bundles/preprod.bloxd.io/chunks/css/clientGame-secretSanta-secretSantaClient.css` (Changed code · before: `L2246-L2249` → after: `L2246-L2249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-14e7dd7c7754d72f5d4ee0389e5eea26a039cca53b06c90a5720238e161e0c03R2246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-14e7dd7c7754d72f5d4ee0389e5eea26a039cca53b06c90a5720238e161e0c03) · [After (L2246-L2249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/clientGame-secretSanta-secretSantaClient.css#L2246-L2249) · [Before (L2246-L2249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/clientGame-secretSanta-secretSantaClient.css#L2246-L2249)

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

#### 2. `bundles/preprod.bloxd.io/chunks/css/clientGame-secretSanta-secretSantaClient.css` (Changed code · before: `L2268` → after: `L2268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-14e7dd7c7754d72f5d4ee0389e5eea26a039cca53b06c90a5720238e161e0c03R2268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-14e7dd7c7754d72f5d4ee0389e5eea26a039cca53b06c90a5720238e161e0c03) · [After (L2268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/clientGame-secretSanta-secretSantaClient.css#L2268) · [Before (L2268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/clientGame-secretSanta-secretSantaClient.css#L2268)

```diff
-   box-shadow: inset 0 0 0 var(--boxRimWidth) var(--boxRimColour), 0 max(0px, -1*var(--boxOffset)) 0 calc(var(--boxEdgeWidth)*-1) var(--boxStripColour), 0 max(0px, -1*var(--boxOffset)) 0 0 var(--boxEdgeColour), var(--oldUiDropShadow, 0 0 transparent);
+   box-shadow: inset 0 0 0 var(--boxRimWidth) var(--boxRimColour), 0 max(0px, -1*var(--boxOffset)) 0 calc(var(--boxEdgeWidth)*-1) var(--boxStripColour), 0 max(0px, -1*var(--boxOffset)) 0 0 var(--boxEdgeColour);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/clientGame-shooting-shootingClient.css` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/css/clientGame-shooting-shootingClient.css` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-187321c4cb49994baf553cc70d7417900be55d22fc588aaac949cb74ce73a51a)

#### 1. `bundles/preprod.bloxd.io/chunks/css/clientGame-shooting-shootingClient.css` (Changed code · before: `L560` → after: `L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-187321c4cb49994baf553cc70d7417900be55d22fc588aaac949cb74ce73a51aR560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-187321c4cb49994baf553cc70d7417900be55d22fc588aaac949cb74ce73a51a) · [After (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/clientGame-shooting-shootingClient.css#L560) · [Before (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/clientGame-shooting-shootingClient.css#L560)

```diff
-   box-shadow: 0 0 1rem rgba(255, 185, 20, .45), inset 0 0 0 var(--boxRimWidth) var(--boxRimColour), 0 max(0px, -1*var(--boxOffset)) 0 calc(var(--boxEdgeWidth)*-1) var(--boxStripColour), 0 max(0px, -1*var(--boxOffset)) 0 0 var(--boxEdgeColour), var(--oldUiDropShadow, 0 0 transpare … [truncated]
+   box-shadow: 0 0 1rem rgba(255, 185, 20, .45), inset 0 0 0 var(--boxRimWidth) var(--boxRimColour), 0 max(0px, -1*var(--boxOffset)) 0 calc(var(--boxEdgeWidth)*-1) var(--boxStripColour), 0 max(0px, -1*var(--boxOffset)) 0 0 var(--boxEdgeColour);
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/clientGame-shooting-shootingClient.css` (Changed code · before: `L793-L801` → after: `L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-187321c4cb49994baf553cc70d7417900be55d22fc588aaac949cb74ce73a51aR793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-187321c4cb49994baf553cc70d7417900be55d22fc588aaac949cb74ce73a51a) · [After (L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/clientGame-shooting-shootingClient.css#L793) · [Before (L793-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/clientGame-shooting-shootingClient.css#L793-L801)

```diff
-   --boxEdgeWidth: var(--oldUiEdge, 1px);
-   --boxRimWidth: var(--oldUiFlat, 0.15rem);
-   --boxStripDepth: var(--oldUiFlat, calc(0.25rem - 1px));
-   --boxLift: var(--oldUiFlat, 0.15rem);
-   --boxSink: min(0.15rem, var(--boxStripDepth));
-   --boxEdgeColour: #101010;
-   --boxRimColour: hsla(0, 0%, 96%, .12);
-   --boxStripColour: #1d2540;
-   --boxOffset: 0px;
+   --boxBackground: rgba(40, 51, 90, .85);
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/clientGame-shooting-shootingClient.css` (Changed code · before: `L825` → after: `L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-187321c4cb49994baf553cc70d7417900be55d22fc588aaac949cb74ce73a51aR804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-187321c4cb49994baf553cc70d7417900be55d22fc588aaac949cb74ce73a51a) · [After (L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/clientGame-shooting-shootingClient.css#L804) · [Before (L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/clientGame-shooting-shootingClient.css#L825)

```diff
-   box-shadow: 0 0 1rem rgba(255, 185, 20, .45), inset 0 0 0 var(--boxRimWidth) var(--boxRimColour), 0 max(0px, -1*var(--boxOffset)) 0 calc(var(--boxEdgeWidth)*-1) var(--boxStripColour), 0 max(0px, -1*var(--boxOffset)) 0 0 var(--boxEdgeColour), var(--oldUiDropShadow, 0 0 transpare … [truncated]
+   box-shadow: 0 0 1rem rgba(255, 185, 20, .45), inset 0 0 0 var(--boxRimWidth) var(--boxRimColour), 0 max(0px, -1*var(--boxOffset)) 0 calc(var(--boxEdgeWidth)*-1) var(--boxStripColour), 0 max(0px, -1*var(--boxOffset)) 0 0 var(--boxEdgeColour)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/clientGame-skyblock-skyblockClient.css` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/css/clientGame-skyblock-skyblockClient.css` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-254418f2ca63648b828aeee69e3dd86e0828a823e0a5f4acdcfce0eea8ca13e6)

#### 1. `bundles/preprod.bloxd.io/chunks/css/clientGame-skyblock-skyblockClient.css` (Changed code · before: `L7304-L7305` → after: `L7304-L7305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-254418f2ca63648b828aeee69e3dd86e0828a823e0a5f4acdcfce0eea8ca13e6R7304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-254418f2ca63648b828aeee69e3dd86e0828a823e0a5f4acdcfce0eea8ca13e6) · [After (L7304-L7305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/css/clientGame-skyblock-skyblockClient.css#L7304-L7305) · [Before (L7304-L7305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/css/clientGame-skyblock-skyblockClient.css#L7304-L7305)

```diff
-   bottom: 5.5rem;
-   left: 1rem;
+   bottom: calc(5.25rem + var(--hud-inset-bottom));
+   left: calc(.75rem + var(--hud-inset-left));
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/100.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/100.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/100.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/100.js#L4)

```diff
-   41278: (xx, Ex, Hx) => {
+   41069: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/100.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/100.js#L6)

```diff
-       c: () => Kx
+       b: () => dT
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/101.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/101.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/101.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/101.js#L4)

```diff
-   41281: (xx, Ex, Hx) => {
+   41074: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L6-L12` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/101.js#L6-L12) · [Before (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/101.js#L6-L12)

```diff
-         c: () => fx,
-         f: () => rx,
-         j: () => Bx,
-         l: () => vx,
-         p: () => ax,
-         r: () => Sx
-       }), 52 == Hx.j) var Kx = Hx(41290);
+         b: () => GT,
+         e: () => yT,
+         i: () => xT,
+         k: () => rT,
+         n: () => uT,
+         p: () => ST
+       }), 52 == NT.j) var dT = NT(41081);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L148` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/101.js#L148) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/101.js#L148)

```diff
-           describe: xx => `${Ax(.06*xx)} less damage taken`
+           describe: TT => `${XT(.06*TT)} less damage taken`
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/101.js#L153) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/101.js#L153)

```diff
-           describe: xx => `Mobs you slay drop ${Math.round(4*xx)}+ extra coins`
+           describe: TT => `Mobs you slay drop ${Math.round(4*TT)}+ extra coins`
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L159` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/101.js#L159) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/101.js#L159)

```diff
-           describe: xx => `${Ax(.12*xx)} chance to strike for +60% damage`
+           describe: TT => `${XT(.12*TT)} chance to strike for +60% damage`
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L164` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/101.js#L164) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/101.js#L164)

```diff
-           describe: xx => `+${Ax(.2*xx)} damage to bosses`
+           describe: TT => `+${XT(.2*TT)} damage to bosses`
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L171` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/101.js#L171) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/101.js#L171)

```diff
-           describe: xx => `${Ax(.15*xx)} chance to leave a fire pool under the mob that burns for 3s`
+           describe: TT => `${XT(.15*TT)} chance to leave a fire pool under the mob that burns for 3s`
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L176` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/101.js#L176) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/101.js#L176)

```diff
-           describe: xx => `Heal ${Ax(.06*xx)} of the damage you deal`
+           describe: TT => `Heal ${XT(.06*TT)} of the damage you deal`
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L183` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/101.js#L183) · [Before (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/101.js#L183)

```diff
-           describe: xx => `${Ax(.1*xx)} chance to call a falling star that hits nearby mobs and slows them`
+           describe: TT => `${XT(.1*TT)} chance to call a falling star that hits nearby mobs and slows them`
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L228` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/101.js#L228) · [Before (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/101.js#L228)

```diff
-       jx = 52 == Hx.j ? Kx.b : null,
+       FT = 52 == NT.j ? dT.c : null,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L232` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/101.js#L232) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/101.js#L232)

```diff
-       return `${xx} ${Ex}`
+       return `${TT} ${wT}`
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L242` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/101.js#L242) · [Before (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/101.js#L242)

```diff
-       return `${Yx}${Ex.toLowerCase()}-${Hx.toLowerCase()}-${Kx.toLowerCase()}`
+       return `${RT}${wT.toLowerCase()}-${NT.toLowerCase()}-${dT.toLowerCase()}`
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L272` → after: `L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/101.js#L272) · [Before (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/101.js#L272)

```diff
-         } = xx, wx = Bx, Dx = ax === Qx && Qx === nx, Fx = tx((1 + wx[ax].bladeDamage) * (Dx ? 1 + hx : 1)), Xx = null !== (Hx = Ex.damageMultiplier) && void 0 !== Hx ? Hx : Fx, qx = null !== (Kx = Ex.cooldownMultiplier) && void 0 !== Kx ? Kx : wx[nx].handleCooldown, gx = null != … [truncated]
+         } = TT, gT = xT, eT = uT === lT && lT === bT, LT = kT((1 + gT[uT].bladeDamage) * (eT ? 1 + mT : 1)), ET = null !== (NT = wT.damageMultiplier) && void 0 !== NT ? NT : LT, iT = null !== (dT = wT.cooldownMultiplier) && void 0 !== dT ? dT : gT[bT].handleCooldown, cT = null != … [truncated]
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L278` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/101.js#L278) · [Before (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/101.js#L278)

```diff
-             null !== vx && (Ex[vx] = (null !== (Kx = Ex[vx]) && void 0 !== Kx ? Kx : 0) + cx[ox], Hx[vx] = (null !== (rx = Hx[vx]) && void 0 !== rx ? rx : 0) + 1)
+             null !== rT && (wT[rT] = (null !== (dT = wT[rT]) && void 0 !== dT ? dT : 0) + oT[YT], NT[rT] = (null !== (yT = NT[rT]) && void 0 !== yT ? yT : 0) + 1)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L281` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/101.js#L281) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/101.js#L281)

```diff
-             const xx = 3 === Hx[vx] ? px : 2 === Hx[vx] ? Tx : 1;
+             const TT = 3 === NT[rT] ? hT : 2 === NT[rT] ? VT : 1;
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L285` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/101.js#L285) · [Before (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/101.js#L285)

```diff
-         }(xx), yx = null !== (Sx = Ex.ability) && void 0 !== Sx ? Sx : null, Ux = void 0 !== Ex.name, kx = null !== (Gx = Ex.name) && void 0 !== Gx ? Gx : Dx ? `Pure ${ax} Sword` : `${wx[Qx].epithet} ${ax} Sword`, Mx = null !== (ux = Ex.lore) && void 0 !== ux ? ux : `Forged by th … [truncated]
+         }(TT), qT = null !== (ST = wT.ability) && void 0 !== ST ? ST : null, zT = void 0 !== wT.name, sT = null !== (DT = wT.name) && void 0 !== DT ? DT : eT ? `Pure ${uT} Sword` : `${gT[lT].epithet} ${uT} Sword`, aT = null !== (MT = wT.lore) && void 0 !== MT ? MT : `Forged by th … [truncated]
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L294-L298` → after: `L294-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L294-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/101.js#L294-L298) · [Before (L294-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/101.js#L294-L298)

```diff
-         1 !== Xx && Lx.push(`${bx(Xx-1)} damage`);
-         1 !== qx && Lx.push(`${Ax(1/qx-1)} faster strikes`);
-         1 !== gx && Lx.push(`${bx(gx-1)} knockback`);
-         Vx > 0 && Lx.push(`+${Vx} reach`);
-         Ix > 0 && Lx.push(`${Ax(Ix)} less damage taken while held`);
+         1 !== ET && JT.push(`${UT(ET-1)} damage`);
+         1 !== iT && JT.push(`${XT(1/iT-1)} faster strikes`);
+         1 !== cT && JT.push(`${UT(cT-1)} knockback`);
+         KT > 0 && JT.push(`+${KT} reach`);
+         jT > 0 && JT.push(`${XT(jT)} less damage taken while held`);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L300-L301` → after: `L300-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L300-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/101.js#L300-L301) · [Before (L300-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/101.js#L300-L301)

```diff
-         for (const vx of Object.keys(lx)) Ox.push(`${Px[vx].name}: ${Px[vx].describe(lx[vx])}`);
-         null !== yx && Ox.push(`${Zx[yx].name}: ${Zx[yx].description}`);
+         for (const rT of Object.keys(PT)) OT.push(`${WT[rT].name}: ${WT[rT].describe(PT[rT])}`);
+         null !== qT && OT.push(`${BT[qT].name}: ${BT[qT].description}`);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L322` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/101.js#L322) · [Before (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/101.js#L322)

```diff
-       }(Kx, null !== (Ex = Hx[rx]) && void 0 !== Ex ? Ex : {});
+       }(dT, null !== (wT = NT[yT]) && void 0 !== wT ? wT : {});
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/101.js` (Changed code · before: `L335-L339` → after: `L335-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6eR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5d68e07e781a7e42a43c8ba594fdcd129d4585291cb3dc43a35e9505fa472f6e) · [After (L335-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/101.js#L335-L339) · [Before (L335-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/101.js#L335-L339)

```diff
-       return `${Math.round(100*xx)}%`
-     }
- 
-     function bx(xx) {
-       return `${xx>=0?"+":""}${Ax(xx)}`
+       return `${Math.round(100*TT)}%`
+     }
+ 
+     function UT(TT) {
+       return `${TT>=0?"+":""}${XT(TT)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/102.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/102.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860)

#### 1. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/102.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/102.js#L4)

```diff
-   41303: (xx, Ex, Hx) => {
+   41090: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/102.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/102.js#L6)

```diff
-       c: () => fx,
+       e: () => GT,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L18` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/102.js#L18) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/102.js#L18)

```diff
-       return `Car Dash ${xx} Silhouette`
+       return `Car Dash ${TT} Silhouette`
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/102.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/102.js#L26)

```diff
-       return `INTERNAL_MESH_Dash ${xx.replace(/^Car Dash /,"")}`
+       return `INTERNAL_MESH_Dash ${TT.replace(/^Car Dash /,"")}`
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/102.js#L31) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/102.js#L31)

```diff
-       return `Car Dash Driver ${xx}`
+       return `Car Dash Driver ${TT}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/103.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/103.js` (66 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78)

#### 1. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L4)

```diff
-   6980: (xx, Ex, Hx) => {
+   7068: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L8-L11)

```diff
-     var Kx = Hx(25),
-       rx = Hx(30),
-       vx = Hx(1513),
-       Bx = Hx(2888);
+     var dT = NT(26),
+       yT = NT(32),
+       rT = NT(1538),
+       xT = NT(1608);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L16` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L16) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L16)

```diff
-       return "visible" === document.visibilityState && "inGame" === Kx.d.get("gameState") && (0, vx.r)()
+       return "visible" === document.visibilityState && "inGame" === dT.b.get("gameState") && (0, rT.r)()
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L20)

```diff
-       (0, Bx.s)() || function(xx, Ex, Hx) {
+       (0, xT.p)() || function(TT, wT, NT) {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L27) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L27)

```diff
-           xx(`saved for the player after ${ox/1e3} s of play`), (0, Bx.G)(), rx.l.ap("chat", {
+           TT(`saved for the player after ${YT/1e3} s of play`), (0, xT.J)(), yT.h.Xh("chat", {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L39` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L39) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L39)

```diff
-   42384: (xx, Ex, Hx) => {
+   42143: (TT, wT, NT) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L42-L44` → after: `L42-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L42-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L42-L44) · [Before (L42-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L42-L44)

```diff
-       d: () => Yx,
-       f: () => Ax,
-       g: () => tx
+       c: () => RT,
+       g: () => XT,
+       j: () => kT
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L46-L49` → after: `L46-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L46-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L46-L49) · [Before (L46-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L46-L49)

```diff
-     var Kx = Hx(6980),
-       rx = Hx(11533),
-       vx = Hx(2888),
-       Bx = Hx(7158);
+     var dT = NT(7068),
+       yT = NT(11539),
+       rT = NT(1608),
+       xT = NT(7252);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L62) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L62)

```diff
-       return xx === Bx.Lb.Waiting ? 3e4 : 5e3
+       return TT === xT.Rb.Waiting ? 3e4 : 5e3
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L130` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L130) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L130)

```diff
-         return "shown" === (null === Kx || void 0 === Kx ? void 0 : Kx.end) && Kx.endedAt >= Ex.since ? (this.staleChunks.delete(xx), void this.staleLine(`stale mesh (${xx}) fixed after ${fx(Hx-Ex.since)} s: job ${Kx.jobId} shown`)) : Ex.emptiedAt > 0 ? (this.staleChunks.delete(x … [truncated]
+         return "shown" === (null === dT || void 0 === dT ? void 0 : dT.end) && dT.endedAt >= wT.since ? (this.staleChunks.delete(TT), void this.staleLine(`stale mesh (${TT}) fixed after ${GT(NT-wT.since)} s: job ${dT.jobId} shown`)) : wT.emptiedAt > 0 ? (this.staleChunks.delete(T … [truncated]
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L151` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L151) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L151)

```diff
-         return ` | audit: ${Ex.stale} stale, ${Ex.due} due of ${Ex.checked} chunks${Hx>0?`, ${Hx} stale unlisted`:""}${Kx}`
+         return ` | audit: ${wT.stale} stale, ${wT.due} due of ${wT.checked} chunks${NT>0?`, ${NT} stale unlisted`:""}${dT}`
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L154-L155` → after: `L154-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L154-L155) · [Before (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L154-L155)

```diff
-         const Kx = Object.keys(ox).filter((xx => 0 !== (Ex.flags & Bx.Lb[xx]))).map((xx => `, ${ox[xx]}`)),
-           rx = Ex.shown < 0 ? "no mesh on screen" : `mesh on screen v${Ex.shown}`,
+         const dT = Object.keys(YT).filter((TT => 0 !== (wT.flags & xT.Rb[TT]))).map((TT => `, ${YT[TT]}`)),
+           yT = wT.shown < 0 ? "no mesh on screen" : `mesh on screen v${wT.shown}`,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L157-L159` → after: `L157-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L157-L159) · [Before (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L157-L159)

```diff
-           cx = xx => `${fx(Hx-xx)} s ago`,
-           Tx = void 0 === vx ? "no job seen" : `last job ${vx.jobId} sent ${cx(vx.sentAt)}` + (vx.receivedAt > 0 ? `, back ${cx(vx.receivedAt)}` : ", not back") + (null !== vx.end ? `, ${vx.end} ${cx(vx.endedAt)}` : "");
-         return `stale mesh (${xx}) for ${fx(Hx-Ex.since)} s: voxels v${Ex.version}, ${rx}${Kx.join("")} | ${Tx}`
+           oT = TT => `${GT(NT-TT)} s ago`,
+           VT = void 0 === rT ? "no job seen" : `last job ${rT.jobId} sent ${oT(rT.sentAt)}` + (rT.receivedAt > 0 ? `, back ${oT(rT.receivedAt)}` : ", not back") + (null !== rT.end ? `, ${rT.end} ${oT(rT.endedAt)}` : "");
+         return `stale mesh (${TT}) for ${GT(NT-wT.since)} s: voxels v${wT.version}, ${yT}${dT.join("")} | ${VT}`
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L172` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L172) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L172)

```diff
-       return `${xx},${Ex},${Hx}`
+       return `${TT},${wT},${NT}`
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L176` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L176) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L176)

```diff
-         this.remote = (0, vx.s)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new Tx((xx => {
+         this.remote = (0, rT.p)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new VT((TT => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L182` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L182) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L182)

```diff
-         const Kx = null !== (Hx = this.pending.get(xx)) && void 0 !== Hx ? Hx : [];
+         const dT = null !== (NT = this.pending.get(TT)) && void 0 !== NT ? NT : [];
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L201` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L201) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L201)

```diff
-         for (const fx of null !== (ox = this.pending.get(xx)) && void 0 !== ox ? ox : []) {
+         for (const GT of null !== (YT = this.pending.get(TT)) && void 0 !== YT ? YT : []) {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L216` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L216) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L216)

```diff
-         for (const vx of null !== (rx = this.pending.get(xx)) && void 0 !== rx ? rx : []) {
+         for (const rT of null !== (yT = this.pending.get(TT)) && void 0 !== yT ? yT : []) {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L246` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L246) · [Before (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L246)

```diff
-         this.staleMeshes.recordsLost(), this.line(`${xx} core records lost to a full log`)
+         this.staleMeshes.recordsLost(), this.line(`${TT} core records lost to a full log`)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L250` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L250) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L250)

```diff
-           if (200 === Px && (Px++, (0, vx.m)("remesh", "line cap (200) reached: no more remesh lines this page")), Px > 200) return;
+           if (200 === WT && (WT++, (0, rT.h)("remesh", "line cap (200) reached: no more remesh lines this page")), WT > 200) return;
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L252` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L252) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L252)

```diff
-         }(0, vx.m)("remesh", xx)
+         }(0, rT.h)("remesh", TT)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L274` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L274) · [Before (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L274)

```diff
-         if (this.edits[this.nextEdit] = rx, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(rx.totalMs), this.Dp(1), rx.totalMs < this.outlierMs || ++this.outliers > 5) return;
+         if (this.edits[this.nextEdit] = yT, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(yT.totalMs), this.Kh(1), yT.totalMs < this.outlierMs || ++this.outliers > 5) return;
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L276` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L276) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L276)

```diff
-         this.line(`slow edit (${xx}) shown in ${vx(rx.totalMs)} ms: slot ${vx(rx.slotMs)}, worker ${vx(rx.workerMs)} (${rx.ahead} ahead, ${rx.inFlight}/${rx.capacity} in flight; job ${vx(rx.jobMs)}), apply ${vx(rx.applyMs)}`)
+         this.line(`slow edit (${TT}) shown in ${rT(yT.totalMs)} ms: slot ${rT(yT.slotMs)}, worker ${rT(yT.workerMs)} (${yT.ahead} ahead, ${yT.inFlight}/${yT.capacity} in flight; job ${rT(yT.jobMs)}), apply ${rT(yT.applyMs)}`)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L282` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L282) · [Before (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L282)

```diff
-           this.gaveUp += Kx.length - Ex.length, this.Dp(Kx.length - Ex.length), Ex.length > 0 ? this.pending.set(Hx, Ex) : this.pending.delete(Hx)
+           this.gaveUp += dT.length - wT.length, this.Kh(dT.length - wT.length), wT.length > 0 ? this.pending.set(NT, wT) : this.pending.delete(NT)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L289` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L289) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L289)

```diff
-           this.line(`${Math.round(this.frames/Ex)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,rx.f)(Hx,.5))} max ${Math.round((0,rx.f)(Hx,1)) … [truncated]
+           this.line(`${Math.round(this.frames/wT)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,yT.e)(NT,.5))} max ${Math.round((0,yT.e)(NT,1)) … [truncated]
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L296) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L296)

```diff
-           return `${xx}: p50 ${Math.round((0,rx.f)(Ex,.5))} p90 ${Math.round((0,rx.f)(Ex,.9))} max ${Math.round((0,rx.f)(Ex,1))}`
+           return `${TT}: p50 ${Math.round((0,yT.e)(wT,.5))} p90 ${Math.round((0,yT.e)(wT,.9))} max ${Math.round((0,yT.e)(wT,1))}`
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L318` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L318) · [Before (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L318)

```diff
-       return dx = xx, (0, vx.s)() || ((0, vx.i)("remesh", (() => xx.dump())), (0, vx.d)("remeshStats", (() => {
+       return AT = TT, (0, rT.p)() || ((0, rT.g)("remesh", (() => TT.dump())), (0, rT.b)("remeshStats", (() => {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L330` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L330) · [Before (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L330)

```diff
-   42390: (xx, Ex, Hx) => {
+   42156: (TT, wT, NT) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L332-L333` → after: `L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L332) · [Before (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L332-L333)

```diff
-       c: () => qx,
-       e: () => gx,
+       b: () => iT,
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L335-L338` → after: `L334-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L334-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L334-L338) · [Before (L335-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L335-L338)

```diff
-       j: () => Vx,
-       n: () => yx,
-       p: () => Ux,
-       r: () => Qx
+       h: () => bT,
+       i: () => KT,
+       m: () => qT,
+       o: () => zT,
+       s: () => lT
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L340-L342` → after: `L340-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L340-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L340-L342) · [Before (L340-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L340-L342)

```diff
-     var Kx = Hx(42396),
-       rx = Hx(63),
-       vx = Hx(16);
+     var dT = NT(42161),
+       yT = NT(60),
+       rT = NT(13);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L359` → after: `L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L359) · [Before (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L359)

```diff
-       return -1 === Ex ? xx : "abcdefghijklmnopqrstuvwxyz" [Ex]
+       return -1 === wT ? TT : "abcdefghijklmnopqrstuvwxyz" [wT]
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L391` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L391) · [Before (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L391)

```diff
-       return hx(Kx, 0, Kx.length, ox) ? rx + vx : rx + (Px ? function(xx) {
+       return mT(dT, 0, dT.length, YT) ? yT + rT : yT + (WT ? function(TT) {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L403` → after: `L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L403) · [Before (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L403)

```diff
-         for (let ox = Ex - Hx === 2 && hx(xx, Kx, Hx - 1, Tx) && -1 !== rx ? rx : Kx; ox < Ex; ox++) Bx += xx[ox];
+         for (let YT = wT - NT === 2 && mT(TT, dT, NT - 1, VT) && -1 !== yT ? yT : dT; YT < wT; YT++) xT += TT[YT];
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L445` → after: `L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L445) · [Before (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L445)

```diff
-       return 0 === Bx(Ex[0], rx.c) ? function(xx, Ex) {
+       return 0 === xT(wT[0], yT.e) ? function(TT, wT) {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L452-L454` → after: `L452-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L452-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L452-L454) · [Before (L452-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L452-L454)

```diff
-           }(xx, Ex)) return "blob:" + rx.c;
-         const Hx = (0, vx.m)(vx.Z, Rx, [tx(xx, Ex)]);
-         return rx.c + (null === Hx ? "" : Hx[1])
+           }(TT, wT)) return "blob:" + yT.e;
+         const NT = (0, rT.p)(rT.U, fT, [kT(TT, wT)]);
+         return yT.e + (null === NT ? "" : NT[1])
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L462` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L462) · [Before (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L462)

```diff
-       const Kx = (0, vx.m)(vx.Z, Gx, [tx(xx, Ex)]),
+       const dT = (0, rT.p)(rT.U, DT, [kT(TT, wT)]),
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L480` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L480) · [Before (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L480)

```diff
-       return (0, Kx.C)(wx(xx, Ex))
+       return (0, dT.A)(gT(TT, wT))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L484` → after: `L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L484) · [Before (L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L484)

```diff
-       const vx = (0, rx.e)(xx);
+       const rT = (0, yT.g)(TT);
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L497` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L497) · [Before (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L497)

```diff
-         Tx = (0, vx.m)(vx.Z, Kx, [xx]);
+         VT = (0, rT.p)(rT.U, dT, [TT]);
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L499` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L499) · [Before (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L499)

```diff
-         const Hx = (0, vx.m)(vx.Z, rx, [Tx[0]]),
+         const NT = (0, rT.p)(rT.U, yT, [VT[0]]),
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L504-L506` → after: `L504-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L504-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L504-L506) · [Before (L504-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L504-L506)

```diff
-             Ex = (0, vx.m)(vx.Z, Zx, [Tx[0]]),
-             Kx = null !== (0, vx.m)(vx.Z, jx, [xx]) ? xx : null === Ex ? null : Ex[1],
-             rx = null === Kx ? null : (0, vx.m)(vx.Z, ox, [Kx]);
+             wT = (0, rT.p)(rT.U, BT, [VT[0]]),
+             dT = null !== (0, rT.p)(rT.U, FT, [TT]) ? TT : null === wT ? null : wT[1],
+             yT = null === dT ? null : (0, rT.p)(rT.U, YT, [dT]);
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L509` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L509) · [Before (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L509)

```diff
-         null !== Hx && (null === fx ? fx = Hx[0] : null === cx && Hx[0] !== fx && (cx = Ax(Tx[0], Hx))), Tx = (0, vx.m)(vx.Z, Kx, [xx])
+         null !== NT && (null === GT ? GT = NT[0] : null === oT && NT[0] !== GT && (oT = XT(VT[0], NT))), VT = (0, rT.p)(rT.U, dT, [TT])
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L511` → after: `L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L511) · [Before (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L511)

```diff
-       return null !== (Hx = cx) && void 0 !== Hx ? Hx : null === fx ? "none" : "own"
+       return null !== (NT = oT) && void 0 !== NT ? NT : null === GT ? "none" : "own"
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L516-L517` → after: `L516-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L516-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L516-L517) · [Before (L516-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L516-L517)

```diff
-       const Hx = (0, vx.m)(vx.Z, Dx, [Ex]);
-       return null === Hx ? xx : xx + ":" + Hx[1] + ":" + Hx[2]
+       const NT = (0, rT.p)(rT.U, eT, [wT]);
+       return null === NT ? TT : TT + ":" + NT[1] + ":" + NT[2]
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L526` → after: `L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L526) · [Before (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L526)

```diff
-         fx = (0, vx.m)(vx.Z, Ex, [xx]);
+         GT = (0, rT.p)(rT.U, wT, [TT]);
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L528-L530` → after: `L528-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L528-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L528-L530) · [Before (L528-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L528-L530)

```diff
-         const cx = (0, vx.m)(vx.Z, Hx, [fx[0]]),
-           Tx = null === cx ? (0, vx.m)(vx.Z, Zx, [fx[0]]) : null,
-           px = null !== Tx && null !== (0, vx.m)(vx.Z, jx, [Tx[1]]) && 0 !== Bx(Tx[1], "wasm:") ? Tx[1] : null;
+         const oT = (0, rT.p)(rT.U, NT, [GT[0]]),
+           VT = null === oT ? (0, rT.p)(rT.U, BT, [GT[0]]) : null,
+           hT = null !== VT && null !== (0, rT.p)(rT.U, FT, [VT[1]]) && 0 !== xT(VT[1], "wasm:") ? VT[1] : null;
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L557` → after: `L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L557) · [Before (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L557)

```diff
-         fx = (0, vx.m)(vx.Z, Ex, [xx])
+         GT = (0, rT.p)(rT.U, wT, [TT])
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L567` → after: `L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L567) · [Before (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L567)

```diff
-       return (0, Kx.g)(Px(Xx(xx).reader, xx))
+       return (0, dT.j)(WT(ET(TT).reader, TT))
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L571` → after: `L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L571) · [Before (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L571)

```diff
-       return (0, Kx.e)(kx(Ex), Xx(xx).frame)
+       return (0, dT.h)(sT(wT), ET(TT).frame)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L578` → after: `L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L578) · [Before (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L578)

```diff
-       return (0, Kx.m)(Hx, Ex)
+       return (0, dT.n)(NT, wT)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L590` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L590) · [Before (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L590)

```diff
-           if (1 === Hx && null !== (0, vx.m)(vx.Z, Ix, [ox])) {
+           if (1 === NT && null !== (0, rT.p)(rT.U, jT, [YT])) {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L600` → after: `L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L600) · [Before (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L600)

```diff
-       return (0, Kx.y)(Px(Xx(Ex).reader, Ex))
+       return (0, dT.v)(WT(ET(wT).reader, wT))
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L611` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L611) · [Before (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L611)

```diff
-       for (let rx = 0; rx <= Hx; rx++) Ex ^= rx === Hx ? xx.length : (0, vx.m)(vx.gb, xx, [rx]), Ex = Ex + (Ex << 1) + (Ex << 4) + (Ex << 7) + (Ex << 8) + (Ex << 24) >>> 0;
+       for (let yT = 0; yT <= NT; yT++) wT ^= yT === NT ? TT.length : (0, rT.p)(rT.bb, TT, [yT]), wT = wT + (wT << 1) + (wT << 4) + (wT << 7) + (wT << 8) + (wT << 24) >>> 0;
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L617` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L617) · [Before (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L617)

```diff
-   42396: (xx, Ex, Hx) => {
+   42161: (TT, wT, NT) => {
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L626` → after: `L625-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L625-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L625-L626) · [Before (L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L626)

```diff
-       g: () => Qx,
+       h: () => gT,
+       j: () => lT,
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L628-L629` → after: `L628-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L628-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L628-L629) · [Before (L628-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L628-L629)

```diff
-       m: () => qx,
-       o: () => ox,
+       n: () => iT,
+       p: () => YT,
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L631` → after: `L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L631) · [Before (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L631)

```diff
-       t: () => vx,
+       r: () => rT,
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L633-L634` → after: `L633-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L633-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L633-L634) · [Before (L633-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L633-L634)

```diff
-       y: () => nx,
-       z: () => fx
+       v: () => bT,
+       w: () => GT
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L658` → after: `L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L658) · [Before (L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L658)

```diff
-       return `~${function(xx){return xx.length<2?xx:":"===xx[1]?xx[0]:xx[0]+xx[1]}(Ex)}~${xx}`
+       return `~${function(TT){return TT.length<2?TT:":"===TT[1]?TT[0]:TT[0]+TT[1]}(wT)}~${TT}`
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L727` → after: `L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L727) · [Before (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L727)

```diff
-       if (rx <= Ex) return `t ${xx}`;
+       if (yT <= wT) return `t ${TT}`;
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L779` → after: `L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L779) · [Before (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L779)

```diff
-   42350: xx => {
+   42110: TT => {
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L782` → after: `L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L782) · [Before (L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L782)

```diff
-   42335: xx => {
+   42097: TT => {
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L785` → after: `L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L785) · [Before (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L785)

```diff
-   42343: xx => {
+   42100: TT => {
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L788` → after: `L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L788) · [Before (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L788)

```diff
-   42326: xx => {
+   42090: TT => {
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L791` → after: `L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/103.js#L791) · [Before (L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/103.js#L791)

```diff
-   42345: xx => {
+   42106: TT => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/104.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/104.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864)

#### 1. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/104.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/104.js#L4)

```diff
-   6999: (xx, Ex, Hx) => {
+   7086: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L10-L12` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/104.js#L8-L12) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/104.js#L10-L12)

```diff
-       k: () => ZH,
-       o: () => PH,
-       r: () => kE
+       j: () => Qw,
+       m: () => iw,
+       p: () => FN,
+       t: () => BN,
+       v: () => aw
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L14` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/104.js#L14) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/104.js#L14)

```diff
-     var Kx = Hx(3139);
+     var dT = NT(3207);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L53` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/104.js#L53) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/104.js#L53)

```diff
-       return xx === `function ${Ex}() { [native code] }` || xx === `function ${Ex}() {\n    [native code]\n}`
+       return TT === `function ${wT}() { [native code] }` || TT === `function ${wT}() {\n    [native code]\n}`
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L107` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/104.js#L107) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/104.js#L107)

```diff
-       qx = xx >= 3 ? Xx : Bx, Fx = xx % 3
+       iT = TT >= 3 ? ET : xT, LT = TT % 3
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L130-L131` → after: `L130-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L130-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/104.js#L130-L131) · [Before (L130-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/104.js#L130-L131)

```diff
-         Kx = Hx.length > zx ? zx : Hx.length,
-         rx = `#${function(xx,Ex){const Hx=qx(kx,Ox,[Ex]);if(null===Hx)return"s";const Kx=Hx[1];if("ProxyObject"===Kx)return"p";if(""!==Kx)return qx(Jx,Kx,["bound "])?"b":"n";try{const Ex=yx(xx,"name"),Hx=void 0!==Ex&&qx(Ux,Ex,["value"])?Ex.value:void 0;return"string"===typeof Hx& … [truncated]
+         dT = NT.length > IT ? IT : NT.length,
+         yT = `#${function(TT,wT){const NT=iT(sT,OT,[wT]);if(null===NT)return"s";const dT=NT[1];if("ProxyObject"===dT)return"p";if(""!==dT)return iT(pT,dT,["bound "])?"b":"n";try{const wT=qT(TT,"name"),NT=void 0!==wT&&iT(zT,wT,["value"])?wT.value:void 0;return"string"===typeof NT& … [truncated]
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L134-L137` → after: `L134-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L134-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/104.js#L134-L137) · [Before (L134-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/104.js#L134-L137)

```diff
-     var xE = Hx(3152);
- 
-     function EE(xx, Ex) {
-       return "load" === Ex ? `wb:${xx}` : `wb:${xx}:${Ex}`
+     var Tw = NT(3226);
+ 
+     function ww(TT, wT) {
+       return "load" === wT ? `wb:${TT}` : `wb:${TT}:${wT}`
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/104.js#L177) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/104.js#L177)

```diff
-         native: new RegExp(`^function (get )?${Hx}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
+         native: new RegExp(`^function (get )?${NT}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L293` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/104.js#L293) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/104.js#L293)

```diff
-         return sE(Hx, xx) ? VE(xx, !0) : `${VE(xx,!1)}${sx(Hx??Ex)}`
+         return TN(NT, TT) ? jw(TT, !0) : `${jw(TT,!1)}${HT(NT??wT)}`
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L295` → after: `L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/104.js#L295) · [Before (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/104.js#L295)

```diff
-         return `${VE(xx,!1)}${sx(void 0)}`
+         return `${jw(TT,!1)}${HT(void 0)}`
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L304` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/104.js#L304) · [Before (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/104.js#L304)

```diff
-       return `wh:${Hx}${Ex?"-dbg":""}:${Kx}`
+       return `wh:${NT}${wT?"-dbg":""}:${dT}`
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L323` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/104.js#L323) · [Before (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/104.js#L323)

```diff
-       return new Set(AE.filter((Ex => Ex.tier === xx)).map((xx => `wh:${xx.code}`)))
+       return new Set(Xw.filter((wT => wT.tier === TT)).map((TT => `wh:${TT.code}`)))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L417` → after: `L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/104.js#L417) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/104.js#L417)

```diff
-       const Ex = `wh:${xx.code}`;
+       const wT = `wh:${TT.code}`;
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L420` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/104.js#L420) · [Before (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/104.js#L420)

```diff
-         return `${Ex}${sx(pH(xx))}`
+         return `${wT}${HT(mN(TT))}`
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L422` → after: `L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/104.js#L422) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/104.js#L422)

```diff
-         return `${Ex}${sx(void 0)}`
+         return `${wT}${HT(void 0)}`
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L436` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/104.js#L436) · [Before (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/104.js#L436)

```diff
-         return null === Ex ? xx : Ex[1]
+         return null === wT ? TT : wT[1]
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L460` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/104.js#L460) · [Before (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/104.js#L460)

```diff
-             Ex((0, xE.j)());
+             wT((0, Tw.k)());
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L487` → after: `L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/104.js#L487) · [Before (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/104.js#L487)

```diff
-       const Ex = (0, Kx.q)();
+       const wT = (0, dT.s)();
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L498` → after: `L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/104.js#L498) · [Before (L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/104.js#L498)

```diff
-       }(xx) : `wn:${Ex}`
+       }(TT) : `wn:${wT}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/105.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/105.js` (134 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L2)

```diff
- export const ids = [105, 255, 256];
+ export const ids = [105, 260, 261];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L4)

```diff
-   37476: (xx, Ex, Hx) => {
+   37348: (TT, wT, NT) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L6)

```diff
-       d: () => vx
+       b: () => GT,
+       f: () => xT,
+       i: () => YT,
+       j: () => rT
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8-L9` → after: `L11-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L11-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L11-L26) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L8-L9)

```diff
-     var Kx = Hx(468),
-       rx = Hx(37483);
+     var dT = NT(433),
+       yT = NT(37355);
+ 
+     function rT(TT) {
+       return Object.entries(TT).sort(((TT, wT) => wT[1] - TT[1]))
+     }
+ 
+     function xT(TT, wT) {
+       var NT, dT;
+       return null !== (NT = null === wT || void 0 === wT || null === (dT = wT[TT]) || void 0 === dT ? void 0 : dT.icon) && void 0 !== NT ? NT : `${TT} Enchantment`
+     }
+ 
+     function YT(TT, wT) {
+       var NT;
+       return `${TT}\xa0${null!==(NT=(0,dT.L)(wT))&&void 0!==NT?NT:wT}`
+     }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12-L13` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L29-L30) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L12-L13)

```diff
-       const vx = Object.entries(Ex).sort(((xx, Ex) => Ex[1] - xx[1])),
-         Bx = (0, Kx.sb)(xx);
+       const GT = rT(wT),
+         oT = (0, dT.Db)(TT);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L15-L26` → after: `L32-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L32-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L32-L39) · [Before (L15-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L15-L26)

```diff
-       for (const [rx, Zx] of vx) {
-         var ox, fx, cx;
-         const xx = null !== (ox = null === Hx || void 0 === Hx || null === (fx = Hx[rx]) || void 0 === fx ? void 0 : fx.icon) && void 0 !== ox ? ox : `${rx} Enchantment`;
-         Bx.push({
-           icon: xx,
-           style: {
-             fontSize: "1.5rem"
-           }
-         }), Bx.push({
-           str: `${rx} ${null!==(cx=(0,Kx.K)(Zx))&&void 0!==cx?cx:Zx}\n`
-         })
-       }
+       for (const [dT, yT] of GT) oT.push({
+         icon: xT(dT, NT),
+         style: {
+           fontSize: "1.5rem"
+         }
+       }), oT.push({
+         str: `${YT(dT,yT)}\n`
+       });
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L31-L33` → after: `L44-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L44-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L44-L46) · [Before (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L31-L33)

```diff
-         var Tx, px, hx, Px;
-         const xx = null !== (Tx = null === Hx || void 0 === Hx || null === (px = Hx[Kx]) || void 0 === px ? void 0 : px.icon) && void 0 !== Tx ? Tx : `${Kx} Enchantment`,
-           Ex = null !== (hx = null === Hx || void 0 === Hx || null === (Px = Hx[Kx]) || void 0 === Px ? void 0 : Px.description) && void 0 !== hx ? hx : (0, rx.f)(Kx);
+         var VT, hT;
+         const TT = xT(dT, NT),
+           wT = null !== (VT = null === NT || void 0 === NT || null === (hT = NT[dT]) || void 0 === hT ? void 0 : hT.description) && void 0 !== VT ? VT : (0, yT.h)(dT);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L54` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L67) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L54)

```diff
-   37487: (xx, Ex, Hx) => {
+   37359: (TT, wT, NT) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L56-L58` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L69) · [Before (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L56-L58)

```diff
-       A: () => jx,
-       D: () => px,
-       c: () => cx,
+       b: () => oT,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L60-L64` → after: `L71-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L71-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L71-L77) · [Before (L60-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L60-L64)

```diff
-       j: () => Yx,
-       n: () => fx,
-       r: () => Sx,
-       v: () => Tx,
-       w: () => hx
+       h: () => RT,
+       i: () => GT,
+       l: () => ST,
+       o: () => VT,
+       q: () => mT,
+       s: () => FT,
+       u: () => hT
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L66-L70` → after: `L79-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L79-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L79-L83) · [Before (L66-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L66-L70)

```diff
-     var Kx = Hx(452),
-       rx = Hx(735),
-       vx = Hx(468),
-       Bx = Hx(3712),
-       ox = Hx(37476);
+     var dT = NT(425),
+       yT = NT(727),
+       rT = NT(433),
+       xT = NT(3768),
+       YT = NT(37348);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L79` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L92) · [Before (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L79)

```diff
-       return Ex < Kx.length ? null !== (vx = Kx[Ex]) && void 0 !== vx ? vx : null : null !== (Hx = rx[Ex - Kx.length]) && void 0 !== Hx ? Hx : null
+       return wT < dT.length ? null !== (rT = dT[wT]) && void 0 !== rT ? rT : null : null !== (NT = yT[wT - dT.length]) && void 0 !== NT ? NT : null
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L84` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L97) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L84)

```diff
-       return null !== (Ex = xx.amount) && void 0 !== Ex ? Ex : 0
+       return null !== (wT = TT.amount) && void 0 !== wT ? wT : 0
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L104` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L117) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L104)

```diff
-       return (0, rx.F)(Kx) ? "string" !== typeof Ex ? "" : (!Px.has(Ex) && Px.size < Zx && (Px.add(Ex), console.warn(`No item called "${Ex}", so its hover shows the name as given`)), Ex) : Kx
+       return (0, yT.s)(dT) ? "string" !== typeof wT ? "" : (!WT.has(wT) && WT.size < BT && (WT.add(wT), console.warn(`No item called "${wT}", so its hover shows the name as given`)), wT) : dT
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L110-L111` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L123-L124) · [Before (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L110-L111)

```diff
-         Ax = null !== (fx = null === (cx = Ex[xx.name]) || void 0 === cx ? void 0 : cx.rootName) && void 0 !== fx ? fx : xx.name,
-         bx = null !== (Tx = null !== (px = tx.customDisplayName) && void 0 !== px ? px : null === (hx = Ex[xx.name]) || void 0 === hx ? void 0 : hx.displayName) && void 0 !== Tx ? Tx : jx(Ex, Ax);
+         XT = null !== (GT = null === (oT = wT[TT.name]) || void 0 === oT ? void 0 : oT.rootName) && void 0 !== GT ? GT : TT.name,
+         UT = null !== (VT = null !== (hT = kT.customDisplayName) && void 0 !== hT ? hT : null === (mT = wT[TT.name]) || void 0 === mT ? void 0 : mT.displayName) && void 0 !== VT ? VT : FT(wT, XT);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L114-L115` → after: `L127-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L127-L128) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L114-L115)

```diff
-       nx && (Qx = (0, vx.sb)(bx, {
-         colour: vx.mb[nx]
+       bT && (lT = (0, rT.Db)(UT, {
+         colour: rT.xb[bT]
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L120-L121` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L133-L134) · [Before (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L120-L121)

```diff
-         const rx = (0, Kx.hc)(xx);
-         return rx.every((xx => "string" === typeof xx)) ? xx : rx.map((xx => "string" === typeof xx ? xx : {
+         const yT = (0, dT.ec)(TT);
+         return yT.every((TT => "string" === typeof TT)) ? TT : yT.map((TT => "string" === typeof TT ? TT : {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L127` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L140) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L127)

```diff
-       }(tx.customDescription, tx)) && void 0 !== Sx ? Sx : null === (dx = Ex[xx.name]) || void 0 === dx ? void 0 : dx.description) && void 0 !== Yx ? Yx : null === (Gx = Ex[Ax]) || void 0 === Gx ? void 0 : Gx.description) && void 0 !== Zx ? Zx : "";
+       }(kT.customDescription, kT)) && void 0 !== ST ? ST : null === (AT = wT[TT.name]) || void 0 === AT ? void 0 : AT.description) && void 0 !== RT ? RT : null === (DT = wT[XT]) || void 0 === DT ? void 0 : DT.description) && void 0 !== BT ? BT : "";
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L129-L130` → after: `L142-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L142-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L142-L143) · [Before (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L129-L130)

```diff
-       if (null !== (ux = tx.customAttributes) && void 0 !== ux && ux.enchantments) Dx = (0, ox.d)(wx, tx.customAttributes.enchantments, tx.customAttributes.enchantmentData);
-       else if (Hx[Ax]) Dx = (0, vx.sb)(wx), Dx.push({
+       if (null !== (MT = kT.customAttributes) && void 0 !== MT && MT.enchantments) eT = (0, YT.b)(gT, kT.customAttributes.enchantments, kT.customAttributes.enchantmentData);
+       else if (NT[XT]) eT = (0, rT.Db)(gT), eT.push({
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L144` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L157) · [Before (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L144)

```diff
-         if (Dx = [], (0, rx.F)(tx.customAttributes.health) || (Dx.push({
+         if (eT = [], (0, yT.s)(kT.customAttributes.health) || (eT.push({
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L155` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L168) · [Before (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L155)

```diff
-           }), (0, rx.F)(xx.maxHealth) || (Dx.push({
+           }), (0, yT.s)(TT.maxHealth) || (eT.push({
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L159` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L172) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L159)

```diff
-           }))), !(0, rx.F)(xx.attackDamage) && xx.attackDamage > 0 && (Dx.push({
+           }))), !(0, yT.s)(TT.attackDamage) && TT.attackDamage > 0 && (eT.push({
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L170` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L183) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L170)

```diff
-           })), !(0, rx.F)(xx.secondaryAttackDamage) && xx.secondaryAttackDamage > 0 && (Dx.push({
+           })), !(0, yT.s)(TT.secondaryAttackDamage) && TT.secondaryAttackDamage > 0 && (eT.push({
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L181` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L194) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L181)

```diff
-           })), (0, rx.F)(xx.baseRunningSpeed) || (Dx.push({
+           })), (0, yT.s)(TT.baseRunningSpeed) || (eT.push({
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L201` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L214) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L201)

```diff
-           icon: null !== (qx = null === (gx = xx.tameInfo) || void 0 === gx ? void 0 : gx.saddleItemName) && void 0 !== qx ? qx : "Saddle",
+           icon: null !== (iT = null === (cT = TT.tameInfo) || void 0 === cT ? void 0 : cT.saddleItemName) && void 0 !== iT ? iT : "Saddle",
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L211` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L224) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L211)

```diff
-           const Ex = Bx.c.getIconsFromFriendshipPoints(xx.petInfo.friendshipPoints);
+           const wT = xT.d.getIconsFromFriendshipPoints(TT.petInfo.friendshipPoints);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L221-L222` → after: `L234-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L234-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L234-L235) · [Before (L221-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L221-L222)

```diff
-           const Hx = Bx.c.getMobHungerLevel(xx.petInfo.lastFedAt);
-           for (const xx of Bx.c.hungerLevelIcons[Hx]) Dx.push({
+           const NT = xT.d.getMobHungerLevel(TT.petInfo.lastFedAt);
+           for (const TT of xT.d.hungerLevelIcons[NT]) eT.push({
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L231` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L244) · [Before (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L231)

```diff
-             str: Bx.c.hungerLevelTranslations[Hx],
+             str: xT.d.hungerLevelTranslations[NT],
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L239` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L252) · [Before (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L239)

```diff
-           let Ex = null !== (Vx = xx.tameInfo.likedFoods) && void 0 !== Vx ? Vx : [];
+           let wT = null !== (KT = TT.tameInfo.likedFoods) && void 0 !== KT ? KT : [];
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L246` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L259) · [Before (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L246)

```diff
-               color: Bx.c.feedTextColours[Bx.c.MobFoodType.Superliked]
+               color: xT.d.feedTextColours[xT.d.MobFoodType.Superliked]
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L266` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L279) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L266)

```diff
-               color: Bx.c.feedTextColours[Bx.c.MobFoodType.Liked]
+               color: xT.d.feedTextColours[xT.d.MobFoodType.Liked]
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L283` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L296) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L283)

```diff
-               color: Bx.c.feedTextColours[Bx.c.MobFoodType.Neutral]
+               color: xT.d.feedTextColours[xT.d.MobFoodType.Neutral]
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L288` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L301) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L288)

```diff
-           for (const Hx of null !== (lx = xx.tameInfo.neutralFoods) && void 0 !== lx ? lx : []) {
+           for (const NT of null !== (PT = TT.tameInfo.neutralFoods) && void 0 !== PT ? PT : []) {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L303` → after: `L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L316) · [Before (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L303)

```diff
-               color: Bx.c.feedTextColours[Bx.c.MobFoodType.Disliked]
+               color: xT.d.feedTextColours[xT.d.MobFoodType.Disliked]
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L308` → after: `L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L321) · [Before (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L308)

```diff
-           for (const Hx of null !== (yx = xx.tameInfo.dislikedFoods) && void 0 !== yx ? yx : []) {
+           for (const NT of null !== (qT = TT.tameInfo.dislikedFoods) && void 0 !== qT ? qT : []) {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L318` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L331) · [Before (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L318)

```diff
-         Dx.length > 0 ? (Dx.shift(), Dx.unshift(...(0, vx.sb)(wx))) : Dx = (0, vx.sb)(wx)
+         eT.length > 0 ? (eT.shift(), eT.unshift(...(0, rT.Db)(gT))) : eT = (0, rT.Db)(gT)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L335-L336` → after: `L348-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L348-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L348-L349) · [Before (L335-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L335-L336)

```diff
-         const xx = null !== (cx = null === (Tx = rx.attributes.customAttributes) || void 0 === Tx ? void 0 : Tx.enchantmentTier) && void 0 !== cx ? cx : "Tier 0",
-           Ex = null !== (px = null === (hx = vx.attributes.customAttributes) || void 0 === hx ? void 0 : hx.enchantmentTier) && void 0 !== px ? px : "Tier 0";
+         const TT = null !== (oT = null === (VT = yT.attributes.customAttributes) || void 0 === VT ? void 0 : VT.enchantmentTier) && void 0 !== oT ? oT : "Tier 0",
+           wT = null !== (hT = null === (mT = rT.attributes.customAttributes) || void 0 === mT ? void 0 : mT.enchantmentTier) && void 0 !== hT ? hT : "Tier 0";
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L345` → after: `L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L358) · [Before (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L345)

```diff
-         const Hx = document.querySelector(`[data-inven-idx="${xx}"]`);
+         const NT = document.querySelector(`[data-inven-idx="${TT}"]`);
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L355` → after: `L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L368) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L355)

```diff
-   37344: (xx, Ex, Hx) => {
+   37216: (TT, wT, NT) => {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L359` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L372) · [Before (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L359)

```diff
-       j: () => jx
+       g: () => FT
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L361-L370` → after: `L374-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L374-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L374-L383) · [Before (L361-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L361-L370)

```diff
-     var Kx = Hx(1475),
-       rx = Hx(76),
-       vx = Hx(37348),
-       Bx = Hx(1632),
-       ox = Hx(6412),
-       fx = Hx(3970),
-       cx = Hx(113),
-       Tx = Hx(2487),
-       px = Hx(1781),
-       hx = Hx(1482);
+     var dT = NT(1501),
+       yT = NT(78),
+       rT = NT(37223),
+       xT = NT(1693),
+       YT = NT(6490),
+       GT = NT(4017),
+       oT = NT(120),
+       VT = NT(2541),
+       hT = NT(1842),
+       mT = NT(1513);
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L381-L382` → after: `L394-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L394-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L394-L395) · [Before (L381-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L381-L382)

```diff
-       } = (0, Tx.m)("connectedGame"), Px = (0, fx.d)(rx, vx, !1);
-       return cx.featureFlags.canUseInviteLinks && (0, hx.jsx)(ox.b, {
+       } = (0, VT.m)("connectedGame"), WT = (0, GT.e)(yT, rT, !1);
+       return oT.featureFlags.canUseInviteLinks && (0, mT.jsx)(YT.e, {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L390` → after: `L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L403) · [Before (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L390)

```diff
-         children: (0, hx.jsxs)(Kx.b, {
+         children: (0, mT.jsxs)(dT.d, {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L402` → after: `L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L415) · [Before (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L402)

```diff
-             }), "Game: ", null === Px ? (0, hx.jsx)(px.d, {}) : Px, (0, hx.jsx)("br", {}), "Lobby Name: ", Bx, (0, hx.jsx)("br", {}), (0, hx.jsx)("br", {}), (0, hx.jsx)("br", {}), (0, hx.jsx)("div", {
+             }), "Game: ", null === WT ? (0, mT.jsx)(hT.b, {}) : WT, (0, mT.jsx)("br", {}), "Lobby Name: ", xT, (0, mT.jsx)("br", {}), (0, mT.jsx)("br", {}), (0, mT.jsx)("br", {}), (0, mT.jsx)("div", {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L413-L414` → after: `L426-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L426-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L426-L427) · [Before (L413-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L413-L414)

```diff
-       const Ex = null !== (xx = jx(cx.featureFlags.canUseInviteLinks)) && void 0 !== xx ? xx : "Loading Link...";
-       return cx.featureFlags.canUseInviteLinks && (0, hx.jsx)(vx.e, {
+       const wT = null !== (TT = FT(oT.featureFlags.canUseInviteLinks)) && void 0 !== TT ? TT : "Loading Link...";
+       return oT.featureFlags.canUseInviteLinks && (0, mT.jsx)(rT.d, {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L424` → after: `L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L437) · [Before (L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L424)

```diff
-         return (0, Bx.z)().then((xx => {
+         return (0, xT.w)().then((TT => {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L434` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L447) · [Before (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L434)

```diff
-   37446: (xx, Ex, Hx) => {
+   37330: (TT, wT, NT) => {
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L436` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L449) · [Before (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L436)

```diff
-       e: () => cx
+       c: () => oT
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L438-L439` → after: `L451-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L451-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L451-L452) · [Before (L438-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L438-L439)

```diff
-     var Kx = Hx(76),
-       rx = Hx(1311),
+     var dT = NT(78),
+       yT = NT(1318),
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L441-L442` → after: `L454-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L454-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L454-L455) · [Before (L441-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L441-L442)

```diff
-       Bx = Hx(2487),
-       ox = Hx(1482);
+       xT = NT(2541),
+       YT = NT(1513);
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L448-L449` → after: `L461-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L461-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L461-L462) · [Before (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L448-L449)

```diff
-         rx = `${Hx.toString().padStart(2,"0")}:${Kx.toString().padStart(2,"0")}`;
-       return Ex > 0 ? `${Ex}:${rx}` : rx
+         yT = `${NT.toString().padStart(2,"0")}:${dT.toString().padStart(2,"0")}`;
+       return wT > 0 ? `${wT}:${yT}` : yT
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L474` → after: `L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L487) · [Before (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L474)

```diff
-   37610: (xx, Ex, Hx) => {
+   37493: (TT, wT, NT) => {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L476` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L489) · [Before (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L476)

```diff
-       d: () => fx
+       e: () => GT
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L478` → after: `L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L491) · [Before (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L478)

```diff
-     var Kx = Hx(1311),
+     var dT = NT(1318),
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L480` → after: `L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L493) · [Before (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L480)

```diff
-       vx = Hx(1482);
+       rT = NT(1513);
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L530` → after: `L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L543) · [Before (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L530)

```diff
-             strokeDasharray: `${Tx*ox} ${ox}`,
+             strokeDasharray: `${VT*YT} ${YT}`,
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L545` → after: `L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L558) · [Before (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L545)

```diff
-   37348: (xx, Ex, Hx) => {
+   37223: (TT, wT, NT) => {
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L547` → after: `L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L560) · [Before (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L547)

```diff
-       e: () => fx
+       d: () => GT
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L549-L553` → after: `L562-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L562-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L562-L566) · [Before (L549-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L549-L553)

```diff
-     var Kx = Hx(4953),
-       rx = Hx(1391),
-       vx = Hx(4991),
-       Bx = Hx(1772),
-       ox = Hx(1482);
+     var dT = NT(5037),
+       yT = NT(1414),
+       rT = NT(5072),
+       xT = NT(1828),
+       YT = NT(1513);
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L562` → after: `L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L575) · [Before (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L562)

```diff
-       } = (0, rx.J)(), [cx, Tx] = (0, vx.h)(), px = void 0 !== Hx && (0, vx.b)();
+       } = (0, yT.G)(), [oT, VT] = (0, rT.i)(), hT = void 0 !== NT && (0, rT.e)();
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L571` → after: `L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L584) · [Before (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L571)

```diff
-             px ? (0, vx.f)(Ex, {
+             hT ? (0, rT.h)(wT, {
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L576` → after: `L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L589) · [Before (L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L576)

```diff
-             }) : ((0, Kx.j)(Ex).catch((xx => {
+             }) : ((0, dT.g)(wT).catch((TT => {
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L581` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L594) · [Before (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L581)

```diff
-           children: cx ? fx("general:copied") : px ? Hx : fx("general:copy")
+           children: oT ? GT("general:copied") : hT ? NT : GT("general:copy")
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L586` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L599) · [Before (L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L586)

```diff
-   8996: (xx, Ex, Hx) => {
+   8997: (TT, wT, NT) => {
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L590-L591` → after: `L603-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L603-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L603-L604) · [Before (L590-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L590-L591)

```diff
-     var Kx = Hx(76),
-       rx = Hx(42);
+     var dT = NT(78),
+       yT = NT(46);
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L595` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L608) · [Before (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L595)

```diff
-       const [vx, Bx] = (0, Kx.useState)(null !== (Hx = rx.j.getItem(xx)) && void 0 !== Hx ? Hx : Ex);
+       const [rT, xT] = (0, dT.useState)(null !== (NT = yT.i.getItem(TT)) && void 0 !== NT ? NT : wT);
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L597` → after: `L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L610) · [Before (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L597)

```diff
-         rx.j.setItem(xx, Ex), Bx(Ex)
+         yT.i.setItem(TT, wT), xT(wT)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L601` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L614) · [Before (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L601)

```diff
-   37520: (xx, Ex, Hx) => {
+   37384: (TT, wT, NT) => {
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L603-L604` → after: `L616-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L616-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L616-L617) · [Before (L603-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L603-L604)

```diff
-       c: () => Tx,
-       g: () => px
+       b: () => VT,
+       e: () => hT
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L606-L610` → after: `L619-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L619-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L619-L623) · [Before (L606-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L606-L610)

```diff
-     var Kx = Hx(11457),
-       rx = Hx(30),
-       vx = Hx(1766),
-       Bx = Hx(37491),
-       ox = Hx(37505);
+     var dT = NT(11462),
+       yT = NT(32),
+       rT = NT(1826),
+       xT = NT(37365),
+       YT = NT(37377);
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L615-L616` → after: `L628-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L628-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L628-L629) · [Before (L615-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L615-L616)

```diff
-       const Hx = (0, ox.v)(xx, (xx => (0, Bx.f)(Ex, xx, (0, Kx.c)(xx, null))));
-       JSON.stringify(Hx) !== JSON.stringify(cx) && (cx = Hx, rx.l.ap(fx, Hx, !0))
+       const NT = (0, YT.J)(TT, (TT => (0, xT.g)(wT, TT, (0, dT.d)(TT, null))));
+       JSON.stringify(NT) !== JSON.stringify(oT) && (oT = NT, yT.h.Xh(GT, NT, !0))
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L623` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L636) · [Before (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L623)

```diff
-   37505: (xx, Ex, Hx) => {
+   37377: (TT, wT, NT) => {
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L625-L627` → after: `L638-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L638-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L638-L645) · [Before (L625-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L625-L627)

```diff
-       A: () => px,
-       d: () => Bx,
-       h: () => vx,
+       B: () => kT,
+       F: () => RT,
+       J: () => lT,
+       L: () => MT,
+       N: () => DT,
+       O: () => ST,
+       e: () => FT,
+       i: () => GT,
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L631` → after: `L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L648) · [Before (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L631)

```diff
-       q: () => ox,
+       s: () => mT,
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L633-L634` → after: `L650-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L650-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L650-L651) · [Before (L633-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L633-L634)

```diff
-       v: () => Yx,
-       w: () => hx
+       x: () => VT,
+       y: () => oT
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L636-L637` → after: `L653-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L653-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L653-L655) · [Before (L636-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L636-L637)

```diff
-     var Kx = Hx(37511),
-       rx = Hx(37491);
+     var dT = NT(37381),
+       yT = NT(37365),
+       rT = NT(1332);
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L640` → after: `L658-L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L658-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L658-L660) · [Before (L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L640)

```diff
-         maxRows: 3
+         maxRows: 3,
+         minTileWidth: 64,
+         fullTiles: !1
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L644` → after: `L664-L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L664-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L664-L666) · [Before (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L644)

```diff
-         maxRows: 4
+         maxRows: 4,
+         minTileWidth: 64,
+         fullTiles: !1
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L654` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L684) · [Before (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L654)

```diff
-       for (const Kx of (0, rx.n)(xx)) {
+       for (const dT of (0, yT.m)(TT)) {
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L678` → after: `L708-L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L708-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L708-L778) · [Before (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L678)

```diff
-       return null !== (Hx = null === (Kx = fx(xx).find((xx => xx.tab === Ex))) || void 0 === Kx ? void 0 : Kx.categoryKey) && void 0 !== Hx ? Hx : null
+       return null !== (NT = null === (dT = hT(TT).find((TT => {
+         let {
+           tab: NT
+         } = TT;
+         return wT(NT)
+       }))) || void 0 === dT ? void 0 : dT.categoryKey) && void 0 !== NT ? NT : null
+     }
+ 
+     function BT(TT) {
+       for (const NT in TT) {
+         var wT;
+         const dT = null === (wT = TT[NT].bedwars) || void 0 === wT ? void 0 : wT.grid;
+         if (dT) return dT
+       }
+       return null
+     }
+ ... (55 more added lines; see GitHub link above)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L687` → after: `L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L787) · [Before (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L687)

```diff
-       return (0, rx.n)(xx).filter((Ex => {
+       return (0, yT.m)(TT).filter((wT => {
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L706-L720` → after: `L807-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L807-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L807-L813) · [Before (L706-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L706-L720)

```diff
-     function Zx(xx, Ex) {
-       let {
-         columns: Hx
-       } = Ex, Kx = 1;
-       for (const {
-           categoryKey: rx,
-           tab: vx
-         }
-         of fx(xx)) {
-         if (null === vx) continue;
-         const Ex = xx[rx].items,
-           Bx = Math.ceil(hx(Ex).length / Hx);
-         Kx = Math.max(Kx, Px(Ex).length > 0 ? Bx + 1 : Bx)
-       }
-       return Kx
+     function kT(TT) {
+       return null !== TT && fT.includes(TT)
+     }
+ 
+     function XT(TT) {
+       var wT;
+       return null !== (wT = WT(TT, kT)) && void 0 !== wT ? wT : WT(TT, (TT => "upgrades" === TT))
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L724` → after: `L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L817) · [Before (L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L724)

```diff
-       const Hx = Tx(xx, "quickBuy");
+       const NT = WT(TT, kT);
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L729-L734` → after: `L822-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L822-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L822-L823) · [Before (L729-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L729-L734)

```diff
-       if (!ox(xx)) return null;
-       const Hx = function(xx) {
-         return null !== Tx(xx, "quickBuy") ? "quickBuy" : null !== Tx(xx, "upgrades") ? "upgrades" : null
-       }(xx);
-       return {
-         opens: Hx && Tx(xx, Hx),
+       return VT(TT) ? {
+         opens: XT(TT),
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L736` → after: `L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L825) · [Before (L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L736)

```diff
-       }
+       } : null
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L739` → after: `L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L828) · [Before (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L739)

```diff
-   37358: (xx, Ex, Hx) => {
+   37234: (TT, wT, NT) => {
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L741-L742` → after: `L830-L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L830-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L830-L831) · [Before (L741-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L741-L742)

```diff
-       d: () => rx,
-       f: () => Kx
+       e: () => yT,
+       h: () => dT
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L747` → after: `L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L836) · [Before (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L747)

```diff
-   37367: (xx, Ex, Hx) => {
+   37242: (TT, wT, NT) => {
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L750-L751` → after: `L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L840) · [Before (L750-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L750-L751)

```diff
-       i: () => cx,
-       k: () => Tx
+       f: () => VT
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L753-L757` → after: `L842-L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L842-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L842-L846) · [Before (L753-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L753-L757)

```diff
-     var Kx = Hx(2125),
-       rx = Hx(5664),
-       vx = Hx(113),
-       Bx = Hx(2199),
-       ox = Hx(37358);
+     var dT = NT(2164),
+       yT = NT(5755),
+       rT = NT(120),
+       xT = NT(2242),
+       YT = NT(37234);
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L768-L769` → after: `L857-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L857-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L857-L858) · [Before (L768-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L768-L769)

```diff
-           data: await (0, rx.h)(xx),
-           mimeType: ox.f
+           data: await (0, yT.f)(TT),
+           mimeType: YT.h
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L775` → after: `L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L864) · [Before (L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L775)

```diff
-       }) ? Tx(xx) : ((0, Bx.c)(xx, xx.name), "saved")
+       }) ? VT(TT) : ((0, xT.d)(TT, TT.name), "saved")
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L783` → after: `L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L872) · [Before (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L783)

```diff
-         if (Ex instanceof DOMException && "AbortError" === Ex.name) return "SK";
+         if (wT instanceof DOMException && "AbortError" === wT.name) return "Vd";
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L789` → after: `L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L878) · [Before (L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L789)

```diff
-   37350: (xx, Ex, Hx) => {
+   37228: (TT, wT, NT) => {
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L791-L794` → after: `L880-L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L880-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L880-L883) · [Before (L791-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L791-L794)

```diff
-       c: () => Zx,
-       g: () => jx,
-       j: () => Yx,
-       l: () => Sx
+       d: () => BT,
+       e: () => FT,
+       f: () => RT,
+       j: () => ST
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L796-L799` → after: `L885-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L885-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L885-L888) · [Before (L796-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L796-L799)

```diff
-     var Kx = Hx(25),
-       rx = Hx(37328),
-       vx = Hx(1987),
-       Bx = Hx(37352);
+     var dT = NT(26),
+       yT = NT(37190),
+       rT = NT(2026),
+       xT = NT(11534);
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L828` → after: `L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L917) · [Before (L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L828)

```diff
-     var Tx = Hx(37358);
+     var VT = NT(37234);
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L834` → after: `L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L923) · [Before (L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L834)

```diff
-         super(`The photo came out blank ${xx} times`), this.name = "BlankPhotoError"
+         super(`The photo came out blank ${TT} times`), this.name = "BlankPhotoError"
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L839` → after: `L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L928) · [Before (L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L839)

```diff
-       (0, vx.i)(), Kx.d.set({
+       (0, rT.i)(), dT.b.set({
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L845` → after: `L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L934) · [Before (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L845)

```diff
-       Kx.d.set({
+       dT.b.set({
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L893` → after: `L982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L982) · [Before (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L893)

```diff
-             type: Tx.f,
+             type: VT.h,
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L899` → after: `L988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L988) · [Before (L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L899)

```diff
-         Hx.e(321).then((() => Hx(42616))).then((Hx => {
+         NT.e(330).then((() => NT(42379))).then((NT => {
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L912-L914` → after: `L1001-L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1001-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L1001-L1003) · [Before (L912-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L912-L914)

```diff
-               Hx = `${xx.getFullYear()}${Ex(xx.getMonth()+1)}${Ex(xx.getDate())}`,
-               Kx = `${Ex(xx.getHours())}${Ex(xx.getMinutes())}${Ex(xx.getSeconds())}`;
-             return `bloxd-${Hx}-${Kx}.${Tx.d}`
+               NT = `${TT.getFullYear()}${wT(TT.getMonth()+1)}${wT(TT.getDate())}`,
+               dT = `${wT(TT.getHours())}${wT(TT.getMinutes())}${wT(TT.getSeconds())}`;
+             return `bloxd-${NT}-${dT}.${VT.e}`
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L916` → after: `L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L1005) · [Before (L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L916)

```diff
-             type: Tx.f
+             type: VT.h
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L925` → after: `L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L1014) · [Before (L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L925)

```diff
-   37491: (xx, Ex, Hx) => {
+   37365: (TT, wT, NT) => {
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L928-L931` → after: `L1017-L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1017-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L1017-L1020) · [Before (L928-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L928-L931)

```diff
-       f: () => vx,
-       i: () => rx,
-       j: () => fx,
-       n: () => Bx
+       g: () => rT,
+       h: () => yT,
+       k: () => GT,
+       m: () => xT
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L933` → after: `L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L1022) · [Before (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L933)

```diff
-     var Kx = Hx(735);
+     var dT = NT(727);
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L936` → after: `L1025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L1025) · [Before (L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L936)

```diff
-       return !(0, Kx.F)(Ex) && !(0, Kx.F)(xx) && Ex in xx
+       return !(0, dT.s)(wT) && !(0, dT.s)(TT) && wT in TT
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L941` → after: `L1030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L1030) · [Before (L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L941)

```diff
-       return (isNaN(Hx) || (0, Kx.F)(Ex.currency) || !(0, Kx.F)(xx) && Ex.currency in xx && Hx <= xx[Ex.currency].amount) && (null === (rx = Ex.canBuy) || void 0 === rx || rx) && !(null !== (vx = Ex.hidden) && void 0 !== vx && vx)
+       return (isNaN(NT) || (0, dT.s)(wT.currency) || !(0, dT.s)(TT) && wT.currency in TT && NT <= TT[wT.currency].amount) && (null === (yT = wT.canBuy) || void 0 === yT || yT) && !(null !== (rT = wT.hidden) && void 0 !== rT && rT)
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L947-L948` → after: `L1036-L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1036-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L1036-L1037) · [Before (L947-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L947-L948)

```diff
-         const ox = (null !== (Kx = null === (rx = xx[Hx]) || void 0 === rx ? void 0 : rx.sortPriority) && void 0 !== Kx ? Kx : 0) - (null !== (vx = null === (Bx = xx[Ex]) || void 0 === Bx ? void 0 : Bx.sortPriority) && void 0 !== vx ? vx : 0);
-         return 0 !== ox ? ox : Ex.localeCompare(Hx)
+         const YT = (null !== (dT = null === (yT = TT[NT]) || void 0 === yT ? void 0 : yT.sortPriority) && void 0 !== dT ? dT : 0) - (null !== (rT = null === (xT = TT[wT]) || void 0 === xT ? void 0 : xT.sortPriority) && void 0 !== rT ? rT : 0);
+         return 0 !== YT ? YT : wT.localeCompare(NT)
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L954` → after: `L1043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L1043) · [Before (L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L954)

```diff
-   37613: (xx, Ex, Hx) => {
+   37512: (TT, wT, NT) => {
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L956-L957` → after: `L1045-L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1045-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L1045-L1046) · [Before (L956-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L956-L957)

```diff
-       c: () => fx,
-       e: () => ox
+       e: () => GT,
+       g: () => YT
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L959-L962` → after: `L1048-L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1048-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L1048-L1051) · [Before (L959-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L959-L962)

```diff
-     var Kx = Hx(76),
-       rx = Hx(7024),
-       vx = Hx(113),
-       Bx = Hx(2487);
+     var dT = NT(78),
+       yT = NT(7109),
+       rT = NT(120),
+       xT = NT(2541);
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L976` → after: `L1065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L1065) · [Before (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L976)

```diff
-       return ox(Ex, xx, ".InvenBody", (0, Bx.l)("inventory", (xx => null !== xx.chest)) ? "chest" : "inventory"), Ex
+       return YT(wT, TT, ".InvenBody", (0, xT.i)("inventory", (TT => null !== TT.chest)) ? "chest" : "inventory"), wT
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L979` → after: `L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L1068) · [Before (L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L979)

```diff
-   7024: (xx, Ex, Hx) => {
+   7109: (TT, wT, NT) => {
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L982` → after: `L1071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L1071) · [Before (L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L982)

```diff
-       d: () => rx
+       g: () => yT
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L994` → after: `L1083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L1083) · [Before (L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L994)

```diff
-   37567: (xx, Ex, Hx) => {
+   37431: (TT, wT, NT) => {
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1018` → after: `L1107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L1107) · [Before (L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L1018)

```diff
-   37331: (xx, Ex, Hx) => {
+   37196: (TT, wT, NT) => {
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1020` → after: `L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L1109) · [Before (L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L1020)

```diff
-       e: () => Kx
+       d: () => dT
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1024` → after: `L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L1113) · [Before (L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L1024)

```diff
-   37328: (xx, Ex, Hx) => {
+   37190: (TT, wT, NT) => {
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1029` → after: `L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L1118) · [Before (L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L1029)

```diff
-     var Kx = Hx(1520);
+     var dT = NT(1553);
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1031` → after: `L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L1120) · [Before (L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L1031)

```diff
-       tools: Hx(37331).e,
+       tools: NT(37196).d,
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1050` → after: `L1139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L1139) · [Before (L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L1050)

```diff
-         this.host = null !== xx && void 0 !== xx ? xx : rx
+         this.host = null !== TT && void 0 !== TT ? TT : yT
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1068` → after: `L1157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L1157) · [Before (L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L1068)

```diff
-     (0, Kx.P)((() => {
+     (0, dT.U)((() => {
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1072` → after: `L1161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L1161) · [Before (L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L1072)

```diff
-   37564: (xx, Ex, Hx) => {
+   37422: (TT, wT, NT) => {
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1075` → after: `L1164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L1164) · [Before (L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L1075)

```diff
-       f: () => cx
+       g: () => oT
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1077-L1078` → after: `L1166-L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1166-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L1166-L1167) · [Before (L1077-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L1077-L1078)

```diff
-     var Kx = Hx(1891),
-       rx = Hx(37567);
+     var dT = NT(1944),
+       yT = NT(37431);
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1084` → after: `L1173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L1173) · [Before (L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L1084)

```diff
-         yaw: rx.c.store.yaw + (null !== (Ex = Kx.b[xx].previewYaw) && void 0 !== Ex ? Ex : 0)
+         yaw: yT.c.store.yaw + (null !== (wT = dT.c[TT].previewYaw) && void 0 !== wT ? wT : 0)
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1215` → after: `L1304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L1304) · [Before (L1215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L1215)

```diff
-   37555: (xx, Ex, Hx) => {
+   37413: (TT, wT, NT) => {
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1218-L1219` → after: `L1307-L1308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1307-L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L1307-L1308) · [Before (L1218-L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L1218-L1219)

```diff
-       g: () => Bx,
-       k: () => Kx.f
+       f: () => xT,
+       j: () => dT.g
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1221` → after: `L1310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L1310) · [Before (L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L1221)

```diff
-     var Kx = Hx(37564);
+     var dT = NT(37422);
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1234` → after: `L1323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L1323) · [Before (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L1234)

```diff
-         this.client = "js", this.sharesCharacter = !0, this.mobScene = new rx((() => Promise.all([Hx.e(97), Hx.e(132), Hx.e(101), Hx.e(98), Hx.e(100), Hx.e(102), Hx.e(99), Hx.e(324), Hx.e(305), Hx.e(304), Hx.e(104), Hx.e(238), Hx.e(130), Hx.e(293), Hx.e(241), Hx.e(154), Hx.e(204) … [truncated]
+         this.client = "js", this.sharesCharacter = !0, this.mobScene = new yT((() => Promise.all([NT.e(132), NT.e(97), NT.e(101), NT.e(98), NT.e(100), NT.e(102), NT.e(99), NT.e(333), NT.e(313), NT.e(312), NT.e(104), NT.e(239), NT.e(130), NT.e(301), NT.e(242), NT.e(154), NT.e(205) … [truncated]
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1251-L1267` → after: `L1340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L1340) · [Before (L1251-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L1251-L1267)

```diff
-       return Kx.f.openMobLineup(xx)
-     }
-     Kx.f.setDefaultHost((() => new vx))
-   },
-   37352: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       e: () => vx,
-       i: () => rx
-     });
-     let Kx = null;
- 
-     function rx() {
-       Kx = performance.now()
-     }
- 
-     function vx() {
- ... (1 more removed lines; see GitHub link above)
+       return dT.g.openMobLineup(TT)
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1270` → after: `L1344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/105.js#L1344) · [Before (L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/105.js#L1270)

```diff
-   37511: (xx, Ex, Hx) => {
+   37381: (TT, wT, NT) => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/106.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/106.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66)

#### 1. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/106.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/106.js#L4)

```diff
-   9189: (xx, Ex, Hx) => {
+   9203: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L8-L12` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/106.js#L8-L13) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/106.js#L8-L12)

```diff
-     var Kx = Hx(1639),
-       rx = Hx(1369),
-       vx = Hx(875),
-       Bx = Hx(5417),
-       ox = Hx(5419);
+     var dT = NT(1698),
+       yT = NT(389),
+       rT = NT(1398),
+       xT = NT(890),
+       YT = NT(5512),
+       GT = NT(5520);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L33-L35` → after: `L34-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L34-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/106.js#L34-L162) · [Before (L33-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/106.js#L33-L35)

```diff
-     var cx = Hx(7026),
-       Tx = Hx(7032),
-       px = Hx(2162);
+     var VT = NT(869),
+       hT = NT(5634),
+       mT = NT(1870);
+ 
+     function WT(TT) {
+       const wT = Array.isArray(TT) ? TT.flat(2)[0] : void 0;
+       if ("string" !== typeof wT) return "";
+       const NT = wT.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#:]/)[0].replace(/^www\./, "");
+       return VT.j.test(NT) ? NT : ""
+     }
+ 
+     function BT(TT) {
+       return "number" === typeof TT && Number.isSafeInteger(TT) && TT >= 0 ? TT : 0
+     }
+ 
+     function FT(TT) {
+ ... (113 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L49-L50` → after: `L176-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L176-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/106.js#L176-L177) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/106.js#L49-L50)

```diff
-               const rx = Kx * (0, Tx.f)(xx, Ex),
-                 vx = rx < Tx.i;
+               const yT = dT * (0, uT.d)(TT, wT),
+                 rT = yT < uT.h;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L58` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/106.js#L185) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/106.js#L58)

```diff
-             const xx = (0, px.e)();
+             const TT = (0, fT.d)();
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L68` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/106.js#L195) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/106.js#L68)

```diff
-       }), (0, px.k)(Kx), Kx(), () => {
+       }), (0, fT.m)(dT), dT(), () => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L74` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/106.js#L203) · [Before (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/106.js#L74)

```diff
-     class Yx extends Kx.d {
+     class eT extends dT.e {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L90` → after: `L219-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L219-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/106.js#L219-L226) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/106.js#L90)

```diff
-           }(), new Yx
+           }(), "bloxd" === UT.siteUsed && (DT(), (0, yT.h)() && "1" === lT.currentUrl.getSearchParam("hash") && NT.e(321).then((() => NT(41822))).then((TT => {
+             let {
+               startVenatusHashedEmailId: wT
+             } = TT;
+             wT()
+           })).catch((TT => {
+             console.error("AD: Failed to load the hashed email ID:", TT)
+           }))), new eT
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L106` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/106.js#L242) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/106.js#L106)

```diff
-         this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (Ex ? ` (alias: ${Ex})` : "")), window.aiptag.cmd.player.push((function() {
+         this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (wT ? ` (alias: ${wT})` : "")), window.aiptag.cmd.player.push((function() {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L113` → after: `L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/106.js#L249) · [Before (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/106.js#L113)

```diff
-         return (0, cx.c)(xx)
+         return (0, MT.d)(TT)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L152` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/106.js#L288) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/106.js#L152)

```diff
-         })), console.log("AD: Requested aip banner", document.getElementById(xx.divId), Hx ? `(alias: ${Hx})` : "")
+         })), console.log("AD: Requested aip banner", document.getElementById(TT.divId), NT ? `(alias: ${NT})` : "")
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L157` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/106.js#L293) · [Before (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/106.js#L157)

```diff
-         })), console.log(`AD: Clearing aip banner ad ${xx.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
+         })), console.log(`AD: Clearing aip banner ad ${TT.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L173` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/106.js#L309) · [Before (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/106.js#L173)

```diff
-   7026: (xx, Ex, Hx) => {
+   7117: (TT, wT, NT) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L175-L176` → after: `L311-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/106.js#L311-L312) · [Before (L175-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/106.js#L175-L176)

```diff
-       c: () => Gx,
-       g: () => px,
+       d: () => DT,
+       h: () => hT,
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L181` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/106.js#L317) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/106.js#L181)

```diff
-     var Kx = Hx(7032);
+     var dT = NT(7125);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L293` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/106.js#L429) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/106.js#L293)

```diff
-             "characterData" === rx.type && ox.test(null !== (Hx = rx.target.textContent) && void 0 !== Hx ? Hx : "") && (Ex = !0), "attributes" === rx.type && (null === rx.oldValue || rx.target.hasAttribute("autoplay") || tx.add(rx.target));
+             "characterData" === yT.type && YT.test(null !== (NT = yT.target.textContent) && void 0 !== NT ? NT : "") && (wT = !0), "attributes" === yT.type && (null === yT.oldValue || yT.target.hasAttribute("autoplay") || kT.add(yT.target));
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L296` → after: `L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/106.js#L432) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/106.js#L296)

```diff
-               if (ox.test(null !== (Kx = xx.textContent) && void 0 !== Kx ? Kx : "") && (Ex = !0), "IFRAME" === xx.nodeName) Dx(xx);
+               if (YT.test(null !== (dT = TT.textContent) && void 0 !== dT ? dT : "") && (wT = !0), "IFRAME" === TT.nodeName) eT(TT);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L310` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/106.js#L446) · [Before (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/106.js#L310)

```diff
-           if ((0, Kx.b)(px)) Rx("frame");
+           if ((0, dT.c)(hT)) fT("frame");
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L327` → after: `L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/106.js#L463) · [Before (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/106.js#L327)

```diff
-           Ex > 0 && Date.now() < yx ? kx = setTimeout(Ux, Math.min(Ex, yx - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-lx)/1e3}s, letting it take clicks`), ux("bound"), xx(!1))
+           wT > 0 && Date.now() < qT ? sT = setTimeout(zT, Math.min(wT, qT - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-PT)/1e3}s, letting it take clicks`), MT("bound"), TT(!1))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L338` → after: `L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/106.js#L474) · [Before (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/106.js#L338)

```diff
-   7032: (xx, Ex, Hx) => {
+   7125: (TT, wT, NT) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L340-L342` → after: `L476-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L476-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/106.js#L476-L478) · [Before (L340-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/106.js#L340-L342)

```diff
-       b: () => ox,
-       f: () => vx,
-       i: () => Kx
+       c: () => YT,
+       d: () => rT,
+       h: () => dT
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/107.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/107.js` (82 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/107.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/107.js#L4)

```diff
-   7055: (xx, Ex, Hx) => {
+   7141: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L6-L8` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/107.js#L6-L8) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/107.js#L6-L8)

```diff
-       e: () => ox,
-       f: () => fx,
-       g: () => hx,
+       b: () => YT,
+       c: () => GT,
+       d: () => mT,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/107.js#L11) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/107.js#L11)

```diff
-       m: () => Zx
+       o: () => BT
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L13-L14` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/107.js#L13-L14) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/107.js#L13-L14)

```diff
-     var Kx = Hx(1646),
-       rx = Hx(7062);
+     var dT = NT(1706),
+       yT = NT(7147);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L19-L20` → after: `L19-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/107.js#L19-L20) · [Before (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/107.js#L19-L20)

```diff
-       const Ex = (0, Kx.c)();
-       return Ex.gameNameWithVariation !== vx || null === Ex.websocketUrl ? null : `${Ex.websocketUrl} ${null!==(xx=Ex.lobbyName)&&void 0!==xx?xx:""}`
+       const wT = (0, dT.e)();
+       return wT.gameNameWithVariation !== rT || null === wT.websocketUrl ? null : `${wT.websocketUrl} ${null!==(TT=wT.lobbyName)&&void 0!==TT?TT:""}`
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/107.js#L44) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/107.js#L44)

```diff
-       const Zx = (0, rx.g)(xx, {}),
+       const BT = (0, yT.j)(TT, {}),
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/107.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/107.js#L47)

```diff
-         Sx = JSON.stringify(null !== (vx = Zx.around) && void 0 !== vx ? vx : null),
+         ST = JSON.stringify(null !== (rT = BT.around) && void 0 !== rT ? rT : null),
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L50-L51` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/107.js#L50-L51) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/107.js#L50-L51)

```diff
-           const Hx = null === (Ex = (0, rx.g)(xx, null)) || void 0 === Ex ? void 0 : Ex.leaderboard;
-           return "string" === typeof Hx ? Hx : ""
+           const NT = null === (wT = (0, yT.j)(TT, null)) || void 0 === wT ? void 0 : wT.leaderboard;
+           return "string" === typeof NT ? NT : ""
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L53` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/107.js#L53) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/107.js#L53)

```diff
-         Gx = null !== (hx = ox.get(dx)) && void 0 !== hx ? hx : fx;
+         DT = null !== (mT = YT.get(AT)) && void 0 !== mT ? mT : GT;
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L78` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/107.js#L78) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/107.js#L78)

```diff
-   7062: (xx, Ex, Hx) => {
+   7147: (TT, wT, NT) => {
```
