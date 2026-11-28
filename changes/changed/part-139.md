# Changed — Bundle Modifications Report (Part 139 / 154)

- **Updated at**: `2026-11-29T02:01 JST`
- **Part**: `139 / 154` (**402** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 138](part-138.md) · [Part 140 →](part-140.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/procGenWorker.js` (welxxc.ffac0572 → 2ftl9.b431fc5e · continued)

- **File**: `bundles/bloxd.io/chunks/js/procGenWorker.js` (1898 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2)

#### 1844. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39355` → after: `L39355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39355) · [Before (L39355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39355)

```diff
-         if (!yg[Vb]) throw new Error(`Item family "${gl.name}" inherits "${eb}" from "${Vb}", which is not registered`);
+         if (!kD[Wt]) throw new Error(`Item family "${Da.name}" inherits "${dt}" from "${Wt}", which is not registered`);
```

#### 1845. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39357` → after: `L39357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39357) · [Before (L39357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39357)

```diff
-           const pb = yg[`${Vb}${gb}`];
+           const Kt = kD[`${Wt}${Dt}`];
```

#### 1846. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39366` → after: `L39366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39366) · [Before (L39366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39366)

```diff
-           pb.rootMetaDesc && (Lb.rootMetaDesc = pb.rootMetaDesc.replace(Vb, eb)), yg[`${eb}${gb}`] = Lb
+           Kt.rootMetaDesc && (Ct.rootMetaDesc = Kt.rootMetaDesc.replace(Wt, dt)), kD[`${dt}${Dt}`] = Ct
```

#### 1847. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39384` → after: `L39384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39384) · [Before (L39384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39384)

```diff
-       translationKey: `item:${ll}`
+       translationKey: `item:${aa}`
```

#### 1848. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39387` → after: `L39387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39387) · [Before (L39387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39387)

```diff
-       translationKey: `item:${ll}Description`
+       translationKey: `item:${aa}Description`
```

#### 1849. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39400` → after: `L39400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39400) · [Before (L39400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39400)

```diff
-       translationKey: `item:${ll}`
+       translationKey: `item:${aa}`
```

#### 1850. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39403` → after: `L39403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39403) · [Before (L39403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39403)

```diff
-       translationKey: `item:${ll}Description`
+       translationKey: `item:${aa}Description`
```

#### 1851. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39421` → after: `L39421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39421) · [Before (L39421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39421)

```diff
-       translationKey: `item:${ll}`
+       translationKey: `item:${aa}`
```

#### 1852. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39424` → after: `L39424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39424) · [Before (L39424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39424)

```diff
-       translationKey: `item:${ll}Description`
+       translationKey: `item:${aa}Description`
```

#### 1853. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39470` → after: `L39470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39470) · [Before (L39470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39470)

```diff
-       translationKey: `item:${ll}`
+       translationKey: `item:${aa}`
```

#### 1854. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39473` → after: `L39473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39473) · [Before (L39473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39473)

```diff
-       translationKey: `item:${ll}Description`
+       translationKey: `item:${aa}Description`
```

#### 1855. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39493` → after: `L39493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39493) · [Before (L39493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39493)

```diff
-       translationKey: `item:${ll}`
+       translationKey: `item:${aa}`
```

#### 1856. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39496` → after: `L39496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39496) · [Before (L39496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39496)

```diff
-       translationKey: `item:${ll}Description`
+       translationKey: `item:${aa}Description`
```

#### 1857. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39517` → after: `L39517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39517) · [Before (L39517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39517)

```diff
-       translationKey: `item:${ll}`
+       translationKey: `item:${aa}`
```

#### 1858. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39520` → after: `L39520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39520) · [Before (L39520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39520)

```diff
-       translationKey: `item:${ll}Description`
+       translationKey: `item:${aa}Description`
```

#### 1859. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39554` → after: `L39554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39554) · [Before (L39554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39554)

```diff
-       translationKey: `item:${ll}`
+       translationKey: `item:${aa}`
```

#### 1860. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39557` → after: `L39557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39557) · [Before (L39557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39557)

```diff
-       translationKey: `item:${ll}Description`
+       translationKey: `item:${aa}Description`
```

#### 1861. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39573` → after: `L39573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39573) · [Before (L39573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39573)

```diff
-       translationKey: `item:${ll}`
+       translationKey: `item:${aa}`
```

#### 1862. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39576` → after: `L39576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39576) · [Before (L39576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39576)

```diff
-       translationKey: `item:${ll}Description`
+       translationKey: `item:${aa}Description`
```

#### 1863. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39603` → after: `L39603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39603) · [Before (L39603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39603)

```diff
-   for (const gl of [2, 3, 4, 5, 6, 7, 8, 9, 10]) yg[`Core Tier ${gl}`] = {
+   for (const Da of [2, 3, 4, 5, 6, 7, 8, 9, 10]) kD[`Core Tier ${Da}`] = {
```

#### 1864. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39605` → after: `L39605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39605) · [Before (L39605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39605)

```diff
-       translationKey: `item:coreTier${gl}`
+       translationKey: `item:coreTier${Da}`
```

#### 1865. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39608` → after: `L39608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39608) · [Before (L39608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39608)

```diff
-       translationKey: `item:coreTier${gl}Description`
+       translationKey: `item:coreTier${Da}Description`
```

#### 1866. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39611` → after: `L39611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39611) · [Before (L39611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39611)

```diff
-     textureInfo: `core_tier_${Math.min(gl,5)}`,
+     textureInfo: `core_tier_${Math.min(Da,5)}`,
```

#### 1867. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39637` → after: `L39637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39637) · [Before (L39637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39637)

```diff
-     ]) yg[`Voltplate ${gl}`] = {
+     ]) kD[`Voltplate ${Da}`] = {
```

#### 1868. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39639` → after: `L39639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39639) · [Before (L39639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39639)

```diff
-       translationKey: `item:voltplate${gl}`
+       translationKey: `item:voltplate${Da}`
```

#### 1869. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39642` → after: `L39642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39642) · [Before (L39642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39642)

```diff
-       translationKey: `item:voltplate${gl}Description`
+       translationKey: `item:voltplate${Da}Description`
```

#### 1870. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39645` → after: `L39645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39645) · [Before (L39645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39645)

```diff
-     textureInfo: `voltplate_${gl.toLowerCase()}`,
+     textureInfo: `voltplate_${Da.toLowerCase()}`,
```

#### 1871. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39657` → after: `L39657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39657) · [Before (L39657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39657)

```diff
-           translationKey: `item:${Pe(wb)}`
+           translationKey: `item:${Ld(jt)}`
```

#### 1872. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39660` → after: `L39660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39660) · [Before (L39660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39660)

```diff
-           translationKey: `item:sword${bb}Description`
+           translationKey: `item:sword${tt}Description`
```

#### 1873. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39707` → after: `L39707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39707) · [Before (L39707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39707)

```diff
-       translationKey: `item:${ll}`
+       translationKey: `item:${aa}`
```

#### 1874. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39710` → after: `L39710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39710) · [Before (L39710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39710)

```diff
-       translationKey: `item:${ll}Description`
+       translationKey: `item:${aa}Description`
```

#### 1875. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39726` → after: `L39726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39726) · [Before (L39726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39726)

```diff
-       translationKey: `item:${ll}`
+       translationKey: `item:${aa}`
```

#### 1876. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39729` → after: `L39729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39729) · [Before (L39729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39729)

```diff
-       translationKey: `item:${ll}Description`
+       translationKey: `item:${aa}Description`
```

#### 1877. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39739` → after: `L39739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39739) · [Before (L39739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39739)

```diff
-   for (const gl of [11, 12, 13, 14, 15]) yg[`Core Tier ${gl}`] = {
+   for (const Da of [11, 12, 13, 14, 15]) kD[`Core Tier ${Da}`] = {
```

#### 1878. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39741` → after: `L39741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39741) · [Before (L39741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39741)

```diff
-       translationKey: `item:coreTier${gl}`
+       translationKey: `item:coreTier${Da}`
```

#### 1879. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39744` → after: `L39744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39744) · [Before (L39744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39744)

```diff
-       translationKey: `item:coreTier${gl}Description`
+       translationKey: `item:coreTier${Da}Description`
```

#### 1880. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39758` → after: `L39758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39758) · [Before (L39758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39758)

```diff
-       translationKey: `item:${ll}`
+       translationKey: `item:${aa}`
```

#### 1881. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39761` → after: `L39761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39761) · [Before (L39761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39761)

```diff
-       translationKey: `item:${ll}Description`
+       translationKey: `item:${aa}Description`
```

#### 1882. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39777` → after: `L39777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39777) · [Before (L39777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39777)

```diff
-     ]) yg[`Nova ${gl}`] = {
+     ]) kD[`Nova ${Da}`] = {
```

#### 1883. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39779` → after: `L39779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39779) · [Before (L39779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39779)

```diff
-       translationKey: `item:nova${gl}`
+       translationKey: `item:nova${Da}`
```

#### 1884. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39782` → after: `L39782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39782) · [Before (L39782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39782)

```diff
-       translationKey: `item:nova${gl}Description`
+       translationKey: `item:nova${Da}Description`
```

#### 1885. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39785` → after: `L39785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39785) · [Before (L39785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39785)

```diff
-     textureInfo: `nova_${gl.toLowerCase()}`,
+     textureInfo: `nova_${Da.toLowerCase()}`,
```

#### 1886. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39823` → after: `L39823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39823) · [Before (L39823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39823)

```diff
-   for (const gl of ["Pig", "Cow", "Sheep", "Deer", "Stag"]) yg[`Caged ${gl}`] = {
+   for (const Da of ["Pig", "Cow", "Sheep", "Deer", "Stag"]) kD[`Caged ${Da}`] = {
```

#### 1887. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39825` → after: `L39825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39825) · [Before (L39825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39825)

```diff
-       translationKey: `item:caged${gl}`
+       translationKey: `item:caged${Da}`
```

#### 1888. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39875` → after: `L39875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39875) · [Before (L39875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39875)

```diff
-       translationKey: `item:${ll}`
+       translationKey: `item:${aa}`
```

#### 1889. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39878` → after: `L39878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39878) · [Before (L39878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39878)

```diff
-       translationKey: `item:${ll}Description`
+       translationKey: `item:${aa}Description`
```

#### 1890. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39893` → after: `L39893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39893) · [Before (L39893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39893)

```diff
-     Ml[gl] = null !== (el = Ml[bb.id]) && void 0 !== el ? el : new zM(bb)
+     ba[Da] = null !== (da = ba[tt.id]) && void 0 !== da ? da : new zb(tt)
```

#### 1891. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39900` → after: `L39900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39900) · [Before (L39900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39900)

```diff
-     if (!Hl[bb]) throw new Error(`Missing "${bb}" item for vehicle type "${gl}"`)
+     if (!qa[tt]) throw new Error(`Missing "${tt}" item for vehicle type "${Da}"`)
```

#### 1892. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39927` → after: `L39927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39927) · [Before (L39927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39927)

```diff
-       gb[bb] = new gM(lb, Lb, Ib, wb.seed, Ub, wb.ge, null !== (eb = wb.Ie) && void 0 !== eb ? eb : null, Mb, pb)
+       Dt[tt] = new Db(Qt, Ct, Jt, jt.seed, pt, jt.Jd, null !== (dt = jt.pd) && void 0 !== dt ? dt : null, bt, Kt)
```

#### 1893. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39956` → after: `L39956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39956) · [Before (L39956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39956)

```diff
-               const wb = `port${tb++}|`,
+               const jt = `port${It++}|`,
```

#### 1894. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39964` → after: `L39964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39964) · [Before (L39964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39964)

```diff
-                       Cb(Vb, eb), Mb.set(Vb, (null !== (Hb = Mb.get(Vb)) && void 0 !== Hb ? Hb : 0) + 1);
+                       Tt(Wt, dt), bt.set(Wt, (null !== (qt = bt.get(Wt)) && void 0 !== qt ? qt : 0) + 1);
```

#### 1895. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39968` → after: `L39968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39968) · [Before (L39968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39968)

```diff
-                       const bb = (null !== (pb = Mb.get(Vb)) && void 0 !== pb ? pb : 0) - 1;
+                       const tt = (null !== (Kt = bt.get(Wt)) && void 0 !== Kt ? Kt : 0) - 1;
```

#### 1896. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L39992` → after: `L39992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R39992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L39992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L39992) · [Before (L39992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L39992)

```diff
-             if (lb = Mb.gO, Lb = null !== (Hb = Mb.blockMetadata) && void 0 !== Hb ? Hb : null === eb || void 0 === eb ? void 0 : eb.blockMetadata, Ib = null !== (pb = Mb.itemMetadata) && void 0 !== pb ? pb : null === eb || void 0 === eb ? void 0 : eb.itemMetadata, !Lb || !Ib) th … [truncated]
+             if (Qt = bt.VJ, Ct = null !== (qt = bt.blockMetadata) && void 0 !== qt ? qt : null === dt || void 0 === dt ? void 0 : dt.blockMetadata, Jt = null !== (Kt = bt.itemMetadata) && void 0 !== Kt ? Kt : null === dt || void 0 === dt ? void 0 : dt.itemMetadata, !Ct || !Jt) th … [truncated]
```

#### 1897. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L40032` → after: `L40032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R40032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L40032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L40032) · [Before (L40032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L40032)

```diff
-         return ow().eg(bb, wb)
+         return fj().XQ(tt, jt)
```

#### 1898. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L40042` → after: `L40042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R40042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L40042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/procGenWorker.js#L40042) · [Before (L40042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/procGenWorker.js#L40042)

```diff
-       })(bb) || console.warn(`Wasm did not start (${yw()}), so the world-gen worker sends no chunk hashes`)
+       })(tt) || console.warn(`Wasm did not start (${kj()}), so the world-gen worker sends no chunk hashes`)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/renderDebug.js` (welxxc.ffac0572 → 2ftl9.b431fc5e)

- **File**: `bundles/bloxd.io/chunks/js/renderDebug.js` (121 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9)

#### 1. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L4)

```diff
-   5578: (bb, wb, Mb) => {
+   5475: (tt, jt, bt) => {
```

#### 2. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L6)

```diff
-       d: () => Ib
+       b: () => Jt
```

#### 3. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L8-L11)

```diff
-     var eb = Mb(26),
-       Hb = Mb(29),
-       pb = Mb(1373),
-       Vb = Mb(4060);
+     var dt = bt(16),
+       qt = bt(19),
+       Kt = bt(1328),
+       Wt = bt(3942);
```

#### 4. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L16` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L16) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L16)

```diff
-       return "visible" === document.visibilityState && "inGame" === eb.c.get("gameState") && (0, pb.B)()
+       return "visible" === document.visibilityState && "inGame" === dt.e.get("gameState") && (0, Kt.z)()
```

#### 5. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L20)

```diff
-       (0, Vb.n)() || function(bb, wb, Mb) {
+       (0, Wt.t)() || function(tt, jt, bt) {
```

#### 6. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L27) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L27)

```diff
-           bb(`saved for the player after ${gb/1e3} s of play`), (0, Vb.F)(), Hb.k.iI("chat", {
+           tt(`saved for the player after ${Dt/1e3} s of play`), (0, Wt.B)(), qt.k.kC("chat", {
```

#### 7. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L39` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L39) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L39)

```diff
-   5573: (bb, wb, Mb) => {
+   5472: (tt, jt, bt) => {
```

#### 8. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L46-L48` → after: `L46-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L46-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L46-L48) · [Before (L46-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L46-L48)

```diff
-     var eb = Mb(2023),
-       Hb = Mb(5578),
-       pb = Mb(4060);
+     var dt = bt(1955),
+       qt = bt(5475),
+       Kt = bt(3942);
```

#### 9. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L65-L66` → after: `L65-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L65-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L65-L66) · [Before (L65-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L65-L66)

```diff
-         return wb + (1 === (22 >>> bb & 1) ? 4 - Mb : Mb) & 3
-       }(Hb, lb(eb), wb), Vb = Hb >>> 1, [Ib, Ob] = Lb(Mb), Ub = 1 === pb || 2 === pb ? Ib : 0, tb = pb >= 2 ? Ob : 0, Cb = [63 & Mb, Mb >>> 6 & 63, Mb >>> 12 & 63];
+         return jt + (1 === (22 >>> tt & 1) ? 4 - bt : bt) & 3
+       }(qt, Qt(dt), jt), Wt = qt >>> 1, [Jt, Vt] = Ct(bt), pt = 1 === Kt || 2 === Kt ? Jt : 0, It = Kt >= 2 ? Vt : 0, Tt = [63 & bt, bt >>> 6 & 63, bt >>> 12 & 63];
```

#### 10. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L89` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L89) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L89)

```diff
-         pb.push(Vb === wb ? `[${Mb}]` : Mb)
+         Kt.push(Wt === jt ? `[${bt}]` : bt)
```

#### 11. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L185` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L185) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L185)

```diff
-       return null === bb.name ? `#${bb.id}` : `#${bb.id} ${bb.name}`
+       return null === tt.name ? `#${tt.id}` : `#${tt.id} ${tt.name}`
```

#### 12. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L207` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L207) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L207)

```diff
-         this.print = bb, this.now = wb, this.shown = 0, this.dg = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.nI = [], this.dropped = 0
+         this.print = tt, this.now = jt, this.shown = 0, this.ED = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.tJ = [], this.dropped = 0
```

#### 13. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L211-L212` → after: `L211-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L211-L212) · [Before (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L211-L212)

```diff
-         if (wb - this.second >= 1e3 && (this.second = wb, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.dg++, void this.store(bb);
-         this.shown++, this.inSecond++, this.print(400 === this.shown ? `${bb} (the last line here: the rest go to bloxdDebug.save())` : bb)
+         if (jt - this.second >= 1e3 && (this.second = jt, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.ED++, void this.store(tt);
+         this.shown++, this.inSecond++, this.print(400 === this.shown ? `${tt} (the last line here: the rest go to bloxdDebug.save())` : tt)
```

#### 14. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L218` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L218) · [Before (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L218)

```diff
-         this.nI.push(`${new Date(Date.now()).toISOString()} ${bb}`), this.nI.length > 2e4 && (this.nI.shift(), this.dropped++)
+         this.tJ.push(`${new Date(Date.now()).toISOString()} ${tt}`), this.tJ.length > 2e4 && (this.tJ.shift(), this.dropped++)
```

#### 15. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L221` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L221) · [Before (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L221)

