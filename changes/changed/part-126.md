# Changed — Bundle Modifications Report (Part 126 / 145)

- **Updated at**: `2026-12-18T04:27 JST`
- **Part**: `126 / 145` (**419** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 125](part-125.md) · [Part 127 →](part-127.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/procGenWorker.js` (kq0h7.48001e13 → a7xjci.ad8fa6df · continued)

- **File**: `bundles/bloxd.io/chunks/js/procGenWorker.js` (1855 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2)

#### 673. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L7350` → after: `L7350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R7350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L7350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L7350) · [Before (L7350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L7350)

```diff
-         const pO = new QO.b("cave chunk metadata", 100, 6e4);
+         const fU = new qU.c("cave chunk metadata", 100, 6e4);
```

#### 674. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L7502-L7503` → after: `L7502-L7503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R7502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L7502-L7503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L7502-L7503) · [Before (L7502-L7503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L7502-L7503)

```diff
-                     caveEdgeNoiseGenerator: new TO.j(MO.caveEdgeNoiseParams, `${OO}CaveCutoff${IO}${SO}`),
-                     caveHeightNoiseGenerator: new TO.k(MO.caveHeightNoiseParams, MO.caveHeightNoiseThresholdParams, `${OO}Cave${IO}${SO}`),
+                     caveEdgeNoiseGenerator: new nU.h(eU.caveEdgeNoiseParams, `${UU}CaveCutoff${pU}${FU}`),
+                     caveHeightNoiseGenerator: new nU.k(eU.caveHeightNoiseParams, eU.caveHeightNoiseThresholdParams, `${UU}Cave${pU}${FU}`),
```

#### 675. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L7507-L7508` → after: `L7507-L7508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R7507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L7507-L7508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L7507-L7508) · [Before (L7507-L7508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L7507-L7508)

```diff
-                     caveXZPerturbNoiseGenerator: new TO.j(MO.caveXZPerturbNoiseParams, `${OO}CaveHeightPerturb${IO}${SO}`),
-                     caveYPerturbNoiseGenerator: new TO.j(MO.caveYPerturbNoiseParams, `${OO}CaveHeightNoise${IO}${SO}`),
+                     caveXZPerturbNoiseGenerator: new nU.h(eU.caveXZPerturbNoiseParams, `${UU}CaveHeightPerturb${pU}${FU}`),
+                     caveYPerturbNoiseGenerator: new nU.h(eU.caveYPerturbNoiseParams, `${UU}CaveHeightNoise${pU}${FU}`),
```

#### 676. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L7603-L7604` → after: `L7603-L7604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R7603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L7603-L7604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L7603-L7604) · [Before (L7603-L7604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L7603-L7604)

```diff
-                     fillBlockId: (0, SO.x)(HO, MO),
-                     wallBlockIds: new uO.f([{
+                     fillBlockId: (0, FU.H)(OU, eU),
+                     wallBlockIds: new KU.d([{
```

#### 677. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L7627-L7629` → after: `L7627-L7629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R7627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L7627-L7629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L7627-L7629) · [Before (L7627-L7629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L7627-L7629)

```diff
-                       gO = new TO.j(SO.pitXZPerturbNoiseParams, `${OO}DistPitPerturb${HO}`),
-                       EO = `${OO}PitGen${HO}`,
-                       PO = new aO.d("cavePit", SO.numChunksBetweenPits, !0, !1, EO, 100, DO),
+                       AU = new nU.h(FU.pitXZPerturbNoiseParams, `${UU}DistPitPerturb${OU}`),
+                       JU = `${UU}PitGen${OU}`,
+                       WU = new wU.c("cavePit", FU.numChunksBetweenPits, !0, !1, JU, 100, jU),
```

#### 678. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L7631-L7635` → after: `L7631-L7635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R7631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L7631-L7635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L7631-L7635) · [Before (L7631-L7635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L7631-L7635)

```diff
-                     console.assert(xO.chunkSearchRadius <= SO.numChunksBetweenPits / 2, `Cannot have overlapping cave features (pits), ${xO.chunkSearchRadius} ${SO.numChunksBetweenPits/2}`);
-                     const XO = new uO.m(SO.pitMinWidth, SO.pitMaxWidth),
-                       pO = new uO.m(SO.pitMinFloorY, SO.pitMaxFloorY),
-                       wO = new uO.m(SO.pitMinHeight, SO.pitMaxHeight),
-                       CO = new TO.j(SO.pitFloorYPerturbNoiseParams, `${OO}yPitPerturb${HO}`);
+                     console.assert(aU.chunkSearchRadius <= FU.numChunksBetweenPits / 2, `Cannot have overlapping cave features (pits), ${aU.chunkSearchRadius} ${FU.numChunksBetweenPits/2}`);
+                     const zU = new KU.j(FU.pitMinWidth, FU.pitMaxWidth),
+                       fU = new KU.j(FU.pitMinFloorY, FU.pitMaxFloorY),
+                       tU = new KU.j(FU.pitMinHeight, FU.pitMaxHeight),
+                       HU = new nU.h(FU.pitFloorYPerturbNoiseParams, `${UU}yPitPerturb${OU}`);
```

#### 679. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L7637-L7638` → after: `L7637-L7638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R7637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L7637-L7638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L7637-L7638) · [Before (L7637-L7638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L7637-L7638)

```diff
-                     null !== SO.pitHeightPerturbNoiseParams && (ZO = new TO.j(SO.pitHeightPerturbNoiseParams, `${OO}heightPitPerturb${HO}`));
-                     const KO = new TO.j(SO.pitMidpointNoiseParams, `${OO}edgesPitPerturb${HO}`),
+                     null !== FU.pitHeightPerturbNoiseParams && (DU = new nU.h(FU.pitHeightPerturbNoiseParams, `${UU}heightPitPerturb${OU}`));
+                     const RU = new nU.h(FU.pitMidpointNoiseParams, `${UU}edgesPitPerturb${OU}`),
```

#### 680. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L7645` → after: `L7645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R7645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L7645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L7645) · [Before (L7645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L7645)

```diff
-                     null !== SO.ceilingParams && (AO = IO++, RO = new uO.m(SO.ceilingParams.minThickness, SO.ceilingParams.maxThickness), QO[AO] = SO.ceilingParams.blockIds), void 0 !== SO.priority && (LO[UO] = SO.priority, null !== sO && (LO[sO] = SO.priority), null !== AO && (L … [truncated]
+                     null !== FU.ceilingParams && (cU = pU++, NU = new KU.j(FU.ceilingParams.minThickness, FU.ceilingParams.maxThickness), qU[cU] = FU.ceilingParams.blockIds), void 0 !== FU.priority && (uU[LU] = FU.priority, null !== SU && (uU[SU] = FU.priority), null !== cU && (u … [truncated]
```

#### 681. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L7708` → after: `L7708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R7708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L7708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L7708) · [Before (L7708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L7708)

```diff
-                     LO = new TO.j(QO.ravineXZPerturbNoiseParams, `${OO}DistRavPerturb${IO}`);
+                     uU = new nU.h(qU.ravineXZPerturbNoiseParams, `${UU}DistRavPerturb${pU}`);
```

#### 682. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L7711-L7713` → after: `L7711-L7713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R7711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L7711-L7713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L7711-L7713) · [Before (L7711-L7713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L7711-L7713)

```diff
-                   const zO = new TO.j(QO.ravineYPerturbNoiseParams, `${OO}yRavinePerturb${IO}`),
-                     EO = `${OO}RavineGen${IO}`,
-                     PO = new aO.d("caveRav", QO.numChunksBetweenRavines, !0, !1, EO, 100, DO),
+                   const lU = new nU.h(qU.ravineYPerturbNoiseParams, `${UU}yRavinePerturb${pU}`),
+                     JU = `${UU}RavineGen${pU}`,
+                     WU = new wU.c("caveRav", qU.numChunksBetweenRavines, !0, !1, JU, 100, jU),
```

#### 683. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L7715-L7720` → after: `L7715-L7720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R7715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L7715-L7720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L7715-L7720) · [Before (L7715-L7720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L7715-L7720)

```diff
-                   console.assert(xO.chunkSearchRadius <= QO.numChunksBetweenRavines / 2, `Cannot have overlapping cave features (ravines), ${xO.chunkSearchRadius} ${QO.numChunksBetweenRavines/2}`);
-                   const XO = new uO.m(QO.ravineMinWidth, QO.ravineMaxWidth),
-                     pO = new uO.m(QO.ravineMinLength, QO.ravineMaxLength),
-                     wO = new uO.m(QO.ravineMinFloorY, QO.ravineMaxFloorY, !0),
-                     CO = new uO.m(QO.ravineMinHeight, QO.ravineMaxHeight),
-                     ZO = new uO.q(-1, 1);
+                   console.assert(aU.chunkSearchRadius <= qU.numChunksBetweenRavines / 2, `Cannot have overlapping cave features (ravines), ${aU.chunkSearchRadius} ${qU.numChunksBetweenRavines/2}`);
+                   const zU = new KU.j(qU.ravineMinWidth, qU.ravineMaxWidth),
+                     fU = new KU.j(qU.ravineMinLength, qU.ravineMaxLength),
+                     tU = new KU.j(qU.ravineMinFloorY, qU.ravineMaxFloorY, !0),
+                     HU = new KU.j(qU.ravineMinHeight, qU.ravineMaxHeight),
+                     DU = new KU.k(-1, 1);
```

#### 684. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L7762` → after: `L7762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R7762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L7762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L7762) · [Before (L7762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L7762)

```diff
-                     LO = new TO.j(QO.sphereXZPerturbNoiseParams, `${OO}DistSpherePerturb${IO}`);
+                     uU = new nU.h(qU.sphereXZPerturbNoiseParams, `${UU}DistSpherePerturb${pU}`);
```

#### 685. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L7765-L7766` → after: `L7765-L7766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R7765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L7765-L7766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L7765-L7766) · [Before (L7765-L7766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L7765-L7766)

```diff
-                   const zO = `${OO}SphereGen${IO}`,
-                     EO = new aO.d("caveSph", QO.numChunksBetweenSpheres, !0, !1, zO, 100, DO),
+                   const lU = `${UU}SphereGen${pU}`,
+                     JU = new wU.c("caveSph", qU.numChunksBetweenSpheres, !0, !1, lU, 100, jU),
```

#### 686. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L7768-L7770` → after: `L7768-L7770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R7768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L7768-L7770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L7768-L7770) · [Before (L7768-L7770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L7768-L7770)

```diff
-                   console.assert(PO.chunkSearchRadius <= QO.numChunksBetweenSpheres / 2, `Cannot have overlapping cave features (spheres), ${PO.chunkSearchRadius} ${QO.numChunksBetweenSpheres/2}`);
-                   const xO = new uO.m(QO.sphereMinRadius, QO.sphereMaxRadius, !0),
-                     XO = new uO.m(QO.sphereMinCentreY, QO.sphereMaxCentreY);
+                   console.assert(WU.chunkSearchRadius <= qU.numChunksBetweenSpheres / 2, `Cannot have overlapping cave features (spheres), ${WU.chunkSearchRadius} ${qU.numChunksBetweenSpheres/2}`);
+                   const aU = new KU.j(qU.sphereMinRadius, qU.sphereMaxRadius, !0),
+                     zU = new KU.j(qU.sphereMinCentreY, qU.sphereMaxCentreY);
```

#### 687. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L7804-L7805` → after: `L7804-L7805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R7804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L7804-L7805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L7804-L7805) · [Before (L7804-L7805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L7804-L7805)

```diff
-             if (!(0, SO.B)(MO)) return MO;
-             const TO = [(0, SO.r)(OO), (0, SO.r)(DO)],
+             if (!(0, FU.I)(eU)) return eU;
+             const nU = [(0, FU.w)(UU), (0, FU.w)(jU)],
```

#### 688. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L7823` → after: `L7823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R7823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L7823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L7823) · [Before (L7823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L7823)

```diff
-                   aO = new uO.i(`pit${IO}|${kO}|${SO}${this.seed}`),
+                   wU = new KU.g(`pit${pU}|${TU}|${FU}${this.seed}`),
```

#### 689. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L7833` → after: `L7833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R7833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L7833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L7833) · [Before (L7833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L7833)

```diff
-                   wO = null !== (MO = null === (TO = HO.pitCeilingThicknessDistribution) || void 0 === TO ? void 0 : TO.sample(aO)) && void 0 !== MO ? MO : 0;
+                   tU = null !== (eU = null === (nU = OU.pitCeilingThicknessDistribution) || void 0 === nU ? void 0 : nU.sample(wU)) && void 0 !== eU ? eU : 0;
```

#### 690. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L7866` → after: `L7866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R7866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L7866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L7866) · [Before (L7866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L7866)

```diff
-                   kO = new uO.i(`rav${HO}|${IO}|${MO}${this.seed}`),
+                   TU = new KU.g(`rav${OU}|${pU}|${eU}${this.seed}`),
```

#### 691. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L7872` → after: `L7872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R7872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L7872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L7872) · [Before (L7872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L7872)

```diff
-                 (0, TO.z)(zO);
+                 (0, nU.D)(lU);
```

#### 692. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L7903` → after: `L7903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R7903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L7903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L7903) · [Before (L7903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L7903)

```diff
-                   IO = new uO.i(`sph${SO}|${HO}|${MO}${this.seed}`),
+                   pU = new KU.g(`sph${FU}|${OU}|${eU}${this.seed}`),
```

#### 693. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L7923` → after: `L7923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R7923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L7923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L7923) · [Before (L7923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L7923)

```diff
-       55947: (OO, DO, MO) => {
+       56196: (UU, jU, eU) => {
```

#### 694. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L7927-L7929` → after: `L7927-L7929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R7927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L7927-L7929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L7927-L7929) · [Before (L7927-L7929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L7927-L7929)

```diff
-         var TO = MO(55941),
-           SO = MO(55930),
-           HO = MO(2176),
+         var nU = eU(56191),
+           FU = eU(56179),
+           OU = eU(2276),
```

#### 695. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L7931-L7932` → after: `L7931-L7932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R7931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L7931-L7932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L7931-L7932) · [Before (L7931-L7932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L7931-L7932)

```diff
-           uO = MO(675),
-           kO = MO(45382),
+           KU = eU(783),
+           TU = eU(45693),
```

#### 696. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L7934-L7937` → after: `L7934-L7937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R7934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L7934-L7937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L7934-L7937) · [Before (L7934-L7937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L7934-L7937)

```diff
-           QO = MO(42989),
-           LO = MO(55950),
-           gO = MO(55954),
-           zO = MO(55959);
+           qU = eU(43346),
+           uU = eU(56202),
+           AU = eU(56204),
+           lU = eU(56210);
```

#### 697. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L7940` → after: `L7940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R7940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L7940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L7940) · [Before (L7940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L7940)

```diff
-           const TO = new gO.d;
+           const nU = new AU.b;
```

#### 698. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L7943` → after: `L7943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R7943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L7943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L7943) · [Before (L7943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L7943)

```diff
-             if (!(0, uO.B)(OO)) throw new Error(`Duplicate chunk at ${SO.chunkX}, ${SO.chunkY}, ${SO.chunkZ}`);
+             if (!(0, KU.I)(UU)) throw new Error(`Duplicate chunk at ${FU.chunkX}, ${FU.chunkY}, ${FU.chunkZ}`);
```

#### 699. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L7946` → after: `L7946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R7946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L7946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L7946) · [Before (L7946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L7946)

```diff
-           return new LO.e(OO, {
+           return new uU.b(UU, {
```

#### 700. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8006` → after: `L8006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8006) · [Before (L8006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8006)

```diff
-             this.UL = DO, this.chunkToFixedPointPrefabs = void 0;
+             this.ou = jU, this.chunkToFixedPointPrefabs = void 0;
```

#### 701. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8010` → after: `L8010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8010) · [Before (L8010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8010)

```diff
-                 zS: SO,
+                 HF: FU,
```

#### 702. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8017` → after: `L8017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8017) · [Before (L8017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8017)

```diff
-               if (void 0 === OO) throw new Error(`Fixed-point prefab "${SO}" has not been inlined into the build using the BloxdSchematicInliner tool.`);
+               if (void 0 === UU) throw new Error(`Fixed-point prefab "${FU}" has not been inlined into the build using the BloxdSchematicInliner tool.`);
```

#### 703. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8068` → after: `L8068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8068) · [Before (L8068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8068)

```diff
-               nearestFixedPrefabInfoForChunk: SO.m.create(this.UL, [OO, DO], TO.k.NumFields, uO)
+               nearestFixedPrefabInfoForChunk: FU.o.create(this.ou, [UU, jU], nU.j.NumFields, KU)
```

#### 704. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8073` → after: `L8073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8073) · [Before (L8073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8073)

```diff
-             const HO = SO.getOrGenerate(OO, DO, TO.k.DistanceToNearestFixedPrefab);
+             const OU = FU.getOrGenerate(UU, jU, nU.j.DistanceToNearestFixedPrefab);
```

#### 705. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8077` → after: `L8077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8077) · [Before (L8077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8077)

```diff
-             const uO = SO.getOrGenerate(OO, DO, TO.k.HeightOfNearestFixedPrefab);
+             const KU = FU.getOrGenerate(UU, jU, nU.j.HeightOfNearestFixedPrefab);
```

#### 706. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8082` → after: `L8082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8082) · [Before (L8082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8082)

```diff
-             return MO.getOrGenerate(OO, DO, TO.k.DistanceToNearestFixedPrefab) <= pO
+             return eU.getOrGenerate(UU, jU, nU.j.DistanceToNearestFixedPrefab) <= fU
```

#### 707. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8086` → after: `L8086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8086) · [Before (L8086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8086)

```diff
-             return 0 === MO.getOrGenerate(OO, DO, TO.k.DistanceToNearestFixedPrefab)
+             return 0 === eU.getOrGenerate(UU, jU, nU.j.DistanceToNearestFixedPrefab)
```

#### 708. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8104` → after: `L8104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8104) · [Before (L8104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8104)

```diff
-             return `${OO}|${DO}`
+             return `${UU}|${jU}`
```

#### 709. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8109` → after: `L8109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8109) · [Before (L8109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8109)

```diff
-             if (!(0, uO.B)(MO)) return MO;
+             if (!(0, KU.I)(eU)) return eU;
```

#### 710. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8113-L8117` → after: `L8113-L8117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8113-L8117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8113-L8117) · [Before (L8113-L8117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8113-L8117)

```diff
-             for (let HO = 0; HO < TO.x; HO += uO.t)
-               for (let DO = 0; DO < TO.y; DO += uO.t)
-                 for (let MO = 0; MO < TO.z; MO += uO.t) {
-                   const IO = aO()(new Uint16Array(uO.t * uO.t * uO.t), [uO.t, uO.t, uO.t]),
-                     kO = OO.getRLEChunk((0, uO.H)(HO), (0, uO.H)(DO), (0, uO.H)(MO));
+             for (let OU = 0; OU < nU.x; OU += KU.A)
+               for (let jU = 0; jU < nU.y; jU += KU.A)
+                 for (let eU = 0; eU < nU.z; eU += KU.A) {
+                   const pU = wU()(new Uint16Array(KU.A * KU.A * KU.A), [KU.A, KU.A, KU.A]),
+                     TU = UU.getRLEChunk((0, KU.M)(OU), (0, KU.M)(jU), (0, KU.M)(eU));
```

#### 711. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8119-L8121` → after: `L8119-L8121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8119-L8121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8119-L8121) · [Before (L8119-L8121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8119-L8121)

```diff
-                   const LO = Math.min(uO.t, TO.x - HO),
-                     gO = Math.min(uO.t, TO.y - DO),
-                     zO = Math.min(uO.t, TO.z - MO);
+                   const uU = Math.min(KU.A, nU.x - OU),
+                     AU = Math.min(KU.A, nU.y - jU),
+                     lU = Math.min(KU.A, nU.z - eU);
```

#### 712. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8156` → after: `L8156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8156) · [Before (L8156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8156)

```diff
-             MO.set(OO, DO, TO.k.DistanceToNearestFixedPrefab, SO), MO.set(OO, DO, TO.k.HeightOfNearestFixedPrefab, HO)
+             eU.set(UU, jU, nU.j.DistanceToNearestFixedPrefab, FU), eU.set(UU, jU, nU.j.HeightOfNearestFixedPrefab, OU)
```

#### 713. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8161` → after: `L8161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8161) · [Before (L8161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8161)

```diff
-       55923: (OO, DO, MO) => {
+       56171: (UU, jU, eU) => {
```

#### 714. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8164-L8165` → after: `L8164-L8165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8164-L8165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8164-L8165) · [Before (L8164-L8165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8164-L8165)

```diff
-           g: () => kO,
-           j: () => uO
+           h: () => TU,
+           k: () => KU
```

#### 715. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8167-L8170` → after: `L8167-L8170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8167-L8170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8167-L8170) · [Before (L8167-L8170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8167-L8170)

```diff
-         var TO = MO(55930),
-           SO = MO(55941),
-           HO = MO(55939),
-           IO = MO(55947);
+         var nU = eU(56179),
+           FU = eU(56191),
+           OU = eU(56187),
+           pU = eU(56196);
```

#### 716. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8173` → after: `L8173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8173) · [Before (L8173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8173)

```diff
-           return new TO.j([{
+           return new nU.h([{
```

#### 717. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8179` → after: `L8179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8179) · [Before (L8179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8179)

```diff
-           }], `${OO}GlobalHeightmapOffset`)
+           }], `${UU}GlobalHeightmapOffset`)
```

#### 718. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8215` → after: `L8215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8215) · [Before (L8215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8215)

```diff
-             null !== zO && (aO = zO, QO = HO.p, LO = zO - HO.e, gO = 0), this.setHeightmapValuesWithFixedPrefabSmoothing(OO, DO, SO, IO, MO, aO, QO, LO, gO)
+             null !== lU && (wU = lU, qU = OU.o, uU = lU - OU.e, AU = 0), this.setHeightmapValuesWithFixedPrefabSmoothing(UU, jU, FU, pU, eU, wU, qU, uU, AU)
```

#### 719. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8228-L8229` → after: `L8228-L8229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8228-L8229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8228-L8229) · [Before (L8228-L8229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8228-L8229)

```diff
-               zO = HO.p,
-               EO = HO.l,
+               lU = OU.o,
+               JU = OU.j,
```

#### 720. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8239` → after: `L8239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8239) · [Before (L8239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8239)

```diff
-                 DO < 1 && (zO = aO + Math.floor((kO - aO) * DO), gO >= zO && (zO = HO.p, PO = HO.i))
+                 jU < 1 && (lU = wU + Math.floor((TU - wU) * jU), AU >= lU && (lU = OU.o, WU = OU.h))
```

#### 721. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8258` → after: `L8258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8258) · [Before (L8258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8258)

```diff
-             null !== gO && aO > (kO = gO) && (aO = HO.p, LO = 0), uO.set(OO, DO, SO.g.GroundHeight, kO), uO.set(OO, DO, SO.g.WaterHeight, aO), uO.set(OO, DO, SO.g.CavesAllowedBelowY, QO), uO.set(OO, DO, SO.g.IsLake, LO), this.shouldCurtailCave(OO, DO, null !== gO) && uO.set(OO, D … [truncated]
+             null !== AU && wU > (TU = AU) && (wU = OU.o, uU = 0), KU.set(UU, jU, FU.h.GroundHeight, TU), KU.set(UU, jU, FU.h.WaterHeight, wU), KU.set(UU, jU, FU.h.CavesAllowedBelowY, qU), KU.set(UU, jU, FU.h.IsLake, uU), this.shouldCurtailCave(UU, jU, null !== AU) && KU.set(UU, j … [truncated]
```

#### 722. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8270` → after: `L8270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8270) · [Before (L8270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8270)

```diff
-       55969: (OO, DO, MO) => {
+       56221: (UU, jU, eU) => {
```

#### 723. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8272-L8273` → after: `L8272-L8273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8272-L8273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8272-L8273) · [Before (L8272-L8273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8272-L8273)

```diff
-           d: () => QO,
-           e: () => aO
+           c: () => qU,
+           f: () => wU
```

#### 724. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8275-L8276` → after: `L8275-L8276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8275-L8276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8275-L8276) · [Before (L8275-L8276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8275-L8276)

```diff
-         var TO = MO(55930),
-           SO = MO(55977),
+         var nU = eU(56179),
+           FU = eU(56223),
```

#### 725. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8278-L8280` → after: `L8278-L8280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8278-L8280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8278-L8280) · [Before (L8278-L8280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8278-L8280)

```diff
-           IO = MO(3925),
-           uO = MO(56018);
-         const kO = new uO.b("point cells", 500, 6e4);
+           pU = eU(4023),
+           KU = eU(56258);
+         const TU = new KU.c("point cells", 500, 6e4);
```

#### 726. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8301` → after: `L8301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8301) · [Before (L8301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8301)

```diff
-             if (this.gridSize < MO) throw new Error(`PointsGenerator "${this.name}" has gridSize=${this.gridSize} but needs >= ${MO} (chunkSize=${OO}, halfBox=${DO}). Points near chunk edges would be missed.`)
+             if (this.gridSize < eU) throw new Error(`PointsGenerator "${this.name}" has gridSize=${this.gridSize} but needs >= ${eU} (chunkSize=${UU}, halfBox=${jU}). Points near chunk edges would be missed.`)
```

#### 727. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8317` → after: `L8317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8317) · [Before (L8317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8317)

```diff
-               const MO = (0, TO.B)(kO, OO, DO);
+               const eU = (0, nU.F)(TU, UU, jU);
```

#### 728. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8346` → after: `L8346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8346) · [Before (L8346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8346)

```diff
-               const OO = (0, TO.B)(aO, DO, MO);
+               const UU = (0, nU.F)(wU, jU, eU);
```

#### 729. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8358` → after: `L8358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8358) · [Before (L8358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8358)

```diff
-               const LO = (0, TO.B)(QO, DO, MO) - IO;
+               const uU = (0, nU.F)(qU, jU, eU) - pU;
```

#### 730. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8391` → after: `L8391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8391) · [Before (L8391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8391)

```diff
-               const HO = new IO.i(`${OO}${DO}${this.seed}jitter`);
+               const OU = new pU.g(`${UU}${jU}${this.seed}jitter`);
```

#### 731. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8402` → after: `L8402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8402) · [Before (L8402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8402)

```diff
-               const uO = new IO.i(`${OO}${DO}${this.seed}pts`),
+               const KU = new pU.g(`${UU}${jU}${this.seed}pts`),
```

#### 732. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8434` → after: `L8434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8434) · [Before (L8434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8434)

```diff
-               points: this.useKthClosestPoint ? SO : null
+               points: this.useKthClosestPoint ? FU : null
```

#### 733. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8439` → after: `L8439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8439) · [Before (L8439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8439)

```diff
-       56045: (OO, DO, MO) => {
+       56277: (UU, jU, eU) => {
```

#### 734. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8443-L8452` → after: `L8443-L8452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8443-L8452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8443-L8452) · [Before (L8443-L8452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8443-L8452)

```diff
-         var TO = MO(55930),
-           SO = MO(55969),
-           HO = MO(55941),
-           IO = MO(55939),
-           uO = MO(42989),
-           kO = MO(56039),
-           aO = MO(650),
-           QO = MO(675),
-           LO = MO(55954),
-           gO = MO(3925);
+         var nU = eU(56179),
+           FU = eU(56221),
+           OU = eU(56191),
+           pU = eU(56187),
+           KU = eU(43346),
+           TU = eU(56270),
+           wU = eU(758),
+           qU = eU(783),
+           uU = eU(56204),
+           AU = eU(4023);
```

#### 735. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8463` → after: `L8463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8463) · [Before (L8463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8463)

```diff
-             return null !== (DO = EO[this.suffixMapping[OO]]) && void 0 !== DO ? DO : []
+             return null !== (jU = JU[this.suffixMapping[UU]]) && void 0 !== jU ? jU : []
```

#### 736. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8482` → after: `L8482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8482) · [Before (L8482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8482)

```diff
-               DO[MO] = (null !== (uO = DO[MO]) && void 0 !== uO ? uO : 0) + 1, DO[MO] >= xO && SO.splice(SO.indexOf(MO), 1)
+               jU[eU] = (null !== (KU = jU[eU]) && void 0 !== KU ? KU : 0) + 1, jU[eU] >= aU && FU.splice(FU.indexOf(eU), 1)
```

#### 737. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8549` → after: `L8549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8549) · [Before (L8549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8549)

```diff
-             return `r${OO}|m${Number(DO)}`
+             return `r${UU}|m${Number(jU)}`
```

#### 738. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8583` → after: `L8583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8583) · [Before (L8583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8583)

```diff
-             const [, zO, EO] = null !== (SO = CO.exec(LO)) && void 0 !== SO ? SO : [];
+             const [, lU, JU] = null !== (FU = HU.exec(uU)) && void 0 !== FU ? FU : [];
```

#### 739. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8586` → after: `L8586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8586) · [Before (L8586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8586)

```diff
-               gO = null !== (PO = null === (xO = HO[`${QO}|meta|${[wO.split("").filter(((OO,DO)=>zO.split("").some((OO=>{const MO=wO.indexOf(OO);return((TO?3-MO:MO)+IO)%4===DO})))).join(""),EO].filter(Boolean).join("|")}`]) || void 0 === xO ? void 0 : xO.id) && void 0 !== PO ? PO … [truncated]
+               AU = null !== (WU = null === (aU = OU[`${qU}|meta|${[tU.split("").filter(((UU,jU)=>lU.split("").some((UU=>{const eU=tU.indexOf(UU);return((nU?3-eU:eU)+pU)%4===jU})))).join(""),JU].filter(Boolean).join("|")}`]) || void 0 === aU ? void 0 : aU.id) && void 0 !== WU ? WU … [truncated]
```

#### 740. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8591-L8592` → after: `L8591-L8592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8591-L8592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8591-L8592) · [Before (L8591-L8592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8591-L8592)

```diff
-               let DO = LO.replace(`rot${aO}`, `rot${OO}`);
-               TO && kO.stairsCorner && (DO = DO.replace(/(Left|Right)$/, (OO => "Left" === OO ? "Right" : "Left"))), TO && "Chest" === QO && (DO = DO.replace(/\|(left|right)$/, ((OO, DO) => "left" === DO ? "|right" : "|left"))), TO && "door" === (null === (XO = HO[QO]) || void 0  … [truncated]
+               let jU = uU.replace(`rot${wU}`, `rot${UU}`);
+               nU && TU.stairsCorner && (jU = jU.replace(/(Left|Right)$/, (UU => "Left" === UU ? "Right" : "Left"))), nU && "Chest" === qU && (jU = jU.replace(/\|(left|right)$/, ((UU, jU) => "left" === jU ? "|right" : "|left"))), nU && "door" === (null === (zU = OU[qU]) || void 0  … [truncated]
```

#### 741. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8596` → after: `L8596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8596) · [Before (L8596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8596)

```diff
-                 DO = `${SO[1]}|${OO.join("")}`
+                 jU = `${FU[1]}|${UU.join("")}`
```

#### 742. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8598-L8599` → after: `L8598-L8599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8598-L8599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8598-L8599) · [Before (L8598-L8599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8598-L8599)

```diff
-               const IO = `${QO}|${DO}`;
-               if (gO = null !== (ZO = null === (KO = HO[IO]) || void 0 === KO ? void 0 : KO.id) && void 0 !== ZO ? ZO : null, null === gO) {
+               const pU = `${qU}|${jU}`;
+               if (AU = null !== (DU = null === (RU = OU[pU]) || void 0 === RU ? void 0 : RU.id) && void 0 !== DU ? DU : null, null === AU) {
```

#### 743. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8607` → after: `L8607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8607) · [Before (L8607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8607)

```diff
-         var UO = MO(45382),
+         var LU = eU(45693),
```

#### 744. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8623` → after: `L8623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8623) · [Before (L8623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8623)

```diff
-         var RO = MO(55947);
+         var NU = eU(56196);
```

#### 745. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8628-L8630` → after: `L8628-L8630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8628-L8630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8628-L8630) · [Before (L8628-L8630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8628-L8630)

```diff
-             const kO = MO.getOrGenerate(OO, DO, uO, HO.c.FloorY);
-             if (kO === IO.m) continue;
-             yO(SO, kO, MO.getOrGenerate(OO, DO, uO, HO.c.CeilingY))
+             const TU = eU.getOrGenerate(UU, jU, KU, OU.e.FloorY);
+             if (TU === pU.k) continue;
+             EU(FU, TU, eU.getOrGenerate(UU, jU, KU, OU.e.CeilingY))
```

#### 746. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8651` → after: `L8651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8651) · [Before (L8651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8651)

```diff
-         const iO = new gO.f([{
+         const BU = new AU.d([{
```

#### 747. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8664` → after: `L8664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8664) · [Before (L8664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8664)

```diff
-           YO = new gO.f([{
+           ZU = new AU.d([{
```

#### 748. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8674` → after: `L8674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8674) · [Before (L8674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8674)

```diff
-         const NO = new gO.f(["Powerful", "Legendary", "Majestic", "Fearless", "Celestial", "Mythic", "Epic", "Ethereal", "Omniscient", "Omnipotent", "Arcane", "Enigmatic", "Formidable", "Indomitable", "Luminous", "Ferocious", "Astral", "Unyielding", "Celestine", "Ascendant", "Oth … [truncated]
+         const IU = new AU.d(["Powerful", "Legendary", "Majestic", "Fearless", "Celestial", "Mythic", "Epic", "Ethereal", "Omniscient", "Omnipotent", "Arcane", "Enigmatic", "Formidable", "Indomitable", "Luminous", "Ferocious", "Astral", "Unyielding", "Celestine", "Ascendant", "Oth … [truncated]
```

#### 749. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8683` → after: `L8683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8683) · [Before (L8683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8683)

```diff
-             const DO = `${NO.sample(OO)} ${this.mobType}`;
+             const jU = `${IU.sample(UU)} ${this.mobType}`;
```

#### 750. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8699` → after: `L8699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8699) · [Before (L8699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8699)

```diff
-               const OO = new gO.m(TO.minItems, TO.maxItems + 1),
+               const UU = new AU.j(nU.minItems, nU.maxItems + 1),
```

#### 751. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8703-L8704` → after: `L8703-L8704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8703-L8704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8703-L8704) · [Before (L8703-L8704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8703-L8704)

```diff
-                 const OO = DO.amount ? new gO.m(DO.amount.min, DO.amount.max + 1) : null,
-                   TO = null !== (MO = DO.itemAttributesDistribution) && void 0 !== MO ? MO : null;
+                 const UU = jU.amount ? new AU.j(jU.amount.min, jU.amount.max + 1) : null,
+                   nU = null !== (eU = jU.itemAttributesDistribution) && void 0 !== eU ? eU : null;
```

#### 752. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8714` → after: `L8714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8714) · [Before (L8714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8714)

```diff
-               const HO = new gO.f(SO);
+               const OU = new AU.d(FU);
```

#### 753. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8720` → after: `L8720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8720) · [Before (L8720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8720)

```diff
-             this.itemCategoryDistributions = DO, this.shouldEnchantDistribution = new gO.d(OO.enchantmentProbability), this.enchantmentTier = OO.enchantmentTier
+             this.itemCategoryDistributions = jU, this.shouldEnchantDistribution = new AU.c(UU.enchantmentProbability), this.enchantmentTier = UU.enchantmentTier
```

#### 754. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8723` → after: `L8723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8723) · [Before (L8723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8723)

```diff
-             const MO = Array(QO.e).fill(null);
+             const eU = Array(qU.g).fill(null);
```

#### 755. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8731-L8733` → after: `L8731-L8733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8731-L8733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8731-L8733) · [Before (L8731-L8733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8731-L8733)

```diff
-                   zO = null !== (SO = null === (HO = LO.amountDistribution) || void 0 === HO ? void 0 : HO.sample(OO)) && void 0 !== SO ? SO : null,
-                   EO = null !== (IO = null === (uO = LO.attributesDistribution) || void 0 === uO ? void 0 : uO.sample(OO)) && void 0 !== IO ? IO : {},
-                   PO = null !== (kO = this.getEnchantmentAttributesForItem(OO, DO, gO)) && void 0 !== kO ? kO : {};
+                   lU = null !== (FU = null === (OU = uU.amountDistribution) || void 0 === OU ? void 0 : OU.sample(UU)) && void 0 !== FU ? FU : null,
+                   JU = null !== (pU = null === (KU = uU.attributesDistribution) || void 0 === KU ? void 0 : KU.sample(UU)) && void 0 !== pU ? pU : {},
+                   WU = null !== (TU = this.getEnchantmentAttributesForItem(UU, jU, AU)) && void 0 !== TU ? TU : {};
```

#### 756. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8740` → after: `L8740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8740) · [Before (L8740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8740)

```diff
-                       ...null !== (aO = EO.customAttributes) && void 0 !== aO ? aO : {},
+                       ...null !== (wU = JU.customAttributes) && void 0 !== wU ? wU : {},
```

#### 757. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L8747` → after: `L8747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R8747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L8747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L8747) · [Before (L8747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L8747)

```diff
-             return (0, gO.t)(MO, OO), MO
+             return (0, AU.n)(eU, UU), eU
```

#### 758. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9034` → after: `L9034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9034) · [Before (L9034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9034)

```diff
-             name: `${OO} Pickaxe`,
+             name: `${UU} Pickaxe`,
```

#### 759. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9038` → after: `L9038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9038) · [Before (L9038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9038)

```diff
-             name: `${OO} Axe`,
+             name: `${UU} Axe`,
```

#### 760. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9042` → after: `L9042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9042) · [Before (L9042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9042)

```diff
-             name: `${OO} Spade`,
+             name: `${UU} Spade`,
```

#### 761. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9046` → after: `L9046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9046) · [Before (L9046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9046)

```diff
-             name: `${OO} Hoe`,
+             name: `${UU} Hoe`,
```

#### 762. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9053` → after: `L9053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9053) · [Before (L9053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9053)

```diff
-           if (DO < 0 || DO > 1) throw new Error(`Special arrow chance must be between 0 and 1, but is ${DO}`);
+           if (jU < 0 || jU > 1) throw new Error(`Special arrow chance must be between 0 and 1, but is ${jU}`);
```

#### 763. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9077` → after: `L9077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9077) · [Before (L9077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9077)

```diff
-             name: `${OO} Sword`,
+             name: `${UU} Sword`,
```

#### 764. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9081` → after: `L9081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9081) · [Before (L9081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9081)

```diff
-             name: `${OO} Bow`,
+             name: `${UU} Bow`,
```

#### 765. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9085` → after: `L9085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9085) · [Before (L9085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9085)

```diff
-             name: `${OO} Crossbow`,
+             name: `${UU} Crossbow`,
```

#### 766. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9098` → after: `L9098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9098) · [Before (L9098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9098)

```diff
-           if (OO === hO.STONE) throw new Error(`${OO} armour is not supported`);
+           if (UU === yU.STONE) throw new Error(`${UU} armour is not supported`);
```

#### 767. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9100` → after: `L9100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9100) · [Before (L9100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9100)

```diff
-               name: `${OO} Helmet`,
+               name: `${UU} Helmet`,
```

#### 768. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9104` → after: `L9104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9104) · [Before (L9104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9104)

```diff
-               name: `${OO} Chestplate`,
+               name: `${UU} Chestplate`,
```

#### 769. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9108` → after: `L9108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9108) · [Before (L9108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9108)

```diff
-               name: `${OO} Gauntlets`,
+               name: `${UU} Gauntlets`,
```

#### 770. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9112` → after: `L9112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9112) · [Before (L9112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9112)

```diff
-               name: `${OO} Leggings`,
+               name: `${UU} Leggings`,
```

#### 771. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9116` → after: `L9116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9116) · [Before (L9116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9116)

```diff
-               name: `${OO} Boots`,
+               name: `${UU} Boots`,
```

#### 772. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9124` → after: `L9124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9124) · [Before (L9124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9124)

```diff
-           [QO.d.COMMON]: new dO({
+           [qU.f.COMMON]: new hU({
```

#### 773. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9153` → after: `L9153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9153) · [Before (L9153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9153)

```diff
-           [QO.d.UNCOMMON]: new dO({
+           [qU.f.UNCOMMON]: new hU({
```

#### 774. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9182` → after: `L9182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9182) · [Before (L9182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9182)

```diff
-           [QO.d.RARE]: new dO({
+           [qU.f.RARE]: new hU({
```

#### 775. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9211` → after: `L9211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9211) · [Before (L9211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9211)

```diff
-           [QO.d.EPIC]: new dO({
+           [qU.f.EPIC]: new hU({
```

#### 776. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9248` → after: `L9248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9248) · [Before (L9248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9248)

```diff
-           [QO.d.LEGENDARY]: new dO({
+           [qU.f.LEGENDARY]: new hU({
```

#### 777. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9374` → after: `L9374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9374) · [Before (L9374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9374)

```diff
-               DO = new gO.i(`${OO}|lootChestIds`),
+               jU = new AU.g(`${UU}|lootChestIds`),
```

#### 778. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9378` → after: `L9378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9378) · [Before (L9378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9378)

```diff
-               TO = this.lootChestInventoryDistribution.sample(new gO.i(`${OO}|lootChest`), MO);
+               nU = this.lootChestInventoryDistribution.sample(new AU.g(`${UU}|lootChest`), eU);
```

#### 779. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9382` → after: `L9382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9382) · [Before (L9382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9382)

```diff
-                   chestStr: (0, QO.u)(TO),
+                   chestStr: (0, qU.E)(nU),
```

#### 780. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9392` → after: `L9392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9392) · [Before (L9392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9392)

```diff
-             this.seed = void 0, this.UL = void 0, this.invisibleSolidBlockId = void 0, this.emptySpawnerBlockId = void 0, this.chestToLootChestBlockId = void 0, this.defaultSpawnerBlockId = void 0, this.mobTypeToSpawnerBlockId = void 0, this.prefabRadius = void 0, this.prefabCent … [truncated]
+             this.seed = void 0, this.ou = void 0, this.invisibleSolidBlockId = void 0, this.emptySpawnerBlockId = void 0, this.chestToLootChestBlockId = void 0, this.defaultSpawnerBlockId = void 0, this.mobTypeToSpawnerBlockId = void 0, this.prefabRadius = void 0, this.prefabCent … [truncated]
```

#### 781. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9395` → after: `L9395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9395) · [Before (L9395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9395)

```diff
-               UL: MO,
+               ou: eU,
```

#### 782. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9401` → after: `L9401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9401) · [Before (L9401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9401)

```diff
-             SD.BLOCK_ID_MAPPINGS || (SD.BLOCK_ID_MAPPINGS = new KO(TO)), WO || (WO = new zO(IO)), this.seed = DO, this.UL = MO, this.invisibleSolidBlockId = TO["Invisible Solid"].id, this.emptySpawnerBlockId = TO["Empty Spawner Block"].id, this.chestToLootChestBlockId = new aO.b( … [truncated]
+             Fj.BLOCK_ID_MAPPINGS || (Fj.BLOCK_ID_MAPPINGS = new RU(nU)), rU || (rU = new lU(pU)), this.seed = jU, this.ou = eU, this.invisibleSolidBlockId = nU["Invisible Solid"].id, this.emptySpawnerBlockId = nU["Empty Spawner Block"].id, this.chestToLootChestBlockId = new wU.c( … [truncated]
```

#### 783. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9408` → after: `L9408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9408) · [Before (L9408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9408)

```diff
-             for (const SO of HO.t) QO[SO] = TO[`${SO} Spawner Block`].id;
+             for (const FU of OU.q) qU[FU] = nU[`${FU} Spawner Block`].id;
```

#### 784. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9423` → after: `L9423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9423) · [Before (L9423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9423)

```diff
-                   kO = new SO.d(`prefab|${OO}|${IO}`, uO.minDistanceBetweenPrefabs, !1, !0, DO, TO, MO, null, !0)
+                   TU = new FU.c(`prefab|${UU}|${pU}`, KU.minDistanceBetweenPrefabs, !1, !0, jU, nU, eU, null, !0)
```

#### 785. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9437` → after: `L9437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9437) · [Before (L9437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9437)

```diff
-             return new gO.i(`${OO}|${DO}|${this.seed}|prefabGenerator`)
+             return new AU.g(`${UU}|${jU}|${this.seed}|prefabGenerator`)
```

#### 786. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9466` → after: `L9466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9466) · [Before (L9466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9466)

```diff
-               aO = this.UL >> 1,
+               wU = this.ou >> 1,
```

#### 787. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9468` → after: `L9468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9468) · [Before (L9468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9468)

```diff
-               gO = OO + this.UL + this.prefabRadius,
+               AU = UU + this.ou + this.prefabRadius,
```

#### 788. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9470` → after: `L9470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9470) · [Before (L9470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9470)

```diff
-               EO = DO + this.UL + this.prefabRadius;
+               JU = jU + this.ou + this.prefabRadius;
```

#### 789. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9507` → after: `L9507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9507) · [Before (L9507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9507)

```diff
-                       console.error(`Invalid prefab rotation: ${wO}`)
+                       console.error(`Invalid prefab rotation: ${tU}`)
```

#### 790. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9531` → after: `L9531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9531) · [Before (L9531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9531)

```diff
-                   const eO = new LO.d;
+                   const oU = new uU.b;
```

#### 791. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9539` → after: `L9539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9539) · [Before (L9539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9539)

```diff
-                   const yO = new LO.d;
+                   const EU = new uU.b;
```

#### 792. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9570` → after: `L9570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9570) · [Before (L9570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9570)

```diff
-                 const TO = SO.getOrGenerate(OO + QO, DO + MO, HO.g.GroundHeight);
+                 const nU = FU.getOrGenerate(UU + qU, jU + eU, OU.h.GroundHeight);
```

#### 793. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9591-L9592` → after: `L9591-L9592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9591-L9592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9591-L9592) · [Before (L9591-L9592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9591-L9592)

```diff
-                 wS: OO,
-                 CS: MO
+                 SF: UU,
+                 cF: eU
```

#### 794. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9605` → after: `L9605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9605) · [Before (L9605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9605)

```diff
-                   if (MO.getOrGenerate(aO, OO, HO.g.WaterHeight) !== IO.p) return {
+                   if (eU.getOrGenerate(wU, UU, OU.h.WaterHeight) !== pU.o) return {
```

#### 795. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9609` → after: `L9609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9609) · [Before (L9609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9609)

```diff
-                   const DO = MO.getOrGenerate(aO, OO, HO.g.GroundHeight);
+                   const jU = eU.getOrGenerate(wU, UU, OU.h.GroundHeight);
```

#### 796. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9661-L9662` → after: `L9661-L9662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9661-L9662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9661-L9662) · [Before (L9661-L9662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9661-L9662)

```diff
-             if (uO === this.emptySpawnerBlockId && (uO = null !== (kO = TO.spawnerBlockLocationToBlockId.get(OO, DO, MO)) && void 0 !== kO ? kO : this.defaultSpawnerBlockId), uO < 0) return uO;
-             if (uO = null !== (HO = null === (IO = TO.blockIdMapping) || void 0 === IO ? void 0 : IO[uO]) && void 0 !== HO ? HO : uO, void 0 !== this.chestToLootChestBlockId.reverseGet(uO)) {
+             if (KU === this.emptySpawnerBlockId && (KU = null !== (TU = nU.spawnerBlockLocationToBlockId.get(UU, jU, eU)) && void 0 !== TU ? TU : this.defaultSpawnerBlockId), KU < 0) return KU;
+             if (KU = null !== (OU = null === (pU = nU.blockIdMapping) || void 0 === pU ? void 0 : pU[KU]) && void 0 !== OU ? OU : KU, void 0 !== this.chestToLootChestBlockId.reverseGet(KU)) {
```

#### 797. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9664` → after: `L9664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9664) · [Before (L9664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9664)

```diff
-               const HO = null !== (aO = TO.chestLocationToQuality.get(OO, DO, MO)) && void 0 !== aO ? aO : SD.DEFAULT_CHEST_QUALITY,
+               const OU = null !== (wU = nU.chestLocationToQuality.get(UU, jU, eU)) && void 0 !== wU ? wU : Fj.DEFAULT_CHEST_QUALITY,
```

#### 798. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9691` → after: `L9691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9691) · [Before (L9691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9691)

```diff
-             } = OO, HO = sO()(new Int32Array(MO * TO * SO), [MO, TO, SO]), IO = new LO.d;
+             } = UU, OU = SU()(new Int32Array(eU * nU * FU), [eU, nU, FU]), pU = new uU.b;
```

#### 799. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9693` → after: `L9693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9693) · [Before (L9693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9693)

```diff
-             const kO = new LO.d;
+             const TU = new uU.b;
```

#### 800. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9695-L9699` → after: `L9695-L9699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9695-L9699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9695-L9699) · [Before (L9695-L9699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9695-L9699)

```diff
-             for (let aO = 0; aO < MO; aO += QO.t)
-               for (let DO = 0; DO < TO; DO += QO.t)
-                 for (let LO = 0; LO < SO; LO += QO.t) {
-                   const gO = sO()(new Uint16Array(QO.t * QO.t * QO.t), [QO.t, QO.t, QO.t]),
-                     zO = OO.schematic.getRLEChunk((0, QO.H)(aO), (0, QO.H)(DO), (0, QO.H)(LO));
+             for (let wU = 0; wU < eU; wU += qU.A)
+               for (let jU = 0; jU < nU; jU += qU.A)
+                 for (let uU = 0; uU < FU; uU += qU.A) {
+                   const AU = SU()(new Uint16Array(qU.A * qU.A * qU.A), [qU.A, qU.A, qU.A]),
+                     lU = UU.schematic.getRLEChunk((0, qU.M)(wU), (0, qU.M)(jU), (0, qU.M)(uU));
```

#### 801. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9701-L9703` → after: `L9701-L9703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9701-L9703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9701-L9703) · [Before (L9701-L9703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9701-L9703)

```diff
-                   const EO = Math.min(QO.t, MO - aO),
-                     PO = Math.min(QO.t, TO - DO),
-                     xO = Math.min(QO.t, SO - LO);
+                   const JU = Math.min(qU.A, eU - wU),
+                     WU = Math.min(qU.A, nU - jU),
+                     aU = Math.min(qU.A, FU - uU);
```

#### 802. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9712` → after: `L9712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9712) · [Before (L9712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9712)

```diff
-                         else if (this.emptySpawnerBlockId === uO) kO.get(QO, zO, EO) || console.error(`Empty spawner block found in prefab ${OO.schematic.name} at (${QO}, ${zO}, ${EO}) with no mob type specified. Defaulting to "${SD.DEFAULT_MOB_TYPE}" mob type.`);
+                         else if (this.emptySpawnerBlockId === KU) TU.get(qU, lU, JU) || console.error(`Empty spawner block found in prefab ${UU.schematic.name} at (${qU}, ${lU}, ${JU}) with no mob type specified. Defaulting to "${Fj.DEFAULT_MOB_TYPE}" mob type.`);
```

#### 803. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9715` → after: `L9715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9715) · [Before (L9715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9715)

```diff
-                           void 0 !== DO && (IO.get(QO, zO, EO) || console.error(`Chest found in prefab ${OO.schematic.name} at (${QO}, ${zO}, ${EO}) with no quality specified. Defaulting to "${SD.DEFAULT_CHEST_QUALITY}" quality.`), uO = DO)
+                           void 0 !== jU && (pU.get(qU, lU, JU) || console.error(`Chest found in prefab ${UU.schematic.name} at (${qU}, ${lU}, ${JU}) with no quality specified. Defaulting to "${Fj.DEFAULT_CHEST_QUALITY}" quality.`), KU = jU)
```

#### 804. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9741-L9742` → after: `L9741-L9742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9741-L9742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9741-L9742) · [Before (L9741-L9742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9741-L9742)

```diff
-             wS: DO,
-             CS: DO + MO.dimensionY - 1,
+             SF: jU,
+             cF: jU + eU.dimensionY - 1,
```

#### 805. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9752` → after: `L9752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9752) · [Before (L9752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9752)

```diff
-           }(OO, OO.shouldSwapXZ ? MO : DO)
+           }(UU, UU.shouldSwapXZ ? eU : jU)
```

#### 806. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9759` → after: `L9759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9759) · [Before (L9759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9759)

```diff
-           }(OO, OO.shouldSwapXZ ? DO : MO)
+           }(UU, UU.shouldSwapXZ ? jU : eU)
```

#### 807. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9761` → after: `L9761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9761) · [Before (L9761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9761)

```diff
-         SD.DECODED_PREFAB_SCHEMATIC_CACHE = new WeakMap, SD.BLOCK_ID_MAPPINGS = void 0, SD.DEFAULT_MOB_TYPE = "Draugr Zombie", SD.DEFAULT_CHEST_QUALITY = QO.d.COMMON;
+         Fj.DECODED_PREFAB_SCHEMATIC_CACHE = new WeakMap, Fj.BLOCK_ID_MAPPINGS = void 0, Fj.DEFAULT_MOB_TYPE = "Draugr Zombie", Fj.DEFAULT_CHEST_QUALITY = qU.f.COMMON;
```

#### 808. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9782` → after: `L9782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9782) · [Before (L9782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9782)

```diff
-             const MO = new TO.i(2 * OO + 1, [-OO, -OO]);
+             const eU = new nU.f(2 * UU + 1, [-UU, -UU]);
```

#### 809. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9791` → after: `L9791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9791) · [Before (L9791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9791)

```diff
-             this.UL = MO, this.seed = TO, this.blockMetadata = HO, this.maxTreeRadius = void 0, this.treePointGen = void 0, this.minTreeHeight = 4, this.maxTreeHeight = 7, this.treeInfos = void 0, this.canopyInfos = void 0, this.deadWoodIds = void 0;
+             this.ou = eU, this.seed = nU, this.blockMetadata = OU, this.maxTreeRadius = void 0, this.treePointGen = void 0, this.minTreeHeight = 4, this.maxTreeHeight = 7, this.treeInfos = void 0, this.canopyInfos = void 0, this.deadWoodIds = void 0;
```

#### 810. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9794` → after: `L9794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9794) · [Before (L9794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9794)

```diff
-                 [QO.o.Maple]: {
+                 [qU.s.Maple]: {
```

#### 811. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9802` → after: `L9802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9802) · [Before (L9802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9802)

```diff
-                 [QO.o.Pine]: {
+                 [qU.s.Pine]: {
```

#### 812. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9812` → after: `L9812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9812) · [Before (L9812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9812)

```diff
-                 [QO.o.Plum]: {
+                 [qU.s.Plum]: {
```

#### 813. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9820` → after: `L9820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9820) · [Before (L9820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9820)

```diff
-                 [QO.o.Cedar]: {
+                 [qU.s.Cedar]: {
```

#### 814. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9828` → after: `L9828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9828) · [Before (L9828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9828)

```diff
-                 [QO.o.Aspen]: {
+                 [qU.s.Aspen]: {
```

#### 815. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9838` → after: `L9838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9838) · [Before (L9838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9838)

```diff
-                 [QO.o.Jungle]: {
+                 [qU.s.Jungle]: {
```

#### 816. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9848` → after: `L9848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9848) · [Before (L9848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9848)

```diff
-                 [QO.o.Palm]: {
+                 [qU.s.Palm]: {
```

#### 817. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9858` → after: `L9858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9858) · [Before (L9858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9858)

```diff
-                 [QO.o.AutumnMaple]: {
+                 [qU.s.AutumnMaple]: {
```

#### 818. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9866` → after: `L9866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9866) · [Before (L9866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9866)

```diff
-                 [QO.o.Pear]: {
+                 [qU.s.Pear]: {
```

#### 819. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9876` → after: `L9876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9876) · [Before (L9876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9876)

```diff
-                 [QO.o.Cherry]: {
+                 [qU.s.Cherry]: {
```

#### 820. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9886` → after: `L9886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9886) · [Before (L9886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9886)

```diff
-                 [QO.o.Spectral]: {
+                 [qU.s.Spectral]: {
```

#### 821. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9894` → after: `L9894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9894) · [Before (L9894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9894)

```diff
-                 [QO.o.Mango]: {
+                 [qU.s.Mango]: {
```

#### 822. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9904` → after: `L9904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9904) · [Before (L9904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9904)

```diff
-                 [QO.o.AutumnAspen]: {
+                 [qU.s.AutumnAspen]: {
```

#### 823. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9914` → after: `L9914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9914) · [Before (L9914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9914)

```diff
-                 [QO.o.Dead]: {
+                 [qU.s.Dead]: {
```

#### 824. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9924` → after: `L9924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9924) · [Before (L9924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9924)

```diff
-                 [QO.o.FallenLog]: {
+                 [qU.s.FallenLog]: {
```

#### 825. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L9934-L9935` → after: `L9934-L9935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R9934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L9934-L9935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L9934-L9935) · [Before (L9934-L9935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L9934-L9935)

```diff
-               }, this.deadWoodIds = ["Barkless Maple Log", "Barkless Maple Log", "Barkless Pine Log", "Barkless Cedar Log"].map((OO => HO[OO].id)), this.maxTreeRadius = OO.maxTreeRadius, this.UL <= 2 * this.maxTreeRadius + 1) throw new Error("Tree radius is too large for chunk si … [truncated]
-             if (this.UL <= this.maxTreeHeight) throw new Error("Max tree height is too large for chunk size");
+               }, this.deadWoodIds = ["Barkless Maple Log", "Barkless Maple Log", "Barkless Pine Log", "Barkless Cedar Log"].map((UU => OU[UU].id)), this.maxTreeRadius = UU.maxTreeRadius, this.ou <= 2 * this.maxTreeRadius + 1) throw new Error("Tree radius is too large for chunk si … [truncated]
+             if (this.ou <= this.maxTreeHeight) throw new Error("Max tree height is too large for chunk size");
```

#### 826. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10009` → after: `L10009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10009) · [Before (L10009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10009)

```diff
-               if (OO.radius > this.maxTreeRadius) throw new Error(`Canopy radius ${OO.radius} for canopy type "${SO}" is larger than tree radius ${this.maxTreeRadius}`)
+               if (UU.radius > this.maxTreeRadius) throw new Error(`Canopy radius ${UU.radius} for canopy type "${FU}" is larger than tree radius ${this.maxTreeRadius}`)
```

#### 827. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10013-L10014` → after: `L10013-L10014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10013-L10014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10013-L10014) · [Before (L10013-L10014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10013-L10014)

```diff
-             for (const SO of OO.biomeSelector.BS) SO.biome.treeMinDist && (uO = Math.min(uO, SO.biome.treeMinDist), kO = Math.max(kO, SO.biome.treeMinDist));
-             this.treePointGen = new SO.d("tree", 6, !0, !1, TO, 300, MO, {
+             for (const FU of UU.biomeSelector.kF) FU.biome.treeMinDist && (KU = Math.min(KU, FU.biome.treeMinDist), TU = Math.max(TU, FU.biome.treeMinDist));
+             this.treePointGen = new FU.c("tree", 6, !0, !1, nU, 300, eU, {
```

#### 828. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10022-L10023` → after: `L10022-L10023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10022-L10023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10022-L10023) · [Before (L10022-L10023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10022-L10023)

```diff
-             for (let zO = OO - this.maxTreeRadius; zO < OO + this.UL + this.maxTreeRadius; zO++)
-               for (let OO = DO - this.maxTreeRadius; OO < DO + this.UL + this.maxTreeRadius; OO++) {
+             for (let lU = UU - this.maxTreeRadius; lU < UU + this.ou + this.maxTreeRadius; lU++)
+               for (let UU = jU - this.maxTreeRadius; UU < jU + this.ou + this.maxTreeRadius; UU++) {
```

#### 829. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10027-L10028` → after: `L10027-L10028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10027-L10028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10027-L10028) · [Before (L10027-L10028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10027-L10028)

```diff
-                   if (DO.getTotalTreeChance() <= 0 && console.error("Biome", DO, "has 0 total tree chance"), MO.getOrGenerate(zO, OO, HO.g.WaterHeight) !== IO.p) continue;
-                   const TO = MO.getOrGenerate(zO, OO, HO.g.GroundHeight);
+                   if (jU.getTotalTreeChance() <= 0 && console.error("Biome", jU, "has 0 total tree chance"), eU.getOrGenerate(lU, UU, OU.h.WaterHeight) !== pU.o) continue;
+                   const nU = eU.getOrGenerate(lU, UU, OU.h.GroundHeight);
```

#### 830. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10032` → after: `L10032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10032) · [Before (L10032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10032)

```diff
-                   const EO = new gO.i(`${zO}${OO}${this.seed}treeHeight`),
+                   const JU = new AU.g(`${lU}${UU}${this.seed}treeHeight`),
```

#### 831. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10038` → after: `L10038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10038) · [Before (L10038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10038)

```diff
-                   if (PO === QO.o.FallenLog) {
+                   if (WU === qU.s.FallenLog) {
```

#### 832. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10041` → after: `L10041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10041) · [Before (L10041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10041)

```diff
-                       if (MO.getOrGenerate(0 === XO ? zO + DO : zO, 0 === XO ? OO : OO + DO, HO.g.GroundHeight) !== TO) {
+                       if (eU.getOrGenerate(0 === zU ? lU + jU : lU, 0 === zU ? UU : UU + jU, OU.h.GroundHeight) !== nU) {
```

#### 833. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10062-L10063` → after: `L10062-L10063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10062-L10063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10062-L10063) · [Before (L10062-L10063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10062-L10063)

```diff
-               HO = null !== (MO = SO.minHeight) && void 0 !== MO ? MO : this.minTreeHeight,
-               IO = null !== (TO = SO.maxHeight) && void 0 !== TO ? TO : this.maxTreeHeight;
+               OU = null !== (eU = FU.minHeight) && void 0 !== eU ? eU : this.minTreeHeight,
+               pU = null !== (nU = FU.maxHeight) && void 0 !== nU ? nU : this.maxTreeHeight;
```

#### 834. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10078-L10079` → after: `L10078-L10079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10078-L10079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10078-L10079) · [Before (L10078-L10079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10078-L10079)

```diff
-               const SO = new gO.i(`${HO.treeX}|${HO.treeZ}|${HO.trunkBase}|tree`);
-               if (HO.treeType === QO.o.Dead || HO.treeType === QO.o.FallenLog) {
+               const FU = new AU.g(`${OU.treeX}|${OU.treeZ}|${OU.trunkBase}|tree`);
+               if (OU.treeType === qU.s.Dead || OU.treeType === qU.s.FallenLog) {
```

#### 835. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10096` → after: `L10096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10096) · [Before (L10096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10096)

```diff
-                 SO >= DO && SO < DO + this.UL && HO >= MO && HO < MO + this.UL && uO >= TO && uO < TO + this.UL && OO.set(SO - DO, HO - MO, uO - TO, IO)
+                 FU >= jU && FU < jU + this.ou && OU >= eU && OU < eU + this.ou && KU >= nU && KU < nU + this.ou && UU.set(FU - jU, OU - eU, KU - nU, pU)
```

#### 836. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10098` → after: `L10098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10098) · [Before (L10098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10098)

```diff
-             if (SO.treeType === QO.o.FallenLog) {
+             if (FU.treeType === qU.s.FallenLog) {
```

#### 837. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10100` → after: `L10100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10100) · [Before (L10100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10100)

```diff
-               for (let OO = -1; OO < LO - 1; OO++) gO(0 === SO.vineDir ? uO + OO : uO, aO, 0 === SO.vineDir ? kO : kO + OO);
+               for (let UU = -1; UU < uU - 1; UU++) AU(0 === FU.vineDir ? KU + UU : KU, wU, 0 === FU.vineDir ? TU : TU + UU);
```

#### 838. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10125` → after: `L10125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10125) · [Before (L10125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10125)

```diff
-               PO = Math.min(zO, MO + this.UL - 1);
+               WU = Math.min(lU, eU + this.ou - 1);
```

#### 839. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10128` → after: `L10128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10128) · [Before (L10128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10128)

```diff
-               XO = Math.min(IO + LO.radius, DO + this.UL - 1);
+               zU = Math.min(pU + uU.radius, jU + this.ou - 1);
```

#### 840. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10131` → after: `L10131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10131) · [Before (L10131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10131)

```diff
-               wO = Math.min(uO + LO.radius, TO + this.UL - 1);
+               tU = Math.min(KU + uU.radius, nU + this.ou - 1);
```

#### 841. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10206` → after: `L10206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10206) · [Before (L10206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10206)

```diff
-               if (PO !== zD.SOMETIMES) return void console.error(`Invalid canopy-generation type: ${PO}`);
+               if (WU !== lj.SOMETIMES) return void console.error(`Invalid canopy-generation type: ${WU}`);
```

#### 842. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10213-L10215` → after: `L10213-L10215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10213-L10215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10213-L10215) · [Before (L10213-L10215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10213-L10215)

```diff
-             const IO = DO + this.UL,
-               uO = MO + this.UL,
-               kO = TO + this.UL,
+             const pU = jU + this.ou,
+               KU = eU + this.ou,
+               TU = nU + this.ou,
```

#### 843. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10241` → after: `L10241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10241) · [Before (L10241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10241)

```diff
-             const DO = this.UL >> 1,
+             const jU = this.ou >> 1,
```

#### 844. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10263` → after: `L10263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10263) · [Before (L10263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10263)

```diff
-         var xD = MO(56018);
+         var aj = eU(56258);
```

#### 845. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10267` → after: `L10267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10267) · [Before (L10267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10267)

```diff
-             this.biomeSelector = OO, this.noWaterHeightmapGenerator = DO, this.hydrology = MO, this.lakeRadiusNoiseModifier = HO, this.seed = IO, this.needOutsideWaterDist = kO, this.distApart = 64, this.minRadius = 14, this.maxRadius = 30, this.minGapFromHydrologyWater = 12, thi … [truncated]
+             this.biomeSelector = UU, this.noWaterHeightmapGenerator = jU, this.hydrology = eU, this.lakeRadiusNoiseModifier = OU, this.seed = pU, this.needOutsideWaterDist = TU, this.distApart = 64, this.minRadius = 14, this.maxRadius = 30, this.minGapFromHydrologyWater = 12, thi … [truncated]
```

#### 846. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10277` → after: `L10277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10277) · [Before (L10277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10277)

```diff
-               if ((0, TO.C)(LO, OO, DO) > HO) continue;
+               if ((0, nU.H)(uU, UU, jU) > OU) continue;
```

#### 847. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10281` → after: `L10281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10281) · [Before (L10281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10281)

```diff
-               const SO = (0, TO.B)(MO.origin, OO, DO),
+               const FU = (0, nU.F)(eU.origin, UU, jU),
```

#### 848. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10298` → after: `L10298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10298) · [Before (L10298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10298)

```diff
-             if (!(0, QO.B)(DO)) return DO.lake;
+             if (!(0, qU.I)(jU)) return jU.lake;
```

#### 849. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10311` → after: `L10311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10311) · [Before (L10311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10311)

```diff
-             } = this, HO = new gO.i(`${OO[0]}|${OO[1]}${this.seed}oasisLake`), IO = this.hydrology.getHydrologyWaterGenInfo(OO[0], OO[1]), uO = Math.floor(IO.distFromWater - IO.waterRadius - SO);
+             } = this, OU = new AU.g(`${UU[0]}|${UU[1]}${this.seed}oasisLake`), pU = this.hydrology.getHydrologyWaterGenInfo(UU[0], UU[1]), KU = Math.floor(pU.distFromWater - pU.waterRadius - FU);
```

#### 850. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10331` → after: `L10331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10331) · [Before (L10331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10331)

```diff
-             this.biomeSelector = OO, this.noWaterHeightmapGenerator = DO, this.needOutsideWaterBodyDist = IO, this.KS = kO, this.gridSize = 224, this.cellCenterMaxOffset = void 0, this.maxRiverSettings = {
+             this.biomeSelector = UU, this.noWaterHeightmapGenerator = jU, this.needOutsideWaterBodyDist = pU, this.XF = TU, this.gridSize = 224, this.cellCenterMaxOffset = void 0, this.maxRiverSettings = {
```

#### 851. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10343` → after: `L10343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10343) · [Before (L10343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10343)

```diff
-             }, this.waterBodyInfos = void 0, this.scatteredLakes = void 0, CD || (CD = new xD.b("water cells", uO ? 800 : 60, 6e4)), this.waterBodyInfos = CD.partition();
+             }, this.waterBodyInfos = void 0, this.scatteredLakes = void 0, Hj || (Hj = new aj.c("water cells", KU ? 800 : 60, 6e4)), this.waterBodyInfos = Hj.partition();
```

#### 852. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10345` → after: `L10345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10345) · [Before (L10345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10345)

```diff
-             this.cellCenterMaxOffset = this.gridSize / 2 - aO, this.seed = MO, this.lakeRadiusNoiseModifier = new TO.j([{
+             this.cellCenterMaxOffset = this.gridSize / 2 - wU, this.seed = eU, this.lakeRadiusNoiseModifier = new nU.h([{
```

#### 853. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10351` → after: `L10351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10351) · [Before (L10351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10351)

```diff
-             }], `${MO}GlobalHeightmapOffset`), this.lakeRadiusNoiseAmplitude = (0, TO.t)(this.lakeRadiusNoiseModifier), this.scatteredLakes = new pD(OO, DO, this, this.lakeRadiusNoiseModifier, MO, SO, IO, uO)
+             }], `${eU}GlobalHeightmapOffset`), this.lakeRadiusNoiseAmplitude = (0, nU.y)(this.lakeRadiusNoiseModifier), this.scatteredLakes = new fj(UU, jU, this, this.lakeRadiusNoiseModifier, eU, FU, pU, KU)
```

#### 854. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10355` → after: `L10355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10355) · [Before (L10355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10355)

```diff
-             if (!this.KS) return UD(this.needOutsideWaterBodyDist);
+             if (!this.XF) return Lj(this.needOutsideWaterBodyDist);
```

#### 855. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10359` → after: `L10359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10359) · [Before (L10359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10359)

```diff
-             return null === SO || KD(TO) <= KD(SO) ? TO : SO
+             return null === FU || Rj(nU) <= Rj(FU) ? nU : FU
```

#### 856. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10385` → after: `L10385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10385) · [Before (L10385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10385)

```diff
-                 KQ: OO,
+                 Xq: UU,
```

#### 857. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10388` → after: `L10388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10388) · [Before (L10388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10388)

```diff
-               } = (0, TO.s)(MO, SO.origin, SO.downhill.origin);
+               } = (0, nU.w)(eU, FU.origin, FU.downhill.origin);
```

#### 858. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10400` → after: `L10400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10400) · [Before (L10400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10400)

```diff
-                 KQ: OO,
+                 Xq: UU,
```

#### 859. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10403` → after: `L10403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10403) · [Before (L10403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10403)

```diff
-               } = (0, TO.s)(MO, gO.origin, SO.origin), EO = Math.floor(OO);
+               } = (0, nU.w)(eU, AU.origin, FU.origin), JU = Math.floor(UU);
```

#### 860. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10424` → after: `L10424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10424) · [Before (L10424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10424)

```diff
-                 IO *= HO.lakeRadius / this.lakeSettings.maxRadius, gO = HO.lakeRadius - IO, MO = (0, TO.B)(SO.origin, OO, DO) - gO
+                 pU *= OU.lakeRadius / this.lakeSettings.maxRadius, AU = OU.lakeRadius - pU, eU = (0, nU.F)(FU.origin, UU, jU) - AU
```

#### 861. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10438` → after: `L10438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10438) · [Before (L10438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10438)

```diff
-                 const MO = (0, TO.B)(SO.origin, OO, DO),
+                 const eU = (0, nU.F)(FU.origin, UU, jU),
```

#### 862. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10465` → after: `L10465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10465) · [Before (L10465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10465)

```diff
-             if (!(0, QO.B)(MO)) return this.lastReadInfo.cellX = OO, this.lastReadInfo.cellZ = DO, this.lastReadInfo.info = MO, MO;
+             if (!(0, qU.I)(eU)) return this.lastReadInfo.cellX = UU, this.lastReadInfo.cellZ = jU, this.lastReadInfo.info = eU, eU;
```

#### 863. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10529` → after: `L10529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10529) · [Before (L10529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10529)

```diff
-             return -1 !== SO ? TO : null
+             return -1 !== FU ? nU : null
```

#### 864. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10534` → after: `L10534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10534) · [Before (L10534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10534)

```diff
-               SO = new gO.i(`${OO}${DO}${this.seed}riverCell`);
+               FU = new AU.g(`${UU}${jU}${this.seed}riverCell`);
```

#### 865. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10574-L10577` → after: `L10574-L10577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10574-L10577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10574-L10577) · [Before (L10574-L10577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10574-L10577)

```diff
-           GS: 40,
-           wS: -85,
-           CS: -85,
-           nS: .5
+           UO: 40,
+           SF: -85,
+           cF: -85,
+           jO: .5
```

#### 866. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10581-L10584` → after: `L10581-L10584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10581-L10584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10581-L10584) · [Before (L10581-L10584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10581-L10584)

```diff
-           GS: 13,
-           wS: -100,
-           CS: -85,
-           nS: .28
+           UO: 13,
+           SF: -100,
+           cF: -85,
+           jO: .28
```

#### 867. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10588-L10591` → after: `L10588-L10591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10588-L10591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10588-L10591) · [Before (L10588-L10591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10588-L10591)

```diff
-           GS: 10,
-           wS: -100,
-           CS: -75,
-           nS: .4
+           UO: 10,
+           SF: -100,
+           cF: -75,
+           jO: .4
```

#### 868. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10595-L10598` → after: `L10595-L10598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10595-L10598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10595-L10598) · [Before (L10595-L10598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10595-L10598)

```diff
-           GS: 5,
-           wS: -80,
-           CS: 15,
-           nS: .5
+           UO: 5,
+           SF: -80,
+           cF: 15,
+           jO: .5
```

#### 869. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10602-L10605` → after: `L10602-L10605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10602-L10605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10602-L10605) · [Before (L10602-L10605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10602-L10605)

```diff
-           GS: 4,
-           wS: -60,
-           CS: 40,
-           nS: .5
+           UO: 4,
+           SF: -60,
+           cF: 40,
+           jO: .5
```

#### 870. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10609-L10610` → after: `L10609-L10610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10609-L10610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10609-L10610) · [Before (L10609-L10610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10609-L10610)

```diff
-             this.seed = DO, this.UL = MO, this.VS = void 0, this.VS = TO.map((TO => {
-               const HO = new SO.d("ore", TO.GS, !1, !0, `${DO}${TO.blockName}`, 20, MO, null, !0);
+             this.seed = jU, this.ou = eU, this.PF = void 0, this.PF = nU.map((nU => {
+               const OU = new FU.c("ore", nU.UO, !1, !0, `${jU}${nU.blockName}`, 20, eU, null, !0);
```

#### 871. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10612` → after: `L10612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10612) · [Before (L10612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10612)

```diff
-                 dQ: (0, QO.x)(TO.blockName, OO),
+                 Qq: (0, qU.H)(nU.blockName, UU),
```

#### 872. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10614-L10617` → after: `L10614-L10617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10614-L10617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10614-L10617) · [Before (L10614-L10617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10614-L10617)

```diff
-                 GS: TO.GS,
-                 wS: TO.wS,
-                 CS: TO.CS,
-                 nS: TO.nS,
+                 UO: nU.UO,
+                 SF: nU.SF,
+                 cF: nU.cF,
+                 jO: nU.jO,
```

#### 873. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10624-L10627` → after: `L10624-L10627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10624-L10627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10624-L10627) · [Before (L10624-L10627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10624-L10627)

```diff
-               SO = new gO.i(`${OO}${DO}${this.seed}oreExists`);
-             for (const HO of this.VS) {
-               const IO = HO.pointGenerator.getPointsAroundPoint(OO + this.UL / 2, DO + this.UL / 2),
-                 uO = OO + this.UL + HO.radius,
+               FU = new AU.g(`${UU}${jU}${this.seed}oreExists`);
+             for (const OU of this.PF) {
+               const pU = OU.pointGenerator.getPointsAroundPoint(UU + this.ou / 2, jU + this.ou / 2),
+                 KU = UU + this.ou + OU.radius,
```

#### 874. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10629` → after: `L10629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10629) · [Before (L10629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10629)

```diff
-                 aO = DO + this.UL + HO.radius,
+                 wU = jU + this.ou + OU.radius,
```

#### 875. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10633-L10634` → after: `L10633-L10634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10633-L10634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10633-L10634) · [Before (L10633-L10634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10633-L10634)

```diff
-                 const IO = new gO.i(`${LO[0]}${LO[1]}${this.seed}ore`),
-                   zO = Math.floor(IO.next() * (HO.CS + 1 - HO.wS)) + HO.wS,
+                 const pU = new AU.g(`${uU[0]}${uU[1]}${this.seed}ore`),
+                   lU = Math.floor(pU.next() * (OU.cF + 1 - OU.SF)) + OU.SF,
```

#### 876. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10636` → after: `L10636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10636) · [Before (L10636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10636)

```diff
-                   PO = Math.min(OO + this.UL - 1, LO[0] + HO.radius),
+                   WU = Math.min(UU + this.ou - 1, uU[0] + OU.radius),
```

#### 877. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10638` → after: `L10638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10638) · [Before (L10638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10638)

```diff
-                   XO = Math.min(DO + this.UL - 1, LO[1] + HO.radius);
+                   zU = Math.min(jU + this.ou - 1, uU[1] + OU.radius);
```

#### 878. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10641` → after: `L10641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10641) · [Before (L10641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10641)

```diff
-                     (0, TO.w)(LO, OO, DO) > HO.radius || (SO.next() >= HO.nS || MO.push(OO, zO, DO, HO.dQ))
+                     (0, nU.B)(uU, UU, jU) > OU.radius || (FU.next() >= OU.jO || eU.push(UU, lU, jU, OU.Qq))
```

#### 879. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10648` → after: `L10648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10648) · [Before (L10648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10648)

```diff
-             const kO = MO + this.UL,
+             const TU = eU + this.ou,
```

#### 880. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10655` → after: `L10655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10655) · [Before (L10655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10655)

```diff
-               if (aO < IO.get(LO, gO, HO.g.GroundHeight) - SO) {
+               if (wU < pU.get(uU, AU, OU.h.GroundHeight) - FU) {
```

#### 881. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10662` → after: `L10662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10662) · [Before (L10662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10662)

```diff
-         var RD = MO(56026);
+         var Nj = eU(56265);
```

#### 882. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10672-L10673` → after: `L10672-L10673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10672-L10673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10672-L10673) · [Before (L10672-L10673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10672-L10673)

```diff
-             fS: MO,
-             hS: TO,
+             hF: eU,
+             QF: nU,
```

#### 883. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10683` → after: `L10683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10683) · [Before (L10683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10683)

```diff
-           return MO.iS && TO.push({
+           return eU.YF && nU.push({
```

#### 884. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10685-L10686` → after: `L10685-L10686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10685-L10686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10685-L10686) · [Before (L10685-L10686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10685-L10686)

```diff
-             dQ: OO[DO].id
-           }), MO.YS && TO.push({
+             Qq: UU[jU].id
+           }), eU.IF && nU.push({
```

#### 885. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10688` → after: `L10688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10688) · [Before (L10688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10688)

```diff
-             dQ: OO[`${DO}|meta|rot2|side`].id
+             Qq: UU[`${jU}|meta|rot2|side`].id
```

#### 886. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10691` → after: `L10691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10691) · [Before (L10691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10691)

```diff
-             dQ: OO[`${DO}|meta|rot4|side`].id
+             Qq: UU[`${jU}|meta|rot4|side`].id
```

#### 887. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10694` → after: `L10694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10694) · [Before (L10694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10694)

```diff
-             dQ: OO[`${DO}|meta|rot1|side`].id
+             Qq: UU[`${jU}|meta|rot1|side`].id
```

#### 888. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10697-L10698` → after: `L10697-L10698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10697-L10698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10697-L10698) · [Before (L10697-L10698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10697-L10698)

```diff
-             dQ: OO[`${DO}|meta|rot3|side`].id
-           }), MO.WS && TO.push({
+             Qq: UU[`${jU}|meta|rot3|side`].id
+           }), eU.GF && nU.push({
```

#### 889. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10700` → after: `L10700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10700) · [Before (L10700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10700)

```diff
-             dQ: OO[`${DO}|meta|rot1|top`].id
+             Qq: UU[`${jU}|meta|rot1|top`].id
```

#### 890. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10709-L10711` → after: `L10709-L10711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10709-L10711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10709-L10711) · [Before (L10709-L10711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10709-L10711)

```diff
-                 iS: !0,
-                 YS: !0,
-                 WS: !0
+                 YF: !0,
+                 IF: !0,
+                 GF: !0
```

#### 891. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10714-L10717` → after: `L10714-L10717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10714-L10717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10714-L10717) · [Before (L10714-L10717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10714-L10717)

```diff
-               NS: .8,
-               lS: 0,
-               fS: .12,
-               hS: .25,
+               VF: .8,
+               yF: 0,
+               hF: .12,
+               QF: .25,
```

#### 892. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10723-L10725` → after: `L10723-L10725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10723-L10725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10723-L10725) · [Before (L10723-L10725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10723-L10725)

```diff
-                 iS: !0,
-                 YS: !0,
-                 WS: !1
+                 YF: !0,
+                 IF: !0,
+                 GF: !1
```

#### 893. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10728-L10730` → after: `L10728-L10730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10728-L10730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10728-L10730) · [Before (L10728-L10730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10728-L10730)

```diff
-               NS: .7,
-               lS: 2,
-               fS: .58
+               VF: .7,
+               yF: 2,
+               hF: .58
```

#### 894. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10733` → after: `L10733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10733) · [Before (L10733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10733)

```diff
-             const MO = DO.dS;
+             const eU = jU.iF;
```

#### 895. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10737-L10739` → after: `L10737-L10739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10737-L10739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10737-L10739) · [Before (L10737-L10739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10737-L10739)

```diff
-                 iS: DO.iS,
-                 YS: DO.YS,
-                 WS: DO.WS
+                 YF: jU.YF,
+                 IF: jU.IF,
+                 GF: jU.GF
```

#### 896. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10742-L10747` → after: `L10742-L10747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10742-L10747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10742-L10747) · [Before (L10742-L10747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10742-L10747)

```diff
-               NS: DO.NS,
-               lS: DO.lS,
-               fS: DO.fS,
-               hS: null === MO || void 0 === MO ? void 0 : MO.hS,
-               shallowClusterY: null === MO || void 0 === MO ? void 0 : MO.rS,
-               deepClusterY: null === MO || void 0 === MO ? void 0 : MO.cS
+               VF: jU.VF,
+               yF: jU.yF,
+               hF: jU.hF,
+               QF: null === eU || void 0 === eU ? void 0 : eU.QF,
+               shallowClusterY: null === eU || void 0 === eU ? void 0 : eU.CF,
+               deepClusterY: null === eU || void 0 === eU ? void 0 : eU.mF
```

#### 897. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10766` → after: `L10766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10766) · [Before (L10766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10766)

```diff
-             const TO = this.heightmapVals.getOrGenerate(OO, DO, HO.g.GroundHeight) - this.surfaceMargin,
+             const nU = this.heightmapVals.getOrGenerate(UU, jU, OU.h.GroundHeight) - this.surfaceMargin,
```

#### 898. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10773` → after: `L10773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10773) · [Before (L10773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10773)

```diff
-               OO - HO.floorY + 1 < SO || IO.push(OO === HO.ceilingY ? HO : {
+               UU - OU.floorY + 1 < FU || pU.push(UU === OU.ceilingY ? OU : {
```

#### 899. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10789` → after: `L10789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10789) · [Before (L10789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10789)

```diff
-             return this.heightmapVals.getOrGenerate(OO, DO, HO.g.GroundHeight)
+             return this.heightmapVals.getOrGenerate(UU, jU, OU.h.GroundHeight)
```

#### 900. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10808` → after: `L10808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10808) · [Before (L10808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10808)

```diff
-             rD(OO + kO.offset[0], DO + kO.offset[1], MO + kO.offset[2], HO) && (kO.offset === jD ? IO = kO : uO.push(kO))
+             ij(UU + TU.offset[0], jU + TU.offset[1], eU + TU.offset[2], OU) && (TU.offset === Xj ? pU = TU : KU.push(TU))
```

#### 901. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10810` → after: `L10810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10810) · [Before (L10810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10810)

```diff
-           return null !== IO ? IO : 0 === uO.length ? null : uO[Math.floor(SO * uO.length)]
+           return null !== pU ? pU : 0 === KU.length ? null : KU[Math.floor(FU * KU.length)]
```

#### 902. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10815` → after: `L10815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10815) · [Before (L10815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10815)

```diff
-             this.UL = DO, this.seed = MO, this.pointsGen = void 0, this.configs = void 0, this.maxHalfBox = void 0;
+             this.ou = jU, this.seed = eU, this.pointsGen = void 0, this.configs = void 0, this.maxHalfBox = void 0;
```

#### 903. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10821` → after: `L10821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10821) · [Before (L10821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10821)

```diff
-               if (!Number.isInteger(SO.clusterBoxSize) || SO.clusterBoxSize < 2 || SO.clusterBoxSize % 2 !== 0) throw new Error(`Decoration kind "${SO.seedPrefix}" has invalid clusterBoxSize (${SO.clusterBoxSize}); must be an even integer >= 2 (the 2x2x2-cell scatter scheme needs … [truncated]
+               if (!Number.isInteger(FU.clusterBoxSize) || FU.clusterBoxSize < 2 || FU.clusterBoxSize % 2 !== 0) throw new Error(`Decoration kind "${FU.seedPrefix}" has invalid clusterBoxSize (${FU.clusterBoxSize}); must be an even integer >= 2 (the 2x2x2-cell scatter scheme needs … [truncated]
```

#### 904. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10823` → after: `L10823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10823) · [Before (L10823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10823)

```diff
-               OO > IO && (IO = OO), uO += Math.max(SO.fS, null !== (kO = SO.hS) && void 0 !== kO ? kO : SO.fS)
+               UU > pU && (pU = UU), KU += Math.max(FU.hF, null !== (TU = FU.QF) && void 0 !== TU ? TU : FU.hF)
```

#### 905. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10825-L10826` → after: `L10825-L10826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10825-L10826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10825-L10826) · [Before (L10825-L10826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10825-L10826)

```diff
-             if (uO > 1) throw new Error(`Cave decoration cluster chances sum to ${uO} at peak depth; must not exceed 1 (later configs would be silently squeezed).`);
-             this.pointsGen = new SO.d("caveDeco", 10, !1, !0, MO, 4, DO, null, !0), this.pointsGen.assertReachableFromChunkCentre(DO, IO), this.configs = HO, this.maxHalfBox = IO
+             if (KU > 1) throw new Error(`Cave decoration cluster chances sum to ${KU} at peak depth; must not exceed 1 (later configs would be silently squeezed).`);
+             this.pointsGen = new FU.c("caveDeco", 10, !1, !0, eU, 4, jU, null, !0), this.pointsGen.assertReachableFromChunkCentre(jU, pU), this.configs = OU, this.maxHalfBox = pU
```

#### 906. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10830` → after: `L10830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10830) · [Before (L10830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10830)

```diff
-               HO = this.UL,
+               OU = this.ou,
```

#### 907. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10847` → after: `L10847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10847) · [Before (L10847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10847)

```diff
-             for (const uO of HO) uO.y >= MO && uO.y < IO && OO.set(uO.x - DO, uO.y - MO, uO.z - TO, uO.dQ)
+             for (const KU of OU) KU.y >= eU && KU.y < pU && UU.set(KU.x - jU, KU.y - eU, KU.z - nU, KU.Qq)
```

#### 908. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10852` → after: `L10852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10852) · [Before (L10852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10852)

```diff
-             const aO = new gO.i(`${this.seed}|${OO}|${DO}|cluster`),
+             const wU = new AU.g(`${this.seed}|${UU}|${jU}|cluster`),
```

#### 909. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10866` → after: `L10866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10866) · [Before (L10866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10866)

```diff
-             if (this.scatterClusterCells(OO, PO, DO, XO, IO, aO, pO), !(pO.length < XO.lS))
+             if (this.scatterClusterCells(UU, WU, jU, zU, pU, wU, fU), !(fU.length < zU.yF))
```

#### 910. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10872` → after: `L10872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10872) · [Before (L10872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10872)

```diff
-               NS: kO,
+               VF: TU,
```

#### 911. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10892` → after: `L10892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10892) · [Before (L10892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10892)

```diff
-                     dQ: pO.dQ
+                     Qq: fU.Qq
```

#### 912. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10906` → after: `L10906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10906) · [Before (L10906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10906)

```diff
-             this.prefabGenerator = TO, this.seed = void 0, this.UL = void 0, this.biomeSelector = void 0, this.treeGenerator = void 0, this.blockMetadata = void 0, this.oreGenerator = void 0, this.riverbedFeatureGenerator = void 0, this.bedrockId = void 0, this.spanWaterId = void … [truncated]
+             this.prefabGenerator = nU, this.seed = void 0, this.ou = void 0, this.biomeSelector = void 0, this.treeGenerator = void 0, this.blockMetadata = void 0, this.oreGenerator = void 0, this.riverbedFeatureGenerator = void 0, this.bedrockId = void 0, this.spanWaterId = void … [truncated]
```

#### 913. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10909` → after: `L10909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10909) · [Before (L10909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10909)

```diff
-             if (MO + this.UL <= IO.q.bedrockLevel) return {
+             if (eU + this.ou <= pU.s.bedrockLevel) return {
```

#### 914. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10912` → after: `L10912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10912) · [Before (L10912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10912)

```diff
-             const wO = new LO.d,
+             const tU = new uU.b,
```

#### 915. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10916-L10918` → after: `L10916-L10918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10916-L10918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10916-L10918) · [Before (L10916-L10918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10916-L10918)

```diff
-             if (ZO >= MO && CO < MO + this.UL)
-               for (let TO = DO; TO < DO + this.UL; TO++)
-                 for (let kO = SO; kO < SO + this.UL; kO++) {
+             if (DU >= eU && HU < eU + this.ou)
+               for (let nU = jU; nU < jU + this.ou; nU++)
+                 for (let TU = FU; TU < FU + this.ou; TU++) {
```

#### 916. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10921-L10923` → after: `L10921-L10923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10921-L10923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10921-L10923) · [Before (L10921-L10923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10921-L10923)

```diff
-                     LO = uO.get(TO, kO, HO.g.GroundHeight);
-                   if (LO >= MO && LO < MO + this.UL) {
-                     const aO = uO.get(TO, kO, HO.g.IsLake) === IO.i ? QO.getDryBedBlock(TO, LO, kO) : QO.getTopsoilBlock(TO, LO, kO);
+                     uU = KU.get(nU, TU, OU.h.GroundHeight);
+                   if (uU >= eU && uU < eU + this.ou) {
+                     const wU = KU.get(nU, TU, OU.h.IsLake) === pU.h ? qU.getDryBedBlock(nU, uU, TU) : qU.getTopsoilBlock(nU, uU, TU);
```

#### 917. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10927-L10929` → after: `L10927-L10929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10927-L10929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10927-L10929) · [Before (L10927-L10929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10927-L10929)

```diff
-             if (ZO + 1 >= MO && CO - 4 < MO + this.UL)
-               for (let TO = DO; TO < DO + this.UL; TO++)
-                 for (let IO = SO; IO < SO + this.UL; IO++) {
+             if (DU + 1 >= eU && HU - 4 < eU + this.ou)
+               for (let nU = jU; nU < jU + this.ou; nU++)
+                 for (let pU = FU; pU < FU + this.ou; pU++) {
```

#### 918. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10932-L10933` → after: `L10932-L10933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10932-L10933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10932-L10933) · [Before (L10932-L10933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10932-L10933)

```diff
-                     QO = uO.get(TO, IO, HO.g.GroundHeight),
-                     LO = Math.min(QO, MO + this.UL);
+                     qU = KU.get(nU, pU, OU.h.GroundHeight),
+                     uU = Math.min(qU, eU + this.ou);
```

#### 919. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10941-L10942` → after: `L10941-L10942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10941-L10942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10941-L10942) · [Before (L10941-L10942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10941-L10942)

```diff
-               for (let MO = Math.max(SO - 4, 0); MO < Math.min(SO, this.UL); MO++) OO.set(DO, MO, HO, this.dirtId);
-               SO >= 0 && SO < this.UL && OO.set(DO, SO, HO, this.grassBlockId)
+               for (let eU = Math.max(FU - 4, 0); eU < Math.min(FU, this.ou); eU++) UU.set(jU, eU, OU, this.dirtId);
+               FU >= 0 && FU < this.ou && UU.set(jU, FU, OU, this.grassBlockId)
```

#### 920. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10946-L10947` → after: `L10946-L10947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10946-L10947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10946-L10947) · [Before (L10946-L10947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10946-L10947)

```diff
-               for (let IO = DO; IO < DO + this.UL; IO++)
-                 for (let kO = SO; kO < SO + this.UL; kO++) {
+               for (let pU = jU; pU < jU + this.ou; pU++)
+                 for (let TU = FU; TU < FU + this.ou; TU++) {
```

#### 921. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10949-L10950` → after: `L10949-L10950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10949-L10950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10949-L10950) · [Before (L10949-L10950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10949-L10950)

```diff
-                     QO = uO.get(IO, kO, HO.g.GroundHeight),
-                     LO = Math.min(QO - 4, MO + this.UL),
+                     qU = KU.get(pU, TU, OU.h.GroundHeight),
+                     uU = Math.min(qU - 4, eU + this.ou),
```

#### 922. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10955` → after: `L10955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10955) · [Before (L10955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10955)

```diff
-                     OO.set(IO - DO, TO - MO, kO - SO, 0 !== HO ? HO : aO)
+                     UU.set(pU - jU, nU - eU, TU - FU, 0 !== OU ? OU : wU)
```

#### 923. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10959-L10961` → after: `L10959-L10961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10959-L10961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10959-L10961) · [Before (L10959-L10961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10959-L10961)

```diff
-             if (ZO - 4 >= MO && this.oreGenerator.addOresToChunk(OO, DO, MO, SO, 4, uO, EO), ZO >= MO && (kO.b.addCavesToChunk(OO, DO, MO, SO, uO, zO), JD.addCaveDecorationsToChunk(OO, DO, MO, SO, this.UL, XO)), IO.q.bedrockLevel >= MO && IO.q.bedrockLevel < MO + this.UL)
-               for (let TO = DO; TO < DO + this.UL; TO++)
-                 for (let HO = SO; HO < SO + this.UL; HO++) OO.set(TO - DO, IO.q.bedrockLevel - MO, HO - SO, this.bedrockId);
+             if (DU - 4 >= eU && this.oreGenerator.addOresToChunk(UU, jU, eU, FU, 4, KU, JU), DU >= eU && (TU.b.addCavesToChunk(UU, jU, eU, FU, KU, lU), Qj.addCaveDecorationsToChunk(UU, jU, eU, FU, this.ou, zU)), pU.s.bedrockLevel >= eU && pU.s.bedrockLevel < eU + this.ou)
+               for (let nU = jU; nU < jU + this.ou; nU++)
+                 for (let OU = FU; OU < FU + this.ou; OU++) UU.set(nU - jU, pU.s.bedrockLevel - eU, OU - FU, this.bedrockId);
```

#### 924. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10965-L10967` → after: `L10965-L10967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10965-L10967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10965-L10967) · [Before (L10965-L10967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10965-L10967)

```diff
-                 IO = Math.min(DO + this.UL - 1, HO.maxX),
-                 uO = Math.min(MO + this.UL - 1, HO.CS),
-                 kO = Math.min(SO + this.UL - 1, HO.maxZ);
+                 pU = Math.min(jU + this.ou - 1, OU.maxX),
+                 KU = Math.min(eU + this.ou - 1, OU.cF),
+                 TU = Math.min(FU + this.ou - 1, OU.maxZ);
```

#### 925. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10969` → after: `L10969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10969) · [Before (L10969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10969)

```diff
-                 for (let IO = Math.max(MO, HO.wS); IO <= uO; IO++)
+                 for (let pU = Math.max(eU, OU.SF); pU <= KU; pU++)
```

#### 926. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10982-L10983` → after: `L10982-L10983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10982-L10983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10982-L10983) · [Before (L10982-L10983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10982-L10983)

```diff
-               for (let MO = Math.max(HO, 0); MO < Math.min(IO, this.UL); MO++) OO.set(DO, MO, SO, this.spanWaterId);
-               if (IO >= 0 && IO < this.UL) {
+               for (let eU = Math.max(OU, 0); eU < Math.min(pU, this.ou); eU++) UU.set(jU, eU, FU, this.spanWaterId);
+               if (pU >= 0 && pU < this.ou) {
```

#### 927. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10989-L10994` → after: `L10989-L10994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10989-L10994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10989-L10994) · [Before (L10989-L10994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10989-L10994)

```diff
-             if (this.addSurfaceBlocks(OO, MO, pO.lilyPads), KO && ZO >= MO && CO < MO + this.UL)
-               for (let kO = DO; kO < DO + this.UL; kO++)
-                 for (let aO = SO; aO < SO + this.UL; aO++) {
-                   const QO = uO.get(kO, aO, HO.g.WaterHeight),
-                     LO = uO.get(kO, aO, HO.g.GroundHeight);
-                   if (QO !== IO.p && LO >= MO && LO < MO + this.UL)
+             if (this.addSurfaceBlocks(UU, eU, fU.lilyPads), RU && DU >= eU && HU < eU + this.ou)
+               for (let TU = jU; TU < jU + this.ou; TU++)
+                 for (let wU = FU; wU < FU + this.ou; wU++) {
+                   const qU = KU.get(TU, wU, OU.h.WaterHeight),
+                     uU = KU.get(TU, wU, OU.h.GroundHeight);
+                   if (qU !== pU.o && uU >= eU && uU < eU + this.ou)
```

#### 928. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L10998` → after: `L10998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R10998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L10998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L10998) · [Before (L10998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L10998)

```diff
-                       if ((0, TO.C)(HO, kO, aO) < 100) AO === HO[0] && jO === HO[1] || (AO = HO[0], jO = HO[1], eO = new gO.i(`${this.seed}${AO}${jO}`).next() < .3 ? this.chalkId : this.clayId), OO.set(kO - DO, LO - MO, aO - SO, eO), LO - 1 >= MO && OO.set(kO - DO, LO - 1 - MO, a … [truncated]
+                       if ((0, nU.H)(OU, TU, wU) < 100) cU === OU[0] && XU === OU[1] || (cU = OU[0], XU = OU[1], oU = new AU.g(`${this.seed}${cU}${XU}`).next() < .3 ? this.chalkId : this.clayId), UU.set(TU - jU, uU - eU, wU - FU, oU), uU - 1 >= eU && UU.set(TU - jU, uU - 1 - eU, w … [truncated]
```

#### 929. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11007-L11009` → after: `L11007-L11009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11007-L11009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11007-L11009) · [Before (L11007-L11009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11007-L11009)

```diff
-               for (let HO = DO; HO < DO + this.UL; HO++)
-                 for (let IO = MO; IO < MO + this.UL; IO++)
-                   for (let uO = SO; uO < SO + this.UL; uO++) {
+               for (let OU = jU; OU < jU + this.ou; OU++)
+                 for (let pU = eU; pU < eU + this.ou; pU++)
+                   for (let KU = FU; KU < FU + this.ou; KU++) {
```

#### 930. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11031` → after: `L11031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11031) · [Before (L11031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11031)

```diff
-               SO >= 0 && SO < this.UL && OO.set(MO[TO], SO, MO[TO + 2], MO[TO + 3])
+               FU >= 0 && FU < this.ou && UU.set(eU[nU], FU, eU[nU + 2], eU[nU + 3])
```

#### 931. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11045` → after: `L11045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11045) · [Before (L11045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11045)

```diff
-             this.UL = OO, this.biomeSelector = DO, this.seed = MO, this.random = new gO.i(""), this.lilyPadId = void 0, this.lilyPadId = TO["Lily Pad"].id
+             this.ou = UU, this.biomeSelector = jU, this.seed = eU, this.random = new AU.g(""), this.lilyPadId = void 0, this.lilyPadId = nU["Lily Pad"].id
```

#### 932. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11055-L11056` → after: `L11055-L11056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11055-L11056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11055-L11056) · [Before (L11055-L11056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11055-L11056)

```diff
-             for (let xO = OO; xO < OO + this.UL; xO++)
-               for (let XO = DO; XO < DO + this.UL; XO++) {
+             for (let aU = UU; aU < UU + this.ou; aU++)
+               for (let zU = jU; zU < jU + this.ou; zU++) {
```

#### 933. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11058-L11059` → after: `L11058-L11059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11058-L11059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11058-L11059) · [Before (L11058-L11059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11058-L11059)

```diff
-                   wO = MO.getOrGenerate(xO, XO, HO.g.GroundHeight),
-                   CO = MO.getOrGenerate(xO, XO, HO.g.WaterHeight);
+                   tU = eU.getOrGenerate(aU, zU, OU.h.GroundHeight),
+                   HU = eU.getOrGenerate(aU, zU, OU.h.WaterHeight);
```

#### 934. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11063-L11064` → after: `L11063-L11064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11063-L11064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11063-L11064) · [Before (L11063-L11064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11063-L11064)

```diff
-                 if (CO !== IO.p) {
-                   PO = !0, wO < CO && aO.push(ZO, KO, wO + 1, CO, pO.topwaterBlockType), pO.hasScatteredLakes && 1 === MO.getOrGenerate(xO, XO, HO.g.IsLake) && (this.random.reseed(`${xO}|${XO}|${this.seed}lilyPad`), this.random.next() < .08 && this.isInsideWater(xO, XO, MO) && LO … [truncated]
+                 if (HU !== pU.o) {
+                   WU = !0, tU < HU && wU.push(DU, RU, tU + 1, HU, fU.topwaterBlockType), fU.hasScatteredLakes && 1 === eU.getOrGenerate(aU, zU, OU.h.IsLake) && (this.random.reseed(`${aU}|${zU}|${this.seed}lilyPad`), this.random.next() < .08 && this.isInsideWater(aU, zU, eU) && uU … [truncated]
```

#### 935. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11068-L11069` → after: `L11068-L11069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11068-L11069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11068-L11069) · [Before (L11068-L11069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11068-L11069)

```diff
-                 if (pO.hasScatteredLakes && this.isBesideLake(xO, XO, MO) && (this.random.reseed(`${xO}|${XO}|${this.seed}oasisShore`), this.random.next() < .85 && (QO.push(ZO, wO, KO), UO = this.biomeSelector.baseBiome.floraGenerator)), !kO.b.isInCave(xO, wO, XO, TO) && !RO.c.is … [truncated]
-                   for (let MO = wO + 1; MO <= wO + pO.maxFloraHeight; MO += this.UL) gO.startY = MO, UO.addBiomeFloraToColumn(gO, OO, DO, xO, MO, XO, wO)
+                 if (fU.hasScatteredLakes && this.isBesideLake(aU, zU, eU) && (this.random.reseed(`${aU}|${zU}|${this.seed}oasisShore`), this.random.next() < .85 && (qU.push(DU, tU, RU), LU = this.biomeSelector.baseBiome.floraGenerator)), !TU.b.isInCave(aU, tU, zU, nU) && !NU.c.is … [truncated]
+                   for (let eU = tU + 1; eU <= tU + fU.maxFloraHeight; eU += this.ou) AU.startY = eU, LU.addBiomeFloraToColumn(AU, UU, jU, aU, eU, zU, tU)
```

#### 936. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11082` → after: `L11082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11082) · [Before (L11082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11082)

```diff
-             return MO.getOrGenerate(OO + 1, DO, HO.g.WaterHeight) !== IO.p && MO.getOrGenerate(OO - 1, DO, HO.g.WaterHeight) !== IO.p && MO.getOrGenerate(OO, DO + 1, HO.g.WaterHeight) !== IO.p && MO.getOrGenerate(OO, DO - 1, HO.g.WaterHeight) !== IO.p
+             return eU.getOrGenerate(UU + 1, jU, OU.h.WaterHeight) !== pU.o && eU.getOrGenerate(UU - 1, jU, OU.h.WaterHeight) !== pU.o && eU.getOrGenerate(UU, jU + 1, OU.h.WaterHeight) !== pU.o && eU.getOrGenerate(UU, jU - 1, OU.h.WaterHeight) !== pU.o
```

#### 937. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11088` → after: `L11088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11088) · [Before (L11088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11088)

```diff
-             return MO.getOrGenerate(OO, DO, HO.g.WaterHeight) !== IO.p && 1 === MO.getOrGenerate(OO, DO, HO.g.IsLake)
+             return eU.getOrGenerate(UU, jU, OU.h.WaterHeight) !== pU.o && 1 === eU.getOrGenerate(UU, jU, OU.h.IsLake)
```

#### 938. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11091` → after: `L11091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11091) · [Before (L11091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11091)

```diff
-         var oD = MO(55923);
+         var bj = eU(56171);
```

#### 939. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11096` → after: `L11096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11096) · [Before (L11096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11096)

```diff
-             if (this.UL = OO, this.hashChunkContents = LO, this.maxTreeRadius = 3, this.prefabSize = 40, this.maxPrefabGroundingRadius = 4, this.treeGenerator = void 0, this.prefabGenerator = void 0, this.caveGenerator = void 0, this.caveDecorationGenerator = void 0, this.biomeSe … [truncated]
+             if (this.ou = UU, this.hashChunkContents = uU, this.maxTreeRadius = 3, this.prefabSize = 40, this.maxPrefabGroundingRadius = 4, this.treeGenerator = void 0, this.prefabGenerator = void 0, this.caveGenerator = void 0, this.caveDecorationGenerator = void 0, this.biomeSe … [truncated]
```

#### 940. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11098` → after: `L11098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11098) · [Before (L11098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11098)

```diff
-               vD = new xD.b("chunk columns", OO, 4e4)
+               Mj = new aj.c("chunk columns", UU, 4e4)
```

#### 941. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11100-L11101` → after: `L11100-L11101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11100-L11101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11100-L11101) · [Before (L11100-L11101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11100-L11101)

```diff
-             this.chunkColumnInfos = vD.partition(), this.caveGenerator = new kO.b(SO, OO, DO, null !== (zO = null === aO || void 0 === aO ? void 0 : aO.sS.jS) && void 0 !== zO ? zO : "Lava");
-             const CO = new AD(DO, SO, OO, null !== (EO = null === aO || void 0 === aO ? void 0 : aO.VS) && void 0 !== EO ? EO : [...sD, ...null !== (PO = null === QO || void 0 === QO ? void 0 : QO.HH) && void 0 !== PO ? PO : []]),
+             this.chunkColumnInfos = Mj.partition(), this.caveGenerator = new TU.b(FU, UU, jU, null !== (lU = null === wU || void 0 === wU ? void 0 : wU.oF.BF) && void 0 !== lU ? lU : "Lava");
+             const HU = new cj(jU, FU, UU, null !== (JU = null === wU || void 0 === wU ? void 0 : wU.PF) && void 0 !== JU ? JU : [...Sj, ...null !== (WU = null === qU || void 0 === qU ? void 0 : qU.pO) && void 0 !== WU ? WU : []]),
```

#### 942. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11103` → after: `L11103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11103) · [Before (L11103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11103)

```diff
-                 UL: OO,
+                 ou: UU,
```

#### 943. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11111-L11113` → after: `L11111-L11113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11111-L11113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11111-L11113) · [Before (L11111-L11113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11111-L11113)

```diff
-               KO = null !== (xO = null === aO || void 0 === aO ? void 0 : aO.BS) && void 0 !== xO ? xO : null,
-               UO = null !== (XO = null === QO || void 0 === QO ? void 0 : QO.buildBiomes) && void 0 !== XO ? XO : null,
-               sO = null !== KO ? (0, RD.i)(KO, ZO) : null !== UO ? this.buildTerrainBiomes(UO, ZO) : (0, RD.j)(ZO);
+               RU = null !== (aU = null === wU || void 0 === wU ? void 0 : wU.kF) && void 0 !== aU ? aU : null,
+               LU = null !== (zU = null === qU || void 0 === qU ? void 0 : qU.buildBiomes) && void 0 !== zU ? zU : null,
+               SU = null !== RU ? (0, Nj.f)(RU, DU) : null !== LU ? this.buildTerrainBiomes(LU, DU) : (0, Nj.i)(DU);
```

#### 944. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11116` → after: `L11116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11116) · [Before (L11116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11116)

```diff
-               UL: OO,
+               ou: UU,
```

#### 945. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11144` → after: `L11144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11144) · [Before (L11144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11144)

```diff
-             }), this.noWaterHeightmapGenerator = new oD.g((0, oD.j)(SO)), this.heightmapPerturb = new TO.j([{
+             }), this.noWaterHeightmapGenerator = new bj.h((0, bj.k)(FU)), this.heightmapPerturb = new nU.h([{
```

#### 946. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11153` → after: `L11153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11153) · [Before (L11153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11153)

```diff
-             }], `${SO}HeightmapPerturb`);
+             }], `${FU}HeightmapPerturb`);
```

#### 947. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11159` → after: `L11159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11159) · [Before (L11159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11159)

```diff
-             this.waterBodyGenerator = new ZD(this.biomeSelector, this.noWaterHeightmapGenerator, SO, OO, AO, this.needOutsideWaterDist, IO, null === (pO = null === aO || void 0 === aO ? void 0 : aO.KS) || void 0 === pO || pO), this.caveDecorationGenerator = new JD(DO, OO, SO, nul … [truncated]
+             this.waterBodyGenerator = new Dj(this.biomeSelector, this.noWaterHeightmapGenerator, FU, UU, cU, this.needOutsideWaterDist, pU, null === (fU = null === wU || void 0 === wU ? void 0 : wU.XF) || void 0 === fU || fU), this.caveDecorationGenerator = new Qj(jU, UU, FU, nul … [truncated]
```

#### 948. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11178` → after: `L11178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11178) · [Before (L11178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11178)

```diff
-             const MO = this.UL,
+             const eU = this.ou,
```

#### 949. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11196` → after: `L11196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11196) · [Before (L11196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11196)

```diff
-               if ((null !== (SO = TO.get(HO.key)) && void 0 !== SO ? SO : HO) !== HO) throw new Error(`A world-gen terrain built two biomes keyed "${HO.key}"`);
+               if ((null !== (FU = nU.get(OU.key)) && void 0 !== FU ? FU : OU) !== OU) throw new Error(`A world-gen terrain built two biomes keyed "${OU.key}"`);
```

#### 950. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11206-L11207` → after: `L11206-L11207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11206-L11207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11206-L11207) · [Before (L11206-L11207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11206-L11207)

```diff
-               const OO = `${Math.floor(kO.x/this.UL)}|${Math.floor(kO.z/this.UL)}`,
-                 DO = null !== (IO = HO.get(OO)) && void 0 !== IO ? IO : [];
+               const UU = `${Math.floor(TU.x/this.ou)}|${Math.floor(TU.z/this.ou)}`,
+                 jU = null !== (pU = OU.get(UU)) && void 0 !== pU ? pU : [];
```

#### 951. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11212-L11213` → after: `L11212-L11213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11212-L11213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11212-L11213) · [Before (L11212-L11213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11212-L11213)

```diff
-               const OO = Math.floor(kO[0].x / this.UL) * this.UL,
-                 DO = Math.floor(kO[0].z / this.UL) * this.UL,
+               const UU = Math.floor(TU[0].x / this.ou) * this.ou,
+                 jU = Math.floor(TU[0].z / this.ou) * this.ou,
```

#### 952. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11234` → after: `L11234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11234) · [Before (L11234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11234)

```diff
-                   zS: aO.prefab.name
+                   HF: wU.prefab.name
```

#### 953. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11267` → after: `L11267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11267) · [Before (L11267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11267)

```diff
-               QO = TO.getOrGenerate(OO + Math.floor(this.UL / 2), DO + Math.floor(this.UL / 2))[0].biome.oreGenerator.getOreBlocksForChunk(OO, DO),
+               qU = nU.getOrGenerate(UU + Math.floor(this.ou / 2), jU + Math.floor(this.ou / 2))[0].biome.oreGenerator.getOreBlocksForChunk(UU, jU),
```

#### 954. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11285` → after: `L11285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11285) · [Before (L11285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11285)

```diff
-             return TO.o.create(this.UL, [OO, DO], this.biomeSelector)
+             return nU.q.create(this.ou, [UU, jU], this.biomeSelector)
```

#### 955. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11289` → after: `L11289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11289) · [Before (L11289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11289)

```diff
-             return TO.m.create(this.UL, [OO, DO], HO.g.NumFields, IO)
+             return nU.o.create(this.ou, [UU, jU], OU.h.NumFields, pU)
```

#### 956. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11293` → after: `L11293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11293) · [Before (L11293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11293)

```diff
-       55930: (OO, DO, MO) => {
+       56179: (UU, jU, eU) => {
```

#### 957. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11295-L11297` → after: `L11295-L11297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11295-L11297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11295-L11297) · [Before (L11295-L11297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11295-L11297)

```diff
-           e: () => rO,
-           i: () => AO,
-           j: () => UO,
+           c: () => iU,
+           f: () => cU,
+           h: () => LU,
```

#### 958. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11302` → after: `L11301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11301) · [Before (L11302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11302)

```diff
-           r: () => CO,
+           q: () => EU,
```

#### 959. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11306` → after: `L11304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11304) · [Before (L11306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11306)

```diff
-           z: () => ZO,
+           y: () => RU,
```

#### 960. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11308` → after: `L11306-L11308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11306-L11308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11306-L11308) · [Before (L11308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11308)

```diff
-           C: () => XO
+           D: () => DU,
+           F: () => fU,
+           H: () => zU
```

#### 961. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11310` → after: `L11310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11310) · [Before (L11310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11310)

```diff
-         var TO = MO(45382),
+         var nU = eU(45693),
```

#### 962. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11323` → after: `L11323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11323) · [Before (L11323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11323)

```diff
-             const DO = "function" == typeof OO ? OO : function(OO) {
+             const jU = "function" == typeof UU ? UU : function(UU) {
```

#### 963. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11532` → after: `L11532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11532) · [Before (L11532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11532)

```diff
-         var EO = MO(55939);
+         var JU = eU(56187);
```

#### 964. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11561` → after: `L11561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11561) · [Before (L11561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11561)

```diff
-             KQ: pO(OO, HO, IO),
+             Xq: fU(UU, OU, pU),
```

#### 965. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11592` → after: `L11592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11592) · [Before (L11592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11592)

```diff
-             for (let MO = 0; MO < OO.length; MO++) this._simplexes.push(new zO(`${DO}${MO}`))
+             for (let eU = 0; eU < UU.length; eU++) this._simplexes.push(new lU(`${jU}${eU}`))
```

#### 966. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11617` → after: `L11617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11617) · [Before (L11617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11617)

```diff
-             for (let SO = 0; SO < OO.length; SO++) this._simplexes.push(new zO(`${MO}${SO}`));
+             for (let FU = 0; FU < UU.length; FU++) this._simplexes.push(new lU(`${eU}${FU}`));
```

#### 967. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11625` → after: `L11625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11625) · [Before (L11625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11625)

```diff
-               if (MO - this.remainingAmplitudes[TO] > this.threshold.high || MO + this.remainingAmplitudes[TO] < this.threshold.low) return EO.c;
+               if (eU - this.remainingAmplitudes[nU] > this.threshold.high || eU + this.remainingAmplitudes[nU] < this.threshold.low) return JU.b;
```

#### 968. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11773` → after: `L11773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11773) · [Before (L11773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11773)

```diff
-             if (void 0 === TO) throw new Error(`Number not found for x=${OO}, z=${DO}, thirdIndex=${MO}`);
+             if (void 0 === nU) throw new Error(`Number not found for x=${UU}, z=${jU}, thirdIndex=${eU}`);
```

#### 969. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11822` → after: `L11822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11822) · [Before (L11822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11822)

```diff
-             if (void 0 === SO) throw new Error(`Number not found for x=${OO}, z=${DO}, thirdIndex=${MO}, fourthIndex=${TO}`);
+             if (void 0 === FU) throw new Error(`Number not found for x=${UU}, z=${jU}, thirdIndex=${eU}, fourthIndex=${nU}`);
```

#### 970. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11852` → after: `L11852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11852) · [Before (L11852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11852)

```diff
-       55939: (OO, DO, MO) => {
+       56187: (UU, jU, eU) => {
```

#### 971. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11854` → after: `L11854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11854) · [Before (L11854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11854)

```diff
-           c: () => kO,
+           b: () => TU,
```

#### 972. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11856-L11860` → after: `L11856-L11860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11856-L11860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11856-L11860) · [Before (L11856-L11860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11856-L11860)

```diff
-           i: () => aO,
-           l: () => HO,
-           m: () => uO,
-           p: () => SO,
-           q: () => TO
+           h: () => wU,
+           j: () => OU,
+           k: () => KU,
+           o: () => FU,
+           s: () => nU
```

#### 973. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11873` → after: `L11873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11873) · [Before (L11873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11873)

```diff
-       55941: (OO, DO, MO) => {
+       56191: (UU, jU, eU) => {
```

#### 974. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11875-L11877` → after: `L11875-L11877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11875-L11877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11875-L11877) · [Before (L11875-L11877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11875-L11877)

```diff
-           c: () => SO,
-           g: () => TO,
-           k: () => kO,
+           e: () => FU,
+           h: () => nU,
+           j: () => TU,
```

#### 975. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11880` → after: `L11880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11880) · [Before (L11880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11880)

```diff
-           t: () => HO
+           q: () => OU
```

#### 976. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11899` → after: `L11899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11899) · [Before (L11899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11899)

```diff
-       3925: (OO, DO, MO) => {
+       4023: (UU, jU, eU) => {
```

#### 977. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11902-L11906` → after: `L11903-L11906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11903-L11906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11903-L11906) · [Before (L11902-L11906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11902-L11906)

```diff
-           f: () => HO,
-           i: () => TO,
-           m: () => uO,
-           q: () => IO,
-           t: () => SO
+           g: () => nU,
+           j: () => KU,
+           k: () => pU,
+           n: () => FU
```

#### 978. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11932` → after: `L11932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11932) · [Before (L11932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11932)

```diff
-             if (this.distribution = void 0, OO.length <= 0) throw new Error(`Distribution must have at least one item: ${JSON.stringify(OO)}`);
+             if (this.distribution = void 0, UU.length <= 0) throw new Error(`Distribution must have at least one item: ${JSON.stringify(UU)}`);
```

#### 979. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11937` → after: `L11937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11937) · [Before (L11937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11937)

```diff
-               if (DO.has(TO)) throw new Error(`Values must be unique: ${JSON.stringify(OO)}`);
+               if (jU.has(nU)) throw new Error(`Values must be unique: ${JSON.stringify(UU)}`);
```

#### 980. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11940` → after: `L11940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11940) · [Before (L11940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11940)

```diff
-               if (HO <= 0) throw new Error(`Weights must be positive: ${JSON.stringify(OO)}`);
+               if (OU <= 0) throw new Error(`Weights must be positive: ${JSON.stringify(UU)}`);
```

#### 981. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11965` → after: `L11965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11965) · [Before (L11965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11965)

```diff
-             if (this.offset = void 0, this.multiplier = void 0, OO > DO) throw new Error(`Min must be less than or equal to Max, but Min=${OO} and Max=${DO}`);
+             if (this.offset = void 0, this.multiplier = void 0, UU > jU) throw new Error(`Min must be less than or equal to Max, but Min=${UU} and Max=${jU}`);
```

#### 982. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11975` → after: `L11975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11975) · [Before (L11975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11975)

```diff
-             if (this.uniformRealDistribution = void 0, this.uniformRealDistribution = new IO(OO, DO, MO), !Number.isInteger(OO) || !Number.isInteger(DO)) throw new Error(`Min and Max must be integers, but Min=${OO} and Max=${DO}`)
+             if (this.uniformRealDistribution = void 0, this.uniformRealDistribution = new pU(UU, jU, eU), !Number.isInteger(UU) || !Number.isInteger(jU)) throw new Error(`Min and Max must be integers, but Min=${UU} and Max=${jU}`)
```

#### 983. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11991` → after: `L11991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11991) · [Before (L11991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11991)

```diff
-       675: (OO, DO, MO) => {
+       783: (UU, jU, eU) => {
```

#### 984. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11993` → after: `L11993-L11994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11993-L11994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11993-L11994) · [Before (L11993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11993)

```diff
-           B: () => kO,
+           A: () => wU,
+           E: () => lU,
```

#### 985. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L11996-L12002` → after: `L11999-L12002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R11999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L11999-L12002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L11999-L12002) · [Before (L11996-L12002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L11996-L12002)

```diff
-           d: () => IO,
-           e: () => SO,
-           o: () => HO,
-           r: () => gO,
-           t: () => aO,
-           u: () => zO,
-           x: () => EO
+           f: () => pU,
+           g: () => FU,
+           s: () => OU,
+           w: () => AU
```

#### 986. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12004` → after: `L12004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12004) · [Before (L12004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12004)

```diff
-         var TO = MO(679);
+         var nU = eU(785);
```

#### 987. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12042` → after: `L12042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12042) · [Before (L12042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12042)

```diff
-       679: (OO, DO, MO) => {
+       785: (UU, jU, eU) => {
```

#### 988. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12048-L12049` → after: `L12048-L12049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12048-L12049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12048-L12049) · [Before (L12048-L12049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12048-L12049)

```diff
-       56053: (OO, DO, MO) => {
-         OO.exports = MO.p + "static/media/bloxd_wasm_bg.f8c11ffafe5dd01bb59d.wasm"
+       56283: (UU, jU, eU) => {
+         UU.exports = eU.p + "static/media/bloxd_wasm_bg.e4a96d3a0c0f5f992c24.wasm"
```

#### 989. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12133` → after: `L12133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12133) · [Before (L12133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12133)

```diff
-       MO = DO < 0 ? this.length + DO : DO;
+       eU = jU < 0 ? this.length + jU : jU;
```

#### 990. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12148` → after: `L12148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12148) · [Before (L12148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12148)

```diff
-     Pz: () => aO,
+     tl: () => wU,
```

#### 991. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12150` → after: `L12150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12150) · [Before (L12150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12150)

```diff
-     xz: () => LO,
+     Hl: () => uU,
```

#### 992. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12152-L12161` → after: `L12152-L12161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12152-L12161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12152-L12161) · [Before (L12152-L12161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12152-L12161)

```diff
-     Xz: () => zO,
-     Cz: () => EO,
-     Zz: () => PO,
-     Kz: () => xO,
-     Uz: () => XO,
-     Az: () => pO,
-     Rz: () => wO,
-     jz: () => CO,
-     ez: () => ZO,
-     ID: () => KO,
+     Dl: () => lU,
+     Rl: () => JU,
+     Ll: () => WU,
+     Sl: () => aU,
+     cl: () => zU,
+     Nl: () => fU,
+     Xl: () => tU,
+     ol: () => HU,
+     El: () => DU,
+     le: () => RU,
```

#### 993. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12164-L12178` → after: `L12164-L12178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12164-L12178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12164-L12178) · [Before (L12164-L12178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12164-L12178)

```diff
-     FD: () => UO,
-     ug: () => sO,
-     kg: () => AO,
-     ag: () => RO,
-     Qg: () => jO,
-     Lg: () => eO,
-     gg: () => yO,
-     zg: () => iO,
-     yz: () => YO,
-     Yz: () => WO,
-     Wz: () => fO,
-     Eg: () => NO,
-     fz: () => lO,
-     Pg: () => dO,
-     xg: () => qO
+     We: () => LU,
+     JA: () => SU,
+     WA: () => cU,
+     aA: () => NU,
+     zA: () => XU,
+     fA: () => oU,
+     tA: () => EU,
+     HA: () => BU,
+     Bl: () => ZU,
+     Zl: () => rU,
+     rl: () => YU,
+     DA: () => IU,
+     Yl: () => GU,
+     RA: () => hU,
+     cA: () => VU
```

#### 994. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12192` → after: `L12192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12192) · [Before (L12192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12192)

```diff
-       AD.Jc4g(OO, 0)
+       cj.j9BV(UU, 0)
```

#### 995. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12195` → after: `L12195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12195) · [Before (L12195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12195)

```diff
-       const OO = AD.siLd(this.__wbg_ptr);
+       const UU = cj.WENC(this.__wbg_ptr);
```

#### 996. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12200` → after: `L12200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12200) · [Before (L12200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12200)

```diff
-       return AD.qlpb(this.__wbg_ptr) >>> 0
+       return cj.krlx(this.__wbg_ptr) >>> 0
```

#### 997. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12203` → after: `L12203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12203) · [Before (L12203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12203)

```diff
-       const OO = AD.IAam();
+       const UU = cj.z1oY();
```

#### 998. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12207` → after: `L12207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12207) · [Before (L12207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12207)

```diff
-       return AD.Mkvn(this.__wbg_ptr) >>> 0
+       return cj.KohI(this.__wbg_ptr) >>> 0
```

#### 999. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12210` → after: `L12210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12210) · [Before (L12210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12210)

```diff
-       const DO = AD.tia1(this.__wbg_ptr, OO);
+       const jU = cj.hzyC(this.__wbg_ptr, UU);
```

#### 1000. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12215` → after: `L12215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12215) · [Before (L12215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12215)

```diff
-       const DO = AD.VKS5(this.__wbg_ptr, OO);
+       const jU = cj.oTzv(this.__wbg_ptr, UU);
```

#### 1001. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12250` → after: `L12250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12250) · [Before (L12250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12250)

```diff
-       AD.hiGs(OO, 0)
+       cj.Z05U(UU, 0)
```

#### 1002. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12253` → after: `L12253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12253) · [Before (L12253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12253)

```diff
-       const MO = AD.WSvg(this.__wbg_ptr, OO, DO);
+       const eU = cj.DizX(this.__wbg_ptr, UU, jU);
```

#### 1003. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12258` → after: `L12258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12258) · [Before (L12258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12258)

```diff
-       const DO = AD.oEwf(this.__wbg_ptr, OO);
+       const jU = cj.DaCV(this.__wbg_ptr, UU);
```

#### 1004. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12263` → after: `L12263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12263) · [Before (L12263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12263)

```diff
-       AD.OqKt(this.__wbg_ptr)
+       cj.SpUs(this.__wbg_ptr)
```

#### 1005. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12266` → after: `L12266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12266) · [Before (L12266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12266)

```diff
-       return AD.BM2M() >>> 0
+       return cj.OhfX() >>> 0
```

#### 1006. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12269` → after: `L12269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12269) · [Before (L12269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12269)

```diff
-       return AD.Tdbo(this.__wbg_ptr) >>> 0
+       return cj.CqwG(this.__wbg_ptr) >>> 0
```

#### 1007. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12272` → after: `L12272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12272) · [Before (L12272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12272)

```diff
-       const OO = AD.tJCi(this.__wbg_ptr);
+       const UU = cj.tDsf(this.__wbg_ptr);
```

#### 1008. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12276` → after: `L12276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12276) · [Before (L12276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12276)

```diff
-       return AD.JZQo(this.__wbg_ptr) >>> 0
+       return cj.UY08(this.__wbg_ptr) >>> 0
```

#### 1009. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12279` → after: `L12279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12279) · [Before (L12279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12279)

```diff
-       return AD.mRLR(this.__wbg_ptr) >>> 0
+       return cj.sJfx(this.__wbg_ptr) >>> 0
```

#### 1010. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12282` → after: `L12282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12282) · [Before (L12282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12282)

```diff
-       return AD.gfDB() >>> 0
+       return cj.P55r() >>> 0
```

#### 1011. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12285` → after: `L12285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12285) · [Before (L12285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12285)

```diff
-       const OO = AD.Ry31();
+       const UU = cj.Bgua();
```

#### 1012. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12289` → after: `L12289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12289) · [Before (L12289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12289)

```diff
-       return AD.Zn3O(this.__wbg_ptr) >>> 0
+       return cj.UfX2(this.__wbg_ptr) >>> 0
```

#### 1013. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12292` → after: `L12292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12292) · [Before (L12292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12292)

```diff
-       return AD.aSXx(this.__wbg_ptr) >>> 0
+       return cj.Beby(this.__wbg_ptr) >>> 0
```

#### 1014. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12295` → after: `L12295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12295) · [Before (L12295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12295)

```diff
-       return AD.QMq2(this.__wbg_ptr) >>> 0
+       return cj.gYyX(this.__wbg_ptr) >>> 0
```

#### 1015. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12298` → after: `L12298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12298) · [Before (L12298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12298)

```diff
-       return AD.YyHt(this.__wbg_ptr, OO) >>> 0
+       return cj.iMtB(this.__wbg_ptr, UU) >>> 0
```

#### 1016. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12301` → after: `L12301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12301) · [Before (L12301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12301)

```diff
-       const MO = AD.jbic(this.__wbg_ptr, OO, DO);
+       const eU = cj.Ql9Z(this.__wbg_ptr, UU, jU);
```

#### 1017. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12305` → after: `L12305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12305) · [Before (L12305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12305)

```diff
-       const MO = ED(OO, AD.UWl3),
+       const eU = Jj(UU, cj.pCyI),
```

#### 1018. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12307` → after: `L12307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12307) · [Before (L12307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12307)

```diff
-       AD.Eryk(this.__wbg_ptr, MO, TO, DO)
+       cj.vtER(this.__wbg_ptr, eU, nU, jU)
```

#### 1019. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12312` → after: `L12312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12312) · [Before (L12312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12312)

```diff
-         const MO = AD.XGCk(this.__wbg_ptr);
+         const eU = cj.KlJD(this.__wbg_ptr);
```

#### 1020. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12315` → after: `L12315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12315) · [Before (L12315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12315)

```diff
-         AD.rsFh(OO, DO, 1)
+         cj.eyZQ(UU, jU, 1)
```

#### 1021. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12327` → after: `L12327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12327) · [Before (L12327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12327)

```diff
-       AD.zuNb(OO, 0)
+       cj.dOF8(UU, 0)
```

#### 1022. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12331` → after: `L12331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12331) · [Before (L12331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12331)

```diff
-       const MO = AD.ALyD(this.__wbg_ptr, OO, DO.__wbg_ptr);
+       const eU = cj.qSqC(this.__wbg_ptr, UU, jU.__wbg_ptr);
```

#### 1023. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12336` → after: `L12336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12336) · [Before (L12336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12336)

```diff
-       const OO = AD.xPrr(this.__wbg_ptr);
+       const UU = cj.Czou(this.__wbg_ptr);
```

#### 1024. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12341` → after: `L12341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12341) · [Before (L12341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12341)

```diff
-       const LO = AD.DkXc(this.__wbg_ptr, OO.__wbg_ptr, DO, MO, TO, SO, HO, IO, uO, kO, aO, QO);
+       const uU = cj.tVtV(this.__wbg_ptr, UU.__wbg_ptr, jU, eU, nU, FU, OU, pU, KU, TU, wU, qU);
```

#### 1025. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12346` → after: `L12346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12346) · [Before (L12346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12346)

```diff
-       const OO = AD.Yylv(this.__wbg_ptr);
+       const UU = cj.EAtZ(this.__wbg_ptr);
```

#### 1026. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12348` → after: `L12348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12348) · [Before (L12348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12348)

```diff
-       return AD.rsFh(OO[0], 8 * OO[1], 8), DO
+       return cj.eyZQ(UU[0], 8 * UU[1], 8), jU
```

#### 1027. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12351` → after: `L12351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12351) · [Before (L12351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12351)

```diff
-       return AD.QrCi(this.__wbg_ptr) >>> 0
+       return cj.yB7P(this.__wbg_ptr) >>> 0
```

#### 1028. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12354` → after: `L12354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12354) · [Before (L12354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12354)

```diff
-       return AD.DyCn(this.__wbg_ptr) >>> 0
+       return cj.yXrq(this.__wbg_ptr) >>> 0
```

#### 1029. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12357` → after: `L12357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12357) · [Before (L12357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12357)

```diff
-       return AD.oGwq(this.__wbg_ptr) >>> 0
+       return cj.xE5O(this.__wbg_ptr) >>> 0
```

#### 1030. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12360` → after: `L12360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12360) · [Before (L12360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12360)

```diff
-       const kO = AD.DSdd(OO, DO, MO, TO, SO, HO, IO, uO);
+       const TU = cj.Qhm6(UU, jU, eU, nU, FU, OU, pU, KU);
```

#### 1031. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12366` → after: `L12366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12366) · [Before (L12366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12366)

```diff
-       const DO = AD.ZMUc(this.__wbg_ptr, OO.__wbg_ptr);
+       const jU = cj.RgTi(this.__wbg_ptr, UU.__wbg_ptr);
```

#### 1032. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12371` → after: `L12371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12371) · [Before (L12371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12371)

```diff
-       const DO = AD.jM8z(this.__wbg_ptr, OO);
+       const jU = cj.Ke6F(this.__wbg_ptr, UU);
```

#### 1033. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12375` → after: `L12375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12375) · [Before (L12375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12375)

```diff
-       return AD.NLKH(this.__wbg_ptr) >>> 0
+       return cj.g8Wi(this.__wbg_ptr) >>> 0
```

#### 1034. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12379` → after: `L12379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12379) · [Before (L12379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12379)

```diff
-       const MO = AD.OqJ4(this.__wbg_ptr, OO.__wbg_ptr, DO.__wbg_ptr);
+       const eU = cj.u5tD(this.__wbg_ptr, UU.__wbg_ptr, jU.__wbg_ptr);
```

#### 1035. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12384` → after: `L12384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12384) · [Before (L12384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12384)

```diff
-       const DO = AD.oUvF(this.__wbg_ptr, OO);
+       const jU = cj.fmjR(this.__wbg_ptr, UU);
```

#### 1036. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12389` → after: `L12389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12389) · [Before (L12389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12389)

```diff
-       const MO = AD.n0c2(this.__wbg_ptr, OO, DO.__wbg_ptr);
+       const eU = cj.mdwt(this.__wbg_ptr, UU, jU.__wbg_ptr);
```

#### 1037. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12393` → after: `L12393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12393) · [Before (L12393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12393)

```diff
-       const DO = xD(OO, AD.UWl3),
+       const jU = aj(UU, cj.pCyI),
```

#### 1038. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12395` → after: `L12395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12395) · [Before (L12395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12395)

```diff
-         TO = AD.lN9E(this.__wbg_ptr, DO, MO);
+         nU = cj.cDVo(this.__wbg_ptr, jU, eU);
```

#### 1039. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12399` → after: `L12399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12399) · [Before (L12399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12399)

```diff
-       const IO = AD.CT94(this.__wbg_ptr, OO, DO, MO, TO, SO, HO);
+       const pU = cj.pXOG(this.__wbg_ptr, UU, jU, eU, nU, FU, OU);
```

#### 1040. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12403` → after: `L12403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12403) · [Before (L12403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12403)

```diff
-       const SO = ED(OO, AD.UWl3),
+       const FU = Jj(UU, cj.pCyI),
```

#### 1041. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12405` → after: `L12405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12405) · [Before (L12405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12405)

```diff
-         IO = xD(DO, AD.UWl3),
+         pU = aj(jU, cj.pCyI),
```

#### 1042. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12407` → after: `L12407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12407) · [Before (L12407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12407)

```diff
-         kO = xD(MO, AD.UWl3),
+         TU = aj(eU, cj.pCyI),
```

#### 1043. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12409` → after: `L12409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12409) · [Before (L12409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12409)

```diff
-         QO = xD(TO, AD.UWl3),
+         qU = aj(nU, cj.pCyI),
```

#### 1044. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12411` → after: `L12411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12411) · [Before (L12411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12411)

```diff
-         gO = AD.Zgnf(this.__wbg_ptr, SO, HO, IO, uO, kO, aO, QO, LO);
+         AU = cj.bRV5(this.__wbg_ptr, FU, OU, pU, KU, TU, wU, qU, uU);
```

#### 1045. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12416` → after: `L12416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12416) · [Before (L12416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12416)

```diff
-       const MO = AD.Ar7Q(this.__wbg_ptr, OO, DO.__wbg_ptr);
+       const eU = cj.wHyw(this.__wbg_ptr, UU, jU.__wbg_ptr);
```

#### 1046. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12420` → after: `L12420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12420) · [Before (L12420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12420)

```diff
-       const TO = AD.gBhL(this.__wbg_ptr, OO, DO, MO);
+       const nU = cj.iO0m(this.__wbg_ptr, UU, jU, eU);
```

#### 1047. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12425` → after: `L12425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12425) · [Before (L12425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12425)

```diff
-       return AD.Mjwa(this.__wbg_ptr, OO.__wbg_ptr, DO, MO, TO, SO, HO, IO, uO, kO, aO)
+       return cj.kUkc(this.__wbg_ptr, UU.__wbg_ptr, jU, eU, nU, FU, OU, pU, KU, TU, wU)
```

#### 1048. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12440` → after: `L12440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12440) · [Before (L12440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12440)

```diff
-       AD.wcqP(OO, 0)
+       cj.ii2M(UU, 0)
```

#### 1049. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12443` → after: `L12443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12443) · [Before (L12443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12443)

```diff
-       const DO = AD.bCKy(this.__wbg_ptr, OO);
+       const jU = cj.G36h(this.__wbg_ptr, UU);
```

#### 1050. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12448` → after: `L12448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12448) · [Before (L12448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12448)

```diff
-       return AD.pEpM(this.__wbg_ptr, OO, DO, MO)
+       return cj.kjwy(this.__wbg_ptr, UU, jU, eU)
```

#### 1051. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12451` → after: `L12451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12451) · [Before (L12451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12451)

```diff
-       return AD.X3ys(this.__wbg_ptr, OO, DO, MO) >>> 0
+       return cj.lIBA(this.__wbg_ptr, UU, jU, eU) >>> 0
```

#### 1052. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12454` → after: `L12454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12454) · [Before (L12454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12454)

```diff
-       return 0 !== AD.cIE1(this.__wbg_ptr, OO, DO, MO, TO)
+       return 0 !== cj.IlTS(this.__wbg_ptr, UU, jU, eU, nU)
```

#### 1053. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12457` → after: `L12457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12457) · [Before (L12457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12457)

```diff
-       AD.CcCC(this.__wbg_ptr)
+       cj.mVwF(this.__wbg_ptr)
```

#### 1054. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12460` → after: `L12460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12460) · [Before (L12460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12460)

```diff
-       const DO = AD.UNCc(this.__wbg_ptr, OO);
+       const jU = cj.auSr(this.__wbg_ptr, UU);
```

#### 1055. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12463` → after: `L12463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12463) · [Before (L12463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12463)

```diff
-       return AD.rsFh(DO[0], 1 * DO[1], 1), MO
+       return cj.eyZQ(jU[0], 1 * jU[1], 1), eU
```

#### 1056. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12466` → after: `L12466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12466) · [Before (L12466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12466)

```diff
-       return AD.SZQT(this.__wbg_ptr, OO, DO) >>> 0
+       return cj.xd8q(this.__wbg_ptr, UU, jU) >>> 0
```

#### 1057. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12469` → after: `L12469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12469) · [Before (L12469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12469)

```diff
-       AD.shxF(this.__wbg_ptr)
+       cj.F4aj(this.__wbg_ptr)
```

#### 1058. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12472` → after: `L12472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12472) · [Before (L12472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12472)

```diff
-       AD.Qb1s(this.__wbg_ptr, OO, DO, MO)
+       cj.ebNl(this.__wbg_ptr, UU, jU, eU)
```

#### 1059. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12475` → after: `L12475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12475) · [Before (L12475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12475)

```diff
-       const DO = AD.xLet(this.__wbg_ptr, OO);
+       const jU = cj.ST5r(this.__wbg_ptr, UU);
```

#### 1060. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12479` → after: `L12479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12479) · [Before (L12479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12479)

```diff
-       return AD.nO7d(this.__wbg_ptr) >>> 0
+       return cj.a6Kg(this.__wbg_ptr) >>> 0
```

#### 1061. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12482` → after: `L12482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12482) · [Before (L12482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12482)

```diff
-       return AD.xsKY(this.__wbg_ptr) >>> 0
+       return cj.c2cX(this.__wbg_ptr) >>> 0
```

#### 1062. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12485` → after: `L12485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12485) · [Before (L12485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12485)

```diff
-       AD.RMbb(this.__wbg_ptr, OO, DO, MO)
+       cj.QXjK(this.__wbg_ptr, UU, jU, eU)
```

#### 1063. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12488` → after: `L12488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12488) · [Before (L12488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12488)

```diff
-       AD.reix(this.__wbg_ptr, OO, DO, MO)
+       cj.Zxh4(this.__wbg_ptr, UU, jU, eU)
```

#### 1064. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12491` → after: `L12491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12491) · [Before (L12491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12491)

```diff
-       return AD.g2lI(this.__wbg_ptr) >>> 0
+       return cj.nGsH(this.__wbg_ptr) >>> 0
```

#### 1065. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12494` → after: `L12494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12494) · [Before (L12494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12494)

```diff
-       return AD.TtMi(this.__wbg_ptr) >>> 0
+       return cj.kN67(this.__wbg_ptr) >>> 0
```

#### 1066. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12497` → after: `L12497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12497) · [Before (L12497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12497)

```diff
-       const OO = AD.dOMg();
+       const UU = cj.JWPs();
```

#### 1067. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12501` → after: `L12501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12501) · [Before (L12501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12501)

```diff
-       const OO = AD.zJqj();
+       const UU = cj.Iewy();
```

#### 1068. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12505` → after: `L12505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12505) · [Before (L12505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12505)

```diff
-       return AD.izB4(this.__wbg_ptr) >>> 0
+       return cj.xI79(this.__wbg_ptr) >>> 0
```

#### 1069. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12508` → after: `L12508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12508) · [Before (L12508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12508)

```diff
-       return AD.hDBr(this.__wbg_ptr) >>> 0
+       return cj.cOkB(this.__wbg_ptr) >>> 0
```

#### 1070. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12511` → after: `L12511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12511) · [Before (L12511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12511)

```diff
-       const SO = AD.EUDO(this.__wbg_ptr, OO, DO, MO, TO);
+       const FU = cj.qaUa(this.__wbg_ptr, UU, jU, eU, nU);
```

#### 1071. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12515` → after: `L12515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12515) · [Before (L12515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12515)

```diff
-       return AD.dDnD(this.__wbg_ptr) >>> 0
+       return cj.D2jQ(this.__wbg_ptr) >>> 0
```

#### 1072. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12518` → after: `L12518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12518) · [Before (L12518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12518)

```diff
-       return AD.Uk7y(this.__wbg_ptr) >>> 0
+       return cj.bJF0(this.__wbg_ptr) >>> 0
```

#### 1073. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12521` → after: `L12521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12521) · [Before (L12521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12521)

```diff
-       AD.aUXD(this.__wbg_ptr, OO, DO, MO, TO)
+       cj.swPB(this.__wbg_ptr, UU, jU, eU, nU)
```

#### 1074. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12524` → after: `L12524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12524) · [Before (L12524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12524)

```diff
-       AD.Hepf(this.__wbg_ptr, OO)
+       cj.Oelz(this.__wbg_ptr, UU)
```

#### 1075. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12527` → after: `L12527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12527) · [Before (L12527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12527)

```diff
-       const DO = PD(OO, AD.UWl3),
+       const jU = Wj(UU, cj.pCyI),
```

#### 1076. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12529` → after: `L12529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12529) · [Before (L12529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12529)

```diff
-       AD.CNOu(this.__wbg_ptr, DO, MO)
+       cj.wlAM(this.__wbg_ptr, jU, eU)
```

#### 1077. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12532` → after: `L12532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12532) · [Before (L12532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12532)

```diff
-       const HO = PD(DO, AD.UWl3),
+       const OU = Wj(jU, cj.pCyI),
```

#### 1078. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12534` → after: `L12534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12534) · [Before (L12534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12534)

```diff
-         uO = ED(MO, AD.UWl3),
+         KU = Jj(eU, cj.pCyI),
```

#### 1079. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12536` → after: `L12536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12536) · [Before (L12536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12536)

```diff
-         aO = xD(TO, AD.UWl3),
+         wU = aj(nU, cj.pCyI),
```

#### 1080. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12538` → after: `L12538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12538) · [Before (L12538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12538)

```diff
-         LO = AD.jR67(this.__wbg_ptr, OO, HO, IO, uO, kO, aO, QO, SO);
+         uU = cj.loXP(this.__wbg_ptr, UU, OU, pU, KU, TU, wU, qU, FU);
```

#### 1081. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12542` → after: `L12542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12542) · [Before (L12542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12542)

```diff
-       const SO = PD(OO, AD.UWl3),
+       const FU = Wj(UU, cj.pCyI),
```

#### 1082. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12544` → after: `L12544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12544) · [Before (L12544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12544)

```diff
-         IO = ED(DO, AD.UWl3),
+         pU = Jj(jU, cj.pCyI),
```

#### 1083. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12546` → after: `L12546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12546) · [Before (L12546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12546)

```diff
-         kO = xD(MO, AD.UWl3),
+         TU = aj(eU, cj.pCyI),
```

#### 1084. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12548` → after: `L12548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12548) · [Before (L12548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12548)

```diff
-         QO = PD(TO, AD.UWl3),
+         qU = Wj(nU, cj.pCyI),
```

#### 1085. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12550` → after: `L12550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12550) · [Before (L12550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12550)

```diff
-         gO = AD.DnNi(this.__wbg_ptr, SO, HO, IO, uO, kO, aO, QO, LO);
+         AU = cj.PRRN(this.__wbg_ptr, FU, OU, pU, KU, TU, wU, qU, uU);
```

#### 1086. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12554` → after: `L12554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12554) · [Before (L12554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12554)

```diff
-       const DO = PD(OO, AD.UWl3),
+       const jU = Wj(UU, cj.pCyI),
```

#### 1087. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12556` → after: `L12556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12556) · [Before (L12556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12556)

```diff
-         TO = AD.nfUw(this.__wbg_ptr, DO, MO);
+         nU = cj.CfEg(this.__wbg_ptr, jU, eU);
```

#### 1088. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12560` → after: `L12560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12560) · [Before (L12560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12560)

```diff
-       return AD.ujty(this.__wbg_ptr) >>> 0
+       return cj.jFdC(this.__wbg_ptr) >>> 0
```

#### 1089. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12563` → after: `L12563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12563) · [Before (L12563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12563)

```diff
-       const DO = AD.hg2c(this.__wbg_ptr, OO);
+       const jU = cj.Pq0s(this.__wbg_ptr, UU);
```

#### 1090. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12568` → after: `L12568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12568) · [Before (L12568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12568)

```diff
-       return AD.W8Vx(this.__wbg_ptr) >>> 0
+       return cj.XQNE(this.__wbg_ptr) >>> 0
```

#### 1091. `bundles/bloxd.io/chunks/js/procGenWorker.js` (Changed code · before: `L12571` → after: `L12571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2R12571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-08d0d654cc58af71f43cd935cfe4c7c549cae829208f21d5ce724453c3a369a2) · [After (L12571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/procGenWorker.js#L12571) · [Before (L12571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/procGenWorker.js#L12571)

```diff
-       const OO = AD.PbUe(this.__wbg_ptr);
+       const UU = cj.JIiw(this.__wbg_ptr);
```