```diff
-         return [`${this.shown} lines logged (above); kept here: ${this.dg} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.nI].join("\n")
+         return [`${this.shown} lines logged (above); kept here: ${this.ED} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.tJ].join("\n")
```

#### 16. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L229` → after: `L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L229) · [Before (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L229)

```diff
-           (0, pb.j)("render", bb)
+           (0, Kt.k)("render", tt)
```

#### 17. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L231` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L231) · [Before (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L231)

```diff
-         (0, pb.h)("render", (() => bb.dump())), Nb = bb
+         (0, Kt.i)("render", (() => tt.dump())), ht = tt
```

#### 18. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L246` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L246) · [Before (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L246)

```diff
-       return bb.length <= wb ? bb : `${bb.slice(0,wb)}... (${bb.length-wb} more characters)`
+       return tt.length <= jt ? tt : `${tt.slice(0,jt)}... (${tt.length-jt} more characters)`
```

#### 19. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L257` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L257) · [Before (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L257)

```diff
-           gF: Hb,
+           Dn: qt,
```

#### 20. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L282` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L282) · [Before (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L282)

```diff
-             }), wb.push(`@${Hb} buf#${Jb(eb)} +${pb} stride ${Vb} ${gb}x0x${lb.toString(16)}${Lb?" int":""} div ${Ib}`)
+             }), jt.push(`@${qt} buf#${Gt(dt)} +${Kt} stride ${Wt} ${Dt}x0x${Qt.toString(16)}${Ct?" int":""} div ${Jt}`)
```

#### 21. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L296) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L296)

```diff
-               pb = eb ? `+${eb.offset}` : Hb ? Array.from(Hb).slice(0, 3).join(",") : "?";
+               Kt = dt ? `+${dt.offset}` : qt ? Array.from(qt).slice(0, 3).join(",") : "?";
```

#### 22. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L315` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L315) · [Before (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L315)

```diff
-             const Lb = Math.min(Hb, jb, xb - (null !== lb && void 0 !== lb ? lb : 0));
+             const Ct = Math.min(qt, Nt, Yt - (null !== Qt && void 0 !== Qt ? Qt : 0));
```

#### 23. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L345` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L345) · [Before (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L345)

```diff
-             Vb.parts.set(pb, (null !== lb && void 0 !== lb ? lb : 0) + Lb);
+             Wt.parts.set(Kt, (null !== Qt && void 0 !== Qt ? Qt : 0) + Ct);
```

#### 24. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L350` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L350) · [Before (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L350)

```diff
-               Cb && (Vb.fed.records++, Mb.some(((bb, Mb) => bb !== wb[Mb])) && (Vb.fed.differing++, Vb.fed.first.length < 8 && Vb.fed.first.push(`part ${pb} instance ${Eb}: fed ${Mb.map(Hw).join(" ")} buffer ${wb.map(Hw).join(" ")}`)));
+               Tt && (Wt.fed.records++, bt.some(((tt, bt) => tt !== jt[bt])) && (Wt.fed.differing++, Wt.fed.first.length < 8 && Wt.fed.first.push(`part ${Kt} instance ${nt}: fed ${bt.map(Kj).join(" ")} buffer ${jt.map(Kj).join(" ")}`)));
```

#### 25. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L396` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L396) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L396)

```diff
-                 pb.parts.set(Hb[Mb + 3], (null !== (Ub = pb.parts.get(Hb[Mb + 3])) && void 0 !== Ub ? Ub : 0) + (bb % 6 === 0 ? 1 : 0)), pb.vertices.push({
+                 Kt.parts.set(qt[bt + 3], (null !== (pt = Kt.parts.get(qt[bt + 3])) && void 0 !== pt ? pt : 0) + (tt % 6 === 0 ? 1 : 0)), Kt.vertices.push({
```

#### 26. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L407` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L407) · [Before (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L407)

```diff
-         Qb(`decode probe failed on program ${Db(Mb)}: ${String(Ib)}`)
+         Pt(`decode probe failed on program ${Mt(bt)}: ${String(Jt)}`)
```

#### 27. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L416` → after: `L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L416) · [Before (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L416)

```diff
-           return ub(bb, (Mb = wb.vertex, Mb.replace(`\nvec3 ${Fb} = vec3(0);\n`, `\nout vec3 ${Fb};\n`)), wb.fragment, Fb, `program ${Db(wb)}'s twin`);
+           return Ft(tt, (bt = jt.vertex, bt.replace(`\nvec3 ${ot} = vec3(0);\n`, `\nout vec3 ${ot};\n`)), jt.fragment, ot, `program ${Mt(jt)}'s twin`);
```

#### 28. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L434` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L434) · [Before (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L434)

```diff
-       return bb.getProgramParameter(Vb, Eb.LINK_STATUS) ? Vb : (Qb(`decode probe: ${Hb} failed to link: ${qb(null!==(gb=bb.getProgramInfoLog(Vb))&&void 0!==gb?gb:"",300)}`), bb.deleteProgram(Vb), null)
+       return tt.getProgramParameter(Wt, nt.LINK_STATUS) ? Wt : (Pt(`decode probe: ${qt} failed to link: ${gt(null!==(Dt=tt.getProgramInfoLog(Wt))&&void 0!==Dt?Dt:"",300)}`), tt.deleteProgram(Wt), null)
```

#### 29. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L453` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L453) · [Before (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L453)

```diff
-           const Vb = eb.size > 1 ? `${Hb}[${pb}]` : eb.name,
+           const Wt = dt.size > 1 ? `${qt}[${Kt}]` : dt.name,
```

#### 30. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L508` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L508) · [Before (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L508)

```diff
-         pb !== Eb.NO_ERROR && Qb(`GL error 0x${pb.toString(16)} pending before the decode probe (the renderer's)`), bb.useProgram(wb), bb.bindTransformFeedback(Eb.TRANSFORM_FEEDBACK, Ib), bb.bindBuffer(Eb.TRANSFORM_FEEDBACK_BUFFER, Ob), bb.bufferData(Eb.TRANSFORM_FEEDBACK_BUFFER, … [truncated]
+         Kt !== nt.NO_ERROR && Pt(`GL error 0x${Kt.toString(16)} pending before the decode probe (the renderer's)`), tt.useProgram(jt), tt.bindTransformFeedback(nt.TRANSFORM_FEEDBACK, Jt), tt.bindBuffer(nt.TRANSFORM_FEEDBACK_BUFFER, Vt), tt.bufferData(nt.TRANSFORM_FEEDBACK_BUFFER, … [truncated]
```

#### 31. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L510` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L510) · [Before (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L510)

```diff
-         if (Vb !== Eb.NO_ERROR) return Qb(`${Hb}: GL error 0x${Vb.toString(16)} on the feedback draw`), null;
+         if (Wt !== nt.NO_ERROR) return Pt(`${qt}: GL error 0x${Wt.toString(16)} on the feedback draw`), null;
```

#### 32. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L523` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L523) · [Before (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L523)

```diff
-     const ob = `#version 300 es\nlayout(location = ${Bb}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
+     const wt = `#version 300 es\nlayout(location = ${rt}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
```

#### 33. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L574` → after: `L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L574) · [Before (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L574)

```diff
-       const pb = `${bb} ${wb.bytes.length} B cpu ${tb(wb.bytes).toString(16)} gpu ${tb(Mb).toString(16)}, ${Hb}/${eb} blocks differ${wb.missed?`, ${wb.missed} GPU-side writes uncopied`:""}`;
+       const Kt = `${tt} ${jt.bytes.length} B cpu ${It(jt.bytes).toString(16)} gpu ${It(bt).toString(16)}, ${qt}/${dt} blocks differ${jt.missed?`, ${jt.missed} GPU-side writes uncopied`:""}`;
```

#### 34. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L590` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L590) · [Before (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L590)

```diff
-       return Gb([`${pb}: ${Vb} bytes differ`, ...gb.map((bb => `  +${bb}: cpu ${Cb(wb.bytes,bb)} | gpu ${Cb(Mb,bb)}`))].join("\n")), `${pb}: ${Vb} bytes differ, first at ${gb.join(", ")} (context in the saved file)`
+       return ut([`${Kt}: ${Wt} bytes differ`, ...Dt.map((tt => `  +${tt}: cpu ${Tt(jt.bytes,tt)} | gpu ${Tt(bt,tt)}`))].join("\n")), `${Kt}: ${Wt} bytes differ, first at ${Dt.join(", ")} (context in the saved file)`
```

#### 35. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L594` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L594) · [Before (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L594)

```diff
-       if (0 === bb.vertices.length) return void Qb(`decode probe (${bb.reason}): no terrain draw probed (${bb.draws.length} seen)`);
+       if (0 === tt.vertices.length) return void Pt(`decode probe (${tt.reason}): no terrain draw probed (${tt.draws.length} seen)`);
```

#### 36. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L634` → after: `L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L634) · [Before (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L634)

```diff
-               Mb.byBand[Lb] = (null !== (Hb = Mb.byBand[Lb]) && void 0 !== Hb ? Hb : 0) + 1, Mb.first.length < Ub && Mb.first.push({
+               bt.byBand[Ct] = (null !== (qt = bt.byBand[Ct]) && void 0 !== qt ? qt : 0) + 1, bt.first.length < pt && bt.first.push({
```

#### 37. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L642` → after: `L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L642) · [Before (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L642)

```diff
-         Mb = wb.byDirection.map(((bb, wb) => bb ? `${Vb[wb]} ${bb}` : "")).filter(Boolean).join(" "),
+         bt = jt.byDirection.map(((tt, jt) => tt ? `${Wt[jt]} ${tt}` : "")).filter(Boolean).join(" "),
```

#### 38. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L645` → after: `L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L645) · [Before (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L645)

```diff
-           return `${wb}: ${Mb}`
+           return `${jt}: ${bt}`
```

#### 39. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L647-L649` → after: `L647-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L647-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L647-L649) · [Before (L647-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L647-L649)

```diff
-       if (Qb(`decode probe (${bb.reason}): ${wb.mismatches}/${wb.vertices} vertices differ from the CPU decode over ${bb.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (wb.mismatches ? ` by direction [${Mb}] diagonal [0: ${wb … [truncated]
-         Qb(`decode probe input: ${bb.fed.differing}/${bb.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (bb.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (bb.fed.fa … [truncated]
-         for (const wb of bb.fed.first) Qb(`  ${wb}`)
+       if (Pt(`decode probe (${tt.reason}): ${jt.mismatches}/${jt.vertices} vertices differ from the CPU decode over ${tt.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (jt.mismatches ? ` by direction [${bt}] diagonal [0: ${jt … [truncated]
+         Pt(`decode probe input: ${tt.fed.differing}/${tt.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (tt.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (tt.fed.fa … [truncated]
+         for (const jt of tt.fed.first) Pt(`  ${jt}`)
```

#### 40. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L653` → after: `L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L653) · [Before (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L653)

```diff
-         Qb(`  mismatch part ${Hb.group} r0 ${bb.toString(16)} r1 ${wb.toString(16)} r2 ${Mb.toString(16)} slot ${Hb.slot} (${Vb[gb(Mb)]}): expected ${Hb.expected.map(pw).join(",")} gpu ${Hb.gpu.map(pw).join(",")}`)
+         Pt(`  mismatch part ${qt.group} r0 ${tt.toString(16)} r1 ${jt.toString(16)} r2 ${bt.toString(16)} slot ${qt.slot} (${Wt[Dt(bt)]}): expected ${qt.expected.map(Wj).join(",")} gpu ${qt.gpu.map(Wj).join(",")}`)
```

#### 41. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L655` → after: `L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L655) · [Before (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L655)

```diff
-       Gb(`decode probe translations: ${[...wb.translations].map((bb=>{let[wb,Mb]=bb;return`${wb}: ${Mb.map(pw).join(",")}`})).join("; ")}`)
+       ut(`decode probe translations: ${[...jt.translations].map((tt=>{let[jt,bt]=tt;return`${jt}: ${bt.map(Wj).join(",")}`})).join("; ")}`)
```

#### 42. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L688` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L688) · [Before (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L688)

```diff
-                 Qb(`draw ranges (${bb.reason}): ${bb.terrainDraws} terrain draws in the frame, the first ${bb.draws.length} here`);
+                 Pt(`draw ranges (${tt.reason}): ${tt.terrainDraws} terrain draws in the frame, the first ${tt.draws.length} here`);
```

#### 43. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L690` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L690) · [Before (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L690)

```diff
-                   const bb = wb.gF.slice(0, 8).map((bb => {
+                   const tt = jt.Dn.slice(0, 8).map((tt => {
```

#### 44. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L692` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L692) · [Before (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L692)

```diff
-                       return `${wb}+${Mb}`
+                       return `${jt}+${bt}`
```

#### 45. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L694-L695` → after: `L694-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L694-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L694-L695) · [Before (L694-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L694-L695)

```diff
-                     Mb = wb.gF.length > 8 ? ` (+${wb.gF.length-8} ranges)` : "";
-                   Qb(`  ${Db(wb.program)} ${wb.program.terrain} ${wb.call} ${bb}${Mb} x${wb.instances}${wb.group>=0?` part ${wb.group} chunk ${wb.chunk}`:""} | ${wb.attributes.join(" | ")}`)
+                     bt = jt.Dn.length > 8 ? ` (+${jt.Dn.length-8} ranges)` : "";
+                   Pt(`  ${Mt(jt.program)} ${jt.program.terrain} ${jt.call} ${tt}${bt} x${jt.instances}${jt.group>=0?` part ${jt.group} chunk ${jt.chunk}`:""} | ${jt.attributes.join(" | ")}`)
```

#### 46. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L713` → after: `L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L713) · [Before (L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L713)

```diff
-                     wb.push(`${Hb.kind}#${Jb(eb)}: no CPU copy (${fb.uncopied} pages over the copy budget)`);
+                     jt.push(`${qt.kind}#${Gt(dt)}: no CPU copy (${mt.uncopied} pages over the copy budget)`);
```

#### 47. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L717` → after: `L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L717) · [Before (L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L717)

```diff
-                     wb.push(Mw(`buf#${bb.id}`, bb, yb(pb, Hb.buffer, 0, bb.bytes.length)));
+                     jt.push(dj(`buf#${tt.id}`, tt, ft(Kt, qt.buffer, 0, tt.bytes.length)));
```

#### 48. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L722` → after: `L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L722) · [Before (L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L722)

```diff
-                   wb.push(Mw(`tex#${bb.id} (${16===bb.texelBytes?"records":"light"})`, bb, Vb))
+                   jt.push(dj(`tex#${tt.id} (${16===tt.texelBytes?"records":"light"})`, tt, Wt))
```

#### 49. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L724` → after: `L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L724) · [Before (L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L724)

```diff
-                 for (const eb of wb) Qb(`page readback ${eb}`)
+                 for (const dt of jt) Pt(`page readback ${dt}`)
```

#### 50. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L727` → after: `L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L727) · [Before (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L727)

```diff
-               Qb(`check failed: ${String(bb)}`)
+               Pt(`check failed: ${String(tt)}`)
```

#### 51. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L740` → after: `L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L740) · [Before (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L740)

```diff
-     var gw = Mb(5587);
+     var aj = bt(5479);
```

#### 52. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L750` → after: `L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L750) · [Before (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L750)

```diff
-         bb[wb] = Hb, (0, gw.A)(Hb, eb)
+         tt[jt] = qt, (0, aj.y)(qt, dt)
```

#### 53. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L788` → after: `L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L788) · [Before (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L788)

```diff
-         pb = Mb ? Mb * eb : bb.byteLength - wb * eb;
+         Kt = bt ? bt * dt : tt.byteLength - jt * dt;
```

#### 54. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L846` → after: `L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L846) · [Before (L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L846)

```diff
-           Vb = null !== (wb = Cw.get(pb)) && void 0 !== wb ? wb : [];
+           Wt = null !== (jt = Tj.get(Kt)) && void 0 !== jt ? jt : [];
```

#### 55. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L857` → after: `L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L857) · [Before (L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L857)

```diff
-               Fw.lost < lw && (Fw.lost++, Qb(`${wb}${"statusMessage"in bb?`: ${String(bb.statusMessage)}`:""}`))
+               oj.lost < Qj && (oj.lost++, Pt(`${jt}${"statusMessage"in tt?`: ${String(tt.statusMessage)}`:""}`))
```

#### 56. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L861` → after: `L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L861) · [Before (L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L861)

```diff
-           const pb = null !== (Mb = Cw.get(wb)) && void 0 !== Mb ? Mb : [];
+           const Kt = null !== (bt = Tj.get(jt)) && void 0 !== bt ? bt : [];
```

#### 57. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L866-L867` → after: `L866-L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L866-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L866-L867) · [Before (L866-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L866-L867)

```diff
-             const bb = null !== (lb = tw.get(Ib)) && void 0 !== lb ? lb : "";
-             /\bgl_Position\b/.test(bb) ? Vb = bb : gb = bb
+             const tt = null !== (Qt = Ij.get(Jt)) && void 0 !== Qt ? Qt : "";
+             /\bgl_Position\b/.test(tt) ? Wt = tt : Dt = tt
```

#### 58. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L871` → after: `L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L871) · [Before (L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L871)

```diff
-             name: null !== (eb = null === (Hb = Rb.exec(Vb)) || void 0 === Hb ? void 0 : Hb[1]) && void 0 !== eb ? eb : null,
+             name: null !== (dt = null === (qt = St.exec(Wt)) || void 0 === qt ? void 0 : qt[1]) && void 0 !== dt ? dt : null,
```

#### 59. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L882` → after: `L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L882) · [Before (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L882)

```diff
-               return null !== (Mb = bb.getShaderInfoLog(wb)) && void 0 !== Mb ? Mb : ""
+               return null !== (bt = tt.getShaderInfoLog(jt)) && void 0 !== bt ? bt : ""
```

#### 60. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L884` → after: `L884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L884) · [Before (L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L884)

```diff
-             wb.length > 0 && Gb(`program ${Db(Lb)} (${Lb.terrain}) shader logs:\n${qb(wb.join("\n"))}`)
+             jt.length > 0 && ut(`program ${Mt(Ct)} (${Ct.terrain}) shader logs:\n${gt(jt.join("\n"))}`)
```

#### 61. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L894` → after: `L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L894) · [Before (L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L894)

```diff
-             const wb = "number" === typeof Mb[1] ? null : hw(Mb[1], null !== (pb = Mb[3]) && void 0 !== pb ? pb : 0, null !== (Vb = Mb[4]) && void 0 !== Vb ? Vb : 0);
+             const jt = "number" === typeof bt[1] ? null : zj(bt[1], null !== (Kt = bt[3]) && void 0 !== Kt ? Kt : 0, null !== (Wt = bt[4]) && void 0 !== Wt ? Wt : 0);
```

#### 62. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L896` → after: `L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L896) · [Before (L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L896)

```diff
-             if (xw(bb, "number" === typeof Mb[1] ? Mb[1] : null !== (gb = null === wb || void 0 === wb ? void 0 : wb.length) && void 0 !== gb ? gb : 0), wb) null === (lb = Yb.get(bb)) || void 0 === lb || lb.bytes.set(wb)
+             if (Yj(tt, "number" === typeof bt[1] ? bt[1] : null !== (Dt = null === jt || void 0 === jt ? void 0 : jt.length) && void 0 !== Dt ? Dt : 0), jt) null === (Qt = ct.get(tt)) || void 0 === Qt || Qt.bytes.set(jt)
```

#### 63. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L907` → after: `L907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L907) · [Before (L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L907)

```diff
-             eb = hw(Mb[2], null !== (pb = Mb[3]) && void 0 !== pb ? pb : 0, null !== (Vb = Mb[4]) && void 0 !== Vb ? Vb : 0);
+             dt = zj(bt[2], null !== (Kt = bt[3]) && void 0 !== Kt ? Kt : 0, null !== (Wt = bt[4]) && void 0 !== Wt ? Wt : 0);
```

#### 64. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L941` → after: `L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L941) · [Before (L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L941)

```diff
-           let Lb = hw(wb[8], null !== (Mb = wb[9]) && void 0 !== Mb ? Mb : 0);
+           let Ct = zj(jt[8], null !== (bt = jt[9]) && void 0 !== bt ? bt : 0);
```

#### 65. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L993` → after: `L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L993) · [Before (L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L993)

```diff
-       sw[bb] += eb, mw < 32 && wb.bytes.length >= 1 << 20 && (mw++, Gb(`upload ${bb} #${wb.id} +${Mb} ${eb} B`))
+       ij[tt] += dt, Rj < 32 && jt.bytes.length >= 1 << 20 && (Rj++, ut(`upload ${tt} #${jt.id} +${bt} ${dt} B`))
```

#### 66. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1006` → after: `L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1006) · [Before (L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1006)

```diff
-         pb = (null !== (eb = bb.getProgramInfoLog(wb)) && void 0 !== eb ? eb : "").trim();
+         Kt = (null !== (dt = tt.getProgramInfoLog(jt)) && void 0 !== dt ? dt : "").trim();
```

#### 67. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1008` → after: `L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1008) · [Before (L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1008)

```diff
-       null === Mb.terrain && Hb || (Qb(`program ${Db(Mb)} ${null!==(Vb=Mb.terrain)&&void 0!==Vb?Vb:"other"} link ${Hb?"ok":"FAILED"}${pb?`: ${qb(pb,300)}`:""}`), pb && Gb(`program ${Db(Mb)} link log:\n${qb(pb)}`))
+       null === bt.terrain && qt || (Pt(`program ${Mt(bt)} ${null!==(Wt=bt.terrain)&&void 0!==Wt?Wt:"other"} link ${qt?"ok":"FAILED"}${Kt?`: ${gt(Kt,300)}`:""}`), Kt && ut(`program ${Mt(bt)} link log:\n${gt(Kt)}`))
```

#### 68. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1016` → after: `L1016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1016) · [Before (L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1016)

```diff
-       const Vb = null !== (eb = pb.terrain) && void 0 !== eb ? eb : "other",
+       const Wt = null !== (dt = Kt.terrain) && void 0 !== dt ? dt : "other",
```

#### 69. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1018` → after: `L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1018) · [Before (L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1018)

```diff
-           gF: gb,
+           Dn: Dt,
```

#### 70. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1024` → after: `L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1024) · [Before (L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1024)

```diff
-                 gF: [
+                 Dn: [
```

#### 71. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1031` → after: `L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1031) · [Before (L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1031)

```diff
-                 gF: [
+                 Dn: [
```

#### 72. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1037` → after: `L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1037) · [Before (L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1037)

```diff
-                 gF: [
+                 Dn: [
```

#### 73. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1044` → after: `L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1044) · [Before (L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1044)

```diff
-                 gF: [
+                 Dn: [
```

#### 74. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1056` → after: `L1056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1056) · [Before (L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1056)

```diff
-                 gF: pb,
+                 Dn: Kt,
```

#### 75. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1062` → after: `L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1062) · [Before (L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1062)

```diff
-                 gF: [], instances: 0
+                 Dn: [], instances: 0
```

#### 76. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1066` → after: `L1066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1066) · [Before (L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1066)

```diff
-         Lb = "inst" === pb.terrain ? lb : gb.reduce(((bb, wb) => {
+         Ct = "inst" === Kt.terrain ? Qt : Dt.reduce(((tt, jt) => {
```

#### 77. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1086` → after: `L1086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1086) · [Before (L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1086)

```diff
-             Hb = wb.getFramebufferAttachmentParameter(Eb.DRAW_FRAMEBUFFER, Eb.DEPTH_ATTACHMENT, Eb.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(wb.getFramebufferAttachmentParameter(Eb.DRAW_FRAMEBUFFER,Eb.DEPTH_ATTACHMENT,Eb.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type  … [truncated]
+             qt = jt.getFramebufferAttachmentParameter(nt.DRAW_FRAMEBUFFER, nt.DEPTH_ATTACHMENT, nt.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(jt.getFramebufferAttachmentParameter(nt.DRAW_FRAMEBUFFER,nt.DEPTH_ATTACHMENT,nt.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type  … [truncated]
```

#### 78. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1089` → after: `L1089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1089) · [Before (L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1089)

```diff
-           return `depth ${null!==(wb=eb[Mb])&&void 0!==wb?wb:`0x${Mb.toString(16)}`} clear ${pb}${516===Mb||518===Mb?" (reverse-Z)":""}, samples ${String(bb.getParameter(Eb.SAMPLES))}, ${Hb}`
+           return `depth ${null!==(jt=dt[bt])&&void 0!==jt?jt:`0x${bt.toString(16)}`} clear ${Kt}${516===bt||518===bt?" (reverse-Z)":""}, samples ${String(tt.getParameter(nt.SAMPLES))}, ${qt}`
```

#### 79. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1092` → after: `L1092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1092) · [Before (L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1092)

```diff
-         Mb !== Eb.NO_ERROR && Fw.gl < lw && (Fw.gl++, Qb(`GL error 0x${Mb.toString(16)} after program ${Db(pb)}'s first terrain draw (${wb})`))
+         bt !== nt.NO_ERROR && oj.gl < Qj && (oj.gl++, Pt(`GL error 0x${bt.toString(16)} after program ${Mt(Kt)}'s first terrain draw (${jt})`))
```

#### 80. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1099-L1100` → after: `L1099-L1100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1099-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1099-L1100) · [Before (L1099-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1099-L1100)

```diff
-     var fw = Mb(5354),
-       Aw = Mb(5590);
+     var sj = bt(5264),
+       mj = bt(5483);
```

#### 81. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1129-L1131` → after: `L1129-L1131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1129-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1129-L1131) · [Before (L1129-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1129-L1131)

```diff
-       const Mb = null !== bb && void 0 !== bb ? bb : {},
-         eb = null !== wb && void 0 !== wb ? wb : Object.keys(Object.getPrototypeOf(Mb)).concat(Object.keys(Mb));
-       return [...new Set(eb)].filter((bb => "number" === typeof Mb[bb])).map((bb => `${bb} ${String(Mb[bb])}`)).join(", ")
+       const bt = null !== tt && void 0 !== tt ? tt : {},
+         dt = null !== jt && void 0 !== jt ? jt : Object.keys(Object.getPrototypeOf(bt)).concat(Object.keys(bt));
+       return [...new Set(dt)].filter((tt => "number" === typeof bt[tt])).map((tt => `${tt} ${String(bt[tt])}`)).join(", ")
```

#### 82. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1136` → after: `L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1136) · [Before (L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1136)

```diff
-       const eb = null !== (Mb = wb.vertex) && void 0 !== Mb ? Mb : {};
+       const dt = null !== (bt = jt.vertex) && void 0 !== bt ? bt : {};
```

#### 83. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1139` → after: `L1139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1139) · [Before (L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1139)

```diff
-         const Mb = String(null !== (Hb = eb.entryPoint) && void 0 !== Hb ? Hb : "");
+         const bt = String(null !== (qt = dt.entryPoint) && void 0 !== qt ? qt : "");
```

#### 84. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1143-L1146` → after: `L1143-L1146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1143-L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1143-L1146) · [Before (L1143-L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1143-L1146)

```diff
-           const bb = null !== (pb = wb.depthStencil) && void 0 !== pb ? pb : {},
-             eb = null !== (Vb = wb.multisample) && void 0 !== Vb ? Vb : {},
-             Hb = String(null !== (gb = bb.depthCompare) && void 0 !== gb ? gb : "");
-           Qb(`WebGPU terrain pipeline ${Mb}: depth ${String(null!==(lb=bb.format)&&void 0!==lb?lb:"none")} ${Hb}${Hb.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(Lb=eb.count)&&void 0!==Lb?Lb:1)}`)
+           const tt = null !== (Kt = jt.depthStencil) && void 0 !== Kt ? Kt : {},
+             dt = null !== (Wt = jt.multisample) && void 0 !== Wt ? Wt : {},
+             qt = String(null !== (Dt = tt.depthCompare) && void 0 !== Dt ? Dt : "");
+           Pt(`WebGPU terrain pipeline ${bt}: depth ${String(null!==(Qt=tt.format)&&void 0!==Qt?Qt:"none")} ${qt}${qt.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(Ct=dt.count)&&void 0!==Ct?Ct:1)}`)
```

#### 85. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1166` → after: `L1166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1166) · [Before (L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1166)

```diff
-       (iw.draws++, "draw" === bb || "drawIndexed" === bb) && (iw.faces += Mb[0] * (null !== (eb = Mb[1]) && void 0 !== eb ? eb : 1) / 6);
+       (Xj.draws++, "draw" === tt || "drawIndexed" === tt) && (Xj.faces += bt[0] * (null !== (dt = bt[1]) && void 0 !== dt ? dt : 1) / 6);
```

#### 86. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1170` → after: `L1170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1170) · [Before (L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1170)

```diff
-           return `${wb} ${String(null!==Hb&&void 0!==Hb?Hb:"instances"===wb?1:0)}`
+           return `${jt} ${String(null!==qt&&void 0!==qt?qt:"instances"===jt?1:0)}`
```

#### 87. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1172` → after: `L1172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1172) · [Before (L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1172)

```diff
-         aw.push(`  ${wb} ${bb} ${eb.join(" ")}`)
+         gj.push(`  ${jt} ${tt} ${dt.join(" ")}`)
```

#### 88. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1184-L1186` → after: `L1184-L1186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1184-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1184-L1186) · [Before (L1184-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1184-L1186)

```diff
-             const Mb = null !== (wb = bb.info) && void 0 !== wb ? wb : {};
-             Qb(`WebGPU adapter ${["vendor","architecture","device","description"].map((bb=>{var wb;return`${bb} "${String(null!==(wb=Mb[bb])&&void 0!==wb?wb:"")}"`})).join(" ")}${bb.isFallbackAdapter?" (fallback)":""}`), Qb(`WebGPU adapter features ${dw(bb.features)}`), Qb(`WebGP … [truncated]
-           }(bb) : Qb(`WebGPU requestAdapter(${JSON.stringify(null!==(wb=Mb[0])&&void 0!==wb?wb:{})}) gave none`);
+             const bt = null !== (jt = tt.info) && void 0 !== jt ? jt : {};
+             Pt(`WebGPU adapter ${["vendor","architecture","device","description"].map((tt=>{var jt;return`${tt} "${String(null!==(jt=bt[tt])&&void 0!==jt?jt:"")}"`})).join(" ")}${tt.isFallbackAdapter?" (fallback)":""}`), Pt(`WebGPU adapter features ${Fj(tt.features)}`), Pt(`WebGP … [truncated]
+           }(tt) : Pt(`WebGPU requestAdapter(${JSON.stringify(null!==(jt=bt[0])&&void 0!==jt?jt:{})}) gave none`);
```

#### 89. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1192` → after: `L1192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1192) · [Before (L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1192)

```diff
-           Qb(`WebGPU device features ${dw(bb.features)}`), Qb(`WebGPU device limits ${Pw(bb.limits,Ww)}`), bb.addEventListener("uncapturederror", (bb => {
+           Pt(`WebGPU device features ${Fj(tt.features)}`), Pt(`WebGPU device limits ${yj(tt.limits,ej)}`), tt.addEventListener("uncapturederror", (tt => {
```

#### 90. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1197` → after: `L1197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1197) · [Before (L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1197)

```diff
-               Qb(`WebGPU uncaptured ${null!==(wb=null===Hb||void 0===Hb||null===(Mb=Hb.constructor)||void 0===Mb?void 0:Mb.name)&&void 0!==wb?wb:"error"}: ${qb(String(null!==(eb=null===Hb||void 0===Hb?void 0:Hb.message)&&void 0!==eb?eb:""),600)}`)
+               Pt(`WebGPU uncaptured ${null!==(jt=null===qt||void 0===qt||null===(bt=qt.constructor)||void 0===bt?void 0:bt.name)&&void 0!==jt?jt:"error"}: ${gt(String(null!==(dt=null===qt||void 0===qt?void 0:qt.message)&&void 0!==dt?dt:""),600)}`)
```

#### 91. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1203` → after: `L1203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1203) · [Before (L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1203)

```diff
-             Qb(`WebGPU device lost (${String(bb.reason)}): ${qb(String(null!==(wb=bb.message)&&void 0!==wb?wb:""),600)}`)
+             Pt(`WebGPU device lost (${String(tt.reason)}): ${gt(String(null!==(jt=tt.message)&&void 0!==jt?jt:""),600)}`)
```

#### 92. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1206` → after: `L1206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1206) · [Before (L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1206)

```diff
-           throw Qb(`WebGPU requestDevice failed: ${String(bb)}`), bb
+           throw Pt(`WebGPU requestDevice failed: ${String(tt)}`), tt
```

#### 93. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1222` → after: `L1222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1222) · [Before (L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1222)

```diff
-               wb[String(Mb.type)] = (null !== (eb = wb[String(Mb.type)]) && void 0 !== eb ? eb : 0) + 1
+               jt[String(bt.type)] = (null !== (dt = jt[String(bt.type)]) && void 0 !== dt ? dt : 0) + 1
```

#### 94. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1224-L1225` → after: `L1224-L1225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1224-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1224-L1225) · [Before (L1224-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1224-L1225)

```diff
-             const Hb = bb.messages.map((bb => `${String(bb.type)} ${String(bb.lineNum)}:${String(bb.linePos)} ${String(bb.message)}`)).join("\n");
-             Qw.compile < lw && (Qw.compile++, Qb(`WebGPU ${Mb?"terrain ":""}shader module compiled: ${JSON.stringify(wb)}${Hb?` first: ${qb(Hb.split("\n")[0],300)}`:""}`)), Hb && Gb(`WebGPU shader module messages:\n${qb(Hb)}`)
+             const qt = tt.messages.map((tt => `${String(tt.type)} ${String(tt.lineNum)}:${String(tt.linePos)} ${String(tt.message)}`)).join("\n");
+             Zj.compile < Qj && (Zj.compile++, Pt(`WebGPU ${bt?"terrain ":""}shader module compiled: ${JSON.stringify(jt)}${qt?` first: ${gt(qt.split("\n")[0],300)}`:""}`)), qt && ut(`WebGPU shader module messages:\n${gt(qt)}`)
```

#### 95. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1227` → after: `L1227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1227) · [Before (L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1227)

```diff
-         }(Vb, String(null !== (wb = (null !== (Mb = Hb[0]) && void 0 !== Mb ? Mb : {}).code) && void 0 !== wb ? wb : "")), Vb
+         }(Wt, String(null !== (jt = (null !== (bt = qt[0]) && void 0 !== bt ? bt : {}).code) && void 0 !== jt ? jt : "")), Wt
```

#### 96. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1231` → after: `L1231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1231) · [Before (L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1231)

```diff
-         return nw(pb, null !== (wb = eb[0]) && void 0 !== wb ? wb : {}), pb
+         return Lj(Kt, null !== (jt = dt[0]) && void 0 !== jt ? jt : {}), Kt
```

#### 97. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1236` → after: `L1236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1236) · [Before (L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1236)

```diff
-           return nw(bb, null !== (wb = Mb[0]) && void 0 !== wb ? wb : {}), bb
+           return Lj(tt, null !== (jt = bt[0]) && void 0 !== jt ? jt : {}), tt
```

#### 98. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1246-L1248` → after: `L1246-L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1246-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1246-L1248) · [Before (L1246-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1246-L1248)

```diff
-             } = null !== wb && void 0 !== wb ? wb : {}, gb = String(null !== (Mb = (null !== (eb = bb.vertex) && void 0 !== eb ? eb : {}).entryPoint) && void 0 !== Mb ? Mb : "");
-             Qb(`WebGPU pipeline "${String(null!==(Hb=bb.label)&&void 0!==Hb?Hb:"")}" ${gb} rejected (${String(null!==pb&&void 0!==pb?pb:"no reason")}): ${qb(String(null!==Vb&&void 0!==Vb?Vb:wb),600)}`)
-           }(null !== (wb = Mb[0]) && void 0 !== wb ? wb : {}, bb), bb
+             } = null !== jt && void 0 !== jt ? jt : {}, Dt = String(null !== (bt = (null !== (dt = tt.vertex) && void 0 !== dt ? dt : {}).entryPoint) && void 0 !== bt ? bt : "");
+             Pt(`WebGPU pipeline "${String(null!==(qt=tt.label)&&void 0!==qt?qt:"")}" ${Dt} rejected (${String(null!==Kt&&void 0!==Kt?Kt:"no reason")}): ${gt(String(null!==Wt&&void 0!==Wt?Wt:jt),600)}`)
+           }(null !== (jt = bt[0]) && void 0 !== jt ? jt : {}, tt), tt
```

#### 99. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1252` → after: `L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1252) · [Before (L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1252)

```diff
-         const pb = null !== (wb = eb[0]) && void 0 !== wb ? wb : {};
+         const Kt = null !== (jt = dt[0]) && void 0 !== jt ? jt : {};
```

#### 100. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1254` → after: `L1254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1254) · [Before (L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1254)

```diff
-         Gw++ < 3 && Qb(`WebGPU canvas ${String(pb.format)} ${String(null!==(Vb=pb.colorSpace)&&void 0!==Vb?Vb:"srgb")} alpha ${String(null!==(gb=pb.alphaMode)&&void 0!==gb?gb:"opaque")}`);
+         Pj++ < 3 && Pt(`WebGPU canvas ${String(Kt.format)} ${String(null!==(Wt=Kt.colorSpace)&&void 0!==Wt?Wt:"srgb")} alpha ${String(null!==(Dt=Kt.alphaMode)&&void 0!==Dt?Dt:"opaque")}`);
```

#### 101. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1266` → after: `L1266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1266) · [Before (L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1266)

```diff
-         ...fw.b
+         ...sj.d
```

#### 102. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1279` → after: `L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1279) · [Before (L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1279)

```diff
-         ...fw.b
+         ...sj.d
```

#### 103. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1281-L1283` → after: `L1281-L1283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1281-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1281-L1283) · [Before (L1281-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1281-L1283)

```diff
-         faceCull: "0" === (0, pb.k)("faceCull") ? "0" : "1",
-         adrenoProbe: null !== (bb = (0, pb.k)("adrenoProbe")) && void 0 !== bb ? bb : ""
-       }), Qb("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), Uw || "undefined" === typeof window || (Uw = !0, "undefined" !== typeof WebGL2RenderingContext && jw(WebGL2RenderingContext.prototype, !0), "undefined" !== typeo … [truncated]
+         faceCull: "0" === (0, Kt.m)("faceCull") ? "0" : "1",
+         adrenoProbe: null !== (tt = (0, Kt.m)("adrenoProbe")) && void 0 !== tt ? tt : ""
+       }), Pt("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), pj || "undefined" === typeof window || (pj = !0, "undefined" !== typeof WebGL2RenderingContext && Nj(WebGL2RenderingContext.prototype, !0), "undefined" !== typeo … [truncated]
```

#### 104. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1290-L1292` → after: `L1290-L1292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1290-L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1290-L1292) · [Before (L1290-L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1290-L1292)

```diff
-       UM(), HM = null !== (wb = null === bb || void 0 === bb ? void 0 : bb.backend) && void 0 !== wb ? wb : null;
-       const eb = `, renderer param ${null!==(Mb=(0,pb.k)("renderer"))&&void 0!==Mb?Mb:"none"}, faceCull ${"0"===VM.faceCull?"off (whole parts)":"on"}, adrenoProbe ${VM.adrenoProbe||"none"}`;
-       Qb(`${(0,Aw.d)(bb)}${null===bb?"":eb}`)
+       Vb(), qb = null !== (jt = null === tt || void 0 === tt ? void 0 : tt.backend) && void 0 !== jt ? jt : null;
+       const dt = `, renderer param ${null!==(bt=(0,Kt.m)("renderer"))&&void 0!==bt?bt:"none"}, faceCull ${"0"===Wb.faceCull?"off (whole parts)":"on"}, adrenoProbe ${Wb.adrenoProbe||"none"}`;
+       Pt(`${(0,mj.b)(tt)}${null===tt?"":dt}`)
```

#### 105. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1297-L1298` → after: `L1297-L1298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1297-L1298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1297-L1298) · [Before (L1297-L1298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1297-L1298)

```diff
-         wb = EM(OM, kw, bM).then((wb => sM(`${Math.round((performance.now()-bb)/1e3)} s after playable${wb?"":", no terrain drawn yet"}`)));
-       (0, Hb.d)(Qb, (async () => {
+         jt = Tb(Jb, Aj, tb).then((jt => rb(`${Math.round((performance.now()-tt)/1e3)} s after playable${jt?"":", no terrain drawn yet"}`)));
+       (0, qt.b)(Pt, (async () => {
```

#### 106. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1303-L1304` → after: `L1303-L1304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1303-L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1303-L1304) · [Before (L1303-L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1303-L1304)

```diff
-       const Hb = (0, eb.c)(Mb).then((() => !1));
-       return await (0, eb.c)(wb), Promise.race([bb.then((() => !0)), Hb])
+       const qt = (0, dt.b)(bt).then((() => !1));
+       return await (0, dt.b)(jt), Promise.race([tt.then((() => !0)), qt])
```

#### 107. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1316` → after: `L1316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1316) · [Before (L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1316)

```diff
-       (gM = !0, Qb(`renderer caps ${null!==(bb=VM.caps)&&void 0!==bb?bb:"(not noted)"}; terrain fetch ${null!==(wb=VM.fetch)&&void 0!==wb?wb:"(not noted)"}`), VM.adrenoProbe) && Qb(`adrenoProbe ${VM.adrenoProbe} asked; in force (storage fetch only): ${null!==(Mb=VM.probe)&&void 0 … [truncated]
+       (Db = !0, Pt(`renderer caps ${null!==(tt=Wb.caps)&&void 0!==tt?tt:"(not noted)"}; terrain fetch ${null!==(jt=Wb.fetch)&&void 0!==jt?jt:"(not noted)"}`), Wb.adrenoProbe) && Pt(`adrenoProbe ${Wb.adrenoProbe} asked; in force (storage fetch only): ${null!==(bt=Wb.probe)&&void 0 … [truncated]
```

#### 108. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1325` → after: `L1325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1325) · [Before (L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1325)

```diff
-             Mb.push(`GL ${String(bb.getParameter(bb.VERSION))} | ${String(bb.getParameter(bb.SHADING_LANGUAGE_VERSION))} | ${String(bb.getParameter(bb.VENDOR))} / ${String(bb.getParameter(bb.RENDERER))}`), Mb.push(`GL unmasked ${Hb} / ${pb}`);
+             bt.push(`GL ${String(tt.getParameter(tt.VERSION))} | ${String(tt.getParameter(tt.SHADING_LANGUAGE_VERSION))} | ${String(tt.getParameter(tt.VENDOR))} / ${String(tt.getParameter(tt.RENDERER))}`), bt.push(`GL unmasked ${qt} / ${Kt}`);
```

#### 109. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1335` → after: `L1335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1335) · [Before (L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1335)

```diff
-             "MAX_UNIFORM_BLOCK_SIZE" in bb && Vb.push(["MAX_UNIFORM_BLOCK_SIZE", bb.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", bb.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", bb.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", bb.MAX_TRANSFORM_FEEDBACK_I … [truncated]
+             "MAX_UNIFORM_BLOCK_SIZE" in tt && Wt.push(["MAX_UNIFORM_BLOCK_SIZE", tt.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", tt.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", tt.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", tt.MAX_TRANSFORM_FEEDBACK_I … [truncated]
```

#### 110. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1339` → after: `L1339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1339) · [Before (L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1339)

```diff
-               return `${Mb} highp float ${eb?`${eb.rangeMin}/${eb.rangeMax}/${eb.precision}`:"?"} int ${Hb?`${Hb.rangeMin}/${Hb.rangeMax}/${Hb.precision}`:"?"}`
+               return `${bt} highp float ${dt?`${dt.rangeMin}/${dt.rangeMax}/${dt.precision}`:"?"} int ${qt?`${qt.rangeMin}/${qt.rangeMax}/${qt.precision}`:"?"}`
```

#### 111. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1341` → after: `L1341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1341) · [Before (L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1341)

```diff
-             Mb.push(`GL precision ${gb(bb.VERTEX_SHADER,"VS")}, ${gb(bb.FRAGMENT_SHADER,"FS")}`);
+             bt.push(`GL precision ${Dt(tt.VERTEX_SHADER,"VS")}, ${Dt(tt.FRAGMENT_SHADER,"FS")}`);
```

#### 112. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1343` → after: `L1343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1343) · [Before (L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1343)

```diff
-             return Mb.push(`GL context ${JSON.stringify(lb)} drawingBuffer ${bb.drawingBufferWidth}x${bb.drawingBufferHeight}${"drawingBufferFormat"in bb?` format 0x${Number(bb.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in bb?` ${String(bb.drawingBufferColo … [truncated]
+             return bt.push(`GL context ${JSON.stringify(Qt)} drawingBuffer ${tt.drawingBufferWidth}x${tt.drawingBufferHeight}${"drawingBufferFormat"in tt?` format 0x${Number(tt.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in tt?` ${String(tt.drawingBufferColo … [truncated]
```

#### 113. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1350` → after: `L1350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1350) · [Before (L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1350)

```diff
-           Qb(`programs: ${wb} live of ${cb.length} linked, ${bb} packed terrain; CPU page copies ${Math.round(fb.shadowBytes/1048576)} MiB (${fb.uncopied} over budget)`)
+           Pt(`programs: ${jt} live of ${Ht.length} linked, ${tt} packed terrain; CPU page copies ${Math.round(mt.shadowBytes/1048576)} MiB (${mt.uncopied} over budget)`)
```

#### 114. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1363` → after: `L1363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1363) · [Before (L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1363)

```diff
-                 aw = null, Qb(`WebGPU draw ranges (${bb}): ${wb.length} terrain draws recorded in a second (first ${Lw}; bundles replay without new ones)`);
+                 gj = null, Pt(`WebGPU draw ranges (${tt}): ${jt.length} terrain draws recorded in a second (first ${Cj}; bundles replay without new ones)`);
```

#### 115. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1369` → after: `L1369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1369) · [Before (L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1369)

```diff
-             if (await (0, fw.h)(VM, "slotCheck", ["1"], MM, eM), "1" === VM.slotCheck) return void Qb(`slot check: no answer in ${MM} ms (only the storage fetch has one; a later answer logs on its own)`);
+             if (await (0, sj.j)(Wb, "slotCheck", ["1"], bb, db), "1" === Wb.slotCheck) return void Pt(`slot check: no answer in ${bb} ms (only the storage fetch has one; a later answer logs on its own)`);
```

#### 116. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1372` → after: `L1372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1372) · [Before (L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1372)

```diff
-         Qb(`check (${bb}) done: bloxdDebug.save() downloads it all`)
+         Pt(`check (${tt}) done: bloxdDebug.save() downloads it all`)
```

#### 117. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1374` → after: `L1374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1374) · [Before (L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1374)

```diff
-         Qb(`check (${bb}) failed: ${String(wb)}`)
+         Pt(`check (${tt}) failed: ${String(jt)}`)
```

#### 118. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1418-L1419` → after: `L1418-L1419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1418-L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1418-L1419) · [Before (L1418-L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1418-L1419)

```diff
-       const Hb = "webgpu" === HM ? [`terrain ${bb(wb.draws)} draws ${bb(wb.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((bb => Mb[bb].draws > 0)).map((wb => `${wb} ${bb(Mb[wb].draws)} draws ${bb(Mb[wb].faces)} faces a frame`));
-       Qb(`${LM} frames: ${Hb.join(", ")||"no draws"}; uploaded ${Math.round(eb.buffer/1024)} KiB to buffers, ${Math.round(eb.texture/1024)} KiB to data textures`), LM = 0
+       const qt = "webgpu" === qb ? [`terrain ${tt(jt.draws)} draws ${tt(jt.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((tt => bt[tt].draws > 0)).map((jt => `${jt} ${tt(bt[jt].draws)} draws ${tt(bt[jt].faces)} faces a frame`));
+       Pt(`${Qb} frames: ${qt.join(", ")||"no draws"}; uploaded ${Math.round(dt.buffer/1024)} KiB to buffers, ${Math.round(dt.texture/1024)} KiB to data textures`), Qb = 0
```

#### 119. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1422` → after: `L1422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1422) · [Before (L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1422)

```diff
-   5590: (bb, wb, Mb) => {
+   5483: (tt, jt, bt) => {
```

#### 120. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1425-L1426` → after: `L1425-L1426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1425-L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1425-L1426) · [Before (L1425-L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1425-L1426)

```diff
-       const wb = bb.adapter ? `${bb.adapter.vendor}/${bb.adapter.architecture}` : "none";
-       return `backend ${bb.backend}: reason ${bb.reason}, source ${bb.source}, adapter ${wb}`
+       const jt = tt.adapter ? `${tt.adapter.vendor}/${tt.adapter.architecture}` : "none";
+       return `backend ${tt.backend}: reason ${tt.reason}, source ${tt.source}, adapter ${jt}`
```

#### 121. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1429` → after: `L1429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderDebug.js#L1429) · [Before (L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderDebug.js#L1429)

```diff
-       d: () => eb
+       b: () => dt
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/renderLite.js` (welxxc.ffac0572 → 2ftl9.b431fc5e)

- **File**: `bundles/bloxd.io/chunks/js/renderLite.js` (44 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070)

#### 1. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderLite.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderLite.js#L4)

```diff
-   54879: (bb, wb, Mb) => {
+   55038: (tt, jt, bt) => {
```

#### 2. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L8-L19` → after: `L8-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderLite.js#L8-L19) · [Before (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderLite.js#L8-L19)

```diff
-     var eb = Mb(2463),
-       Hb = Mb(698),
-       pb = Mb(153),
-       Vb = Mb(5685),
-       gb = Mb(42705),
-       lb = Mb(5678),
-       Lb = Mb(42375),
-       Ib = Mb(42263),
-       Ob = Mb(42441),
-       Ub = Mb(4060),
-       tb = Mb(5354),
-       Cb = Mb(35190);
+     var dt = bt(2395),
+       qt = bt(670),
+       Kt = bt(108),
+       Wt = bt(5593),
+       Dt = bt(42864),
+       Qt = bt(5589),
+       Ct = bt(42551),
+       Jt = bt(42435),
+       Vt = bt(42612),
+       pt = bt(3942),
+       It = bt(5264),
+       Tt = bt(35307);
```

#### 3. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderLite.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderLite.js#L30)

```diff
-         return void 0 === bb || bb === this.noted || wb - this.atMs < Mb ? null : (this.noted = bb, this.lines++, this.atMs = wb, `${this.label}: ${bb}`)
+         return void 0 === tt || tt === this.noted || jt - this.atMs < bt ? null : (this.noted = tt, this.lines++, this.atMs = jt, `${this.label}: ${tt}`)
```

#### 4. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L41-L42` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderLite.js#L41-L42) · [Before (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderLite.js#L41-L42)

```diff
-             const [Mb, eb] = bb.split(":"), Hb = null !== (wb = Eb.get(Mb.slice(-1))) && void 0 !== wb ? wb : "";
-             return `gl link failed: program row ${parseInt(Mb)}${Hb}, read ${eb} ms after issue`
+             const [bt, dt] = tt.split(":"), qt = null !== (jt = nt.get(bt.slice(-1))) && void 0 !== jt ? jt : "";
+             return `gl link failed: program row ${parseInt(bt)}${qt}, read ${dt} ms after issue`
```

#### 5. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderLite.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderLite.js#L47)

```diff
-         return this.heldLogged || void 0 === bb ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${bb}`)
+         return this.heldLogged || void 0 === tt ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${tt}`)
```

#### 6. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L51-L54` → after: `L51-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L51-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderLite.js#L51-L54) · [Before (L51-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderLite.js#L51-L54)

```diff
-         return [Hb && `${Hb}; tab ${(0,Cb.f)(eb)}`, this.programUse.line(wb, Mb)].filter((bb => null !== bb))
-       }
-     }
-     var sb = Mb(5590);
+         return [qt && `${qt}; tab ${(0,Tt.g)(dt)}`, this.programUse.line(jt, bt)].filter((tt => null !== tt))
+       }
+     }
+     var it = bt(5483);
```

#### 7. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L93` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderLite.js#L93) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderLite.js#L93)

```diff
-         return this.logged >= 20 || this.seen.has(bb) ? (this.unlogged++, null) : (this.seen.add(bb), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${bb}` : bb)
+         return this.logged >= 20 || this.seen.has(tt) ? (this.unlogged++, null) : (this.seen.add(tt), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${tt}` : tt)
```

#### 8. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L102` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderLite.js#L102) · [Before (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderLite.js#L102)

```diff
-       (0, Ub.j)("renderlite", bb)
+       (0, pt.k)("renderlite", tt)
```

#### 9. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L106` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderLite.js#L106) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderLite.js#L106)

```diff
-         this.frames = new mb, this.events = new zb, this.programLines = new Bb, this.compileSummary = new Fb("webgpu compiles"), this.hidden = new Cb.d, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.windowStart = performan … [truncated]
+         this.frames = new Rt, this.events = new lt, this.programLines = new rt, this.compileSummary = new ot("webgpu compiles"), this.hidden = new Tt.e, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, this.gpuBytes = null, this.windowStart = performan … [truncated]
```

#### 10. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L109` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderLite.js#L109) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderLite.js#L109)

```diff
-         }, this.sO = () => {
+         }, this.BJ = () => {
```

#### 11. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderLite.js#L112) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderLite.js#L112)

```diff
-             Hb = (0, Ib.m)(),
+             qt = (0, Jt.k)(),
```

#### 12. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L122-L123` → after: `L122-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L122-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderLite.js#L122-L123) · [Before (L122-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderLite.js#L122-L123)

```diff
-           const Ob = Mb.headerWord(Vb.L.GpuTimed),
-             Ub = Mb.headerWord(Vb.L.GpuFrameUs),
+           const Vt = bt.headerWord(Wt.I.GpuTimed),
+             pt = bt.headerWord(Wt.I.GpuFrameUs),
```

#### 13. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderLite.js#L129) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderLite.js#L129)

```diff
-           const Cb = null !== (bb = null === (wb = (0, Lb.O)((0, eb.w)())) || void 0 === wb ? void 0 : wb.KHb()) && void 0 !== bb ? bb : 0;
+           const Tt = null !== (tt = null === (jt = (0, Ct.I)((0, dt.H)())) || void 0 === jt ? void 0 : jt.Zqt()) && void 0 !== tt ? tt : 0;
```

#### 14. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L132-L133` → after: `L132-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L132-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderLite.js#L132-L133) · [Before (L132-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderLite.js#L132-L133)

```diff
-               eb = [`${Math.round(Mb)}s: ${bb.drawn} drawn (${(bb.drawn/Mb).toFixed(1)}/s), ${bb.paced} paced, ${bb.frames-bb.drawn-bb.paced} skipped`, `gap max ${Math.round(bb.gapMaxMs)} ms, ${bb.longGaps} over 50 ms`, `render cpu ${bb.drawn?(bb.renderUs/bb.drawn/1e3).toFixed(2) … [truncated]
-             null !== wb.gpu && eb.push(`gpu ${wb.gpu.timed?(wb.gpu.us/wb.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${wb.gpu.timed} timed`);
+               dt = [`${Math.round(bt)}s: ${tt.drawn} drawn (${(tt.drawn/bt).toFixed(1)}/s), ${tt.paced} paced, ${tt.frames-tt.drawn-tt.paced} skipped`, `gap max ${Math.round(tt.gapMaxMs)} ms, ${tt.longGaps} over 50 ms`, `render cpu ${tt.drawn?(tt.renderUs/tt.drawn/1e3).toFixed(2) … [truncated]
+             null !== jt.gpu && dt.push(`gpu ${jt.gpu.timed?(jt.gpu.us/jt.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${jt.gpu.timed} timed`);
```

#### 15. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L135-L137` → after: `L135-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L135-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderLite.js#L135-L137) · [Before (L135-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderLite.js#L135-L137)

```diff
-             eb.push(null === Hb ? "draws none yet" : `draws ${(0,gb.b)(Hb)} (terrain ${Hb.terrainOpaque}+${Hb.terrainTransparent}, pack ${Hb.terrainPack}, meshes ${Hb.regular+Hb.thin+Hb.line+Hb.text} (${Hb.text} text, ${Hb.thin} thin, ${Hb.line} line), sky ${Hb.earthSky+Hb.skyMes … [truncated]
-             const pb = null === wb.gpuBytesBefore ? "" : ` (${wb.gpuBytes>=wb.gpuBytesBefore?"+":"-"}${hb(Math.abs(wb.gpuBytes-wb.gpuBytesBefore))})`;
-             return eb.push(`gpu mem ${hb(wb.gpuBytes)} MiB${pb}`), eb.push(`pending ${wb.pending}`, "terrain " + (wb.terrainDrawn ? "drawn" : "not drawn yet")), wb.eventsUnlogged > 0 && eb.push(`${wb.eventsUnlogged} events unlogged`), eb.join("; ")
+             dt.push(null === qt ? "draws none yet" : `draws ${(0,Dt.b)(qt)} (terrain ${qt.terrainOpaque}+${qt.terrainTransparent}, pack ${qt.terrainPack}, meshes ${qt.regular+qt.thin+qt.line+qt.text} (${qt.text} text, ${qt.thin} thin, ${qt.line} line), sky ${qt.earthSky+qt.skyMes … [truncated]
+             const Kt = null === jt.gpuBytesBefore ? "" : ` (${jt.gpuBytes>=jt.gpuBytesBefore?"+":"-"}${zt(Math.abs(jt.gpuBytes-jt.gpuBytesBefore))})`;
+             return dt.push(`gpu mem ${zt(jt.gpuBytes)} MiB${Kt}`), dt.push(`pending ${jt.pending}`, "terrain " + (jt.terrainDrawn ? "drawn" : "not drawn yet")), jt.eventsUnlogged > 0 && dt.push(`${jt.eventsUnlogged} events unlogged`), dt.join("; ")
```

#### 16. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L141` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderLite.js#L141) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderLite.js#L141)

```diff
-             census: (0, gb.d)(Hb.api),
+             census: (0, Dt.c)(qt.api),
```

#### 17. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L144-L145` → after: `L144-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderLite.js#L144-L145) · [Before (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderLite.js#L144-L145)

```diff
-             pending: Mb.headerWord(Vb.L.RenderPending),
-             terrainDrawn: 0 !== (Mb.headerWord(Vb.L.LoadSteps) & Vb.$.TerrainDrawn),
+             pending: bt.headerWord(Wt.I.RenderPending),
+             terrainDrawn: 0 !== (bt.headerWord(Wt.I.LoadSteps) & Wt.U.TerrainDrawn),
```

#### 18. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L149-L150` → after: `L149-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderLite.js#L149-L150) · [Before (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderLite.js#L149-L150)

```diff
-           void 0 !== (null === Eb || void 0 === Eb ? void 0 : Eb.meshMaterials) && (Xb(`mesh materials ${Eb.meshMaterials}`), delete Eb.meshMaterials), this.gpuBytes = Cb, this.windowStart = pb
-         }, Xb(`${(0,sb.d)(bb)}; client ${Hb.A.client} (${Hb.A.reason})`), setInterval(this.sO, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged)
+           void 0 !== (null === nt || void 0 === nt ? void 0 : nt.meshMaterials) && (Bt(`mesh materials ${nt.meshMaterials}`), delete nt.meshMaterials), this.gpuBytes = Tt, this.windowStart = Kt
+         }, Bt(`${(0,it.b)(tt)}; client ${qt.u.client} (${qt.u.reason})`), setInterval(this.BJ, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged)
```

#### 19. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L155` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderLite.js#L155) · [Before (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderLite.js#L155)

```diff
-         this.session = bb, this.frames.frame(wb, Mb, "drawn" === Mb ? bb.headerWord(Vb.L.RenderUs) : 0)
+         this.session = tt, this.frames.frame(jt, bt, "drawn" === bt ? tt.headerWord(Wt.I.RenderUs) : 0)
```

#### 20. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L164` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderLite.js#L164) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderLite.js#L164)

```diff
-           if (eb >= Vb.p.RenderDeviceLost && eb <= Vb.p.RenderSerialLinks) this.event(`render error ${(0,lb.ge)(eb)}${null!==(wb=null===(Mb=(0,Ob.e)(eb,Hb))||void 0===Mb?void 0:Mb.words)&&void 0!==wb?wb:""} (detail ${Hb})`)
+           if (dt >= Wt.l.RenderDeviceLost && dt <= Wt.l.RenderSerialLinks) this.event(`render error ${(0,Qt.je)(dt)}${null!==(jt=null===(bt=(0,Vt.e)(dt,qt))||void 0===bt?void 0:bt.words)&&void 0!==jt?jt:""} (detail ${qt})`)
```

#### 21. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L168` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderLite.js#L168) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderLite.js#L168)

```diff
-         this.event(`render reload: ${bb?"webgpu":"gl"} ${Mb}, losses ${wb}${void 0===eb?"":`: ${eb}`}`)
+         this.event(`render reload: ${tt?"webgpu":"gl"} ${bt}, losses ${jt}${void 0===dt?"":`: ${dt}`}`)
```

#### 22. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L172-L173` → after: `L172-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderLite.js#L172-L173) · [Before (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderLite.js#L172-L173)

```diff
-           Hb = 3 === (null === eb || void 0 === eb ? void 0 : eb.length) ? `vertex arrays ${eb[0]}, keyed draws peak ${eb[1]} (sweep floor ${eb[2]})` : "vertex arrays unnoted";
-         this.event(`gl context lost ${bb?"in game":"at home"}: ${Hb}, render distance ${null!==Mb&&void 0!==Mb?Mb:"none"}`)
+           qt = 3 === (null === dt || void 0 === dt ? void 0 : dt.length) ? `vertex arrays ${dt[0]}, keyed draws peak ${dt[1]} (sweep floor ${dt[2]})` : "vertex arrays unnoted";
+         this.event(`gl context lost ${tt?"in game":"at home"}: ${qt}, render distance ${null!==bt&&void 0!==bt?bt:"none"}`)
```

#### 23. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L181-L183` → after: `L181-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L181-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderLite.js#L181-L183) · [Before (L181-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderLite.js#L181-L183)

```diff
-         const Hb = null !== eb && 0 !== eb.lastError ? `, last error ${(0,lb.ge)(eb.lastError)} (detail ${eb.lastErrorDetail})` : "",
-           pb = Mb instanceof Error ? `${Mb.name}: ${Mb.message}` : null === Mb || void 0 === Mb ? "" : String(Mb);
-         this.event(`core stopped at ${wb}${Hb}${pb&&`: ${pb}`}`)
+         const qt = null !== dt && 0 !== dt.lastError ? `, last error ${(0,Qt.je)(dt.lastError)} (detail ${dt.lastErrorDetail})` : "",
+           Kt = bt instanceof Error ? `${bt.name}: ${bt.message}` : null === bt || void 0 === bt ? "" : String(bt);
+         this.event(`core stopped at ${jt}${qt}${Kt&&`: ${Kt}`}`)
```

#### 24. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L192` → after: `L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderLite.js#L192) · [Before (L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderLite.js#L192)

```diff
-         null === wb || wb.isStopped ? this.sampled = null : (this.sampled = wb, this.gpuTimed = wb.headerWord(Vb.L.GpuTimed), this.gpuUs = wb.headerWord(Vb.L.GpuFrameUs))
+         null === jt || jt.isStopped ? this.sampled = null : (this.sampled = jt, this.gpuTimed = jt.headerWord(Wt.I.GpuTimed), this.gpuUs = jt.headerWord(Wt.I.GpuFrameUs))
```

#### 25. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L201` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderLite.js#L201) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderLite.js#L201)

```diff
-         null !== eb && Xb(eb), void 0 !== (null === wb || void 0 === wb ? void 0 : wb.prejoin) && wb.prejoin !== this.prejoinLogged && (this.prejoinLogged = wb.prejoin, Xb(`prejoin ${wb.prejoin}`))
+         null !== dt && Bt(dt), void 0 !== (null === jt || void 0 === jt ? void 0 : jt.prejoin) && jt.prejoin !== this.prejoinLogged && (this.prejoinLogged = jt.prejoin, Bt(`prejoin ${jt.prejoin}`))
```

#### 26. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L206` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderLite.js#L206) · [Before (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderLite.js#L206)

```diff
-         this.gridLogged || void 0 === wb || (this.gridLogged = !0, Xb(`gl1 grid ${wb}`))
+         this.gridLogged || void 0 === jt || (this.gridLogged = !0, Bt(`gl1 grid ${jt}`))
```

#### 27. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L213-L215` → after: `L213-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L213-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderLite.js#L213-L215) · [Before (L213-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderLite.js#L213-L215)

```diff
-           eb = (0, pb.x)(),
-           Hb = void 0 === (null === Mb || void 0 === Mb ? void 0 : Mb.parallelCompile) ? "" : `; parallel compile ${Mb.parallelCompile}`;
-         Xb(`renderer gl ${eb?`${eb.vendor} / ${eb.renderer}`:"(not read)"}; terrain fetch ${null!==(bb=null===Mb||void 0===Mb?void 0:Mb.fetch)&&void 0!==bb?bb:"(not noted)"}${Hb}`), Xb(`renderer caps ${null!==(wb=null===Mb||void 0===Mb?void 0:Mb.caps)&&void 0!==wb?wb:"(not noted) … [truncated]
+           dt = (0, Kt.u)(),
+           qt = void 0 === (null === bt || void 0 === bt ? void 0 : bt.parallelCompile) ? "" : `; parallel compile ${bt.parallelCompile}`;
+         Bt(`renderer gl ${dt?`${dt.vendor} / ${dt.renderer}`:"(not read)"}; terrain fetch ${null!==(tt=null===bt||void 0===bt?void 0:bt.fetch)&&void 0!==tt?tt:"(not noted)"}${qt}`), Bt(`renderer caps ${null!==(jt=null===bt||void 0===bt?void 0:bt.caps)&&void 0!==jt?jt:"(not noted) … [truncated]
```

#### 28. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L221` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderLite.js#L221) · [Before (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderLite.js#L221)

```diff
-       return (0, tb.f)(), jb ??= new xb(bb), jb
+       return (0, It.h)(), Nt ??= new Yt(tt), Nt
```

#### 29. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L224` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderLite.js#L224) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderLite.js#L224)

```diff
-   5590: (bb, wb, Mb) => {
+   5483: (tt, jt, bt) => {
```

#### 30. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L227-L228` → after: `L227-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L227-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderLite.js#L227-L228) · [Before (L227-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderLite.js#L227-L228)

```diff
-       const wb = bb.adapter ? `${bb.adapter.vendor}/${bb.adapter.architecture}` : "none";
-       return `backend ${bb.backend}: reason ${bb.reason}, source ${bb.source}, adapter ${wb}`
+       const jt = tt.adapter ? `${tt.adapter.vendor}/${tt.adapter.architecture}` : "none";
+       return `backend ${tt.backend}: reason ${tt.reason}, source ${tt.source}, adapter ${jt}`
```

#### 31. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L231` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderLite.js#L231) · [Before (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderLite.js#L231)

```diff
-       d: () => eb
+       b: () => dt
```

#### 32. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L234-L236` → after: `L234-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L234-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderLite.js#L234-L236) · [Before (L234-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderLite.js#L234-L236)

```diff
-   35190: (bb, wb, Mb) => {
-     function eb(bb) {
-       return `hidden ${bb.changes} changes, ${Math.round(bb.hiddenMs)} ms`
+   35307: (tt, jt, bt) => {
+     function dt(tt) {
+       return `hidden ${tt.changes} changes, ${Math.round(tt.hiddenMs)} ms`
```

#### 33. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L239-L240` → after: `L239-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderLite.js#L239-L240) · [Before (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderLite.js#L239-L240)

```diff
-       d: () => Hb,
-       f: () => eb
+       e: () => qt,
+       g: () => dt
```

#### 34. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L247` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderLite.js#L247) · [Before (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderLite.js#L247)

```diff
-         this.changes++, document.hidden ? this.hiddenSinceMs = bb : this.hiddenSinceMs >= 0 && (this.hiddenMs += bb - this.hiddenSinceMs, this.hiddenSinceMs = -1)
+         this.changes++, document.hidden ? this.hiddenSinceMs = tt : this.hiddenSinceMs >= 0 && (this.hiddenMs += tt - this.hiddenSinceMs, this.hiddenSinceMs = -1)
```

#### 35. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L257` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderLite.js#L257) · [Before (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderLite.js#L257)

```diff
-   42705: (bb, wb, Mb) => {
+   42864: (tt, jt, bt) => {
```

#### 36. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L260-L261` → after: `L260-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L260-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderLite.js#L260-L261) · [Before (L260-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderLite.js#L260-L261)

```diff
-       d: () => pb,
-       g: () => gb
+       c: () => Kt,
+       f: () => Dt
```

#### 37. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L263-L268` → after: `L263-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L263-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderLite.js#L263-L268) · [Before (L263-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderLite.js#L263-L268)

```diff
-     var eb = Mb(42253),
-       Hb = Mb(42263);
- 
-     function pb(bb) {
-       if (bb.queries.drawCensus() < eb.tb.BYTES) return null;
-       const wb = bb.memoryData(bb.scratch(), eb.tb.BYTES, 4, "the draw census");
+     var dt = bt(42419),
+       qt = bt(42435);
+ 
+     function Kt(tt) {
+       if (tt.queries.drawCensus() < dt.Hb.BYTES) return null;
+       const jt = tt.memoryData(tt.scratch(), dt.Hb.BYTES, 4, "the draw census");
```

#### 38. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L270-L283` → after: `L270-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L270-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderLite.js#L270-L283) · [Before (L270-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderLite.js#L270-L283)

```diff
-         terrainOpaque: eb.tb.terrainOpaque(wb, 0),
-         terrainTransparent: eb.tb.terrainTransparent(wb, 0),
-         terrainPack: eb.tb.terrainPack(wb, 0),
-         earthSky: eb.tb.earthSky(wb, 0),
-         skyMeshes: eb.tb.skyMeshes(wb, 0),
-         regular: eb.tb.regular(wb, 0),
-         thin: eb.tb.thin(wb, 0),
-         line: eb.tb.line(wb, 0),
-         text: eb.tb.text(wb, 0),
-         particles: eb.tb.particles(wb, 0),
-         terrainParts: eb.tb.terrainParts(wb, 0),
-         terrainCompiling: eb.tb.terrainCompiling(wb, 0),
-         ringCopiesMax: eb.tb.ringCopiesMax(wb, 0),
-         ringBusyWrites: eb.tb.ringBusyWrites(wb, 0)
+         terrainOpaque: dt.Hb.terrainOpaque(jt, 0),
+         terrainTransparent: dt.Hb.terrainTransparent(jt, 0),
+         terrainPack: dt.Hb.terrainPack(jt, 0),
+         earthSky: dt.Hb.earthSky(jt, 0),
+         skyMeshes: dt.Hb.skyMeshes(jt, 0),
+         regular: dt.Hb.regular(jt, 0),
+         thin: dt.Hb.thin(jt, 0),
+         line: dt.Hb.line(jt, 0),
+         text: dt.Hb.text(jt, 0),
+         particles: dt.Hb.particles(jt, 0),
+         terrainParts: dt.Hb.terrainParts(jt, 0),
+         terrainCompiling: dt.Hb.terrainCompiling(jt, 0),
+         ringCopiesMax: dt.Hb.ringCopiesMax(jt, 0),
+         ringBusyWrites: dt.Hb.ringBusyWrites(jt, 0)
```

#### 39. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L303` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderLite.js#L303) · [Before (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderLite.js#L303)

```diff
-       const bb = (0, Hb.m)();
+       const tt = (0, qt.k)();
```

#### 40. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L321` → after: `L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderLite.js#L321) · [Before (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderLite.js#L321)

```diff
-           value: `${Vb(wb)}`
+           value: `${Wt(jt)}`
```

#### 41. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L324` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderLite.js#L324) · [Before (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderLite.js#L324)

```diff
-           value: `${Mb} opaque / ${eb} transparent (${Hb} shader pack)`
+           value: `${bt} opaque / ${dt} transparent (${qt} shader pack)`
```

#### 42. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L327` → after: `L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderLite.js#L327) · [Before (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderLite.js#L327)

```diff
-           value: `${Lb} / ${Ib}`
+           value: `${Ct} / ${Jt}`
```

#### 43. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L330` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderLite.js#L330) · [Before (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderLite.js#L330)

```diff
-           value: `${Ub} / ${Ob}`
+           value: `${pt} / ${Vt}`
```

#### 44. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L333` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderLite.js#L333) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderLite.js#L333)

```diff
-           value: `${gb+lb} / ${tb}`
+           value: `${Dt+Qt} / ${It}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/renderProbe.js` (welxxc.ffac0572 → 2ftl9.b431fc5e)

- **File**: `bundles/bloxd.io/chunks/js/renderProbe.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff)

#### 1. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderProbe.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderProbe.js#L4)

```diff
-   54887: (bb, wb, Mb) => {
+   55041: (tt, jt, bt) => {
```

#### 2. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderProbe.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderProbe.js#L8-L11)

```diff
-     var eb = Mb(667),
-       Hb = Mb(5215),
-       pb = Mb(4060),
-       Vb = Mb(5354);
+     var dt = bt(651),
+       qt = bt(5100),
+       Kt = bt(3942),
+       Wt = bt(5264);
```

#### 3. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderProbe.js#L24) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderProbe.js#L24)

```diff
-       return `${bb}; ${Mb?`os ${Mb.os}, gpu ${null!==(Hb=Mb.gpuFamily)&&void 0!==Hb?Hb:"unknown"} ${null!==(pb=Mb.gpuModel)&&void 0!==pb?pb:"unknown"}`:"device unknown"}, version ${eb.e}; ${wb}`
+       return `${tt}; ${bt?`os ${bt.os}, gpu ${null!==(qt=bt.gpuFamily)&&void 0!==qt?qt:"unknown"} ${null!==(Kt=bt.gpuModel)&&void 0!==Kt?Kt:"unknown"}`:"device unknown"}, version ${dt.c}; ${jt}`
```

#### 4. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderProbe.js#L29) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderProbe.js#L29)

```diff
-       const Mb = null !== (wb = null === bb || void 0 === bb ? void 0 : bb.backend) && void 0 !== wb ? wb : "none";
+       const bt = null !== (jt = null === tt || void 0 === tt ? void 0 : tt.backend) && void 0 !== jt ? jt : "none";
```

#### 5. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderProbe.js#L31) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderProbe.js#L31)

```diff
-         const bb = (0, Vb.f)();
+         const tt = (0, Wt.h)();
```

#### 6. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L36` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderProbe.js#L36) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderProbe.js#L36)

```diff
-         return void(0, pb.j)("renderprobe", `decode and particle probes not run: the renderer is ${Mb}, and they read WebGL2's draws`)
+         return void(0, Kt.k)("renderprobe", `decode and particle probes not run: the renderer is ${bt}, and they read WebGL2's draws`)
```

#### 7. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderProbe.js#L38) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderProbe.js#L38)

```diff
-       const eb = (0, Vb.f)();
+       const dt = (0, Wt.h)();
```

#### 8. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L43-L44` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/renderProbe.js#L43-L44) · [Before (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/renderProbe.js#L43-L44)

```diff
-         of Lb)(0, Vb.h)(eb, Ob, ["1", "pending"], lb, gb).then((bb => {
-         void 0 !== bb && (0, pb.j)("renderprobe", Ib(Ub, bb, (0, Hb.c)(!1)))
+         of Ct)(0, Wt.j)(dt, Vt, ["1", "pending"], Qt, Dt).then((tt => {
+         void 0 !== tt && (0, Kt.k)("renderprobe", Jt(pt, tt, (0, qt.b)(!1)))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (welxxc.ffac0572 → 2ftl9.b431fc5e)

- **File**: `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9)

#### 1. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L4)

```diff
-   39948: (bb, wb, Mb) => {
+   40165: (tt, jt, bt) => {
```

#### 2. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L9-L11` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L9-L11) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L9-L11)

```diff
-     var eb = Mb(655),
-       Hb = Mb(3059),
-       pb = Mb(39953);
+     var dt = bt(637),
+       qt = bt(2957),
+       Kt = bt(40174);
```

#### 3. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L20)

```diff
-         const eb = (0, Hb.f)(bb);
+         const dt = (0, qt.i)(tt);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/scrollDebug.js` (welxxc.ffac0572 → 2ftl9.b431fc5e)

- **File**: `bundles/bloxd.io/chunks/js/scrollDebug.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d)

#### 1. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/scrollDebug.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/scrollDebug.js#L4)

```diff
-   5593: (bb, wb, Mb) => {
+   5489: (tt, jt, bt) => {
```

#### 2. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L16-L17` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/scrollDebug.js#L16-L17) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/scrollDebug.js#L16-L17)

```diff
-     var eb = Mb(26),
-       Hb = Mb(4060);
+     var dt = bt(16),
+       qt = bt(3942);
```

#### 3. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/scrollDebug.js#L59) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/scrollDebug.js#L59)

```diff
-       return `${Lb[bb]} ${wb}`
+       return `${Ct[tt]} ${jt}`
```

#### 4. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/scrollDebug.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/scrollDebug.js#L71)

```diff
-         return [Cb(Hb, `${pb?`${bb[Hb]} -> ${wb[Hb]}`:String(wb[Hb])}${Vb?` (via ${Mb[Hb]}..${eb[Hb]})`:""}`)]
+         return [Tt(qt, `${Kt?`${tt[qt]} -> ${jt[qt]}`:String(jt[qt])}${Wt?` (via ${bt[qt]}..${dt[qt]})`:""}`)]
```

#### 5. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L81-L82` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/scrollDebug.js#L81-L82) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/scrollDebug.js#L81-L82)

```diff
-       const Mb = (null !== (wb = bb.getAttribute("class")) && void 0 !== wb ? wb : "").trim().replace(/\s+/g, ".").slice(0, 40);
-       return `${bb.tagName.toLowerCase()}${Mb?`.${Mb}`:""}`
+       const bt = (null !== (jt = tt.getAttribute("class")) && void 0 !== jt ? jt : "").trim().replace(/\s+/g, ".").slice(0, 40);
+       return `${tt.tagName.toLowerCase()}${bt?`.${bt}`:""}`
```

#### 6. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L89` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/scrollDebug.js#L89) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/scrollDebug.js#L89)

```diff
-         "auto" !== bb && Mb.push(`${bb} on ${sb(eb)}`)
+         "auto" !== tt && bt.push(`${tt} on ${it(dt)}`)
```

#### 7. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/scrollDebug.js#L91) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/scrollDebug.js#L91)

```diff
-       return `${sb(bb)} touch-action ${wb(bb)}${Mb.length>0?` (${Mb.join(", ")})`:""}`
+       return `${it(tt)} touch-action ${jt(tt)}${bt.length>0?` (${bt.join(", ")})`:""}`
```

#### 8. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/scrollDebug.js#L110) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/scrollDebug.js#L110)

```diff
-           if (this.lines === gb) return this.capped = !0, void this.deps.log(`further changes unlogged: ${gb} lines logged`);
+           if (this.lines === Dt) return this.capped = !0, void this.deps.log(`further changes unlogged: ${Dt} lines logged`);
```

#### 9. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L112-L115` → after: `L112-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L112-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/scrollDebug.js#L112-L115) · [Before (L112-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/scrollDebug.js#L112-L115)

```diff
-           const Eb = null === lb ? "no touch yet" : `touch on ${lb.text}, ${Math.round(this.burstStartMs-lb.atMs)} ms before`,
-             mb = null === Hb ? "" : `; inner scroll ${sb(Hb)} scrollTop ${Ub(Hb.scrollTop,1)}`;
-           this.deps.log(`moved over ${Math.round(bb-this.burstStartMs)} ms; ${Eb}${mb}: ${Fb(eb,Mb,Lb,Ob)}`)
-         }, this.last = bb.read(), this.low = this.last, this.high = this.last, bb.log(`start: ${Eb(this.last)}`)
+           const nt = null === Qt ? "no touch yet" : `touch on ${Qt.text}, ${Math.round(this.burstStartMs-Qt.atMs)} ms before`,
+             Rt = null === qt ? "" : `; inner scroll ${it(qt)} scrollTop ${pt(qt.scrollTop,1)}`;
+           this.deps.log(`moved over ${Math.round(tt-this.burstStartMs)} ms; ${nt}${Rt}: ${ot(dt,bt,Ct,Vt)}`)
+         }, this.last = tt.read(), this.low = this.last, this.high = this.last, tt.log(`start: ${nt(this.last)}`)
```

#### 10. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L125` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/scrollDebug.js#L125) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/scrollDebug.js#L125)

```diff
-         this.low = Bb(this.low, eb, Math.min), this.high = Bb(this.high, eb, Math.max), this.innerScrolled = null !== bb && void 0 !== bb ? bb : this.innerScrolled
+         this.low = rt(this.low, dt, Math.min), this.high = rt(this.high, dt, Math.max), this.innerScrolled = null !== tt && void 0 !== tt ? tt : this.innerScrolled
```

#### 11. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L133` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/scrollDebug.js#L133) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/scrollDebug.js#L133)

```diff
-         inGame: () => "inGame" === eb.c.get("gameState"),
+         inGame: () => "inGame" === dt.e.get("gameState"),
```

#### 12. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/scrollDebug.js#L136) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/scrollDebug.js#L136)

```diff
-           (0, Hb.j)("scroll", bb)
+           (0, qt.k)("scroll", tt)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (welxxc.ffac0572 → 2ftl9.b431fc5e)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (129 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab)

#### 1. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L4)

```diff
-   41226: (bb, wb, Mb) => {
+   41349: (tt, jt, bt) => {
```

#### 2. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L8-L10)

```diff
-     var eb = Mb(4781),
-       Hb = Mb(41231),
-       pb = Mb(41220);
+     var dt = bt(4644),
+       qt = bt(41356),
+       Kt = bt(41335);
```

#### 3. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L30-L31) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L30-L31)

```diff
-       let Mb = Eb(`?${wb}`).slice(1);
-       return Mb === wb && (Mb = Cb(wb)), Mb === wb ? bb : encodeURIComponent(Mb)
+       let bt = nt(`?${jt}`).slice(1);
+       return bt === jt && (bt = Tt(jt)), bt === jt ? tt : encodeURIComponent(bt)
```

#### 4. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L37-L39` → after: `L37-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L37-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L37-L39) · [Before (L37-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L37-L39)

```diff
-         const pb = (null !== (Hb = tb(Mb)) && void 0 !== Hb ? Hb : Mb).toLowerCase();
-         if (Vb.has(pb)) return `${wb}${Mb}=${lb}`;
-         if (gb.has(pb) && "" !== eb) return `${wb}${Mb}=<masked>`;
+         const Kt = (null !== (qt = It(bt)) && void 0 !== qt ? qt : bt).toLowerCase();
+         if (Wt.has(Kt)) return `${jt}${bt}=${Qt}`;
+         if (Dt.has(Kt) && "" !== dt) return `${jt}${bt}=<masked>`;
```

#### 5. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L41-L42` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L41-L42) · [Before (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L41-L42)

```diff
-         return Lb === eb ? bb : `${wb}${Mb}=${Lb}`
-       })).replace(Ib, `$1${lb}`) : bb
+         return Ct === dt ? tt : `${jt}${bt}=${Ct}`
+       })).replace(Jt, `$1${Qt}`) : tt
```

#### 6. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L51)

```diff
-       return Ub.test(bb) ? lb : Eb(bb)
+       return pt.test(tt) ? Qt : nt(tt)
```

#### 7. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L75) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L75)

```diff
-               Mb && "object" === typeof Mb && (wb.type === eb.c.Plugin && "string" === typeof bb.plugin && bb.plugin.includes("console") ? hb(Mb) : mb(Mb))
+               bt && "object" === typeof bt && (jt.type === dt.b.Plugin && "string" === typeof tt.plugin && tt.plugin.includes("console") ? zt(bt) : Rt(bt))
```

#### 8. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L88` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L88) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L88)

```diff
-       return "style" === eb ? wb.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : Kb.has(eb) && "A" !== Mb.tagName ? Bb(bb, wb) : Xb.has(eb) || xb.has(eb) || eb.startsWith("data-pad-") && !jb.has(eb) ? wb : wb.replace(/\S/g, "*")
+       return "style" === dt ? jt.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : vt.has(dt) && "A" !== bt.tagName ? rt(tt, jt) : Bt.has(dt) || Yt.has(dt) || dt.startsWith("data-pad-") && !Nt.has(dt) ? jt : jt.replace(/\S/g, "*")
```

#### 9. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L99-L100` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L99-L100) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L99-L100)

```diff
-       const [Mb = "", ...eb] = wb.pathname.split("/").slice(1), Hb = `/${Mb}${eb.some((bb=>""!==bb))?"/*":""}`;
-       return bb.startsWith("/") ? Hb : `${wb.origin}${Hb}`
+       const [bt = "", ...dt] = jt.pathname.split("/").slice(1), qt = `/${bt}${dt.some((tt=>""!==tt))?"/*":""}`;
+       return tt.startsWith("/") ? qt : `${jt.origin}${qt}`
```

#### 10. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L115` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L115) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L115)

```diff
-       }(bb.properties.$snapshot_data), Yb(bb.properties), "$screen" === bb.event && String(bb.properties.$screen_name).startsWith("custom: ") && (bb.properties.$screen_name = `custom: ${String(bb.properties.game_analytics_id)}`), Yb(bb.properties.$set), Yb(bb.properties.$set_once … [truncated]
+       }(tt.properties.$snapshot_data), ct(tt.properties), "$screen" === tt.event && String(tt.properties.$screen_name).startsWith("custom: ") && (tt.properties.$screen_name = `custom: ${String(tt.properties.game_analytics_id)}`), ct(tt.properties.$set), ct(tt.properties.$set_once … [truncated]
```

#### 11. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L117` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L117) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L117)

```diff
-     const fb = eb.g.map((bb => `.${bb}`)).join(", "),
+     const mt = dt.e.map((tt => `.${tt}`)).join(", "),
```

#### 12. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L122` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L122) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L122)

```diff
-       return null !== wb && void 0 !== wb && wb.closest(fb) ? bb : bb.replace(/\S/g, "*")
+       return null !== jt && void 0 !== jt && jt.closest(mt) ? tt : tt.replace(/\S/g, "*")
```

#### 13. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L132` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L132) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L132)

```diff
-             maskTextFn: bb.showsChat ? Jb : null,
+             maskTextFn: tt.showsChat ? Gt : null,
```

#### 14. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L138-L139` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L138-L139) · [Before (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L138-L139)

```diff
-             blockSelector: [...Ab, (wb = bb.ownOrigins, `img[src^="http"]${wb.map((bb=>`:not([src^="${bb}/"])`)).join("")}`)].join(", "),
-             maskTextSelector: bb.showsChat ? Wb : `${Wb}, ${fb}`,
+             blockSelector: [...et, (jt = tt.ownOrigins, `img[src^="http"]${jt.map((tt=>`:not([src^="${tt}/"])`)).join("")}`)].join(", "),
+             maskTextSelector: tt.showsChat ? Ut : `${Ut}, ${mt}`,
```

#### 15. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L215-L216` → after: `L215-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L215-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L215-L216) · [Before (L215-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L215-L216)

```diff
-     var vb = Mb(667),
-       Qb = Mb(160);
+     var Zt = bt(651),
+       Pt = bt(111);
```

#### 16. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L241` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L241) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L241)

```diff
-         panel_entry_reason: null !== (wb = Mb.recording_reason) && void 0 !== wb ? wb : "unknown",
+         panel_entry_reason: null !== (jt = bt.recording_reason) && void 0 !== jt ? jt : "unknown",
```

#### 17. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L259` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L259) · [Before (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L259)

```diff
-       for (const [eb, Hb] of Object.entries(wb)) Mb[`${bb}${eb}`] = Hb;
+       for (const [dt, qt] of Object.entries(jt)) bt[`${tt}${dt}`] = qt;
```

#### 18. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L273` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L273) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L273)

```diff
-           suppressed: null !== (eb = null === (Hb = Mb) || void 0 === Hb ? void 0 : Hb.suppressed) && void 0 !== eb ? eb : 0
+           suppressed: null !== (dt = null === (qt = bt) || void 0 === qt ? void 0 : qt.suppressed) && void 0 !== dt ? dt : 0
```

#### 19. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L293` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L293) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L293)

```diff
-       return eb.pathname = `${eb.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(wb)}`, eb.searchParams.set("timestamp", String(Math.round(Mb - 5e3))), eb.toString()
+       return dt.pathname = `${dt.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(jt)}`, dt.searchParams.set("timestamp", String(Math.round(bt - 5e3))), dt.toString()
```

#### 20. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L308` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L308) · [Before (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L308)

```diff
-           error_fingerprint: null !== (Hb = wb.fingerprint) && void 0 !== Hb ? Hb : null,
+           error_fingerprint: null !== (qt = jt.fingerprint) && void 0 !== qt ? qt : null,
```

#### 21. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L354` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L354) · [Before (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L354)

```diff
-           this.unboundKeyPresses.set(Mb, (null !== (wb = this.unboundKeyPresses.get(Mb)) && void 0 !== wb ? wb : 0) + eb)
+           this.unboundKeyPresses.set(bt, (null !== (jt = this.unboundKeyPresses.get(bt)) && void 0 !== jt ? jt : 0) + dt)
```

#### 22. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L362` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L362) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L362)

```diff
-             first_game: null !== (bb = this.gamesJoined[0]) && void 0 !== bb ? bb : "",
+             first_game: null !== (tt = this.gamesJoined[0]) && void 0 !== tt ? tt : "",
```

#### 23. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L396-L397` → after: `L396-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L396-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L396-L397) · [Before (L396-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L396-L397)

```diff
-         const Mb = null !== (wb = this.firstGame.leftAtMs) && void 0 !== wb ? wb : bb;
-         return null !== Mb && Mb - this.firstGame.joinedAtMs < eb.k
+         const bt = null !== (jt = this.firstGame.leftAtMs) && void 0 !== jt ? jt : tt;
+         return null !== bt && bt - this.firstGame.joinedAtMs < dt.h
```

#### 24. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L400-L417` → after: `L400-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L400-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L400-L417) · [Before (L400-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L400-L417)

```diff
-     var ob = Mb(1301),
-       Tb = Mb(1129),
-       kb = Mb(382),
-       bw = Mb(1136),
-       ww = Mb(1126),
-       Mw = Mb(4015),
-       ew = Mb(26),
-       Hw = Mb(2142),
-       pw = Mb(29),
-       Vw = Mb(1447),
-       gw = Mb(1391),
-       lw = Mb(1680),
-       Lw = Mb(2389),
-       Iw = Mb(1821),
-       Ow = Mb(41210),
-       Uw = Mb(110),
- ... (2 more removed lines; see GitHub link above)
+     var wt = bt(1246),
+       At = bt(1085),
+       tj = bt(348),
+       jj = bt(1093),
+       bj = bt(1076),
+       dj = bt(3896),
+       qj = bt(16),
+       Kj = bt(2063),
+       Wj = bt(19),
+       Dj = bt(1403),
+       aj = bt(1340),
+       Qj = bt(1592),
+       Cj = bt(2321),
+       Jj = bt(1745),
+       Vj = bt(41323),
+       pj = bt(75),
+ ... (2 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L431` → after: `L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L431) · [Before (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L431)

```diff
-             this.captureError("error", bb.message, bb.filename ? `${bb.filename}:${bb.lineno}:${bb.colno}` : null, wb instanceof Error ? wb.name : null, (0, tw.c)(bb))
+             this.captureError("error", tt.message, tt.filename ? `${tt.filename}:${tt.lineno}:${tt.colno}` : null, jt instanceof Error ? jt.name : null, (0, Ij.d)(tt))
```

#### 26. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L434` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L434) · [Before (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L434)

```diff
-             this.captureError("unhandled_rejection", wb instanceof Error ? wb.message : String(wb), null, wb instanceof Error ? wb.name : null, (0, tw.c)(bb))
+             this.captureError("unhandled_rejection", jt instanceof Error ? jt.message : String(jt), null, jt instanceof Error ? jt.name : null, (0, Ij.d)(tt))
```

#### 27. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L446` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L446) · [Before (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L446)

```diff
-                   Vb = !(null !== eb && wb.startTime - eb.endMs < 50) || wb.duration >= 3 * (null !== (Mb = null === (Hb = eb) || void 0 === Hb ? void 0 : Hb.durationMs) && void 0 !== Mb ? Mb : 0);
+                   Wt = !(null !== dt && jt.startTime - dt.endMs < 50) || jt.duration >= 3 * (null !== (bt = null === (qt = dt) || void 0 === qt ? void 0 : qt.durationMs) && void 0 !== bt ? bt : 0);
```

#### 28. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L452` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L452) · [Before (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L452)

```diff
-                   mainThreadMs: (0, Cw.n)(wb)
+                   mainThreadMs: (0, Tj.p)(jt)
```

#### 29. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L464` → after: `L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L464) · [Before (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L464)

```diff
-         const bb = (0, gw.K)().gameRender();
+         const tt = (0, aj.J)().gameRender();
```

#### 30. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L477` → after: `L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L477) · [Before (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L477)

```diff
-         const gb = this.errorThrottle.allow(`${bb}:${Vb}`, Date.now());
+         const Dt = this.errorThrottle.allow(`${tt}:${Wt}`, Date.now());
```

#### 31. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L482` → after: `L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L482) · [Before (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L482)

```diff
-         }), this.replay.addReplayMarker(eb.j.error, {
+         }), this.replay.addReplayMarker(dt.g.error, {
```

#### 32. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L494` → after: `L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L494) · [Before (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L494)

```diff
-         (0, Iw.q)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(wb));
+         (0, Jj.u)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(jt));
```

#### 33. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L497` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L497) · [Before (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L497)

```diff
-           Xl: Math.round(wb),
+           za: Math.round(jt),
```

#### 34. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L504-L505` → after: `L504-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L504-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L504-L505) · [Before (L504-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L504-L505)

```diff
-     var Fw = Mb(7682),
-       Bw = Mb(366);
+     var oj = bt(7450),
+       rj = bt(331);
```

#### 35. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L578` → after: `L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L578) · [Before (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L578)

```diff
-         wb - (null !== Mb && void 0 !== Mb ? Mb : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && eb && Hb && pb && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
+         jt - (null !== bt && void 0 !== bt ? bt : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && dt && qt && Kt && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
```

#### 36. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L592-L593` → after: `L592-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L592-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L592-L593) · [Before (L592-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L592-L593)

```diff
-     const Xw = Fw.e.indexOf("first_input"),
-       xw = Fw.e.indexOf("first_move"),
+     const Bj = oj.k.indexOf("first_input"),
+       Yj = oj.k.indexOf("first_move"),
```

#### 37. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L601` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L601) · [Before (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L601)

```diff
-         this.replay = bb, this.quitContext = wb, this.deps = Mb, this.ladder = new sw(Fw.b, "first_move"), this.frustration = void 0, this.frustrationThrottle = new ub({
+         this.replay = tt, this.quitContext = jt, this.deps = bt, this.ladder = new ij(oj.e, "first_move"), this.frustration = void 0, this.frustrationThrottle = new Ft({
```

#### 38. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L631` → after: `L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L631) · [Before (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L631)

```diff
-         })), null === (bb = (0, Ow.e)()) || void 0 === bb || bb.onUnboundKey((() => {
+         })), null === (tt = (0, Vj.c)()) || void 0 === tt || tt.onUnboundKey((() => {
```

#### 39. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L647` → after: `L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L647) · [Before (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L647)

```diff
-           ladder: new sw(Fw.e, "first_move"),
+           ladder: new ij(oj.k, "first_move"),
```

#### 40. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L670` → after: `L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L670) · [Before (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L670)

```diff
-           lastInputAtMs: Math.max(null !== (bb = this.quitContext.getLastInputAtMs()) && void 0 !== bb ? bb : 0, null !== (wb = null === (Mb = this.currentStay) || void 0 === Mb ? void 0 : Mb.playableAtMs) && void 0 !== wb ? wb : 0),
+           lastInputAtMs: Math.max(null !== (tt = this.quitContext.getLastInputAtMs()) && void 0 !== tt ? tt : 0, null !== (jt = null === (bt = this.currentStay) || void 0 === bt ? void 0 : bt.playableAtMs) && void 0 !== jt ? jt : 0),
```

#### 41. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L695` → after: `L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L695) · [Before (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L695)

```diff
-         this.everythingMenu = bb, null !== bb && (this.menuOpened(bb, bb === Bw.l.SETTINGS ? "first_settings_open" : null), bb === Bw.l.SETTINGS && wb && null !== this.currentStay && this.noteFrustration("menu_toggling"))
+         this.everythingMenu = tt, null !== tt && (this.menuOpened(tt, tt === rj.t.SETTINGS ? "first_settings_open" : null), tt === rj.t.SETTINGS && jt && null !== this.currentStay && this.noteFrustration("menu_toggling"))
```

#### 42. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L701` → after: `L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L701) · [Before (L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L701)

```diff
-         const wb = `controls_tutorial_${bb}`;
+         const jt = `controls_tutorial_${tt}`;
```

#### 43. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L710` → after: `L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L710) · [Before (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L710)

```diff
-         null !== bb && bb.unboundKeyPresses < Fw.i && (bb.unboundKeyPresses++, this.deps.publishStayProgress({
+         null !== tt && tt.unboundKeyPresses < oj.o && (tt.unboundKeyPresses++, this.deps.publishStayProgress({
```

#### 44. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L730` → after: `L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L730) · [Before (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L730)

```diff
-           furthest_step: null !== (bb = this.ladder.furthest) && void 0 !== bb ? bb : "",
+           furthest_step: null !== (tt = this.ladder.furthest) && void 0 !== tt ? tt : "",
```

#### 45. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L735` → after: `L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L735) · [Before (L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L735)

```diff
-         null !== this.ladder.reach(bb) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.unsentStepMarkers.push(Fw.b.indexOf(bb)), this.sendStepMarkers())
+         null !== this.ladder.reach(tt) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.unsentStepMarkers.push(oj.e.indexOf(tt)), this.sendStepMarkers())
```

#### 46. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L738` → after: `L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L738) · [Before (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L738)

```diff
-         for (; this.unsentStepMarkers.length > 0 && this.replay.addReplayMarker(eb.j.step, {
+         for (; this.unsentStepMarkers.length > 0 && this.replay.addReplayMarker(dt.g.step, {
```

#### 47. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L746` → after: `L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L746) · [Before (L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L746)

```diff
-           furthestStep: null !== (Mb = wb.ladder.furthest) && void 0 !== Mb ? Mb : void 0,
+           furthestStep: null !== (bt = jt.ladder.furthest) && void 0 !== bt ? bt : void 0,
```

#### 48. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L772` → after: `L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L772) · [Before (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L772)

```diff
-           eb = null !== (bb = null === (wb = this.currentStay) || void 0 === wb ? void 0 : wb.playableAtMs) && void 0 !== bb ? bb : null;
+           dt = null !== (tt = null === (jt = this.currentStay) || void 0 === jt ? void 0 : jt.playableAtMs) && void 0 !== tt ? tt : null;
```

#### 49. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L779-L780` → after: `L779-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L779-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L779-L780) · [Before (L779-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L779-L780)

```diff
-         this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(eb.j.frustration, {
-           signal: Fw.c.indexOf(bb)
+         this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(dt.g.frustration, {
+           signal: oj.g.indexOf(tt)
```

#### 50. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L792` → after: `L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L792) · [Before (L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L792)

```diff
-         if (0 === this.moveSubscriptions.length && (null !== (bb = null === (wb = this.currentStay) || void 0 === wb ? void 0 : wb.ladder.furthestStepIndex) && void 0 !== bb ? bb : 1 / 0) < xw) {
+         if (0 === this.moveSubscriptions.length && (null !== (tt = null === (jt = this.currentStay) || void 0 === jt ? void 0 : jt.ladder.furthestStepIndex) && void 0 !== tt ? tt : 1 / 0) < Yj) {
```

#### 51. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L809` → after: `L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L809) · [Before (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L809)

```diff
-       return null !== (wb = Rw.find((wb => bb.includes(wb)))) && void 0 !== wb ? wb : "none"
+       return null !== (jt = Sj.find((jt => tt.includes(jt)))) && void 0 !== jt ? jt : "none"
```

#### 52. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L863` → after: `L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L863) · [Before (L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L863)

```diff
-             return Yw(wb.lastHitchAtMs, bb.nowMs, 15e3) && Hb.push("quit_after_hitch"), Yw(wb.lastDeathAtMs, bb.nowMs, 15e3) && Hb.push("quit_after_death"), bb.loading ? Hb.push("quit_during_load") : "page" !== bb.quitFrom || bb.inGame && !bb.menuOpen || Hb.push("quit_in_menu"),  … [truncated]
+             return Hj(jt.lastHitchAtMs, tt.nowMs, 15e3) && qt.push("quit_after_hitch"), Hj(jt.lastDeathAtMs, tt.nowMs, 15e3) && qt.push("quit_after_death"), tt.loading ? qt.push("quit_during_load") : "page" !== tt.quitFrom || tt.inGame && !tt.menuOpen || qt.push("quit_in_menu"),  … [truncated]
```

#### 53. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L867` → after: `L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L867) · [Before (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L867)

```diff
-             return Yw(wb.lastDeathAtMs, bb, 1e4) || Yw(null !== (Mb = wb.lastErrorAtMs) && void 0 !== Mb ? Mb : null, bb, 1e4)
+             return Hj(jt.lastDeathAtMs, tt, 1e4) || Hj(null !== (bt = jt.lastErrorAtMs) && void 0 !== bt ? bt : null, tt, 1e4)
```

#### 54. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L878-L879` → after: `L878-L879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L878-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L878-L879) · [Before (L878-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L878-L879)

```diff
-         wb.includes("quit_during_load") && (eb.last_load_step = null !== (Hb = this.lastLoadStep) && void 0 !== Hb ? Hb : "none");
-         null !== bb.gameName && (eb.game_name_with_variation = bb.gameName, eb.game_name = (0, kb.Zb)(bb.gameName));
+         jt.includes("quit_during_load") && (dt.last_load_step = null !== (qt = this.lastLoadStep) && void 0 !== qt ? qt : "none");
+         null !== tt.gameName && (dt.game_name_with_variation = tt.gameName, dt.game_name = (0, tj._b)(tt.gameName));
```

#### 55. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L988` → after: `L988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L988) · [Before (L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L988)

```diff
-     var Aw = Mb(7695);
+     var mj = bt(7460);
```

#### 56. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1003-L1004` → after: `L1003-L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1003-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1003-L1004) · [Before (L1003-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1003-L1004)

```diff
-             in_game: "inGame" === ew.c.get("gameState"),
-             menu_open: (0, Iw.q)(),
+             in_game: "inGame" === qj.e.get("gameState"),
+             menu_open: (0, Jj.u)(),
```

#### 57. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1017-L1018` → after: `L1017-L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1017-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1017-L1018) · [Before (L1017-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1017-L1018)

```diff
-         const Hb = null !== (wb = (0, Aw.g)(bb)) && void 0 !== wb ? wb : bb;
-         this.counts.set(Hb, (null !== (Mb = this.counts.get(Hb)) && void 0 !== Mb ? Mb : 0) + 1), this.timer ??= setTimeout((() => {
+         const qt = null !== (jt = (0, mj.k)(tt)) && void 0 !== jt ? jt : tt;
+         this.counts.set(qt, (null !== (bt = this.counts.get(qt)) && void 0 !== bt ? bt : 0) + 1), this.timer ??= setTimeout((() => {
```

#### 58. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1036` → after: `L1036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1036) · [Before (L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1036)

```diff
-           game_name: null === this.game ? null : (0, kb.Zb)(this.game),
+           game_name: null === this.game ? null : (0, tj._b)(this.game),
```

#### 59. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1042` → after: `L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1042) · [Before (L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1042)

```diff
-     var Jw = Mb(192);
+     var Uj = bt(142);
```

#### 60. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1046` → after: `L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1046) · [Before (L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1046)

```diff
-       return null !== (wb = null === (Mb = Jw.i[bb]) || void 0 === Mb ? void 0 : Mb.toLowerCase()) && void 0 !== wb ? wb : String(bb)
+       return null !== (jt = null === (bt = Uj.k[tt]) || void 0 === bt ? void 0 : bt.toLowerCase()) && void 0 !== jt ? jt : String(tt)
```

#### 61. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1154` → after: `L1154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1154) · [Before (L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1154)

```diff
-         this.replay = bb, this.quitContext = wb, this.settings = ew.c.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
+         this.replay = tt, this.quitContext = jt, this.settings = qj.e.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
```

#### 62. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1184` → after: `L1184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1184) · [Before (L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1184)

```diff
-           ew.c.isApplyingDefaults ? this.settings = bb : this.onSettingsChanged(bb)
+           qj.e.isApplyingDefaults ? this.settings = tt : this.onSettingsChanged(tt)
```

#### 63. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1192-L1193` → after: `L1192-L1193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1192-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1192-L1193) · [Before (L1192-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1192-L1193)

```diff
-           ad_kind: null !== (bb = null === eb || void 0 === eb ? void 0 : eb.adKind) && void 0 !== bb ? bb : "unknown",
-           provider: null !== (wb = null === eb || void 0 === eb ? void 0 : eb.provider) && void 0 !== wb ? wb : null,
+           ad_kind: null !== (tt = null === dt || void 0 === dt ? void 0 : dt.adKind) && void 0 !== tt ? tt : "unknown",
+           provider: null !== (jt = null === dt || void 0 === dt ? void 0 : dt.provider) && void 0 !== jt ? jt : null,
```

#### 64. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1210` → after: `L1210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1210) · [Before (L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1210)

```diff
-           in_game: "inGame" === ew.c.get("gameState")
+           in_game: "inGame" === qj.e.get("gameState")
```

#### 65. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1228-L1229` → after: `L1228-L1229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1228-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1228-L1229) · [Before (L1228-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1228-L1229)

```diff
-       switch ((0, ob.o)(bb)) {
-         case Tb.d.DISCORD_GUILD:
+       switch ((0, wt.r)(tt)) {
+         case At.e.DISCORD_GUILD:
```

#### 66. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1231` → after: `L1231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1231) · [Before (L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1231)

```diff
-         case Tb.d.DISCORD_DM:
+         case At.e.DISCORD_DM:
```

#### 67. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1234` → after: `L1234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1234) · [Before (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1234)

```diff
-           return (0, ob.E)(bb) ? "public" : "private"
+           return (0, wt.F)(tt) ? "public" : "private"
```

#### 68. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1252` → after: `L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1252) · [Before (L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1252)

```diff
-             pw.k.iI("sessionReplayGameQuit", {
+             Wj.k.kC("sessionReplayGameQuit", {
```

#### 69. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1254` → after: `L1254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1254) · [Before (L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1254)

```diff
-               gameName: "string" === typeof eb ? eb : null
+               gameName: "string" === typeof dt ? dt : null
```

#### 70. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1257-L1258` → after: `L1257-L1258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1257-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1257-L1258) · [Before (L1257-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1257-L1258)

```diff
-           isMenuOpen: Iw.q,
-           isJoinAbandoned: Lw.d,
+           isMenuOpen: Jj.u,
+           isJoinAbandoned: Cj.f,
```

#### 71. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1263-L1264` → after: `L1263-L1264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1263-L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1263-L1264) · [Before (L1263-L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1263-L1264)

```diff
-             isTouchScreen: () => ew.c.get("isTouchScreen"),
-             getInputDevice: () => ew.c.get("activeInputDevice"),
+             isTouchScreen: () => qj.e.get("isTouchScreen"),
+             getInputDevice: () => qj.e.get("activeInputDevice"),
```

#### 72. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1268` → after: `L1268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1268) · [Before (L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1268)

```diff
-               pw.k.iI("sessionReplayStayProgress", bb)
+               Wj.k.kC("sessionReplayStayProgress", tt)
```

#### 73. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1274` → after: `L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1274) · [Before (L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1274)

```diff
-         const bb = (0, Ow.e)(),
+         const tt = (0, Vj.c)(),
```

#### 74. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1277` → after: `L1277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1277) · [Before (L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1277)

```diff
-         const Mb = ew.c.get("gameState");
+         const bt = qj.e.get("gameState");
```

#### 75. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1281` → after: `L1281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1281) · [Before (L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1281)

```diff
-           this.Wm()
+           this.nB()
```

#### 76. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1292` → after: `L1292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1292) · [Before (L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1292)

```diff
-           const eb = null !== (wb = null === (Mb = this.flows.stay) || void 0 === Mb ? void 0 : Mb.playableAtMs) && void 0 !== wb ? wb : null;
+           const dt = null !== (jt = null === (bt = this.flows.stay) || void 0 === bt ? void 0 : bt.playableAtMs) && void 0 !== jt ? jt : null;
```

#### 77. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1306` → after: `L1306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1306) · [Before (L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1306)

```diff
-           (0, Lw.d)() || this.onJoinedGame(wb, Mb)
+           (0, Cj.f)() || this.onJoinedGame(jt, bt)
```

#### 78. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1309` → after: `L1309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1309) · [Before (L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1309)

```diff
-           const Mb = null !== (bb = null === (wb = this.flows.stay) || void 0 === wb ? void 0 : wb.name) && void 0 !== bb ? bb : null;
+           const bt = null !== (tt = null === (jt = this.flows.stay) || void 0 === jt ? void 0 : jt.name) && void 0 !== tt ? tt : null;
```

#### 79. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1334` → after: `L1334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1334) · [Before (L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1334)

```diff
-           this.leaves.kickedForAfk(null !== (bb = null === (wb = this.flows.stay) || void 0 === wb ? void 0 : wb.name) && void 0 !== bb ? bb : null)
+           this.leaves.kickedForAfk(null !== (tt = null === (jt = this.flows.stay) || void 0 === jt ? void 0 : jt.name) && void 0 !== tt ? tt : null)
```

#### 80. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1344` → after: `L1344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1344) · [Before (L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1344)

```diff
-             entry_source: ew.c.get("gameEntrySource")
+             entry_source: qj.e.get("gameEntrySource")
```

#### 81. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1362` → after: `L1362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1362) · [Before (L1362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1362)

```diff
-         (0, Lw.d)() || (0, Vw.f)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
+         (0, Cj.f)() || (0, Dj.h)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
```

#### 82. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1368` → after: `L1368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1368) · [Before (L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1368)

```diff
-         if ((0, Vw.f)()) return;
+         if ((0, Dj.h)()) return;
```

#### 83. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1377-L1379` → after: `L1377-L1379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1377-L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1377-L1379) · [Before (L1377-L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1377-L1379)

```diff
-         const Mb = (0, ob.E)(wb),
-           eb = ew.c.get("gameEntrySource");
-         this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, bb, "autoReconnect" === eb || "manualReconnect" === eb), "inGame" === ew.c.get("gameState") && this.flows.gamePlayable();
+         const bt = (0, wt.F)(jt),
+           dt = qj.e.get("gameEntrySource");
+         this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, tt, "autoReconnect" === dt || "manualReconnect" === dt), "inGame" === qj.e.get("gameState") && this.flows.gamePlayable();
```

#### 84. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1382` → after: `L1382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1382) · [Before (L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1382)

```diff
-             game_name: (0, kb.Zb)(bb),
+             game_name: (0, tj._b)(tt),
```

#### 85. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1385-L1386` → after: `L1385-L1386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1385-L1386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1385-L1386) · [Before (L1385-L1386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1385-L1386)

```diff
-             game_analytics_id: (0, bw.f)(bb, Mb),
-             is_custom_game: (0, ww.j)(bb),
+             game_analytics_id: (0, jj.e)(tt, bt),
+             is_custom_game: (0, bj.m)(tt),
```

#### 86. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1395` → after: `L1395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1395) · [Before (L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1395)

```diff
-           $screen_name: pb.is_custom_game ? `custom: ${pb.game_analytics_id}` : pb.game_name
+           $screen_name: Kt.is_custom_game ? `custom: ${Kt.game_analytics_id}` : Kt.game_name
```

#### 87. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1425` → after: `L1425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1425) · [Before (L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1425)

```diff
-             }), this.replay.addReplayMarker(eb.j.death, pb)
+             }), this.replay.addReplayMarker(dt.g.death, Kt)
```

#### 88. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1445` → after: `L1445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1445) · [Before (L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1445)

```diff
-         this.flows.sO();
+         this.flows.BJ();
```

#### 89. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1447-L1449` → after: `L1447-L1449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1447-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1447-L1449) · [Before (L1447-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1447-L1449)

```diff
-         this.replay.addFpsSample(pb && Mb && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / wb : null);
-         const Vb = pb ? Mw.c.getLastColyseusPingMs() : null;
-         null !== Vb && this.replay.addPingSample(Vb), this.framesThisTick = 0, this.lastTickMs = bb, this.ticks++, this.ticks % 2 === 0 && (pb && this.inputSinceActiveMarker && this.replay.addReplayMarker(eb.j.active), this.inputSinceActiveMarker = !1), this.replay.markClockIfDue … [truncated]
+         this.replay.addFpsSample(Kt && bt && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / jt : null);
+         const Wt = Kt ? dj.e.getLastColyseusPingMs() : null;
+         null !== Wt && this.replay.addPingSample(Wt), this.framesThisTick = 0, this.lastTickMs = tt, this.ticks++, this.ticks % 2 === 0 && (Kt && this.inputSinceActiveMarker && this.replay.addReplayMarker(dt.g.active), this.inputSinceActiveMarker = !1), this.replay.markClockIfDue … [truncated]
```

#### 90. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1452-L1454` → after: `L1452-L1454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1452-L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1452-L1454) · [Before (L1452-L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1452-L1454)

```diff
-     var iw = Mb(1280),
-       uw = Mb(1271),
-       dw = Mb(41161);
+     var Xj = bt(1226),
+       Ej = bt(1215),
+       Fj = bt(41274);
```

#### 91. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1464` → after: `L1464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1464) · [Before (L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1464)

```diff
-       return dw.c.fetch(bb, {
+       return Fj.e.fetch(tt, {
```

#### 92. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1470` → after: `L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1470) · [Before (L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1470)

```diff
-         signal: (0, iw.t)(3e4)
+         signal: (0, Xj.x)(3e4)
```

#### 93. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1477` → after: `L1477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1477) · [Before (L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1477)

```diff
-         this.uploadToken = bb, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (wb = Hb.url) && void 0 !==  … [truncated]
+         this.uploadToken = tt, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (jt = qt.url) && void 0 !==  … [truncated]
```

#### 94. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1510` → after: `L1510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1510) · [Before (L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1510)

```diff
-         wb.properties.length > 32768 || wb.event.length > 64 || Pw(this.uploadToken) + Mb > 102400 ? console.warn(`Session replay timeline event ${wb.event.slice(0,64)} is too large for index-server; dropped.`) : (this.queue.push({
+         jt.properties.length > 32768 || jt.event.length > 64 || yj(this.uploadToken) + bt > 102400 ? console.warn(`Session replay timeline event ${jt.event.slice(0,64)} is too large for index-server; dropped.`) : (this.queue.push({
```

#### 95. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1554` → after: `L1554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1554) · [Before (L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1554)

```diff
-         Mb.length < bb.events.length && console.error(`Session replay timeline: dropped ${bb.events.length-Mb.length} events after 3 attempts.`), this.retries.push(...Mb), this.trimToCap()
+         bt.length < tt.events.length && console.error(`Session replay timeline: dropped ${tt.events.length-bt.length} events after 3 attempts.`), this.retries.push(...bt), this.trimToCap()
```

#### 96. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1569` → after: `L1569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1569) · [Before (L1569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1569)

```diff
-         return null === Hb ? 408 === eb.status || 429 === eb.status || eb.status >= 500 ? "retryLater" : (console.error(`Session replay timeline upload failed with ${eb.status}; dropped ${bb.events.length} events.`), "dropped") : "rejected" in Hb ? Hb.retryable ? "retryLater" : ( … [truncated]
+         return null === qt ? 408 === dt.status || 429 === dt.status || dt.status >= 500 ? "retryLater" : (console.error(`Session replay timeline upload failed with ${dt.status}; dropped ${tt.events.length} events.`), "dropped") : "rejected" in qt ? qt.retryable ? "retryLater" : ( … [truncated]
```

#### 97. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1572-L1574` → after: `L1572-L1574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1572-L1574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1572-L1574) · [Before (L1572-L1574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1572-L1574)

```diff
-     var Tw = Mb(41179),
-       kw = Mb(5524),
-       bM = Mb(1400);
+     var wj = bt(41291),
+       Aj = bt(5426),
+       tb = bt(1344);
```

#### 98. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1589` → after: `L1589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1589) · [Before (L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1589)

```diff
-                 supportedCompression: [Hb.b.GZipJS],
+                 supportedCompression: [qt.d.GZipJS],
```

#### 99. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1606` → after: `L1606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1606) · [Before (L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1606)

```diff
-           }(bb.posthog.projectApiKey), Hb.f.init(bb.posthog.projectApiKey, Sb({
+           }(tt.posthog.projectApiKey), qt.g.init(tt.posthog.projectApiKey, xt({
```

#### 100. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1612-L1613` → after: `L1612-L1613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1612-L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1612-L1613) · [Before (L1612-L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1612-L1613)

```diff
-             showsChat: (0, eb.s)(Mb),
-             allowAutomatedBrowsers: (0, kw.e)((0, kw.h)(), !1),
+             showsChat: (0, dt.m)(bt),
+             allowAutomatedBrowsers: (0, Aj.d)((0, Aj.h)(), !1),
```

#### 101. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1622` → after: `L1622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1622) · [Before (L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1622)

```diff
-           })), Vb && Hb.f.startSessionRecording({
+           })), Wt && qt.g.startSessionRecording({
```

#### 102. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1624-L1625` → after: `L1624-L1625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1624-L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1624-L1625) · [Before (L1624-L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1624-L1625)

```diff
-           }), this.expectedSessionId = Mb.recordingId, Hb.f.onSessionId((bb => {
-             bb !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${bb} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
+           }), this.expectedSessionId = bt.recordingId, qt.g.onSessionId((tt => {
+             tt !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${tt} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
```

#### 103. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1638` → after: `L1638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1638) · [Before (L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1638)

```diff
-               client_build: vb.e
+               client_build: Zt.c
```

#### 104. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1640` → after: `L1640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1640) · [Before (L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1640)

```diff
-             Hb.f.register(eb), null !== bb.videoStatus && Hb.f.register({
+             qt.g.register(dt), null !== tt.videoStatus && qt.g.register({
```

#### 105. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1642` → after: `L1642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1642) · [Before (L1642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1642)

```diff
-             }), Hb.f.setPersonProperties(eb, {
+             }), qt.g.setPersonProperties(dt, {
```

#### 106. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1646` → after: `L1646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1646) · [Before (L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1646)

```diff
-           }(bb, Vb), this.fpsMonitor = new pb.c({
+           }(tt, Wt), this.fpsMonitor = new Kt.d({
```

#### 107. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1650` → after: `L1650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1650) · [Before (L1650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1650)

```diff
-               }), pw.k.iI("sessionReplayLowFps", {
+               }), Wj.k.kC("sessionReplayLowFps", {
```

#### 108. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1659` → after: `L1659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1659) · [Before (L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1659)

```diff
-               }), pw.k.iI("sessionReplayLowFps", {
+               }), Wj.k.kC("sessionReplayLowFps", {
```

#### 109. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1664` → after: `L1664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1664) · [Before (L1664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1664)

```diff
-             dashboardHost: null !== (wb = bb.posthog.dashboardHost) && void 0 !== wb ? wb : bb.posthog.apiHost,
+             dashboardHost: null !== (jt = tt.posthog.dashboardHost) && void 0 !== jt ? jt : tt.posthog.apiHost,
```

#### 110. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1666` → after: `L1666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1666) · [Before (L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1666)

```diff
-             getSessionId: () => Hb.f.get_session_id(),
+             getSessionId: () => qt.g.get_session_id(),
```

#### 111. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1675` → after: `L1675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1675) · [Before (L1675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1675)

```diff
-         Hb.f.capture(bb, wb)
+         qt.g.capture(tt, jt)
```

#### 112. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1678` → after: `L1678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1678) · [Before (L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1678)

```diff
-         Hb.f.capture(bb, wb, {
+         qt.g.capture(tt, jt, {
```

#### 113. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1684` → after: `L1684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1684) · [Before (L1684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1684)

```diff
-         Hb.f.capture(bb, wb, {
+         qt.g.capture(tt, jt, {
```

#### 114. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1705` → after: `L1705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1705) · [Before (L1705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1705)

```diff
-         Hb.f.register({
+         qt.g.register({
```

#### 115. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1717` → after: `L1717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1717) · [Before (L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1717)

```diff
-         Hb.f.stopSessionRecording(), Hb.f.register({
+         qt.g.stopSessionRecording(), qt.g.register({
```

#### 116. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1722` → after: `L1722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1722) · [Before (L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1722)

```diff
-         this.stopDomRecording(), Hb.f.set_config({
+         this.stopDomRecording(), qt.g.set_config({
```

#### 117. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1731` → after: `L1731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1731) · [Before (L1731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1731)

```diff
-         return !(null === (bb = Hb.f.sessionRecording) || void 0 === bb || !bb.started) && (Nb().rrweb.record.takeFullSnapshot(), !0)
+         return !(null === (tt = qt.g.sessionRecording) || void 0 === tt || !tt.started) && (ht().rrweb.record.takeFullSnapshot(), !0)
```

#### 118. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1750-L1751` → after: `L1750-L1751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1750-L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1750-L1751) · [Before (L1750-L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1750-L1751)

```diff
-         this.clockMarked = this.addReplayMarker(eb.j.clock, {
-           epochMs: (0, Tw.e)(),
+         this.clockMarked = this.addReplayMarker(dt.g.clock, {
+           epochMs: (0, wj.d)(),
```

#### 119. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1761` → after: `L1761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1761) · [Before (L1761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1761)

```diff
-         return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || Hb.f.sessionRecordingStarted()) && null !== (wb = null === (Mb = Hb.f.sessionRecording) || void 0 === Mb ? void 0 : Mb.tryAddCustomEvent(bb, eb)) && void 0 !== wb && wb
+         return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || qt.g.sessionRecordingStarted()) && null !== (jt = null === (bt = qt.g.sessionRecording) || void 0 === bt ? void 0 : bt.tryAddCustomEvent(tt, dt)) && void 0 !== jt && jt
```

#### 120. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1764` → after: `L1764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1764) · [Before (L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1764)

```diff
-         this.unregisterGameContext(), this.gameContextKeys = Object.keys(wb), Hb.f.register(wb), this.firstGameJoined || (this.firstGameJoined = !0, Hb.f.setPersonProperties(void 0, {
+         this.unregisterGameContext(), this.gameContextKeys = Object.keys(jt), qt.g.register(jt), this.firstGameJoined || (this.firstGameJoined = !0, qt.g.setPersonProperties(void 0, {
```

#### 121. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1781` → after: `L1781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1781) · [Before (L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1781)

```diff
-         Hb.f.register(bb), wb && Hb.f.setPersonProperties(bb)
+         qt.g.register(tt), jt && qt.g.setPersonProperties(tt)
```

#### 122. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1800-L1801` → after: `L1800-L1801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1800-L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1800-L1801) · [Before (L1800-L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1800-L1801)

```diff
-         wb !== this.lastTagsJson && (this.lastTagsJson = wb, Hb.f.register(bb), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
-           this.personUpdateTimer = null, Hb.f.setPersonProperties(this.tags.toProperties())
+         jt !== this.lastTagsJson && (this.lastTagsJson = jt, qt.g.register(tt), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
+           this.personUpdateTimer = null, qt.g.setPersonProperties(this.tags.toProperties())
```

#### 123. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1805` → after: `L1805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1805) · [Before (L1805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1805)

```diff
-         for (const bb of this.gameContextKeys) Hb.f.unregister(bb);
+         for (const tt of this.gameContextKeys) qt.g.unregister(tt);
```

#### 124. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1810` → after: `L1810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1810) · [Before (L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1810)

```diff
-   41179: (bb, wb, Mb) => {
+   41291: (tt, jt, bt) => {
```

#### 125. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1812` → after: `L1812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1812) · [Before (L1812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1812)

```diff
-       e: () => pb
+       d: () => Kt
```

#### 126. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1823` → after: `L1823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1823) · [Before (L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1823)

```diff
-   41161: (bb, wb, Mb) => {
+   41274: (tt, jt, bt) => {
```

#### 127. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1825-L1826` → after: `L1825-L1826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1825-L1826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1825-L1826) · [Before (L1825-L1826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1825-L1826)

```diff
-       b: () => eb,
-       c: () => pb,
+       d: () => dt,
+       e: () => Kt,
```

#### 128. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1859` → after: `L1859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1859) · [Before (L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1859)

```diff
-         return (null !== (wb = this.inFlightLabels.get(bb)) && void 0 !== wb ? wb : 0) > 0
+         return (null !== (jt = this.inFlightLabels.get(tt)) && void 0 !== jt ? jt : 0) > 0
```

#### 129. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1872` → after: `L1872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1872) · [Before (L1872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1872)

```diff
-         void 0 !== bb && this.inFlightLabels.set(bb, (null !== (Mb = this.inFlightLabels.get(bb)) && void 0 !== Mb ? Mb : 0) + wb)
+         void 0 !== tt && this.inFlightLabels.set(tt, (null !== (bt = this.inFlightLabels.get(tt)) && void 0 !== bt ? bt : 0) + jt)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (welxxc.ffac0572 → 2ftl9.b431fc5e)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (141 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db)

#### 1. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4)

```diff
-   41223: () => {
+   41343: () => {
```

#### 2. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L26)

```diff
-           return "symbol" == bb(Mb) ? Mb : Mb + ""
+           return "symbol" == tt(bt) ? bt : bt + ""
```

#### 3. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L114` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L114) · [Before (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L114)

```diff
-       new RegExp(`^${Eb.source}`, "i"), new RegExp(Eb.source, "gi"), "0".repeat(32), "0".repeat(16);
+       new RegExp(`^${nt.source}`, "i"), new RegExp(nt.source, "gi"), "0".repeat(32), "0".repeat(16);
```

#### 4. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L179` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L179) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L179)

```diff
-         const eb = `${bb}.${String(Mb)}`;
+         const dt = `${tt}.${String(bt)}`;
```

#### 5. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L213` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L213) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L213)

```diff
-               return "function" == typeof bb ? null !== (wb = bb.__rrweb_layer__) && void 0 !== wb ? wb : bb.__posthog_layer__ : void 0
+               return "function" == typeof tt ? null !== (jt = tt.__rrweb_layer__) && void 0 !== jt ? jt : tt.__posthog_layer__ : void 0
```

#### 6. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L235` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L235) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L235)

```diff
-             Xb = (null == bb ? void 0 : bb.toString().includes("[native code]")) ? bb : null
+             Bt = (null == tt ? void 0 : tt.toString().includes("[native code]")) ? tt : null
```

#### 7. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L306` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L306) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L306)

```diff
-         }, Gb = [], qb = 0, Qb = (wb = bb) && wb > 0 ? wb : null, Jb = Db(), Sb = cb)
+         }, ut = [], gt = 0, Pt = (jt = tt) && jt > 0 ? jt : null, Gt = Mt(), xt = Ht)
```

#### 8. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L317` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L317) · [Before (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L317)

```diff
-         } : (Wb -= 1) > 0 ? Nb : (Nb.durationMs = Db() - Jb, Nb.deferredStylesheetCount = qb, ub.deferredCount += qb, Qb = null, Ab(Nb.durationMs, Sb) ? Nb : vb = Nb)
+         } : (Ut -= 1) > 0 ? ht : (ht.durationMs = Mt() - Gt, ht.deferredStylesheetCount = gt, Ft.deferredCount += gt, Pt = null, et(ht.durationMs, xt) ? ht : Zt = ht)
```

#### 9. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L408` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L408) · [Before (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L408)

```diff
-           return "symbol" == ew(wb) ? wb : wb + ""
+           return "symbol" == qj(jt) ? jt : jt + ""
```

#### 10. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L439-L440` → after: `L439-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L439-L440) · [Before (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L439-L440)

```diff
-         const Mb = ["@import", `url(${JSON.stringify(bb.href)})`];
-         return "" === bb.layerName ? Mb.push("layer") : bb.layerName && Mb.push(`layer(${bb.layerName})`), bb.supportsText && Mb.push(`supports(${bb.supportsText})`), bb.media.length && Mb.push(bb.media.mediaText), Mb.join(" ") + ";"
+         const bt = ["@import", `url(${JSON.stringify(tt.href)})`];
+         return "" === tt.layerName ? bt.push("layer") : tt.layerName && bt.push(`layer(${tt.layerName})`), tt.supportsText && bt.push(`supports(${tt.supportsText})`), tt.media.length && bt.push(tt.media.mediaText), bt.join(" ") + ";"
```

#### 11. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L499` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L499) · [Before (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L499)

```diff
-           return bb && null !== (wb = null === (Mb = this.getMeta(bb)) || void 0 === Mb ? void 0 : Mb.id) && void 0 !== wb ? wb : -1
+           return tt && null !== (jt = null === (bt = this.getMeta(tt)) || void 0 === bt ? void 0 : bt.id) && void 0 !== jt ? jt : -1
```

#### 12. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L501` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L501) · [Before (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L501)

```diff
-         OHb(bb) {
+         Nqt(tt) {
```

#### 13. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L527` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L527) · [Before (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L527)

```diff
-           const Mb = this.OHb(bb);
+           const bt = this.Nqt(tt);
```

#### 14. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L566` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L566) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L566)

```diff
-         return eb ? Hb ? Vb && zw.has(hw(Mb)) ? eb : "*".repeat(eb.length) : pb ? pb(Mb, eb, wb) : eb : eb
+         return dt ? qt ? Wt && lj.has(zj(bt)) ? dt : "*".repeat(dt.length) : Kt ? Kt(bt, dt, jt) : dt : dt
```

#### 15. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L588-L590` → after: `L588-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L588-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L588-L590) · [Before (L588-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L588-L590)

```diff
-           if (rw.test(gb) || Rw.test(gb)) return `url(${lb}${gb}${lb})`;
-           if (Dw.test(gb)) return `url(${lb}${gb}${lb})`;
-           if ("/" === gb[0]) return `url(${lb}${function(bb){let wb="";return wb=bb.indexOf("//")>-1?bb.split("/").slice(0,3).join("/"):bb.split("/")[0],wb=wb.split("?")[0],wb}(wb)+gb}${lb})`;
+           if (Oj.test(Dt) || Sj.test(Dt)) return `url(${Qt}${Dt}${Qt})`;
+           if (Mj.test(Dt)) return `url(${Qt}${Dt}${Qt})`;
+           if ("/" === Dt[0]) return `url(${Qt}${function(tt){let jt="";return jt=tt.indexOf("//")>-1?tt.split("/").slice(0,3).join("/"):tt.split("/")[0],jt=jt.split("?")[0],jt}(jt)+Dt}${Qt})`;
```

#### 16. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L595` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L595) · [Before (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L595)

```diff
-           return `url(${lb}${Lb.join("/")}${lb})`
+           return `url(${Qt}${Ct.join("/")}${Qt})`
```

#### 17. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L652-L653` → after: `L652-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L652-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L652-L653) · [Before (L652-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L652-L653)

```diff
-                   const Vb = Hb.toDataURL(Mb || "image/webp", null != eb ? eb : .4),
-                     gb = wb.length > Vb.length ? Vb : wb;
+                   const Wt = qt.toDataURL(bt || "image/webp", null != dt ? dt : .4),
+                     Dt = jt.length > Wt.length ? Wt : jt;
```

#### 18. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L712` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L712) · [Before (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L712)

```diff
-         }(bb, eb) : "style" === Mb ? Yw(eb, aw(bb)) : "object" === wb && "data" === Mb ? qw(bb, eb) : eb : qw(bb, eb)
+         }(tt, dt) : "style" === bt ? Hj(dt, gj(tt)) : "object" === jt && "data" === bt ? uj(tt, dt) : dt : uj(tt, dt)
```

#### 19. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L742` → after: `L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L742) · [Before (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L742)

```diff
-               if (Hb.closest(`.${wb}`)) return !0
+               if (qt.closest(`.${jt}`)) return !0
```

#### 20. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L805` → after: `L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L805) · [Before (L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L805)

```diff
-         if (Yb >= Zb) return MM = !0, wM || (wM = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${Zb}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
+         if (ct >= st) return bb = !0, jb || (jb = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${st}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
```

#### 21. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L967` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L967) · [Before (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L967)

```diff
-                         console.warn(`Cannot inline img src=${eb}! Error: ${bb}`)
+                         console.warn(`Cannot inline img src=${dt}! Error: ${tt}`)
```

#### 22. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L987-L990` → after: `L987-L990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L987-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L987-L990) · [Before (L987-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L987-L990)

```diff
-                     rr_width: `${wb}px`,
-                     rr_height: `${eb}px`,
-                     rr_left: `${Math.floor(Hb+((null===(Db=Mb.defaultView)||void 0===Db?void 0:Db.scrollX)||0))}px`,
-                     rr_top: `${Math.floor(pb+((null===(cb=Mb.defaultView)||void 0===cb?void 0:cb.scrollY)||0))}px`
+                     rr_width: `${jt}px`,
+                     rr_height: `${dt}px`,
+                     rr_left: `${Math.floor(qt+((null===(Mt=bt.defaultView)||void 0===Mt?void 0:Mt.scrollX)||0))}px`,
+                     rr_top: `${Math.floor(Kt+((null===(Ht=bt.defaultView)||void 0===Ht?void 0:Ht.scrollY)||0))}px`
```

#### 23. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1054` → after: `L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1054) · [Before (L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1054)

```diff
-                     console.warn(`Cannot get CSS styles from text's parentNode. Error: ${wb}`, bb)
+                     console.warn(`Cannot get CSS styles from text's parentNode. Error: ${jt}`, tt)
```

#### 24. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1114` → after: `L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1114) · [Before (L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1114)

```diff
-                 return null !== (wb = null == eb ? void 0 : eb[1]) && void 0 !== wb ? wb : null
+                 return null !== (jt = null == dt ? void 0 : dt[1]) && void 0 !== jt ? jt : null
```

#### 25. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1413` → after: `L1413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1413) · [Before (L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1413)

```diff
-           OHb: () => (console.warn(IM), null),
+           Nqt: () => (console.warn(Cb), null),
```

#### 26. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1500` → after: `L1500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1500) · [Before (L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1500)

```diff
-         return bb ? bb.nodeType === bb.ELEMENT_NODE ? bb : Rb.parentElement(bb) : null
+         return tt ? tt.nodeType === tt.ELEMENT_NODE ? tt : St.parentElement(tt) : null
```

#### 27. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1554` → after: `L1554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1554) · [Before (L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1554)

```diff
-           return null !== (wb = this.styleIDMap.get(bb)) && void 0 !== wb ? wb : -1
+           return null !== (jt = this.styleIDMap.get(tt)) && void 0 !== jt ? jt : -1
```

#### 28. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1586` → after: `L1586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1586) · [Before (L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1586)

```diff
-         return "boolean" == typeof Mb ? Mb : function(bb) {
+         return "boolean" == typeof bt ? bt : function(tt) {
```

#### 29. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1631` → after: `L1631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1631) · [Before (L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1631)

```diff
-         fM = (bb, wb) => `${bb}@${wb}`,
+         sb = (tt, jt) => `${tt}@${jt}`,
```

#### 30. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1643` → after: `L1643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1643) · [Before (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1643)

```diff
-                 Mb = Db() - bb, eb = wb, Wb > 0 || Ab(Mb, null != eb ? eb : cb) || Mb > ib.slowestBatchMs && (ib.slowestBatchMs = Mb)
+                 bt = Mt() - tt, dt = jt, Ut > 0 || et(bt, null != dt ? dt : Ht) || bt > Et.slowestBatchMs && (Et.slowestBatchMs = bt)
```
