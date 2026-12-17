# Changed — Bundle Modifications Report (Part 016 / 145)

- **Updated at**: `2026-12-18T04:27 JST`
- **Part**: `16 / 145` (**377** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 015](part-015.md) · [Part 017 →](part-017.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/127.js` (kq0h7.48001e13 → a7xjci.ad8fa6df · continued)

- **File**: `bundles/bloxd.io/chunks/js/127.js` (2852 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009)

#### 920. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7965` → after: `L7512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7512) · [Before (L7965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L7965)

```diff
-               HO = SO, IO || (TO.setBooleanType("inLoadedChunk", SO), DO !== OO.wW && (MO.isLifeformMeshEnabled = SO))
+               OU = FU, pU || (nU.setBooleanType("inLoadedChunk", FU), jU !== UU.rG && (eU.isLifeformMeshEnabled = FU))
```

#### 921. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7968-L7969` → after: `L7515-L7516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7515-L7516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7515-L7516) · [Before (L7968-L7969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L7968-L7969)

```diff
-           const uO = UD.c.subscribe("showPlayersInUnloadedChunks", (SO => {
-               IO = SO, IO ? (TO.setBooleanType("inLoadedChunk", !0), MO.isLifeformMeshEnabled = !0) : (TO.setBooleanType("inLoadedChunk", HO), DO !== OO.wW && (MO.isLifeformMeshEnabled = HO))
+           const KU = Lj.e.subscribe("showPlayersInUnloadedChunks", (FU => {
+               pU = FU, pU ? (nU.setBooleanType("inLoadedChunk", !0), eU.isLifeformMeshEnabled = !0) : (nU.setBooleanType("inLoadedChunk", OU), jU !== UU.rG && (eU.isLifeformMeshEnabled = OU))
```

#### 922. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7971-L7972` → after: `L7518-L7519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7518-L7519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7518-L7519) · [Before (L7971-L7972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L7971-L7972)

```diff
-             kO = iO.k.subscribe(`lifeformDisposed|${DO}`, (() => {
-               uO(), iO.k.unsubscribe(kO)
+             TU = BU.m.subscribe(`lifeformDisposed|${jU}`, (() => {
+               KU(), BU.m.unsubscribe(TU)
```

#### 923. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7974-L7976` → after: `L7521-L7523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7521-L7523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7521-L7523) · [Before (L7974-L7976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L7974-L7976)

```diff
-         }(DO, MO), UO.rG(MO, "updateWalkingState", {
-           kF: RO,
-           dF: jO,
+         }(jU, eU), LU.T_(eU, "updateWalkingState", {
+           rM: NU,
+           Cx: XU,
```

#### 924. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7978-L7987` → after: `L7525-L7534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7525-L7534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7525-L7534) · [Before (L7978-L7987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L7978-L7987)

```diff
-         }), UO.rG(MO, UO.names[sO.type], {
-           kF: RO,
-           dF: jO,
-           heldItemPositionParams: null !== (uO = sO.heldItemPositionParams) && void 0 !== uO ? uO : {},
-           maxWalkingAngleOverride: null !== (QO = sO.walkingLegSwingAngle) && void 0 !== QO ? QO : null
-         }), UO.rG(MO, "animator", {
-           kF: RO,
-           dF: jO,
-           modelLifeformType: null !== (LO = sO.lifeformTypeForModelOverride) && void 0 !== LO ? LO : OO
-         }), aM.d.hasAnimation(OO) && UO.rG(MO, "rigAnimation", {
+         }), LU.T_(eU, LU.names[SU.type], {
+           rM: NU,
+           Cx: XU,
+           heldItemPositionParams: null !== (KU = SU.heldItemPositionParams) && void 0 !== KU ? KU : {},
+           maxWalkingAngleOverride: null !== (qU = SU.walkingLegSwingAngle) && void 0 !== qU ? qU : null
+         }), LU.T_(eU, "animator", {
+           rM: NU,
+           Cx: XU,
+           modelLifeformType: null !== (uU = SU.lifeformTypeForModelOverride) && void 0 !== uU ? uU : UU
+         }), we.b.hasAnimation(UU) && LU.T_(eU, "rigAnimation", {
```

#### 925. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7989` → after: `L7536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7536) · [Before (L7989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L7989)

```diff
-           kF: RO
+           rM: NU
```

#### 926. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7993-L7994` → after: `L7540-L7541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7540-L7541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7540-L7541) · [Before (L7993-L7994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L7993-L7994)

```diff
-             pU: TO
-           } = DO, SO = (0, HM.e)(OO), HO = TO.LuO(MO), uO = TO.getState(MO, TO.names.lL);
+             OE: nU
+           } = jU, FU = (0, Oe.e)(UU), OU = nU.lKU(eU), KU = nU.getState(eU, nU.names.gu);
```

#### 927. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7997` → after: `L7544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7544) · [Before (L7997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L7997)

```diff
-               HO.meshEnabledCombinator.setBooleanType(OO, DO), TO.getState(MO, TO.names.lL).enabledCombinator.setBooleanType(OO, DO)
+               OU.meshEnabledCombinator.setBooleanType(UU, jU), nU.getState(eU, nU.names.gu).enabledCombinator.setBooleanType(UU, jU)
```

#### 928. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8000` → after: `L7547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7547) · [Before (L8000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8000)

```diff
-               const HO = TO.getState((0, IO.e)(MO), SO.meshMetadata.type);
+               const OU = nU.getState((0, pU.b)(eU), FU.meshMetadata.type);
```

#### 929. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8002` → after: `L7549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7549) · [Before (L8002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8002)

```diff
-                 DO.YL.jF.setVisibility(HO.kF, OO)
+                 jU.hu.YM.setVisibility(OU.rM, UU)
```

#### 930. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8004` → after: `L7551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7551) · [Before (L8004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8004)

```diff
-               const uO = (0, zO.e)().getFollowingEntities(MO);
+               const KU = (0, lU.d)().getFollowingEntities(eU);
```

#### 931. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8006` → after: `L7553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7553) · [Before (L8006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8006)

```diff
-                 const SO = TO.wG(MO);
+                 const FU = nU.U_(eU);
```

#### 932. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8009` → after: `L7556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7556) · [Before (L8009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8009)

```diff
-                     kF: MO
+                     rM: eU
```

#### 933. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8012` → after: `L7559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7559) · [Before (L8012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8012)

```diff
-                     DO.YL.jF.eZ(MO, OO)
+                     jU.hu.YM.iL(eU, UU)
```

#### 934. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8016` → after: `L7563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7563) · [Before (L8016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8016)

```diff
-               TO.getState(MO, TO.names.lL).enabledCombinator.setBooleanType("visible", OO)
+               nU.getState(eU, nU.names.gu).enabledCombinator.setBooleanType("visible", UU)
```

#### 935. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8020` → after: `L7567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7567) · [Before (L8020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8020)

```diff
-                 uO = DO.pU.getState((0, IO.e)(MO), SO.meshMetadata.type);
+                 KU = jU.OE.getState((0, pU.b)(eU), FU.meshMetadata.type);
```

#### 936. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8022` → after: `L7569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7569) · [Before (L8022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8022)

```diff
-               const aO = (0, zO.f)().YL.jF,
+               const wU = (0, lU.h)().hu.YM,
```

#### 937. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8024` → after: `L7571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7571) · [Before (L8024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8024)

```diff
-                   kF: QO
+                   rM: qU
```

#### 938. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8027` → after: `L7574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7574) · [Before (L8027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8027)

```diff
-               const LO = DO.pU.getState((0, IO.e)(MO), "animator"),
+               const uU = jU.OE.getState((0, pU.b)(eU), "animator"),
```

#### 939. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8034` → after: `L7581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7581) · [Before (L8034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8034)

```diff
-                   MO = null !== (PO = HO[OO]) && void 0 !== PO ? PO : [1, 1, 1];
+                   eU = null !== (WU = OU[UU]) && void 0 !== WU ? WU : [1, 1, 1];
```

#### 940. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8038` → after: `L7585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7585) · [Before (L8038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8038)

```diff
-             gO = DO.Mg[DO.wW][MO];
+             AU = jU.wA[jU.rG][eU];
```

#### 941. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8040` → after: `L7587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7587) · [Before (L8040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8040)

```diff
-           const EO = iO.k.subscribe(`otherEntitySettingsClientifiedEId|${MO}|_isAlive`, (OO => {
+           const JU = BU.m.subscribe(`otherEntitySettingsClientifiedEId|${eU}|_isAlive`, (UU => {
```

#### 942. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8043` → after: `L7590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7590) · [Before (L8043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8043)

```diff
-             PO = iO.k.subscribe(`otherEntitySettingsClientifiedEId|${MO}|canSee`, (OO => {
+             WU = BU.m.subscribe(`otherEntitySettingsClientifiedEId|${eU}|canSee`, (UU => {
```

#### 943. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8046` → after: `L7593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7593) · [Before (L8046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8046)

```diff
-             xO = iO.k.subscribe(`otherEntitySettingsClientifiedEId|${MO}|_invisibleEffect`, (OO => {
+             aU = BU.m.subscribe(`otherEntitySettingsClientifiedEId|${eU}|_invisibleEffect`, (UU => {
```

#### 944. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8049` → after: `L7596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7596) · [Before (L8049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8049)

```diff
-             pO = iO.k.subscribe(`otherEntitySettingsClientifiedEId|${MO}|meshScaling`, (OO => {
+             fU = BU.m.subscribe(`otherEntitySettingsClientifiedEId|${eU}|meshScaling`, (UU => {
```

#### 945. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8053` → after: `L7600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7600) · [Before (L8053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8053)

```diff
-           if (MO === DO.wW) {
+           if (eU === jU.rG) {
```

#### 946. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8057-L8058` → after: `L7604-L7605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7604-L7605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7604-L7605) · [Before (L8057-L8058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8057-L8058)

```diff
-             wO = iO.k.subscribe(`otherEntitySettingsClientifiedEId|${DO.wW}|_isAlive`, (MO => {
-               const TO = DO.pU.DSO(DO.wW);
+             tU = BU.m.subscribe(`otherEntitySettingsClientifiedEId|${jU.rG}|_isAlive`, (eU => {
+               const nU = jU.OE.TFU(jU.rG);
```

#### 947. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8062` → after: `L7609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7609) · [Before (L8062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8062)

```diff
-               } else OO.gravityMultiplier = TO.gravityMultiplier, TO.gravityMultiplier = 0, TO.Tx[0] = 0, TO.Tx[1] = 0, TO.Tx[2] = 0, TO.qSO[0] = 0, TO.qSO[1] = 0, TO.qSO[2] = 0, TO.hSO[0] = 0, TO.hSO[1] = 0, TO.hSO[2] = 0
+               } else UU.gravityMultiplier = nU.gravityMultiplier, nU.gravityMultiplier = 0, nU.xW[0] = 0, nU.xW[1] = 0, nU.xW[2] = 0, nU.gFU[0] = 0, nU.gFU[1] = 0, nU.gFU[2] = 0, nU.QFU[0] = 0, nU.QFU[1] = 0, nU.QFU[2] = 0
```

#### 948. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8065-L8066` → after: `L7612-L7613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7612-L7613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7612-L7613) · [Before (L8065-L8066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8065-L8066)

```diff
-           const CO = iO.k.subscribe(`lifeformDisposed|${MO}`, (() => {
-             iO.k.unsubscribe(EO), iO.k.unsubscribe(PO), iO.k.unsubscribe(xO), iO.k.unsubscribe(pO), iO.k.unsubscribe(wO), iO.k.unsubscribe(CO)
+           const HU = BU.m.subscribe(`lifeformDisposed|${eU}`, (() => {
+             BU.m.unsubscribe(JU), BU.m.unsubscribe(WU), BU.m.unsubscribe(aU), BU.m.unsubscribe(fU), BU.m.unsubscribe(tU), BU.m.unsubscribe(HU)
```

#### 949. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8068-L8069` → after: `L7615-L7616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7615-L7616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7615-L7616) · [Before (L8068-L8069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8068-L8069)

```diff
-         }(OO, DO, MO), UO.rG(MO, UO.names.mesh, {
-           oSO: "humanoidMesh" === sO.type ? OO => {
+         }(UU, jU, eU), LU.T_(eU, LU.names.mesh, {
+           xFU: "humanoidMesh" === SU.type ? UU => {
```

#### 950. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8071` → after: `L7618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7618) · [Before (L8071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8071)

```diff
-             const HO = UO.kuO(MO),
+             const OU = LU.qKU(eU),
```

#### 951. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8075` → after: `L7622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7622) · [Before (L8075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8075)

```diff
-               uO = null !== (TO = HO.ridingVehicleEId) && void 0 !== TO ? TO : null;
+               KU = null !== (nU = OU.ridingVehicleEId) && void 0 !== nU ? nU : null;
```

#### 952. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8078-L8079` → after: `L7625-L7626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7625-L7626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7625-L7626) · [Before (L8078-L8079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8078-L8079)

```diff
-               const TO = DO.bloxd.getEntityHeading(null !== uO && void 0 !== uO ? uO : MO, !0);
-               KD().Iz(OO, IO, KD().ZERO, TO)
+               const nU = jU.bloxd.getEntityHeading(null !== KU && void 0 !== KU ? KU : eU, !0);
+               Rj().GA(UU, pU, Rj().ZERO, nU)
```

#### 953. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8083` → after: `L7630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7630) · [Before (L8083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8083)

```diff
-               const HO = OO.pU.getState(DO, "animator");
+               const OU = UU.OE.getState(jU, "animator");
```

#### 954. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8087` → after: `L7634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7634) · [Before (L8087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8087)

```diff
-                 kF: uO
+                 rM: KU
```

#### 955. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8090` → after: `L7637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7637) · [Before (L8090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8090)

```diff
-               const kO = null !== (TO = HO.getDrawnNode(iD)) && void 0 !== TO ? TO : HO.getDrawnNode(YD);
+               const TU = null !== (nU = OU.getDrawnNode(Bj)) && void 0 !== nU ? nU : OU.getDrawnNode(Zj);
```

#### 956. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8093` → after: `L7640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7640) · [Before (L8093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8093)

```diff
-               null !== aO && (SO.k.TransformNormalFromFloatsToRef(kO.currentPosX, kO.currentPosY, kO.currentPosZ, IO.getNodeWorldMatrix(uO, aO), WD), MO[0] += WD.x, MO[1] += WD.y, MO[2] += WD.z)
+               null !== wU && (FU.h.TransformNormalFromFloatsToRef(TU.currentPosX, TU.currentPosY, TU.currentPosZ, pU.getNodeWorldMatrix(KU, wU), rj), eU[0] += rj.x, eU[1] += rj.y, eU[2] += rj.z)
```

#### 957. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8096-L8097` → after: `L7643-L7644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7643-L7644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7643-L7644) · [Before (L8096-L8097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8096-L8097)

```diff
-           kF: RO,
-           dF: jO,
+           rM: NU,
+           Cx: XU,
```

#### 958. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8099-L8103` → after: `L7646-L7650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7646-L7650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7646-L7650) · [Before (L8099-L8103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8099-L8103)

```diff
-           dW: !1,
-           JG: !1
-         }), UO.rG(MO, UO.names.cape);
-       const WO = (0, wO.c)(DO).getFloating((0, IO.e)(MO));
-       UO.rG(MO, "floating", WO ? {
+           xG: !1,
+           q_: !1
+         }), LU.T_(eU, LU.names.cape);
+       const rU = (0, tU.b)(jU).getFloating((0, pU.b)(eU));
+       LU.T_(eU, "floating", rU ? {
```

#### 959. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8105` → after: `L7652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7652) · [Before (L8105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8105)

```diff
-         rO: WO.rO
+         VU: rU.VU
```

#### 960. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8107-L8109` → after: `L7654-L7656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7654-L7656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7654-L7656) · [Before (L8107-L8109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8107-L8109)

```diff
-       const fO = UO.LuO(MO).meshEnabledCombinator.getTotalBooleanVal();
-       if (AO.eZ(RO, fO), AO.setEntityId(RO, MO), AO.setPickable(RO, (0, kM.g)(MO)), KM(OO)) {
-         UO.rG(MO, UO.names.meshAttachments);
+       const YU = LU.lKU(eU).meshEnabledCombinator.getTotalBooleanVal();
+       if (cU.iL(NU, YU), cU.setEntityId(NU, eU), cU.setPickable(NU, (0, Te.c)(eU)), Re(UU)) {
+         LU.T_(eU, LU.names.meshAttachments);
```

#### 961. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8112` → after: `L7659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7659) · [Before (L8112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8112)

```diff
-           for (const DO of ID.e) {
+           for (const jU of pj.c) {
```

#### 962. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8118-L8119` → after: `L7665-L7666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7665-L7666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7665-L7666) · [Before (L8118-L8119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8118-L8119)

```diff
-           for (const MO of (0, wO.c)(OO).getAttachments(DO)) ZO(OO, MO)
-         }(DO, (0, IO.e)(MO)), "Player" === OO) {
+           for (const eU of (0, tU.b)(UU).getAttachments(jU)) DU(UU, eU)
+         }(jU, (0, pU.b)(eU)), "Player" === UU) {
```

#### 963. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8122` → after: `L7669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7669) · [Before (L8122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8122)

```diff
-           const DO = (0, IO.e)(MO),
+           const jU = (0, pU.b)(eU),
```

#### 964. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8124` → after: `L7671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7671) · [Before (L8124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8124)

```diff
-           for (const OO of uD.s) aO[MO][OO] && TO.updatePlayerCosmetic(DO, RO, OO, aO[MO][OO])
+           for (const UU of Kj.o) wU[eU][UU] && nU.updatePlayerCosmetic(jU, NU, UU, wU[eU][UU])
```

#### 965. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8126-L8127` → after: `L7673-L7674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7673-L7674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7673-L7674) · [Before (L8126-L8127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8126-L8127)

```diff
-         MO === DO.wW || null !== (NO = (0, zO.e)().client) && void 0 !== NO && NO.isReplayMode() || (UO.rG(MO, "proximityHide"), iO.k.kL(`otherPlayerTeleported|${MO}`, {
-           pos: DO.pU.gC(MO)
+         eU === jU.rG || null !== (IU = (0, lU.d)().client) && void 0 !== IU && IU.isReplayMode() || (LU.T_(eU, "proximityHide"), BU.m.Au(`otherPlayerTeleported|${eU}`, {
+           pos: jU.OE.jR(eU)
```

#### 966. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8130-L8131` → after: `L7677-L7678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7677-L7678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7677-L7678) · [Before (L8130-L8131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8130-L8131)

```diff
-       UO.getState(MO, UO.names.lL).size = LD, UO.rG(MO, "proximityFade", {
-         serverOpacity: null !== (gO = null === (EO = DO.Mg[DO.wW][MO]) || void 0 === EO ? void 0 : EO.opacity) && void 0 !== gO ? gO : 1
+       LU.getState(eU, LU.names.gu).size = uj, LU.T_(eU, "proximityFade", {
+         serverOpacity: null !== (AU = null === (JU = jU.wA[jU.rG][eU]) || void 0 === JU ? void 0 : JU.opacity) && void 0 !== AU ? AU : 1
```

#### 967. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8134-L8135` → after: `L7681-L7682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7681-L7682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7681-L7682) · [Before (L8134-L8135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8134-L8135)

```diff
-       MO === DO.wW && (lO = DO.pW, iO.k.subscribe("initInfoReceived", (() => {
-         lO = DO.pW
+       eU === jU.rG && (GU = jU.WG, BU.m.subscribe("initInfoReceived", (() => {
+         GU = jU.WG
```

#### 968. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8137-L8139` → after: `L7684-L7686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7684-L7686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7684-L7686) · [Before (L8137-L8139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8137-L8139)

```diff
-       const dO = (0, zO.e)().yN(MO);
-       pM[(0, IO.e)(MO)] = dO, FO(DO, MO, OO, dO);
-       const qO = iO.k.subscribe("otherEntitySettings|opacity", (OO => {
+       const hU = (0, lU.d)().YV(eU);
+       fe[(0, pU.b)(eU)] = hU, kU(jU, eU, UU, hU);
+       const VU = BU.m.subscribe("otherEntitySettings|opacity", (UU => {
```

#### 969. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8145` → after: `L7692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7692) · [Before (L8145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8145)

```diff
-           const HO = DO.pU.QuO(MO);
+           const OU = jU.OE.AKU(eU);
```

#### 970. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8148` → after: `L7695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7695) · [Before (L8148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8148)

```diff
-         hO = iO.k.subscribe(`otherEntitySettingsClientifiedEId|${MO}|_invincible`, (OO => {
+         yU = BU.m.subscribe(`otherEntitySettingsClientifiedEId|${eU}|_invincible`, (UU => {
```

#### 971. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8153` → after: `L7700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7700) · [Before (L8153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8153)

```diff
-         !OO && UO.zSO(MO, "flashingMeshOverlay") && UO.aSO(MO, "flashingMeshOverlay"), OO && !UO.zSO(MO, "flashingMeshOverlay") && UO.rG(MO, "flashingMeshOverlay")
+         !UU && LU.aFU(eU, "flashingMeshOverlay") && LU.lFU(eU, "flashingMeshOverlay"), UU && !LU.aFU(eU, "flashingMeshOverlay") && LU.T_(eU, "flashingMeshOverlay")
```

#### 972. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8155-L8156` → after: `L7702-L7703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7702-L7703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7702-L7703) · [Before (L8155-L8156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8155-L8156)

```diff
-       rO(null === (PO = DO.Mg[DO.wW][MO]) || void 0 === PO ? void 0 : PO._invincible);
-       const cO = iO.k.subscribe(`otherEntitySettingsClientifiedEId|${MO}|zIndex`, (OO => {
+       iU(null === (WU = jU.wA[jU.rG][eU]) || void 0 === WU ? void 0 : WU._invincible);
+       const gU = BU.m.subscribe(`otherEntitySettingsClientifiedEId|${eU}|zIndex`, (UU => {
```

#### 973. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8159-L8160` → after: `L7706-L7707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7706-L7707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7706-L7707) · [Before (L8159-L8160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8159-L8160)

```diff
-       AO.setRenderingGroupId(RO, null !== (xO = null === (pO = DO.Mg[DO.wW][MO]) || void 0 === pO ? void 0 : pO.zIndex) && void 0 !== xO ? xO : 0);
-       const JO = iO.k.subscribe(`otherEntitySettingsClientifiedEId|${MO}|overlayColour`, (OO => {
+       cU.setRenderingGroupId(NU, null !== (aU = null === (fU = jU.wA[jU.rG][eU]) || void 0 === fU ? void 0 : fU.zIndex) && void 0 !== aU ? aU : 0);
+       const QU = BU.m.subscribe(`otherEntitySettingsClientifiedEId|${eU}|overlayColour`, (UU => {
```

#### 974. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8167` → after: `L7714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7714) · [Before (L8167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8167)

```diff
-           const DO = (0, XD.X)(OO);
+           const jU = (0, zj.S)(UU);
```

#### 975. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8170` → after: `L7717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7717) · [Before (L8170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8170)

```diff
-         DO.pU.SuO(MO).overlayColourOverride = SO
+         jU.OE.TKU(eU).overlayColourOverride = FU
```

#### 976. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8172-L8174` → after: `L7719-L7721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7719-L7721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7719-L7721) · [Before (L8172-L8174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8172-L8174)

```diff
-       BO(null !== (CO = null === (KO = DO.Mg[DO.wW][MO]) || void 0 === KO ? void 0 : KO.overlayColour) && void 0 !== CO ? CO : null);
-       const mO = iO.k.subscribe(`entityScale|${MO}`, (TO => {
-         pM[(0, IO.e)(MO)] = TO, FO(DO, MO, OO, TO)
+       CU(null !== (HU = null === (RU = jU.wA[jU.rG][eU]) || void 0 === RU ? void 0 : RU.overlayColour) && void 0 !== HU ? HU : null);
+       const mU = BU.m.subscribe(`entityScale|${eU}`, (nU => {
+         fe[(0, pU.b)(eU)] = nU, kU(jU, eU, UU, nU)
```

#### 977. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8180` → after: `L7727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7727) · [Before (L8180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8180)

```diff
-           uO = OO.pU.getState((0, IO.e)(DO), HO.meshMetadata.type);
+           KU = UU.OE.getState((0, pU.b)(jU), OU.meshMetadata.type);
```

#### 978. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8183` → after: `L7730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7730) · [Before (L8183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8183)

```diff
-           kF: kO
+           rM: TU
```

#### 979. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8188` → after: `L7735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7735) · [Before (L8188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8188)

```diff
-         } = xD(TO, MO), QO = OO.YL.jF, LO = (0, IO.e)(DO);
+         } = aj(nU, eU), qU = UU.hu.YM, uU = (0, pU.b)(jU);
```

#### 980. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8191` → after: `L7738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7738) · [Before (L8191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8191)

```diff
-           const OO = QO.fW(kO, 0).scale;
+           const UU = qU.sG(TU, 0).scale;
```

#### 981. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8194-L8196` → after: `L7741-L7743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7741-L7743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7741-L7743) · [Before (L8194-L8196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8194-L8196)

```diff
-         const zO = TO * (null !== (SO = HO.modelScale) && void 0 !== SO ? SO : 1);
-         OO.pU.getState(LO, "animator").setNodeOwnScale(0, gO[0] * zO, gO[1] * zO, gO[2] * zO);
-         const EO = OO.pU.getState(LO, OO.pU.names.lL);
+         const lU = nU * (null !== (FU = OU.modelScale) && void 0 !== FU ? FU : 1);
+         UU.OE.getState(uU, "animator").setNodeOwnScale(0, AU[0] * lU, AU[1] * lU, AU[2] * lU);
+         const JU = UU.OE.getState(uU, UU.OE.names.gu);
```

#### 982. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8199-L8200` → after: `L7746-L7747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7746-L7747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7746-L7747) · [Before (L8199-L8200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8199-L8200)

```diff
-       const tO = iO.k.subscribe(`lifeformDisposed|${MO}`, (() => {
-         iO.k.unsubscribe(qO), iO.k.unsubscribe(hO), iO.k.unsubscribe(cO), iO.k.unsubscribe(JO), iO.k.unsubscribe(mO), iO.k.unsubscribe(tO), MO !== DO.wW && delete XM[MO]
+       const sU = BU.m.subscribe(`lifeformDisposed|${eU}`, (() => {
+         BU.m.unsubscribe(VU), BU.m.unsubscribe(yU), BU.m.unsubscribe(gU), BU.m.unsubscribe(QU), BU.m.unsubscribe(mU), BU.m.unsubscribe(sU), eU !== jU.rG && delete ze[eU]
```

#### 983. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8202` → after: `L7749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7749) · [Before (L8202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8202)

```diff
-       iO.k.kL(`lifeformSetupFinished|${MO}`)
+       BU.m.Au(`lifeformSetupFinished|${eU}`)
```

#### 984. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8211` → after: `L7758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7758) · [Before (L8211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8211)

```diff
-       return null !== (DO = null === (MO = XM[(0, IO.e)(OO)]) || void 0 === MO || null === (TO = MO.Helmet) || void 0 === TO ? void 0 : TO.itemName) && void 0 !== DO ? DO : null
+       return null !== (jU = null === (eU = ze[(0, pU.b)(UU)]) || void 0 === eU || null === (nU = eU.Helmet) || void 0 === nU ? void 0 : nU.itemName) && void 0 !== jU ? jU : null
```

#### 985. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8217-L8218` → after: `L7764-L7765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7764-L7765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7764-L7765) · [Before (L8217-L8218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8217-L8218)

```diff
-       const HO = (0, zO.f)(),
-         uO = (0, IO.e)(OO);
+       const OU = (0, lU.h)(),
+         KU = (0, pU.b)(UU);
```

#### 986. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8226-L8228` → after: `L7773-L7775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7773-L7775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7773-L7775) · [Before (L8226-L8228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8226-L8228)

```diff
-       const kO = HO.pU.wuO(uO);
-       if (null === (null !== (SO = null === kO || void 0 === kO ? void 0 : kO.kF) && void 0 !== SO ? SO : null) || !LM) return;
-       const aO = (0, zO.e)().getLifeformType(uO),
+       const TU = OU.OE.DKU(KU);
+       if (null === (null !== (FU = null === TU || void 0 === TU ? void 0 : TU.rM) && void 0 !== FU ? FU : null) || !ue) return;
+       const wU = (0, lU.d)().getLifeformType(KU),
```

#### 987. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8230-L8232` → after: `L7777-L7779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7777-L7779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7777-L7779) · [Before (L8230-L8232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8230-L8232)

```diff
-       if (!(QO instanceof ND.b)) return;
-       const LO = MO ? pD.l[MO] : void 0;
-       if (LO) QO.updatePlayerArmour(uO, DO, null, null, null), (0, EO.g)(uO, DO, LO) && (0, PO.f)(HO, uO);
+       if (!(qU instanceof Ij.e)) return;
+       const uU = eU ? fj.j[eU] : void 0;
+       if (uU) qU.updatePlayerArmour(KU, jU, null, null, null), (0, JU.e)(KU, jU, uU) && (0, WU.i)(OU, KU);
```

#### 988. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8234-L8236` → after: `L7781-L7783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7781-L7783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7781-L7783) · [Before (L8234-L8236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8234-L8236)

```diff
-         (0, EO.g)(uO, DO, null);
-         const OO = MO ? (0, pD.h)(MO) : null,
-           SO = MO ? (0, wD.f)(MO) : null;
+         (0, JU.e)(KU, jU, null);
+         const UU = eU ? (0, fj.i)(eU) : null,
+           FU = eU ? (0, tj.e)(eU) : null;
```

#### 989. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8238` → after: `L7785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7785) · [Before (L8238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8238)

```diff
-       }(0, EO.h)(uO)
+       }(0, JU.i)(KU)
```

#### 990. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8245-L8247` → after: `L7792-L7794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7792-L7794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7792-L7794) · [Before (L8245-L8247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8245-L8247)

```diff
-         wW: OO
-       } = (0, zO.f)();
-       for (const DO of ID.e) ZM(OO, DO, null, null);
+         rG: UU
+       } = (0, lU.h)();
+       for (const jU of pj.c) De(UU, jU, null, null);
```

#### 991. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8251` → after: `L7798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7798) · [Before (L8251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8251)

```diff
-   45201: (OO, DO, MO) => {
+   45549: (UU, jU, eU) => {
```

#### 992. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8255-L8259` → after: `L7802-L7806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7802-L7806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7802-L7806) · [Before (L8255-L8259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8255-L8259)

```diff
-     var TO = MO(43621),
-       SO = MO(3320),
-       HO = MO(45046),
-       IO = MO(43627),
-       uO = MO(45209);
+     var nU = eU(43960),
+       FU = eU(3454),
+       OU = eU(45356),
+       pU = eU(43966),
+       KU = eU(45552);
```

#### 993. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8273` → after: `L7820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7820) · [Before (L8273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8273)

```diff
-           if (void 0 !== MO[kO.name]) kO.tTO("aAtlasIdx1", 1), kO.tTO("aArmourTint", 4), kO.tTO("aEnchantmentColour", 3), kO.tTO("aEnchantmentSpeed", 1), kO.JTO.aAtlasIdx1 = 0, kO.JTO.aArmourTint = new TO.e(1, 1, 1, 0), kO.JTO.aEnchantmentColour = new TO.d(0, 0, 0), kO.JTO.aEncha … [truncated]
+           if (void 0 !== eU[TU.name]) TU.eFU("aAtlasIdx1", 1), TU.eFU("aArmourTint", 4), TU.eFU("aEnchantmentColour", 3), TU.eFU("aEnchantmentSpeed", 1), TU.PnU.aAtlasIdx1 = 0, TU.PnU.aArmourTint = new nU.e(1, 1, 1, 0), TU.PnU.aEnchantmentColour = new nU.c(0, 0, 0), TU.PnU.aEncha … [truncated]
```

#### 994. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8275-L8277` → after: `L7822-L7824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7822-L7824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7822-L7824) · [Before (L8275-L8277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8275-L8277)

```diff
-             const OO = (0, uO.m)(SO.length);
-             for (let DO = 1; DO <= OO; DO++) kO.tTO((0, uO.h)(DO), 4);
-             for (let DO = 1; DO <= OO; DO++) kO.JTO[(0, uO.h)(DO)] = IO.l.FromArray(SO, 4 * (DO - 1))
+             const UU = (0, KU.i)(FU.length);
+             for (let jU = 1; jU <= UU; jU++) TU.eFU((0, KU.f)(jU), 4);
+             for (let jU = 1; jU <= UU; jU++) TU.PnU[(0, KU.f)(jU)] = pU.k.FromArray(FU, 4 * (jU - 1))
```

#### 995. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8279` → after: `L7826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7826) · [Before (L8279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8279)

```diff
-           kO.tTO("aOpacity", 1), kO.JTO.aOpacity = 1, kO.tTO("aLightLevels", 4), kO.JTO.aLightLevels = (0, HO.o)()
+           TU.eFU("aOpacity", 1), TU.PnU.aOpacity = 1, TU.eFU("aLightLevels", 4), TU.PnU.aLightLevels = (0, OU.l)()
```

#### 996. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8283` → after: `L7830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7830) · [Before (L8283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8283)

```diff
-         const MO = (0, SO.f)().YL.jF;
+         const eU = (0, FU.h)().hu.YM;
```

#### 997. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8288` → after: `L7835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7835) · [Before (L8288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8288)

```diff
-         (0, SO.f)().YL.jF.setGroupEnabled(OO, DO, MO)
+         (0, FU.h)().hu.YM.setGroupEnabled(UU, jU, eU)
```

#### 998. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8291-L8292` → after: `L7838-L7839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7838-L7839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7838-L7839) · [Before (L8291-L8292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8291-L8292)

```diff
-         const MO = (0, SO.f)().YL.jF;
-         MO.set(OO, "aOpacity", DO), MO.vG(OO, "aOpacity", DO)
+         const eU = (0, FU.h)().hu.YM;
+         eU.set(UU, "aOpacity", jU), eU.J_(UU, "aOpacity", jU)
```

#### 999. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8295-L8296` → after: `L7842-L7843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7842-L7843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7842-L7843) · [Before (L8295-L8296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8295-L8296)

```diff
-         const MO = (0, SO.f)().YL.jF;
-         MO.set(OO, "aLightLevels", DO), MO.vG(OO, "aLightLevels", DO)
+         const eU = (0, FU.h)().hu.YM;
+         eU.set(UU, "aLightLevels", jU), eU.J_(UU, "aLightLevels", jU)
```

#### 1000. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8299` → after: `L7846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7846) · [Before (L8299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8299)

```diff
-         const MO = (0, SO.f)().YL.jF;
+         const eU = (0, FU.h)().hu.YM;
```

#### 1001. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8305-L8306` → after: `L7852-L7853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7852-L7853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7852-L7853) · [Before (L8305-L8306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8305-L8306)

```diff
-           } = (0, uO.l)(Number(TO));
-           this.playerAtlasVec4s[OO][SO - 1][HO] = DO[TO], MO.setGroup(OO, "notArmour", `aAtlasIdx${SO}`, this.playerAtlasVec4s[OO][SO - 1])
+           } = (0, KU.h)(Number(nU));
+           this.playerAtlasVec4s[UU][FU - 1][OU] = jU[nU], eU.setGroup(UU, "notArmour", `aAtlasIdx${FU}`, this.playerAtlasVec4s[UU][FU - 1])
```

#### 1002. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8311` → after: `L7858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7858) · [Before (L8311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8311)

```diff
-   45190: (OO, DO, MO) => {
+   45536: (UU, jU, eU) => {
```

#### 1003. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8313` → after: `L7860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7860) · [Before (L8313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8313)

```diff
-       b: () => pO
+       e: () => fU
```

#### 1004. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8315` → after: `L7862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7862) · [Before (L8315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8315)

```diff
-     var TO = MO(398),
+     var nU = eU(486),
```

#### 1005. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8317-L8328` → after: `L7864-L7875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7864-L7875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7864-L7875) · [Before (L8317-L8328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8317-L8328)

```diff
-       HO = MO(6098),
-       IO = MO(45196),
-       uO = MO(3269),
-       kO = MO(45201),
-       aO = MO(3320),
-       QO = MO(390),
-       LO = MO(45226),
-       gO = MO(4513),
-       zO = MO(44785),
-       EO = MO(45153),
-       PO = MO(45216),
-       xO = MO(45220);
+       OU = eU(6291),
+       pU = eU(45540),
+       KU = eU(3368),
+       TU = eU(45549),
+       wU = eU(3454),
+       qU = eU(474),
+       uU = eU(45569),
+       AU = eU(4660),
+       lU = eU(45131),
+       JU = eU(45493),
+       WU = eU(45560),
+       aU = eU(45565);
```

#### 1006. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8338` → after: `L7885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7885) · [Before (L8338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8338)

```diff
-           const DO = null === OO || SO ? null : (0, aO.f)().pU.wuO(OO);
+           const jU = null === UU || FU ? null : (0, wU.h)().OE.DKU(UU);
```

#### 1007. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8340` → after: `L7887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7887) · [Before (L8340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8340)

```diff
-           if (DO) DO.walk = (0, xO.e)(null !== (HO = TO) && void 0 !== HO ? HO : (0, gO.e)("walk"));
+           if (jU) jU.walk = (0, aU.e)(null !== (OU = nU) && void 0 !== OU ? OU : (0, AU.d)("walk"));
```

#### 1008. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8343-L8346` → after: `L7890-L7893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7890-L7893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7890-L7893) · [Before (L8343-L8346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8343-L8346)

```diff
-         TO ??= (0, gO.e)(MO);
-         const IO = (0, uO.e)(MO, TO);
-         if (!IO) return void console.error(`Error: ${TO} not a valid cosmetic of type ${MO}`);
-         const kO = (0, aO.f)();
+         nU ??= (0, AU.d)(eU);
+         const pU = (0, KU.l)(eU, nU);
+         if (!pU) return void console.error(`Error: ${nU} not a valid cosmetic of type ${eU}`);
+         const TU = (0, wU.h)();
```

#### 1009. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8348` → after: `L7895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7895) · [Before (L8348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8348)

```diff
-         const PO = LO.c.indexOf(MO);
+         const WU = uU.d.indexOf(eU);
```

#### 1010. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8351` → after: `L7898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7898) · [Before (L8351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8351)

```diff
-           const OO = null !== (XO = IO.atlasIdx) && void 0 !== XO ? XO : (0, uO.e)(MO, `${MO}_none`).atlasIdx;
+           const UU = null !== (zU = pU.atlasIdx) && void 0 !== zU ? zU : (0, KU.l)(eU, `${eU}_none`).atlasIdx;
```

#### 1011. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8358` → after: `L7905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7905) · [Before (L8358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8358)

```diff
-             pU: DO
+             OE: jU
```

#### 1012. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8363` → after: `L7910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7910) · [Before (L8363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8363)

```diff
-           const DO = (0, zO.j)(OO, MO, IO);
+           const jU = (0, lU.m)(UU, eU, pU);
```

#### 1013. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8366` → after: `L7913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7913) · [Before (L8366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8366)

```diff
-         QO && !SO && (0, EO.f)(kO, OO)
+         qU && !FU && (0, JU.i)(TU, UU)
```

#### 1014. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8371-L8373` → after: `L7918-L7920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7918-L7920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7918-L7920) · [Before (L8371-L8373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8371-L8373)

```diff
-         const kO = (0, aO.f)(),
-           LO = kO.pU.wuO(OO);
-         if (!LO) return void console.error(`Error: ${OO} not ready for updatePlayerArmour, ${LO}`);
+         const TU = (0, wU.h)(),
+           uU = TU.OE.DKU(UU);
+         if (!uU) return void console.error(`Error: ${UU} not ready for updatePlayerArmour, ${uU}`);
```

#### 1015. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8375` → after: `L7922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7922) · [Before (L8375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8375)

```diff
-           zO = kO.YL.jF,
+           lU = TU.hu.YM,
```

#### 1016. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8377` → after: `L7924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7924) · [Before (L8377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8377)

```diff
-             kF: EO
+             rM: JU
```

#### 1017. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8386` → after: `L7933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7933) · [Before (L8386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8386)

```diff
-             const uO = null !== (xO = IO.l[SO]) && void 0 !== xO ? xO : IO.l.None;
+             const KU = null !== (aU = pU.n[FU]) && void 0 !== aU ? aU : pU.n.None;
```

#### 1018. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8388` → after: `L7935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7935) · [Before (L8388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8388)

```diff
-             const kO = null !== (XO = QO.rb[SO]) && void 0 !== XO ? XO : QO.rb.None;
+             const TU = null !== (zU = qU.jb[FU]) && void 0 !== zU ? zU : qU.jb.None;
```

#### 1019. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8395` → after: `L7942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7942) · [Before (L8395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8395)

```diff
-         const MO = (0, aO.f)(),
+         const eU = (0, wU.h)(),
```

#### 1020. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8397` → after: `L7944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7944) · [Before (L8397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8397)

```diff
-             pU: TO
+             OE: nU
```

#### 1021. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8399-L8401` → after: `L7946-L7948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7946-L7948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7946-L7948) · [Before (L8399-L8401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8399-L8401)

```diff
-           HO = OO === MO.wW ? TO.tV(OO).GV : TO.gC(OO),
-           IO = OO === MO.wW ? SO().ZERO : MO.YE,
-           uO = MO.YL.jF;
+           OU = UU === eU.rG ? nU.Y5(UU).R7 : nU.jR(UU),
+           pU = UU === eU.rG ? FU().ZERO : eU.cJ,
+           KU = eU.hu.YM;
```

#### 1022. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8406` → after: `L7953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7953) · [Before (L8406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8406)

```diff
-           HO = OO.fW(DO, 0);
+           OU = UU.sG(jU, 0);
```

#### 1023. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8434` → after: `L7981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7981) · [Before (L8434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8434)

```diff
-   45238: (OO, DO, MO) => {
+   45584: (UU, jU, eU) => {
```

#### 1024. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8438-L8442` → after: `L7985-L7989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7985-L7989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7985-L7989) · [Before (L8438-L8442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8438-L8442)

```diff
-     var TO = MO(45626),
-       SO = MO(45634),
-       HO = MO(38531),
-       IO = MO(44777),
-       uO = MO(398),
+     var nU = eU(45930),
+       FU = eU(45933),
+       OU = eU(38943),
+       pU = eU(45122),
+       KU = eU(486),
```

#### 1025. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8444-L8451` → after: `L7991-L7998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7991-L7998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L7991-L7998) · [Before (L8444-L8451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8444-L8451)

```diff
-       aO = MO(45244),
-       QO = MO(44762),
-       LO = MO(3311);
-     var gO = MO(3320),
-       zO = (MO(45156), MO(3411)),
-       EO = MO(43621),
-       PO = MO(43627);
-     new EO.d(.2, .65, 1), new EO.d(1, .15, .05);
+       wU = eU(45588),
+       qU = eU(45106),
+       uU = eU(3433);
+     var AU = eU(3454),
+       lU = (eU(45501), eU(3536)),
+       JU = eU(43960),
+       WU = eU(43966);
+     new JU.c(.2, .65, 1), new JU.c(1, .15, .05);
```

#### 1026. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8453` → after: `L8000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L8000) · [Before (L8453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8453)

```diff
-     const pO = [239, 0, 1, 149, 3, 173, 54, "g", 35, 6, 45, 8, 255, "length", 158, 2, 247, "a", "e", "undefined", void 0, "c", "d", "b", 63, "fromCodePoint", 7, 12, "push", 136, 10, 167, 91, 170, "f", 8191, 88, 13, 14, 4, 5, 113, 184, "h", 9, 174, 238, null, 234, 152, 230, 181, ! … [truncated]
+     const fU = [1, 2, 0, 8, 3, "i", 7, "e", "f", "d", 255, "length", 143, 168, "undefined", "a", void 0, 128, 4, 188, 63, 6, "fromCodePoint", 12, "push", 83, "b", 96, 5, !1, 51, !0, 85, 236, 91, 8191, 88, 13, 14, 224, null, 60, "h", 9, 196, 33, 217, "c", 186, 50, 178, 36, 101, 20 … [truncated]
```

#### 1027. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8456` → after: `L8003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L8003) · [Before (L8456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8456)

```diff
-       return OO[pO[13]] = pO[2], typeof mH !== pO[19] && mH ? (new mH).decode(new FH(OO[pO[1]])) : typeof tH !== pO[19] && tH ? tH.from(OO[pO[1]]).toString("utf-8") : VH(OO[pO[1]])
+       return UU[fU[11]] = fU[0], typeof MO !== fU[14] && MO ? (new MO).decode(new xO(UU[fU[2]])) : typeof vO !== fU[14] && vO ? vO.from(UU[fU[2]]).toString("utf-8") : Up(UU[fU[2]])
```

#### 1028. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8464-L8521` → after: `L8011-L8041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8011-L8041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L8011-L8041) · [Before (L8464-L8521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8464-L8521)

```diff
-     ZO(xO = {}, XO = ['x*k2e$7[8<11,l&#7@oF"UXWSDHwJMd', ';qsuD_iHZ@P_Py<"N?iRX`1^[<.Syhi', "dq2)G&.dE", "AqHo9O]/AKgIB{6|", ',.U2zSYmhK$lC8@lR#;)XJ2"c@HTca1YR@hiL8po*6+SVA', "ZBc7mCP/YqrZe3V%s69)@{co06$o,ua", "$jfBQH=m^YftnMuYLAyRi(t#6a", "Zqa;RHP~YM?U(:er@+|HU2)OJ6~ltAcT<7KBDsk … [truncated]
-       ZO(OO[pO[13]] = pO[1], OO[pO[17]] = [function() {
-         return globalThis
-       }, function() {
-         return global
-       }, function() {
-         return window
-       }, function() {
-         return new Function("return this")()
-       }], OO[-pO[14]] = pO[20], OO[pO[15]] = []);
-       try {
-         ZO(OO[-pO[14]] = Object, OO[pO[15]][pO[28]]("".__proto__.constructor.name))
-       } catch (XO) {}
-       OO: for (OO[-pO[16]] = pO[1]; OO[-pO[16]] < OO[pO[17]][pO[13]]; OO[-pO[16]]++) try {
-         for (OO[-pO[14]] = OO[pO[17]][OO[-pO[16]]](), OO[pO[18]] = pO[1]; OO[pO[18]] < OO[pO[15]][pO[13]]; OO[pO[18]]++)
-           if (typeof OO[-pO[14]][OO[pO[15]][OO[pO[18]]]] === pO[19]) continue OO;
- ... (42 more removed lines; see GitHub link above)
+     DU(aU = {}, zU = ["Ia0:)_5#&dP.eH,:/:;EyRTq|CEy+/b", 'W~7}58m2[w~nK7B#@M!2^vcC:MN%94i4BM"', "%Gm]a{J", "AqHNKU?#YG&`_B)jglQl>", "k*$vj`fj%lPkJ4=:=(Mb!BsC}e+F^<54@l2r", "mFj?^l$q$GxU+4PnM?H4|O}duCXrF4Cq{aV(uch^V_g8vOC#llH", "N,FLTCXm9KOT?H", "iDo2Ay|#H.ks2H", '6_z4K=/d3dmtwDg^ … [truncated]
+         DU(UU[fU[11]] = fU[2], UU[fU[13]] = [function() {
+           return globalThis
+         }, function() {
+           return global
+         }, function() {
+           return window
+         }, function() {
+           return new Function("return this")()
+         }], UU[fU[12]] = fU[16], UU[fU[9]] = []);
+         try {
+           DU(UU[fU[12]] = Object, UU[fU[9]][fU[24]]("".__proto__.constructor.name))
+         } catch (zU) {}
+         UU: for (UU[fU[7]] = fU[2]; UU[fU[7]] < UU[fU[13]][fU[11]]; UU[fU[7]]++) try {
+           for (UU[fU[12]] = UU[fU[13]][UU[fU[7]]](), UU[fU[8]] = fU[2]; UU[fU[8]] < UU[fU[9]][fU[11]]; UU[fU[8]]++)
+             if (typeof UU[fU[12]][UU[fU[9]][UU[fU[8]]]] === fU[14]) continue UU;
+ ... (15 more added lines; see GitHub link above)
```

#### 1029. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8523` → after: `L8043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L8043) · [Before (L8523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8523)

```diff
-                 ZO(OO[pO[26]] += OO[pO[44]] * pO[32], OO[pO[18]] |= OO[pO[26]] << OO[pO[34]], OO[pO[34]] += (OO[pO[26]] & pO[35]) > pO[36] ? pO[37] : pO[38]);
+                 DU(UU[fU[6]] += UU[fU[5]] * fU[34], UU[fU[7]] |= UU[fU[6]] << UU[fU[8]], UU[fU[8]] += (UU[fU[6]] & fU[35]) > fU[36] ? fU[37] : fU[38]);
```

#### 1030. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8525-L8530` → after: `L8045-L8063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8045-L8063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L8045-L8063) · [Before (L8525-L8530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8525-L8530)

```diff
-                   ZO(OO[pO[45]].push(OO[pO[18]] & pO[12]), OO[pO[18]] >>= pO[11], OO[pO[34]] -= pO[11])
-                 } while (OO[pO[34]] > pO[26]);
-                 OO[pO[26]] = -pO[2]
-               } return OO[pO[26]] > -pO[2] && OO[pO[45]].push((OO[pO[18]] | OO[pO[26]] << OO[pO[34]]) & pO[12]), wO(OO[pO[45]])
-         }
- 
+                   DU(UU[fU[9]].push(UU[fU[7]] & fU[10]), UU[fU[7]] >>= fU[3], UU[fU[8]] -= fU[3])
+                 } while (UU[fU[8]] > fU[6]);
+                 UU[fU[6]] = -fU[0]
+               } return UU[fU[6]] > -fU[0] && UU[fU[9]].push((UU[fU[7]] | UU[fU[6]] << UU[fU[8]]) & fU[10]), tU(UU[fU[9]])
+         }(zU[UU[fU[2]]]) : aU[UU[fU[2]]]
+       }(78) + "u" in HU && function(...UU) {
+         DU(UU[fU[11]] = fU[2], UU[fU[15]] = function(...jU) {
+           return jU[fU[11]] = fU[1], UU[-fU[25]]({}, jU[fU[2]], jU[fU[0]])
+         }, UU[-fU[25]] = function(...jU) {
+           if (DU(jU[fU[11]] = fU[4], jU[-fU[27]] = {}), jU[fU[2]][jU[fU[0]] + jU[fU[1]]] !== fU[16]) return jU[fU[2]][jU[fU[0]] + jU[fU[1]]];
+           if (jU[fU[0]] === jU[fU[1]]) return fU[31];
+           for (jU[fU[26]] = fU[2]; jU[fU[26]] < jU[fU[0]].length; jU[fU[26]]++) jU[-fU[27]][jU[fU[0]][jU[fU[26]]]] === fU[16] && (jU[-fU[27]][jU[fU[0]][jU[fU[26]]]] = fU[2]), jU[-fU[27]][jU[fU[1]][jU[fU[26]]]] === fU[16] && (jU[-fU[27]][jU[fU[1]][jU[fU[26]]]] = fU[2]), DU(jU[-fU[ … [truncated]
+           for (jU[fU[28]] in jU[-fU[27]])
+             if (jU[-fU[27]][jU[fU[28]]] !== fU[2]) return jU[fU[2]][jU[fU[0]] + jU[fU[1]]] = fU[29], fU[29];
+           for (jU[fU[30]] = fU[0]; jU[fU[30]] < jU[fU[0]].length; jU[fU[30]]++)
+             if (UU[-fU[25]](jU[fU[2]], jU[fU[0]].substr(fU[2], jU[fU[30]]), jU[fU[1]].substr(fU[2], jU[fU[30]])) && UU[-fU[25]](jU[fU[2]], jU[fU[0]].substr(jU[fU[30]]), jU[fU[1]].substr(jU[fU[30]])) || UU[-fU[25]](jU[fU[2]], jU[fU[0]].substr(fU[2], jU[fU[30]]), jU[fU[1]].substr(j … [truncated]
+ ... (3 more added lines; see GitHub link above)
```

#### 1031. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8532` → after: `L8065-L8080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8065-L8080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L8065-L8080) · [Before (L8532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8532)

```diff
-           return DO[pO[13]] = pO[2], typeof xO[DO[pO[1]]] === pO[19] ? xO[DO[pO[1]]] = OO(XO[DO[pO[1]]]) : xO[DO[pO[1]]]
+           return UU[fU[11]] = fU[0], typeof aU[UU[fU[2]]] === fU[14] ? aU[UU[fU[2]]] = function(UU) {
+             var jU, eU, nU, FU, OU, pU, KU;
+             for (DU(jU = "" + (UU || ""), eU = jU.length, nU = [], FU = fU[2], OU = fU[2], pU = -fU[0]), KU = fU[2]; KU < eU; KU++) {
+               var TU = '~KAfZxXiGu8Vt[H.Yp&W)Dm5TJBgOvbo*Ce+:Nh`@L>sIFj,]/kE<?c6q0(2Ua^Qy$=%R_Pwz1;7{Sld"n9#|4!rM}3'.indexOf(jU[KU]);
+               if (TU !== -fU[0])
+                 if (pU < fU[2]) pU = TU;
+                 else {
+                   DU(pU += TU * fU[34], FU |= pU << OU, OU += (pU & fU[35]) > fU[36] ? fU[37] : fU[38]);
+                   do {
+                     DU(nU.push(FU & fU[10]), FU >>= fU[3], OU -= fU[3])
+                   } while (OU > fU[6]);
+                   pU = -fU[0]
+                 }
+             }
+             return pU > -fU[0] && nU.push((FU | pU << OU) & fU[10]), tU(nU)
+           }(zU[UU[fU[2]]]) : aU[UU[fU[2]]]
```

#### 1032. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8535-L8557` → after: `L8110-L8112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8110-L8112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L8110-L8112) · [Before (L8535-L8557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8535-L8557)

```diff
-         function MO(...OO) {
-           function DO() {}
-           OO[pO[13]] = pO[1], ZO(OO[-pO[49]] = function(...OO) {
-             for (ZO(OO[pO[13]] = pO[15], OO[pO[17]] = pO[1], OO[pO[48]] = pO[1], OO[pO[21]] = new DO(pO[1]), OO[pO[40]] = OO[pO[21]], OO[-pO[15]] = OO[pO[1]], OO[-pO[46]] = OO[pO[2]]); OO[-pO[15]] !== pO[47] || OO[-pO[46]] !== pO[47];) ZO(OO[pO[48]] = (OO[-pO[15]] ? OO[-pO[15]].v … [truncated]
-             return OO[pO[17]] && (OO[pO[40]].next = new DO(OO[pO[17]])), OO[pO[21]].next
-           }, console.log(OO[-pO[49]]))
-         }
-         DO(84) + "H" in CO && MO();
-         let TO = pO[53];
-         ZO(setInterval((() => {
-           if (!TO && (0, gO[pO[34]])()) {
-             function OO(...OO) {
-               for (ZO(OO[pO[13]] = pO[2], OO[pO[50]] = '{fEhgBFVCHlTJqRDOkKZAe94&d>s<Y[p:@t318]zuLcv+.o|G)X^;Uy=/%rQ!wax`*iIN,~?#M_06$j2W5}7S"Pn(mb', OO[pO[23]] = "" + (OO[pO[1]] || ""), OO[pO[4]] = OO[pO[23]].length, OO[pO[39]] = [], OO[pO[18]] = pO[1], OO[pO[9]] = pO[1], OO[pO[ … [truncated]
-                 if (OO[pO[44]] = OO[pO[50]].indexOf(OO[pO[23]][OO[pO[43]]]), OO[pO[44]] !== -pO[2])
-                   if (OO[pO[51]] < pO[1]) OO[pO[51]] = OO[pO[44]];
-                   else {
- ... (7 more removed lines; see GitHub link above)
+           function eU(...UU) {
+             return UU[fU[11]] = fU[0], typeof aU[UU[fU[2]]] === fU[14] ? aU[UU[fU[2]]] = jU(zU[UU[fU[2]]]) : aU[UU[fU[2]]]
+           }
```

#### 1033. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8559-L8563` → after: `L8114-L8132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8114-L8132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L8114-L8132) · [Before (L8559-L8563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8559-L8563)

```diff
-             function DO(...DO) {
-               return DO[pO[13]] = pO[2], typeof xO[DO[pO[1]]] === pO[19] ? xO[DO[pO[1]]] = OO(XO[DO[pO[1]]]) : xO[DO[pO[1]]]
-             }
-             let MO = pO[20];
-             ZO(TO = pO[52], (0, LO[DO(85)])(zO.lc, MO))
+           function nU(...UU) {
+             DU(UU[fU[11]] = fU[2], UU[fU[49]] = function(...jU) {
+               return DU(jU[fU[11]] = fU[0], jU[fU[15]] = []), (jU[fU[2]] === fU[0] || jU[fU[2]] >= fU[18]) && UU[fU[26]](jU[fU[15]], [], jU[fU[2]], fU[2]), jU[fU[15]]
+             }, UU[fU[26]] = function(...jU) {
+               for (jU[fU[11]] = fU[18], jU[fU[18]] = jU[fU[4]]; jU[fU[18]] < jU[fU[1]]; jU[fU[18]]++) {
+                 if (jU[fU[0]].length !== jU[fU[18]]) return;
+                 for (jU[fU[26]] = fU[2]; jU[fU[26]] < jU[fU[1]]; jU[fU[26]]++) UU[fU[47]](jU[fU[0]], [jU[fU[18]], jU[fU[26]]]) && (DU(jU[fU[0]].push([jU[fU[18]], jU[fU[26]]]), UU[fU[26]](jU[fU[2]], jU[fU[0]], jU[fU[1]], jU[fU[18]] + fU[0])), jU[fU[0]].length === jU[fU[1]] && jU[f … [truncated]
+               }
+             }, UU[-fU[46]] = function(...UU) {
+               for (DU(UU[fU[11]] = fU[0], UU[fU[15]] = [], UU[fU[26]] = UU[fU[2]].length), UU[fU[4]] = fU[2]; UU[fU[4]] < UU[fU[26]]; UU[fU[4]]++)
+                 for (UU[fU[15]][UU[fU[4]]] = "", UU[fU[18]] = fU[2]; UU[fU[18]] < UU[fU[26]]; UU[fU[18]]++) UU[fU[15]][UU[fU[4]]] += UU[fU[2]][UU[fU[4]]][fU[0]] === UU[fU[18]] ? "Q" : ".";
+               return UU[fU[15]]
+             }, UU[fU[47]] = function(...UU) {
+               for (DU(UU[fU[11]] = fU[1], UU[fU[48]] = UU[fU[2]].length), UU[fU[4]] = fU[2]; UU[fU[4]] < UU[fU[48]]; UU[fU[4]]++) {
+                 if (UU[fU[2]][UU[fU[4]]][fU[2]] === UU[fU[0]][fU[2]] || UU[fU[2]][UU[fU[4]]][fU[0]] === UU[fU[0]][fU[0]]) return fU[29];
+                 if (Math.abs((UU[fU[2]][UU[fU[4]]][fU[2]] - UU[fU[0]][fU[2]]) / (UU[fU[2]][UU[fU[4]]][fU[0]] - UU[fU[0]][fU[0]])) === fU[0]) return fU[29]
+ ... (3 more added lines; see GitHub link above)
```

#### 1034. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8565-L8575` → after: `L8134-L8214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8134-L8214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L8134-L8214) · [Before (L8565-L8575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8565-L8575)

```diff
-         }), 8968), (0, LO[DO(86) + DO(87)])((() => {
-           TO = pO[53]
-         })))
-       }
-     })();
-     var KO = MO(390),
-       UO = MO(18),
-       sO = MO(9737),
-       AO = MO(706),
-       RO = MO(672);
-     const jO = function() {
+           UU(81) + "t" in HU && nU();
+           let FU = fU[29];
+           DU(setInterval((() => {
+             if (!FU && (fU[2], AU[fU[42]])()) {
+               function jU(...UU) {
+                 for (DU(UU[fU[11]] = fU[0], UU[fU[15]] = '^YZ.bEI|t/s?Nxf{oVuT[yrLJAcXDBHkC~hS2`4*P&(37W<Fiq)KQ8l_n1;]%Ov0Gz,>wR5MeUj:g@9#=$}6"a!dpm+', UU[fU[26]] = "" + (UU[fU[2]] || ""), UU[fU[47]] = UU[fU[26]].length, UU[-fU[52]] = [], UU[fU[7]] = fU[2], UU[-fU[51]] = fU[2], U … [truncated]
+                   if (UU[fU[5]] = UU[fU[15]].indexOf(UU[fU[26]][UU[-fU[50]]]), UU[fU[5]] !== -fU[0])
+                     if (UU[fU[6]] < fU[2]) UU[fU[6]] = UU[fU[5]];
+                     else {
+                       DU(UU[fU[6]] += UU[fU[5]] * fU[34], UU[fU[7]] |= UU[fU[6]] << UU[-fU[51]], UU[-fU[51]] += (UU[fU[6]] & fU[35]) > fU[36] ? fU[37] : fU[38]);
+                       do {
+                         DU(UU[-fU[52]].push(UU[fU[7]] & fU[10]), UU[fU[7]] >>= fU[3], UU[-fU[51]] -= fU[3])
+                       } while (UU[-fU[51]] > fU[6]);
+                       UU[fU[6]] = -fU[0]
+                     } return UU[fU[6]] > -fU[0] && UU[-fU[52]].push((UU[fU[7]] | UU[fU[6]] << UU[-fU[51]]) & fU[10]), tU(UU[-fU[52]])
+               }
+ ... (65 more added lines; see GitHub link above)
```

#### 1035. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8585` → after: `L8224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L8224) · [Before (L8585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8585)

```diff
-           ...Object.fromEntries(KO.Tc.map((DO => [`Invisible ${DO} Light`, {
+           ...Object.fromEntries(RU.Jc.map((jU => [`Invisible ${jU} Light`, {
```

#### 1036. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8587` → after: `L8226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L8226) · [Before (L8587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8587)

```diff
-             altNames: [`${DO} Light Block`]
+             altNames: [`${jU} Light Block`]
```

#### 1037. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8595` → after: `L8234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L8234) · [Before (L8595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L8595)

```diff
-       eO = ["Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Dry Grass Block", "Sand", "Red Sand", "Ash", "Clay", "Snow", "Ice", "Maple Log", "Ancient Maple Log", "Maple Wood Planks", "Stone", "Messy Stone", "Smooth Stone", "Diorite", "Smooth Diorite", "Andesite" … [truncated]
+       oU = ["Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Dry Grass Block", "Sand", "Red Sand", "Ash", "Clay", "Snow", "Ice", "Maple Log", "Ancient Maple Log", "Maple Wood Planks", "Stone", "Messy Stone", "Smooth Stone", "Diorite", "Smooth Diorite", "Andesite" … [truncated]
```

#### 1038. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9914` → after: `L9553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L9553) · [Before (L9914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L9914)

```diff
-       ...Object.fromEntries(AO.v.map((OO => [OO, {
+       ...Object.fromEntries(cU.r.map((UU => [UU, {
```

#### 1039. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9955` → after: `L9594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L9594) · [Before (L9955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L9955)

```diff
-       [(0, KO.dc)("Sheep")]: {
+       [(0, RU.Tb)("Sheep")]: {
```

#### 1040. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9958` → after: `L9597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L9597) · [Before (L9958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L9958)

```diff
-       [(0, KO.dc)("Cow")]: {
+       [(0, RU.Tb)("Cow")]: {
```

#### 1041. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9961` → after: `L9600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L9600) · [Before (L9961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L9961)

```diff
-       [(0, KO.dc)("Pig")]: {
+       [(0, RU.Tb)("Pig")]: {
```

#### 1042. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9964` → after: `L9603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L9603) · [Before (L9964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L9964)

```diff
-       [(0, KO.dc)("Horse")]: {
+       [(0, RU.Tb)("Horse")]: {
```

#### 1043. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9967` → after: `L9606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L9606) · [Before (L9967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L9967)

```diff
-       [(0, KO.dc)("Camel")]: {
+       [(0, RU.Tb)("Camel")]: {
```

#### 1044. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9970` → after: `L9609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L9609) · [Before (L9970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L9970)

```diff
-       [(0, KO.dc)("Wolf")]: {
+       [(0, RU.Tb)("Wolf")]: {
```

#### 1045. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9973` → after: `L9612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L9612) · [Before (L9973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L9973)

```diff
-       [(0, KO.dc)("Deer")]: {
+       [(0, RU.Tb)("Deer")]: {
```

#### 1046. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9976` → after: `L9615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L9615) · [Before (L9976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L9976)

```diff
-       [(0, KO.dc)("Wildcat")]: {
+       [(0, RU.Tb)("Wildcat")]: {
```

#### 1047. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10013` → after: `L9652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L9652) · [Before (L10013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10013)

```diff
-       return Object.fromEntries(RO.t.map((OO => [(0, KO.hc)(OO), NO(OO, [`Mob ${OO} Spawn Egg`])])))
+       return Object.fromEntries(NU.r.map((UU => [(0, RU.Wb)(UU), IU(UU, [`Mob ${UU} Spawn Egg`])])))
```

#### 1048. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10017` → after: `L9656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L9656) · [Before (L10017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10017)

```diff
-       return Object.fromEntries(RO.t.map((OO => [(0, KO.jc)(OO), NO(OO, [`${OO} Mob Spawner Block`])])))
+       return Object.fromEntries(NU.r.map((UU => [(0, RU._b)(UU), IU(UU, [`${UU} Mob Spawner Block`])])))
```

#### 1049. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10021` → after: `L9660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L9660) · [Before (L10021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10021)

```diff
-       const MO = RO.h.includes(OO);
+       const eU = NU.k.includes(UU);
```

#### 1050. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10025-L10036` → after: `L9664-L9675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9664-L9675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L9664-L9675) · [Before (L10025-L10036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10025-L10036)

```diff
-         isDisabled: MO ? yO : void 0
-       }
-     }
-     var lO = MO(372),
-       dO = (MO(45428), MO(9611), MO(9579)),
-       qO = MO(861),
-       hO = MO(45046),
-       rO = MO(3911);
-     MO(45441), MO(45415);
-     var cO = MO(45146),
-       JO = (MO(45376), MO(9426), MO(3903));
-     new Map(Object.entries(JO.d).map((OO => {
+         isDisabled: eU ? EU : void 0
+       }
+     }
+     var GU = eU(448),
+       hU = (eU(45731), eU(9975), eU(9945)),
+       VU = eU(938),
+       yU = eU(45356),
+       iU = eU(4005);
+     eU(45737), eU(45712);
+     var gU = eU(45486),
+       QU = (eU(45689), eU(9768), eU(3998));
+     new Map(Object.entries(QU.e).map((UU => {
```

#### 1051. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10046` → after: `L9685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L9685) · [Before (L10046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10046)

```diff
-       } = MO, QO = (null !== uO && void 0 !== uO ? uO : []).map((OO => {
+       } = eU, qU = (null !== KU && void 0 !== KU ? KU : []).map((UU => {
```

#### 1052. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10054` → after: `L9693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L9693) · [Before (L10054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10054)

```diff
-         food: new Set([...null !== SO && void 0 !== SO ? SO : [], ...null !== HO && void 0 !== HO ? HO : [], ...null !== IO && void 0 !== IO ? IO : [], ...QO]),
+         food: new Set([...null !== FU && void 0 !== FU ? FU : [], ...null !== OU && void 0 !== OU ? OU : [], ...null !== pU && void 0 !== pU ? pU : [], ...qU]),
```

#### 1053. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10056` → after: `L9695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L9695) · [Before (L10056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10056)

```diff
-         saddle: kO ? null !== aO && void 0 !== aO ? aO : "Saddle" : null
+         saddle: TU ? null !== wU && void 0 !== wU ? wU : "Saddle" : null
```

#### 1054. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10059-L10060` → after: `L9698-L9699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9698-L9699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L9698-L9699) · [Before (L10059-L10060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10059-L10060)

```diff
-     var BO = MO(38521),
-       mO = (MO(13260), MO(1357), MO(45443)),
+     var CU = eU(38931),
+       mU = (eU(13544), eU(1414), eU(45739)),
```

#### 1055. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10062-L10063` → after: `L9701-L9702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9701-L9702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L9701-L9702) · [Before (L10062-L10063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10062-L10063)

```diff
-     MO(45453), MO(45459);
-     MO(45459), MO(45453), MO(45463), MO(45472), MO(45537), MO(45546);
+     eU(45750), eU(45757);
+     eU(45757), eU(45750), eU(45766), eU(45769), eU(45830), eU(45838);
```

#### 1056. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10066` → after: `L9705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L9705) · [Before (L10066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10066)

```diff
-     var oO = MO(9572);
+     var bU = eU(9937);
```

#### 1057. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10070` → after: `L9709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L9709) · [Before (L10070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10070)

```diff
-           HO = (0, KO.Jb)(MO),
+           OU = (0, RU.Ab)(eU),
```

#### 1058. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10101` → after: `L9740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L9740) · [Before (L10101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10101)

```diff
-         let HO = (0, KO.Jb)(MO);
+         let OU = (0, RU.Ab)(eU);
```

#### 1059. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10103` → after: `L9742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L9742) · [Before (L10103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10103)

```diff
-         const IO = (0, KO.Mb)(HO);
+         const pU = (0, RU.Fb)(OU);
```

#### 1060. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10114` → after: `L9753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L9753) · [Before (L10114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10114)

```diff
-           gO = dO.j[`Maple Ladder${LO}`].id,
+           AU = hU.j[`Maple Ladder${uU}`].id,
```

#### 1061. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10160-L10161` → after: `L9799-L9800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9799-L9800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L9799-L9800) · [Before (L10160-L10161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10160-L10161)

```diff
-         ...KO.Tc.reduce(((OO, DO) => (OO[`${DO} Popup Tower`] = {
-           block: `${DO} Wool`,
+         ...RU.Jc.reduce(((UU, jU) => (UU[`${jU} Popup Tower`] = {
+           block: `${jU} Wool`,
```

#### 1062. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10176` → after: `L9815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L9815) · [Before (L10176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10176)

```diff
-     var nO = MO(675);
+     var dU = eU(783);
```

#### 1063. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10179` → after: `L9818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L9818) · [Before (L10179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10179)

```diff
-       const TO = DO => OO.yg.bloxd.getMetaInfo(DO).rootName,
+       const nU = jU => UU.sA.bloxd.getMetaInfo(jU).rootName,
```

#### 1064. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10181` → after: `L9820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L9820) · [Before (L10181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10181)

```diff
-       return SO && TO(SO.name) === TO(MO) ? SO : null
+       return FU && nU(FU.name) === nU(eU) ? FU : null
```

#### 1065. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10195` → after: `L9834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L9834) · [Before (L10195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10195)

```diff
-         return !(!HO || (null !== (SO = HO.amount) && void 0 !== SO ? SO : 1) < DO) && TO.removeItem(OO, DO)
+         return !(!OU || (null !== (FU = OU.amount) && void 0 !== FU ? FU : 1) < jU) && nU.removeItem(UU, jU)
```

#### 1066. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10212` → after: `L9851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L9851) · [Before (L10212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10212)

```diff
-       return HO => OO.craftItem(DO, HO.playerInventory, MO, TO, SO).mI === SO
+       return OU => UU.craftItem(jU, OU.playerInventory, eU, nU, FU).Mp === FU
```

#### 1067. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10217` → after: `L9856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L9856) · [Before (L10217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10217)

```diff
-         return null !== HO && MO <= (null !== (SO = HO.amount) && void 0 !== SO ? SO : 0) && OO.salvageItem(TO.playerInventory, DO, HO.name, MO)
+         return null !== OU && eU <= (null !== (FU = OU.amount) && void 0 !== FU ? FU : 0) && UU.salvageItem(nU.playerInventory, jU, OU.name, eU)
```

#### 1068. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10232` → after: `L9871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L9871) · [Before (L10232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10232)

```diff
-         return !!HO && (SO.playerInventory.setItemSlot(OO, MO, 1, null !== TO && void 0 !== TO ? TO : HO.attributes), !0)
+         return !!OU && (FU.playerInventory.setItemSlot(UU, eU, 1, null !== nU && void 0 !== nU ? nU : OU.attributes), !0)
```

#### 1069. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10238` → after: `L9877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L9877) · [Before (L10238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10238)

```diff
-         return (null === IO || void 0 === IO ? void 0 : IO.name) === DO && (1 === IO.amount || null === IO.amount ? (HO.setItemSlot(OO, MO, 1, {}), !0) : !(null === TO || TO < 0 || TO >= nO.k || null !== HO.getItemAtIdx(TO)) && (HO.setItemSlot(OO, DO, IO.amount - 1, {}), HO.setIt … [truncated]
+         return (null === pU || void 0 === pU ? void 0 : pU.name) === jU && (1 === pU.amount || null === pU.amount ? (OU.setItemSlot(UU, eU, 1, {}), !0) : !(null === nU || nU < 0 || nU >= dU.n || null !== OU.getItemAtIdx(nU)) && (OU.setItemSlot(UU, jU, pU.amount - 1, {}), OU.setIt … [truncated]
```

#### 1070. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10241` → after: `L9880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L9880) · [Before (L10241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10241)

```diff
-       return TO => !!OD(TO, DO, MO) && (TO.yg.bloxd.removeEatenItem(OO, TO.playerInventory, DO), !0)
+       return nU => !!Uj(nU, jU, eU) && (nU.sA.bloxd.removeEatenItem(UU, nU.playerInventory, jU), !0)
```

#### 1071. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10251` → after: `L9890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L9890) · [Before (L10251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10251)

```diff
-         kO().copy(TD, OO.Tx), TD[1] = 0, kO().set(OO.qSO, 0, 0, 0), kO().set(OO.hSO, 0, 0, 0), kO().copy(OO.Tx, TD)
+         TU().copy(nj, UU.xW), nj[1] = 0, TU().set(UU.gFU, 0, 0, 0), TU().set(UU.QFU, 0, 0, 0), TU().copy(UU.xW, nj)
```

#### 1072. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10261-L10264` → after: `L9900-L9903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9900-L9903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L9900-L9903) · [Before (L10261-L10264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10261-L10264)

```diff
-           const HO = (0, gO.e)(),
-             IO = TO.pU.gC(TO.wW);
-           if (!HO.posSatisfiesModifyConstraints(TO.wW, ...IO)) return !1;
-           const uO = null !== (SO = TO.EuO) && void 0 !== SO ? SO : TO.camera.fTO(),
+           const OU = (0, AU.d)(),
+             pU = nU.OE.jR(nU.rG);
+           if (!OU.posSatisfiesModifyConstraints(nU.rG, ...pU)) return !1;
+           const KU = null !== (FU = nU.aKU) && void 0 !== FU ? FU : nU.camera.QnU(),
```

#### 1073. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10267` → after: `L9906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L9906) · [Before (L10267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10267)

```diff
-           const QO = HO.getItemStat(TO.wW, OO, "bridgeLength"),
+           const qU = OU.getItemStat(nU.rG, UU, "bridgeLength"),
```

#### 1074. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10273-L10274` → after: `L9912-L9913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9912-L9913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L9912-L9913) · [Before (L10273-L10274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10273-L10274)

```diff
-             of EO) HO.Tg(OO[0], OO[1], OO[2], dO.j[DO].id);
-           const PO = HO.CuO(TO.wW).getSelectedSlotIndex(),
+             of JU) OU.qA(UU[0], UU[1], UU[2], hU.j[jU].id);
+           const WU = OU.RKU(nU.rG).getSelectedSlotIndex(),
```

#### 1075. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10276-L10280` → after: `L9915-L9919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9915-L9919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L9915-L9919) · [Before (L10276-L10280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10276-L10280)

```diff
-           return (0, LO.sendColyMessage)(zO.mb, {
-             NI: aO,
-             lI: DO,
-             eI: uO,
-             aI: xO
+           return (0, uU.sendColyMessage)(lU.ib, {
+             Vp: wU,
+             yp: jU,
+             Zp: KU,
+             Ap: aU
```

#### 1076. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10285-L10287` → after: `L9924-L9926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9924-L9926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L9924-L9926) · [Before (L10285-L10287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10285-L10287)

```diff
-     MO(45423), MO(42365), MO(9721);
-     var HD = MO(5617),
-       ID = MO(45382),
+     eU(45716), eU(42733), eU(10080);
+     var Oj = eU(5815),
+       pj = eU(45693),
```

#### 1077. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10380` → after: `L10019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10019) · [Before (L10380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10380)

```diff
-     const QD = new(MO(41217).b)(new URL(MO.p + MO.u(68), MO.b), {
+     const qj = new(eU(41657).c)(new URL(eU.p + eU.u(68), eU.b), {
```

#### 1078. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10446` → after: `L10085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10085) · [Before (L10446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10446)

```diff
-         const TO = Array.isArray(DO) ? DO : null !== (MO = null === DO || void 0 === DO ? void 0 : DO.transfer) && void 0 !== MO ? MO : [];
+         const nU = Array.isArray(jU) ? jU : null !== (eU = null === jU || void 0 === jU ? void 0 : jU.transfer) && void 0 !== eU ? eU : [];
```

#### 1079. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10484` → after: `L10123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10123) · [Before (L10484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10484)

```diff
-     var gD = MO(5759);
+     var Aj = eU(5951);
```

#### 1080. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10538` → after: `L10177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10177) · [Before (L10538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10538)

```diff
-         const OO = await MO.e(313).then((() => MO(66335)));
+         const UU = await eU.e(313).then((() => eU(66281)));
```

#### 1081. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10548` → after: `L10187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10187) · [Before (L10548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10548)

```diff
-         OO instanceof ErrorEvent || (0, gD.b)("The world couldn't load. Refresh the page to keep playing.")
+         UU instanceof ErrorEvent || (0, Aj.c)("The world couldn't load. Refresh the page to keep playing.")
```

#### 1082. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10552-L10553` → after: `L10191-L10192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10191-L10192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10191-L10192) · [Before (L10552-L10553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10552-L10553)

```diff
-     MO(6383);
-     var PD = MO(13);
+     eU(6596);
+     var Wj = eU(15);
```

#### 1083. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10556` → after: `L10195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10195) · [Before (L10556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10556)

```diff
-       OO && (OO.JHO = PD.e.get("clientEscMenuOptions").chunkFadeIn)
+       UU && (UU.kOU = Wj.e.get("clientEscMenuOptions").chunkFadeIn)
```

#### 1084. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10558` → after: `L10197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10197) · [Before (L10558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10558)

```diff
-     UO.k.subscribe("localPlayerTeleported", (OO => {
+     LU.m.subscribe("localPlayerTeleported", (UU => {
```

#### 1085. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10562-L10563` → after: `L10201-L10202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10201-L10202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10201-L10202) · [Before (L10562-L10563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10562-L10563)

```diff
-       DO || (0, gO.f)().YL.gIO(1500)
-     })), UO.k.subscribe("appManagerUpdated|clientEscMenuOptions", (() => {
+       jU || (0, AU.h)().hu.apU(1500)
+     })), LU.m.subscribe("appManagerUpdated|clientEscMenuOptions", (() => {
```

#### 1086. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10565` → after: `L10204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10204) · [Before (L10565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10565)

```diff
-       xD(null === (OO = (0, gO.f)()) || void 0 === OO ? void 0 : OO.YL)
+       aj(null === (UU = (0, AU.h)()) || void 0 === UU ? void 0 : UU.hu)
```

#### 1087. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10568-L10569` → after: `L10207-L10208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10207-L10208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10207-L10208) · [Before (L10568-L10569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10568-L10569)

```diff
-     var wD = MO(44124),
-       CD = MO(7561);
+     var tj = eU(44454),
+       Hj = eU(7771);
```

#### 1088. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10573` → after: `L10212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10212) · [Before (L10573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10573)

```diff
-     var UD = MO(44118);
+     var Lj = eU(44449);
```

#### 1089. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10576-L10578` → after: `L10215-L10217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10215-L10217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10215-L10217) · [Before (L10576-L10578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10576-L10578)

```diff
-     var RD = MO(6391),
-       jD = (MO(5753), MO(45033)),
-       eD = MO(45402);
+     var Nj = eU(6603),
+       Xj = (eU(5938), eU(45336)),
+       oj = eU(45706);
```

#### 1090. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10582` → after: `L10221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10221) · [Before (L10582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10582)

```diff
-         this.tuO = null
+         this.sKU = null
```

#### 1091. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10585-L10586` → after: `L10224-L10225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10224-L10225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10224-L10225) · [Before (L10585-L10586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10585-L10586)

```diff
-         var TO = (0, jD.i)(OO, DO, MO);
-         this.tuO || (this.tuO = new Map), this.tuO.has(TO) || this.tuO.set(TO, [OO, DO, MO])
+         var nU = (0, Xj.j)(UU, jU, eU);
+         this.sKU || (this.sKU = new Map), this.sKU.has(nU) || this.sKU.set(nU, [UU, jU, eU])
```

#### 1092. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10589` → after: `L10228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10228) · [Before (L10589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10589)

```diff
-         this.tuO && this.tuO.delete((0, jD.i)(OO, DO, MO))
+         this.sKU && this.sKU.delete((0, Xj.j)(UU, jU, eU))
```

#### 1093. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10592` → after: `L10231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10231) · [Before (L10592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10592)

```diff
-         this.tuO && this.tuO.clear()
+         this.sKU && this.sKU.clear()
```

#### 1094. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10595` → after: `L10234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10234) · [Before (L10595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10595)

```diff
-         this.tuO && this.tuO.forEach((DO => OO(DO)))
+         this.sKU && this.sKU.forEach((jU => UU(jU)))
```

#### 1095. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10602` → after: `L10241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10241) · [Before (L10602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10602)

```diff
-       this.yg = OO, this.mF = !1, this.ADO = 0, this.ouO = [0, 0, 0], this.iMO = DO, this.wg = IO, this.bY = uO, this.i = MO, this.j = TO, this.k = SO, this.size = HO, this.x = MO * HO, this.y = TO * HO, this.z = SO * HO, this.pos = [this.x, this.y, this.z], this.USO = !1, this.b … [truncated]
+       this.sA = UU, this.Qv = !1, this.VjU = 0, this.MKU = [0, 0, 0], this.QeU = jU, this.EA = pU, this.uG = KU, this.i = eU, this.j = nU, this.k = FU, this.size = OU, this.x = eU * OU, this.y = nU * OU, this.z = FU * OU, this.pos = [this.x, this.y, this.z], this.cFU = !1, this.v … [truncated]
```

#### 1096. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10604` → after: `L10243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10243) · [Before (L10604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10604)

```diff
-       this.SkO = uD()(QO, [3, 3, 3]).lo(1, 1, 1), this.SkO.set(0, 0, 0, this), this.IkO = 0, this.ukO = 0, this.kkO = !1, this.QkO = 0, this.gkO = !1, this.zkO = !1, this.PkO = null, this.xkO = new iD, this.Iy = null, this.CkO = !1, this.ZkO = !1, this.KkO = !1, ND(this, aO)
+       this.nTU = Kj()(qU, [3, 3, 3]).lo(1, 1, 1), this.nTU.set(0, 0, 0, this), this.FTU = 0, this.OTU = 0, this.pTU = !1, this.TTU = 0, this.wTU = !1, this.qTU = !1, this.uTU = null, this.ATU = new Bj, this.wZ = null, this.JTU = !1, this.WTU = !1, this.aTU = !1, Ij(this, wU)
```

#### 1097. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10619` → after: `L10258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10258) · [Before (L10619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10619)

```diff
-         for (var MO = DO.VY, TO = 0; TO < MO.length; TO++) {
+         for (var eU = jU.wG, nU = 0; nU < eU.length; nU++) {
```

#### 1098. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10621` → after: `L10260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10260) · [Before (L10621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10621)

```diff
-           lD(OO, OO.wg.data[SO], SO >> 10, SO >> 5 & 31, 31 & SO)
+           Gj(UU, UU.EA.data[FU], FU >> 10, FU >> 5 & 31, 31 & FU)
```

#### 1099. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10623` → after: `L10262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10262) · [Before (L10623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10623)

```diff
-         OO.iP.set(DO.vkO), OO.MkO = DO.RY, OO.TkO = DO.isEmpty, OO.USO = !OO.TkO
+         UU.HW.set(jU.gTU), UU.jTU = jU.bY, UU.eTU = jU.isEmpty, UU.cFU = !UU.eTU
```

#### 1100. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10626-L10627` → after: `L10265-L10266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10265-L10266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10265-L10266) · [Before (L10626-L10627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10626-L10627)

```diff
-         for (var MO = OO.wg, TO = MO.data, SO = MO.shape[0], HO = OO.yg.pL.lkO, IO = OO.yg.pL.dkO, uO = OO.yg.pL.okO, kO = OO.yg.pL.NkO, aO = !0, QO = !0, LO = 0; LO < SO; ++LO) {
-           var gO = OO.iP[LO];
+         for (var eU = UU.EA, nU = eU.data, FU = eU.shape[0], OU = UU.sA.Ru.oTU, pU = UU.sA.Ru.ETU, KU = UU.sA.Ru.iTU, TU = UU.sA.Ru.XTU, wU = !0, qU = !0, uU = 0; uU < FU; ++uU) {
+           var AU = UU.HW[uU];
```

#### 1101. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10634` → after: `L10273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10273) · [Before (L10634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10634)

```diff
-             zO !== yD && (OO.iP[LO] = zO)
+             lU !== Ej && (UU.HW[uU] = lU)
```

#### 1102. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10637` → after: `L10276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10276) · [Before (L10637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10637)

```diff
-         OO.MkO = aO, OO.TkO = QO, OO.USO = !OO.TkO
+         UU.jTU = wU, UU.eTU = qU, UU.cFU = !UU.eTU
```

#### 1103. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10642-L10644` → after: `L10281-L10283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10281-L10283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10281-L10283) · [Before (L10642-L10644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10642-L10644)

```diff
-       OO.yg.pL.NkO[DO] && (OO.yg.DkO.hkO(OO, DO, MO, TO, SO), OO.buO = !0);
-       var HO = OO.yg.pL.dkO[DO];
-       HO && (OO.xkO.add(MO, TO, SO), fD(OO, HO, "onLoad", MO, TO, SO))
+       UU.sA.Ru.XTU[jU] && (UU.sA.UTU.ZTU(UU, jU, eU, nU, FU), UU.vKU = !0);
+       var OU = UU.sA.Ru.ETU[jU];
+       OU && (UU.ATU.add(eU, nU, FU), Yj(UU, OU, "onLoad", eU, nU, FU))
```

#### 1104. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10648-L10650` → after: `L10287-L10289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10287-L10289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10287-L10289) · [Before (L10648-L10650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10648-L10650)

```diff
-       var MO = OO.wg,
-         TO = OO.yg.pL.dkO;
-       OO.xkO.forEach((SO => {
+       var eU = UU.EA,
+         nU = UU.sA.Ru.ETU;
+       UU.ATU.forEach((FU => {
```

#### 1105. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10656` → after: `L10295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10295) · [Before (L10656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10656)

```diff
-     YD.prototype.UkO = function(OO) {
+     Zj.prototype.zTU = function(UU) {
```

#### 1106. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10659-L10666` → after: `L10298-L10305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10298-L10305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10298-L10305) · [Before (L10659-L10666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10659-L10666)

```diff
-       dD(this, "skO");
-       var TO = this.TkO;
-       this.yg.DkO.AkO(this), this.yg.kR.AkO(this), this.wg = OO, this.yg.qL.JR.RkO(this.i, this.j, this.k, OO), this.ADO++;
-       for (var SO = 0; SO < 3; SO++) this.ouO[SO]++;
-       this.USO = !1, this.buO = !1, this.VuO = !0, this.QkO = 0, this.gkO = !1, this.xkO.empty(), this.yg.DkO.OkO(this), this.yg.kR.OkO(this);
-       var HO = !!this.Iy;
-       (0, eD.c)(this), this.zkO = !1, this.PkO = null, this.ZkO = !1, this.KkO = !1, this.jkO(), DO !== yD ? this.iP.fill(DO) : this.iP.fill(yD), ND(this, MO), this.yg.kR.ekO(this, TO), HO && this.yg.kR.ykO(this)
-     }, YD.prototype.jkO = function() {
+       hj(this, "fTU");
+       var nU = this.eTU;
+       this.sA.UTU.tTU(this), this.sA.lE.tTU(this), this.EA = UU, this.sA.Cu.zB.HTU(this.i, this.j, this.k, UU), this.VjU++;
+       for (var FU = 0; FU < 3; FU++) this.MKU[FU]++;
+       this.cFU = !1, this.vKU = !1, this.xKU = !0, this.TTU = 0, this.wTU = !1, this.ATU.empty(), this.sA.UTU.dKU(this), this.sA.lE.dKU(this);
+       var OU = !!this.wZ;
+       (0, oj.b)(this), this.qTU = !1, this.uTU = null, this.WTU = !1, this.aTU = !1, this.DTU(), jU !== Ej ? this.HW.fill(jU) : this.HW.fill(Ej), Ij(this, eU), this.sA.lE.RTU(this, nU), OU && this.sA.lE.LTU(this)
+     }, Zj.prototype.DTU = function() {
```

#### 1107. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10672` → after: `L10311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10311) · [Before (L10672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10672)

```diff
-               var SO = this.SkO.get(DO, MO, TO);
+               var FU = this.nTU.get(jU, eU, nU);
```

#### 1108. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10674-L10675` → after: `L10313-L10314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10313-L10314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10313-L10314) · [Before (L10674-L10675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10674-L10675)

```diff
-                 var HO = SO.ZkO;
-                 SO.ZkO = !1, OO && HO && SO.ukO > 0 && (SO.USO = !0, this.yg.qL.ikO(SO))
+                 var OU = FU.WTU;
+                 FU.WTU = !1, UU && OU && FU.OTU > 0 && (FU.cFU = !0, this.sA.Cu.STU(FU))
```

#### 1109. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10679-L10681` → after: `L10318-L10320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10318-L10320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10318-L10320) · [Before (L10679-L10681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10679-L10681)

```diff
-       return this.wg.get(OO, DO, MO)
-     }, YD.prototype.YkO = function(OO, DO, MO) {
-       return this.yg.pL.zP[this.wg.get(OO, DO, MO)]
+       return this.EA.get(UU, jU, eU)
+     }, Zj.prototype.cTU = function(UU, jU, eU) {
+       return this.sA.Ru.FW[this.EA.get(UU, jU, eU)]
```

#### 1110. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10683` → after: `L10322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10322) · [Before (L10683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10683)

```diff
-       var SO = this.wg.get(OO, DO, MO);
+       var FU = this.EA.get(UU, jU, eU);
```

#### 1111. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10685-L10690` → after: `L10324-L10329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10324-L10329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10324-L10329) · [Before (L10685-L10690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10685-L10690)

```diff
-       this.ZkO = !1, this.wg.set(OO, DO, MO, TO), this.ADO++;
-       var HO = this.yg.pL.zP,
-         IO = this.yg.pL.NkO,
-         uO = this.yg.pL.lkO,
-         kO = this.yg.pL.dkO;
-       uO[TO] || (this.MkO = !1), 0 !== TO && this.TkO && (this.TkO = !1, this.yg.kR.ekO(this, !0)), this.iP[DO] !== TO && (this.iP[DO] = yD);
+       this.WTU = !1, this.EA.set(UU, jU, eU, nU), this.VjU++;
+       var OU = this.sA.Ru.FW,
+         pU = this.sA.Ru.XTU,
+         KU = this.sA.Ru.oTU,
+         TU = this.sA.Ru.ETU;
+       KU[nU] || (this.jTU = !1), 0 !== nU && this.eTU && (this.eTU = !1, this.sA.lE.RTU(this, !0)), this.HW[jU] !== nU && (this.HW[jU] = Ej);
```

#### 1112. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10693-L10694` → after: `L10332-L10333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10332-L10333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10332-L10333) · [Before (L10693-L10694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10693-L10694)

```diff
-       aO && fD(this, aO, "qkO", OO, DO, MO), QO ? (fD(this, QO, "SF", OO, DO, MO), this.xkO.add(OO, DO, MO)) : this.xkO.remove(OO, DO, MO);
-       var LO = this.yg.DkO,
+       wU && Yj(this, wU, "BTU", UU, jU, eU), qU ? (Yj(this, qU, "pM", UU, jU, eU), this.ATU.add(UU, jU, eU)) : this.ATU.remove(UU, jU, eU);
+       var uU = this.sA.UTU,
```

#### 1113. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10697` → after: `L10336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10336) · [Before (L10697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10697)

```diff
-       gO && LO.hkO(this, 0, OO, DO, MO), zO && LO.hkO(this, TO, OO, DO, MO);
+       AU && uU.ZTU(this, 0, UU, jU, eU), lU && uU.ZTU(this, nU, UU, jU, eU);
```

#### 1114. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10702-L10707` → after: `L10341-L10346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10341-L10346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10341-L10346) · [Before (L10702-L10707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10702-L10707)

```diff
-       (gO || zO) && (this.buO = !0), (EO || PO || xO || XO) && (this.USO = !0, this.VuO = !0);
-       const pO = this.USO || this.buO;
-       pO && (this.USO && (this.gkO = !0), this.yg.qL.ikO(this, !0));
-       var wO = this.yg.pL.rkO,
-         CO = this.yg.pL.ckO,
-         ZO = this.yg.pL.BkO,
+       (AU || lU) && (this.vKU = !0), (JU || WU || aU || zU) && (this.cFU = !0, this.xKU = !0);
+       const fU = this.cFU || this.vKU;
+       fU && (this.cFU && (this.wTU = !0), this.sA.Cu.STU(this, !0));
+       var tU = this.sA.Ru.rTU,
+         HU = this.sA.Ru.YTU,
+         DU = this.sA.Ru.GTU,
```

#### 1115. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10722` → after: `L10361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10361) · [Before (L10722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10722)

```diff
-         OO === RO && this.ouO[0]++, DO === RO && this.ouO[1]++, MO === RO && this.ouO[2]++
+         UU === NU && this.MKU[0]++, jU === NU && this.MKU[1]++, eU === NU && this.MKU[2]++
```

#### 1116. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10729-L10734` → after: `L10368-L10373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10368-L10373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10368-L10373) · [Before (L10729-L10734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10729-L10734)

```diff
-                 var dO = this.SkO.get(fO, NO, lO);
-                 dO && (sO && (dO.ZkO = !1), AO && (dO.USO = !0, dO.VuO = !0, dO.gkO = !0, this.yg.qL.ikO(dO, !0)))
-               }(KO || UO) && (this.yg.YL.jR ? (this.USO = !0, this.gkO = !0, pO || this.yg.qL.ikO(this, !0)) : this.zkO = !1)
-     }, YD.prototype.mkO = function() {
-       this.USO && (this.yg.kR.FkO(this) && (this.ukO++, this.USO = !1, this.VuO = !1, this.QkO || (this.gkO = !1), this.yg.kR.ekO(this)));
-       this.buO && (this.yg.DkO.tkO(), this.buO = !1)
+                 var hU = this.nTU.get(YU, IU, GU);
+                 hU && (SU && (hU.WTU = !1), cU && (hU.cFU = !0, hU.xKU = !0, hU.wTU = !0, this.sA.Cu.STU(hU, !0)))
+               }(RU || LU) && (this.sA.hu.kE ? (this.cFU = !0, this.wTU = !0, fU || this.sA.Cu.STU(this, !0)) : this.qTU = !1)
+     }, Zj.prototype.hTU = function() {
+       this.cFU && (this.sA.lE.VTU(this) && (this.OTU++, this.cFU = !1, this.xKU = !1, this.TTU || (this.wTU = !1), this.sA.lE.RTU(this)));
+       this.vKU && (this.sA.UTU.yTU(), this.vKU = !1)
```

#### 1117. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10736` → after: `L10375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10375) · [Before (L10736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10736)

```diff
-       dD(this, "skO"), this.xkO.empty(), this.yg.DkO.AkO(this), this.yg.kR.AkO(this), this.wg.data = null, this.wg = null, this.SkO.data = null, this.SkO = null, (0, eD.c)(this), this.mF = !0
+       hj(this, "fTU"), this.ATU.empty(), this.sA.UTU.tTU(this), this.sA.lE.tTU(this), this.EA.data = null, this.EA = null, this.nTU.data = null, this.nTU = null, (0, oj.b)(this), this.Qv = !0
```

#### 1118. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10738-L10741` → after: `L10377-L10380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10377-L10380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10377-L10380) · [Before (L10738-L10741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10738-L10741)

```diff
-     var qD = MO(1627);
-     const hD = qO.g.UL,
-       rD = (0, dO.k)("Air"),
-       cD = (0, dO.k)("Grass Block");
+     var Vj = eU(1686);
+     const yj = VU.g.ou,
+       ij = (0, hU.m)("Air"),
+       gj = (0, hU.m)("Grass Block");
```

#### 1119. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10744` → after: `L10383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10383) · [Before (L10744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10744)

```diff
-       return `${OO}|${DO}|${MO}`
+       return `${UU}|${jU}|${eU}`
```

#### 1120. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10750` → after: `L10389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10389) · [Before (L10750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10750)

```diff
-     MO(5755);
+     eU(5943);
```

#### 1121. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10752` → after: `L10391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10391) · [Before (L10752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10752)

```diff
-     UO.k.subscribe("changeBlockFail", (OO => {
+     LU.m.subscribe("changeBlockFail", (UU => {
```

#### 1122. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10754` → after: `L10393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10393) · [Before (L10754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10754)

```diff
-           sO: DO
+           LU: jU
```

#### 1123. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10757-L10758` → after: `L10396-L10397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10396-L10397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10396-L10397) · [Before (L10757-L10758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10757-L10758)

```diff
-         if (!(0, gO.e)().VkO(DO[0], DO[1], DO[2])) {
-           const OO = `${(0,nO.O)(DO)}|${tD}`;
+         if (!(0, AU.d)().QTU(jU[0], jU[1], jU[2])) {
+           const UU = `${(0,dU.S)(jU)}|${sj}`;
```

#### 1124. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10774` → after: `L10413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10413) · [Before (L10774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10774)

```diff
-           UL: qO.g.UL,
+           ou: VU.g.ou,
```

#### 1125. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10784` → after: `L10423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10423) · [Before (L10784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10784)

```diff
-         return null !== (OO = this.worker) && void 0 !== OO ? OO : this.startWorker()
+         return null !== (UU = this.worker) && void 0 !== UU ? UU : this.startWorker()
```

#### 1126. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10805` → after: `L10444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10444) · [Before (L10805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10805)

```diff
-             } = DO, SO = uD()(new Uint16Array(MO.data.buffer), [qO.g.UL, qO.g.UL, qO.g.UL]);
+             } = jU, FU = Kj()(new Uint16Array(eU.data.buffer), [VU.g.ou, VU.g.ou, VU.g.ou]);
```

#### 1127. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10840` → after: `L10479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10479) · [Before (L10840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10840)

```diff
-           IH: !1
+           KO: !1
```

#### 1128. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10846-L10849` → after: `L10485-L10488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10485-L10488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10485-L10488) · [Before (L10846-L10849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10846-L10849)

```diff
-           gS: MO,
-           xS: TO,
-           IH: HO.IH
-         }), this.generatorInitReqCounts.set(OO, (null !== (SO = this.generatorInitReqCounts.get(OO)) && void 0 !== SO ? SO : 0) + 1)
+           tF: eU,
+           DF: nU,
+           KO: OU.KO
+         }), this.generatorInitReqCounts.set(UU, (null !== (FU = this.generatorInitReqCounts.get(UU)) && void 0 !== FU ? FU : 0) + 1)
```

#### 1129. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10853` → after: `L10492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10492) · [Before (L10853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10853)

```diff
-         const TO = (null !== (DO = this.generatorInitReqCounts.get(OO)) && void 0 !== DO ? DO : 0) - 1;
+         const nU = (null !== (jU = this.generatorInitReqCounts.get(UU)) && void 0 !== jU ? jU : 0) - 1;
```

#### 1130. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10862` → after: `L10501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10501) · [Before (L10862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10862)

```diff
-           kO = null !== (IO = this.waitingChunkCallbacks[uO]) && void 0 !== IO ? IO : [];
+           TU = null !== (pU = this.waitingChunkCallbacks[KU]) && void 0 !== pU ? pU : [];
```

#### 1131. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10884` → after: `L10523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10523) · [Before (L10884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10884)

```diff
-     HD.b.setWorldgenStatsProvider((() => FD.getAndResetWorkerThroughputStats()));
+     Oj.c.setWorldgenStatsProvider((() => kj.getAndResetWorkerThroughputStats()));
```

#### 1132. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10907` → after: `L10546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10546) · [Before (L10907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10907)

```diff
-             CS: Math.floor(OO) + 199
+             cF: Math.floor(UU) + 199
```

#### 1133. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10954` → after: `L10593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10593) · [Before (L10954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L10954)

```diff
-         for (let HO = MO.y; HO <= MO.CS; HO++) {
+         for (let OU = eU.y; OU <= eU.cF; OU++) {
```

#### 1134. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11006` → after: `L10645-L10649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10645-L10649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10645-L10649) · [Before (L11006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11006)

```diff
-     const vD = [0, "length", 144, "a", "getPro", "pVal", "kojo63", "onb", 170, 193, "b", 1, 113, 178, 3, 2, 79, void 0, "c", !1, "d", !0, 250, null, 1023, 155, 189, 65536, 209, 150, 10, 55296, 56320, 6, 12, 63, 128, 171, 203, 222, "e", 131, 192, 119, "Invalid byte index", 151, 25 … [truncated]
+     const Mj = ["length", 0, 2, 1, "b", 3, "a", void 0, 5, !1, "d", !0, 52, "c", 141, "e", 62, 6, 4, "getPro", "pVal", "kojo63", "onb", "2", "g", 113, 21, 65, 223, 195, 110, 11, 68, "4", 235, 8, 16, 111, "EpSz43", 512, 256, "012345", 28, 15, 54, "f", 37, 191, 69, 218, 1023, 63, 1 … [truncated]
+ 
+     function xj(...UU) {
+       if (UU[Mj[0]] = Mj[5], UU[Mj[1]] === Mj[38]) return UU[Mj[3]] + UU[Mj[2]]
+     }
```

#### 1135. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11013-L11020` → after: `L10656-L10747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10656-L10747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10656-L10747) · [Before (L11013-L11020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11013-L11020)

```diff
-       bD(OO[vD[1]] = vD[0], OO[vD[2]] = vD[0], oD = (...DO) => {
-         if (bD(DO[vD[1]] = vD[0], DO[vD[3]] = "-1|1|1"), OO[vD[2]]++ === vD[14]) return bD(OO[vD[2]] = vD[0], DO[vD[3]] = vD[20]), DO[vD[3]];
-         if ((vD[0], LO[vD[4] + vD[5]])(vD[6] + vD[7])) DO[vD[3]] = (vD[0], LO[vD[4] + vD[5]])(vD[6] + vD[7]);
-         else if ((vD[0], LO[vD[4] + vD[5]])("iojfwe83j")) DO[vD[3]] = "2";
-         else if (function(OO) {
-             const DO = OO.pU.auO(OO.wW);
-             return XD && pD && (DO.isInCobweb !== XD || DO.isInFluid !== pD)
-           }((vD[0], gO[vD[60]])())) DO[vD[3]] = "3";
+       UU[Mj[0]] = Mj[1], "I_YyhS" in vj && function(...UU) {
+         Pj(UU[Mj[0]] = Mj[1], UU[Mj[13]] = function(...UU) {
+           for (Pj(UU[Mj[0]] = Mj[3], UU[-Mj[14]] = UU[Mj[1]].length, UU[Mj[2]] = [], UU[Mj[13]] = Mj[1], UU[Mj[10]] = Mj[1], UU[Mj[1]].sort(((UU, jU) => UU - jU))), UU[Mj[8]] = Mj[1]; UU[Mj[8]] < UU[-Mj[14]]; UU[Mj[8]]++)
+             if (!(UU[Mj[8]] > Mj[1] && UU[Mj[1]][UU[Mj[8]]] === UU[Mj[1]][UU[Mj[8]] - Mj[3]]))
+               for (Pj(UU[Mj[13]] = UU[Mj[8]] + Mj[3], UU[Mj[10]] = UU[-Mj[14]] - Mj[3]); UU[Mj[13]] < UU[Mj[10]];)
+                 if (UU[Mj[1]][UU[Mj[8]]] + UU[Mj[1]][UU[Mj[13]]] + UU[Mj[1]][UU[Mj[10]]] < Mj[1]) UU[Mj[13]]++;
+                 else if (UU[Mj[1]][UU[Mj[8]]] + UU[Mj[1]][UU[Mj[13]]] + UU[Mj[1]][UU[Mj[10]]] > Mj[1]) UU[Mj[10]]--;
+           else {
+             for (UU[Mj[2]].push([UU[Mj[1]][UU[Mj[8]]], UU[Mj[1]][UU[Mj[13]]], UU[Mj[1]][UU[Mj[10]]]]); UU[Mj[13]] < UU[Mj[10]] && UU[Mj[1]][UU[Mj[13]]] === UU[Mj[1]][UU[Mj[13]] + Mj[3]];) UU[Mj[13]]++;
+             for (; UU[Mj[13]] < UU[Mj[10]] && UU[Mj[1]][UU[Mj[10]]] === UU[Mj[1]][UU[Mj[10]] - Mj[3]];) UU[Mj[10]]--;
+             Pj(UU[Mj[13]]++, UU[Mj[10]]--)
+           }
+           return UU[Mj[2]]
+         }, console.log(UU[Mj[13]]))
+       }(), Pj(UU[Mj[4]] = Mj[1], bj = (...jU) => {
+         if (jU[Mj[0]] = Mj[1], "Enbp1t" + Mj[178] in vj && function(...UU) {
+ ... (76 more added lines; see GitHub link above)
```

#### 1136. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11022-L11027` → after: `L10749-L10756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10749-L10756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10749-L10756) · [Before (L11022-L11027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11022-L11027)

```diff
-           function MO() {
-             console.log((function(...OO) {
-               for (bD(OO[vD[1]] = vD[11], OO[-vD[9]] = OO[vD[0]].length, OO[vD[10]] = [], OO[vD[13]] = vD[0]), OO[vD[8]] = vD[0]; OO[vD[8]] < OO[-vD[9]]; OO[vD[8]]++) OO[vD[10]].push(OO[vD[8]] !== vD[0] && OO[vD[0]][OO[vD[8]]] > OO[vD[0]][OO[vD[8]] - vD[11]] ? OO[vD[10]][OO[vD[8] … [truncated]
-               for (OO[-vD[12]] = OO[-vD[9]] - vD[11]; OO[-vD[12]] >= vD[0]; OO[-vD[12]]--) OO[-vD[12]] !== OO[-vD[9]] - vD[11] && OO[vD[0]][OO[-vD[12]]] > OO[vD[0]][OO[-vD[12]] + vD[11]] && (OO[vD[10]][OO[-vD[12]]] = Math.max(OO[vD[10]][OO[-vD[12]]], OO[vD[10]][OO[-vD[12]] + vD[1 … [truncated]
-               return OO[vD[13]]
-             }))
+           function FU(...UU) {
+             Pj(UU[Mj[0]] = Mj[1], UU[Mj[4]] = function(...UU) {
+               for (Pj(UU[Mj[0]] = Mj[3], UU[Mj[28]] = Mj[1], UU[Mj[4]] = {}, UU[Mj[13]] = Mj[1], UU[-Mj[26]] = Mj[1], UU[Mj[15]] = Mj[1], UU[-Mj[25]] = UU[Mj[1]].length), UU[Mj[24]] = Mj[1]; UU[Mj[24]] < UU[-Mj[25]]; UU[Mj[24]]++) {
+                 for (Pj(UU[Mj[4]] = {}, UU[Mj[13]] = Mj[1], UU[-Mj[26]] = Mj[3]), UU[Mj[27]] = UU[Mj[24]] + Mj[3]; UU[Mj[27]] < UU[-Mj[25]]; UU[Mj[27]]++) UU[Mj[1]][UU[Mj[24]]].x !== UU[Mj[1]][UU[Mj[27]]].x || UU[Mj[1]][UU[Mj[24]]].y !== UU[Mj[1]][UU[Mj[27]]].y ? (UU[Mj[1]][UU[Mj … [truncated]
+                 Pj(UU[Mj[13]] += UU[-Mj[26]], UU[Mj[28]] = Math.max(UU[Mj[28]], UU[Mj[13]]))
+               }
+               return UU[Mj[28]]
+             }, console.log(UU[Mj[4]]))
```

#### 1137. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11029-L11030` → after: `L10758-L10761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10758-L10761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10758-L10761) · [Before (L11029-L11030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11029-L11030)

```diff
-           if ("lW3ITM0" in VD && MO(), (vD[0], LO[vD[4] + vD[5]])("kpj")) DO[vD[3]] = "4";
-           else {
+           if ("yxaF91" + Mj[23] in vj && FU(), function(UU) {
+               const jU = UU.OE.uKU(UU.rG);
+               return zj && fj && (jU.isInCobweb !== zj || jU.isInFluid !== fj)
+             }((Mj[1], AU[Mj[176]])())) {
```

#### 1138. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11032-L11043` → after: `L10763-L10774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10763-L10774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10763-L10774) · [Before (L11032-L11043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11032-L11043)

```diff
-               bD(OO[vD[1]] = vD[0], OO[-vD[22]] = function(...DO) {
-                 return DO[vD[1]] = vD[15], OO[vD[11]]({}, DO[vD[0]], DO[vD[11]])
-               }, OO[vD[11]] = function(...DO) {
-                 if (bD(DO[vD[1]] = vD[14], DO[vD[3]] = {}), DO[vD[0]][DO[vD[11]] + DO[vD[15]]] !== vD[17]) return DO[vD[0]][DO[vD[11]] + DO[vD[15]]];
-                 if (DO[vD[11]] === DO[vD[15]]) return vD[21];
-                 for (DO[vD[16]] = vD[0]; DO[vD[16]] < DO[vD[11]].length; DO[vD[16]]++) DO[vD[3]][DO[vD[11]][DO[vD[16]]]] === vD[17] && (DO[vD[3]][DO[vD[11]][DO[vD[16]]]] = vD[0]), DO[vD[3]][DO[vD[15]][DO[vD[16]]]] === vD[17] && (DO[vD[3]][DO[vD[15]][DO[vD[16]]]] = vD[0]), bD(DO[v … [truncated]
-                 for (DO[vD[18]] in DO[vD[3]])
-                   if (DO[vD[3]][DO[vD[18]]] !== vD[0]) return DO[vD[0]][DO[vD[11]] + DO[vD[15]]] = vD[19], vD[19];
-                 for (DO[vD[20]] = vD[11]; DO[vD[20]] < DO[vD[11]].length; DO[vD[20]]++)
-                   if (OO[vD[11]](DO[vD[0]], DO[vD[11]].substr(vD[0], DO[vD[20]]), DO[vD[15]].substr(vD[0], DO[vD[20]])) && OO[vD[11]](DO[vD[0]], DO[vD[11]].substr(DO[vD[20]]), DO[vD[15]].substr(DO[vD[20]])) || OO[vD[11]](DO[vD[0]], DO[vD[11]].substr(vD[0], DO[vD[20]]), DO[vD[15]] … [truncated]
-                 return DO[vD[0]][DO[vD[11]] + DO[vD[15]]] = vD[19], vD[19]
-               }, console.log(OO[-vD[22]]))
+               Pj(UU[Mj[0]] = Mj[1], UU[Mj[6]] = function(...jU) {
+                 return jU[Mj[0]] = Mj[2], UU[Mj[4]]({}, jU[Mj[1]], jU[Mj[3]])
+               }, UU[Mj[4]] = function(...jU) {
+                 if (Pj(jU[Mj[0]] = Mj[5], jU[Mj[29]] = {}), jU[Mj[1]][jU[Mj[3]] + jU[Mj[2]]] !== Mj[7]) return jU[Mj[1]][jU[Mj[3]] + jU[Mj[2]]];
+                 if (jU[Mj[3]] === jU[Mj[2]]) return Mj[11];
+                 for (jU[Mj[4]] = Mj[1]; jU[Mj[4]] < jU[Mj[3]].length; jU[Mj[4]]++) jU[Mj[29]][jU[Mj[3]][jU[Mj[4]]]] === Mj[7] && (jU[Mj[29]][jU[Mj[3]][jU[Mj[4]]]] = Mj[1]), jU[Mj[29]][jU[Mj[2]][jU[Mj[4]]]] === Mj[7] && (jU[Mj[29]][jU[Mj[2]][jU[Mj[4]]]] = Mj[1]), Pj(jU[Mj[29]][jU[ … [truncated]
+                 for (jU[Mj[8]] in jU[Mj[29]])
+                   if (jU[Mj[29]][jU[Mj[8]]] !== Mj[1]) return jU[Mj[1]][jU[Mj[3]] + jU[Mj[2]]] = Mj[9], Mj[9];
+                 for (jU[Mj[17]] = Mj[3]; jU[Mj[17]] < jU[Mj[3]].length; jU[Mj[17]]++)
+                   if (UU[Mj[4]](jU[Mj[1]], jU[Mj[3]].substr(Mj[1], jU[Mj[17]]), jU[Mj[2]].substr(Mj[1], jU[Mj[17]])) && UU[Mj[4]](jU[Mj[1]], jU[Mj[3]].substr(jU[Mj[17]]), jU[Mj[2]].substr(jU[Mj[17]])) || UU[Mj[4]](jU[Mj[1]], jU[Mj[3]].substr(Mj[1], jU[Mj[17]]), jU[Mj[2]].substr(j … [truncated]
+                 return jU[Mj[1]][jU[Mj[3]] + jU[Mj[2]]] = Mj[9], Mj[9]
+               }, console.log(UU[Mj[6]]))
```

#### 1139. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11045-L11059` → after: `L10776-L10889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10776-L10889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10776-L10889) · [Before (L11045-L11059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11045-L11059)

```diff
-             if ("wzFLUm" in VD && TO(), (vD[0], LO[vD[4] + vD[5]])("urhrff")) DO[vD[3]] = "5";
-             else {
-               function SO(...OO) {
-                 OO[vD[1]] = vD[0]
-               }
-               if ("yr7omU" in VD && SO(), atob.toString().includes("native"))
-                 if (Object.getOwnPropertyDescriptor(window, "atob").get !== vD[17]) {
-                   function HO() {
-                     console.log((function(...OO) {
-                       if (bD(OO[vD[1]] = vD[11], OO[vD[3]] = OO[vD[0]].length), OO[vD[3]] < vD[15]) return vD[0];
-                       if (bD(OO[vD[10]] = Math.max(...OO[vD[0]]), OO[vD[14]] = Math.min(...OO[vD[0]])), OO[vD[10]] === OO[vD[14]]) return vD[0];
-                       for (bD(OO[vD[34]] = Array(OO[vD[3]] - vD[11]).fill(Number.MAX_SAFE_INTEGER), OO[vD[40]] = Array(OO[vD[3]] - vD[11]).fill(Number.MIN_SAFE_INTEGER), OO[vD[33]] = Math.ceil((OO[vD[10]] - OO[vD[14]]) / (OO[vD[3]] - vD[11])), OO[vD[57]] = vD[0]), OO[vD[56]] = vD … [truncated]
-                       for (bD(OO[vD[59]] = Number.MIN_SAFE_INTEGER, OO[-vD[55]] = OO[vD[14]]), OO[vD[58]] = vD[0]; OO[vD[58]] < OO[vD[3]] - vD[11]; OO[vD[58]]++) OO[vD[34]][OO[vD[58]]] === Number.MAX_SAFE_INTEGER && OO[vD[40]][OO[vD[58]]] === Number.MIN_SAFE_INTEGER || bD(OO[vD[5 … [truncated]
-                       return OO[vD[59]] = Math.max(OO[vD[59]], OO[vD[10]] - OO[-vD[55]]), OO[vD[59]]
-                     }))
+             "L0z4PH" in vj && OU(), jU[Mj[6]] = "3"
+           } else if ((Mj[1], uU[Mj[19] + Mj[20]])("kpj")) {
+             function pU(...UU) {
+               UU[Mj[0]] = Mj[1]
+             }
+             "gemHd8" + Mj[180] in vj && pU(), jU[Mj[6]] = Mj[33]
+           } else if ((Mj[1], uU[Mj[19] + Mj[20]])("urhrff")) jU[Mj[6]] = "5";
+           else {
+             function KU(...UU) {
+               Pj(UU[Mj[0]] = Mj[1], UU[-Mj[66]] = function(...UU) {
+                 function jU(...UU) {
+                   return UU[Mj[0]] = Mj[2], OU(nU(pU(UU[Mj[1]]), pU(UU[Mj[3]])))
+                 }
+ 
+                 function eU(...UU) {
+                   return UU[Mj[0]] = Mj[5],
+ ... (98 more added lines; see GitHub link above)
```

#### 1140. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11061-L11062` → after: `L10891-L10914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10891-L10914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10891-L10914) · [Before (L11061-L11062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11061-L11062)

```diff
-                   "YoXU2HO" in VD && HO(), DO[vD[3]] = vD[60]
-                 } else if ((vD[0], LO[vD[4] + vD[5]])("y4ynb")) DO[vD[3]] = "p";
+                   return jU[Mj[49]]
+                 }
+ 
+                 function fU(...UU) {
+                   return Pj(UU[Mj[0]] = Mj[2], UU[Mj[65]] = (UU[Mj[1]] & Mj[64]) + (UU[Mj[3]] & Mj[64]), UU[Mj[4]] = (UU[Mj[1]] >> Mj[36]) + (UU[Mj[3]] >> Mj[36]) + (UU[Mj[65]] >> Mj[36])), UU[Mj[4]] << Mj[36] | UU[Mj[65]] & Mj[64]
+                 }
+                 return Pj(UU[Mj[0]] = Mj[1], UU[Mj[6]] = Mj[1], UU[Mj[3]] = ""), UU[Mj[13]] = new Array(Mj[103], Mj[104], -Mj[105], -Mj[106], Mj[107], Mj[108], -Mj[109], -Mj[110], -Mj[111], Mj[112], Mj[113], Mj[114], Mj[115], -Mj[116], -Mj[117], -Mj[118], -Mj[119], -Mj[120], Mj[1 … [truncated]
+                   hex: function(...UU) {
+                     return UU[Mj[0]] = Mj[3], FU(function(...UU) {
+                       return UU[Mj[0]] = Mj[3], TU(zU(KU(UU[Mj[1]]), UU[Mj[1]].length * Mj[35]))
+                     }(pU(UU[Mj[1]])))
+                   },
+                   b64: jU,
+                   any: eU,
+                   hex_hmac: function(...UU) {
+                     return UU[Mj[0]] = Mj[2], FU(nU(pU(UU[Mj[1]]), pU(UU[Mj[3]])))
+ ... (8 more added lines; see GitHub link above)
```

#### 1141. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11064-L11073` → after: `L10916-L10919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10916-L10919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10916-L10919) · [Before (L11064-L11073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11064-L11073)

```diff
-                 function IO() {
-                   const OO = require("big-integer");
-                   module.exports = class {
-                     static randomPrime(DO) {
-                       const MO = OO.one.shiftLeft(DO - vD[11]),
-                         TO = OO.one.shiftLeft(DO).prev();
-                       for (; vD[21];) {
-                         let DO = OO.randBetween(MO, TO);
-                         if (DO.isProbablePrime(256)) return DO
-                       }
+                 function TU(...UU) {
+                   Pj(UU[Mj[0]] = Mj[1], UU[-Mj[68]] = function(...UU) {
+                     function jU(...UU) {
+                       return UU[Mj[0]] = Mj[2], OU(nU(pU(UU[Mj[1]]), pU(UU[Mj[3]])))
```

#### 1142. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11075-L11086` → after: `L10921-L10950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10921-L10950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10921-L10950) · [Before (L11075-L11086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11075-L11086)

```diff
-                     static generate(...DO) {
-                       DO[vD[1]] = vD[11];
-                       const MO = OO(65537);
-                       let TO, SO;
-                       DO[vD[11]] = vD[17];
-                       do {
-                         bD(TO = this.randomPrime(DO[vD[0]] / vD[15]), SO = this.randomPrime(DO[vD[0]] / vD[15]), DO[vD[11]] = OO.lcm(TO.prev(), SO.prev()))
-                       } while (OO.gcd(MO, DO[vD[11]]).notEquals(vD[11]) || TO.minus(SO).abs().shiftRight(DO[vD[0]] / vD[15] - 100).isZero());
-                       return {
-                         e: MO,
-                         n: TO.multiply(SO),
-                         d: MO.modInv(DO[vD[11]])
+ 
+                     function eU(...UU) {
+                       return UU[Mj[0]] = Mj[5],
+                         function(...UU) {
+                           var jU, eU, nU, FU;
+                           for (Pj(UU[Mj[0]] = Mj[2], UU[Mj[81]] = UU[Mj[3]].length, UU[Mj[80]] = Array()), UU[Mj[18]] = Array(Math.ceil(UU[Mj[1]].length / Mj[2])), jU = Mj[1]; jU < UU[Mj[18]].length; jU++) UU[Mj[18]][jU] = UU[Mj[1]].charCodeAt(jU * Mj[2]) << Mj[35] | UU[Mj[1]].ch … [truncated]
+                           for (; UU[Mj[18]].length > Mj[1];) {
+                             for (Pj(FU = Array(), nU = Mj[1]), jU = Mj[1]; jU < UU[Mj[18]].length; jU++) Pj(nU = (nU << Mj[36]) + UU[Mj[18]][jU], eU = Math.floor(nU / UU[Mj[81]]), nU -= eU * UU[Mj[81]]), (FU.length > Mj[1] || eU > Mj[1]) && (FU[FU.length] = eU);
+                             Pj(UU[Mj[80]][UU[Mj[80]].length] = nU, UU[Mj[18]] = FU)
+                           }
+                           for (UU[Mj[10]] = "", jU = UU[Mj[80]].length - Mj[3]; jU >= Mj[1]; jU--) UU[Mj[10]] += UU[Mj[3]].charAt(UU[Mj[80]][jU]);
+                           for (UU[Mj[15]] = Math.ceil(UU[Mj[1]].length * Mj[35] / (Math.log(UU[Mj[3]].length) / Math.log(Mj[2]))), jU = UU[Mj[10]].length; jU < UU[Mj[15]]; jU++) UU[Mj[10]] = UU[Mj[3]][Mj[1]] + UU[Mj[10]];
+                           return UU[Mj[10]]
+                         }(nU(pU(UU[Mj[1]]), pU(UU[Mj[3]])), UU[Mj[2]])
+                     }
+ 
+ ... (14 more added lines; see GitHub link above)
```

#### 1143. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11089-L11090` → after: `L10955-L10965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10955-L10965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10955-L10965) · [Before (L11089-L11090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11089-L11090)

```diff
-                     static encrypt(DO, MO, TO) {
-                       return OO(DO).modPow(TO, MO)
+ 
+                     function OU(...jU) {
+                       jU[Mj[0]] = Mj[3];
+                       try {
+                         UU[Mj[10]]
+                       } catch (eU) {
+                         UU[Mj[10]] = ""
+                       }
+                       for (Pj(jU[Mj[3]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", jU[Mj[4]] = "", jU[Mj[78]] = jU[Mj[1]].length), jU[-Mj[77]] = Mj[1]; jU[-Mj[77]] < jU[Mj[78]]; jU[-Mj[77]] += Mj[5])
+                         for (jU[Mj[79]] = jU[Mj[1]].charCodeAt(jU[-Mj[77]]) << Mj[36] | (jU[-Mj[77]] + Mj[3] < jU[Mj[78]] ? jU[Mj[1]].charCodeAt(jU[-Mj[77]] + Mj[3]) << Mj[35] : Mj[1]) | (jU[-Mj[77]] + Mj[2] < jU[Mj[78]] ? jU[Mj[1]].charCodeAt(jU[-Mj[77]] + Mj[2]) : Mj[1]), jU[Mj … [truncated]
+                       return jU[Mj[4]]
```

#### 1144. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11092-L11093` → after: `L10967-L10971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10967-L10971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10967-L10971) · [Before (L11092-L11093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11092-L11093)

```diff
-                     static decrypt(DO, MO, TO) {
-                       return OO(DO).modPow(MO, TO)
+ 
+                     function pU(...UU) {
+                       var jU, eU;
+                       for (Pj(UU[Mj[0]] = Mj[3], UU[Mj[3]] = "", UU[Mj[2]] = -Mj[3]); ++UU[Mj[2]] < UU[Mj[1]].length;) Pj(jU = UU[Mj[1]].charCodeAt(UU[Mj[2]]), eU = UU[Mj[2]] + Mj[3] < UU[Mj[1]].length ? UU[Mj[1]].charCodeAt(UU[Mj[2]] + Mj[3]) : Mj[1]), Mj[82] <= jU && jU <= Mj[8 … [truncated]
+                       return UU[Mj[3]]
```

#### 1145. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11095-L11098` → after: `L10973-L10977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10973-L10977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10973-L10977) · [Before (L11095-L11098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11095-L11098)

```diff
-                     static encode(...DO) {
-                       DO[vD[1]] = vD[11];
-                       const MO = DO[vD[0]].split("").map((OO => OO.charCodeAt())).join("");
-                       return OO(MO)
+ 
+                     function KU(...UU) {
+                       for (Pj(UU[Mj[0]] = Mj[3], UU[Mj[3]] = Array(UU[Mj[1]].length >> Mj[2])), UU[Mj[4]] = Mj[1]; UU[Mj[4]] < UU[Mj[3]].length; UU[Mj[4]]++) UU[Mj[3]][UU[Mj[4]]] = Mj[1];
+                       for (UU[Mj[4]] = Mj[1]; UU[Mj[4]] < UU[Mj[1]].length * Mj[35]; UU[Mj[4]] += Mj[35]) UU[Mj[3]][UU[Mj[4]] >> Mj[8]] |= (UU[Mj[1]].charCodeAt(UU[Mj[4]] / Mj[35]) & Mj[55]) << Mj[59] - UU[Mj[4]] % Mj[57];
+                       return UU[Mj[3]]
```

#### 1146. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11100-L11108` → after: `L10979-L10982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10979-L10982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10979-L10982) · [Before (L11100-L11108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11100-L11108)

```diff
-                     static decode(...OO) {
-                       OO[vD[1]] = vD[11];
-                       const DO = OO[vD[0]].toString();
-                       OO[vD[42]] = "";
-                       for (let MO = vD[0]; MO < DO.length; MO += vD[15]) {
-                         let TO = Number(DO.substr(MO, vD[15]));
-                         TO <= vD[57] ? (OO[vD[42]] += String.fromCharCode(Number(DO.substr(MO, vD[14]))), MO++) : OO[vD[42]] += String.fromCharCode(TO)
-                       }
-                       return OO[vD[42]]
+ 
+                     function TU(...UU) {
+                       for (Pj(UU[Mj[0]] = Mj[3], UU[-Mj[93]] = ""), UU[Mj[4]] = Mj[1]; UU[Mj[4]] < UU[Mj[1]].length * Mj[57]; UU[Mj[4]] += Mj[35]) UU[-Mj[93]] += String.fromCharCode(UU[Mj[1]][UU[Mj[4]] >> Mj[8]] >>> Mj[59] - UU[Mj[4]] % Mj[57] & Mj[55]);
+                       return UU[-Mj[93]]
```

#### 1147. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11110-L11132` → after: `L10984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10984) · [Before (L11110-L11132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11110-L11132)

```diff
-                   }
-                 }
-                 if ("Dc52eRi" in VD && IO(), (vD[0], LO[vD[4] + vD[5]])("y4ynl")) DO[vD[3]] = "o";
-                 else {
-                   function uO(...OO) {
-                     OO[vD[1]] = vD[0];
-                     const DO = require("path"),
-                       {
-                         version: MO
-                       } = require("../../package"),
-                       {
-                         version: TO
-                       } = require("@redacted/enterprise-plugin/package"),
-                       {
-                         version: SO
-                       } = require("@redacted/components/package"),
- ... (7 more removed lines; see GitHub link above)
+ 
```

#### 1148. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11134-L11138` → after: `L10986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10986) · [Before (L11134-L11138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11134-L11138)

```diff
-                       bD(OO[vD[1]] = vD[0], OO[vD[9]] = function(...DO) {
-                         return bD(DO[vD[1]] = vD[14], DO[vD[3]] = {}), DO[vD[15]].length !== DO[vD[0]].length + DO[vD[11]].length ? vD[19] : OO[-vD[61]](DO[vD[0]], DO[vD[11]], DO[vD[15]], vD[0], vD[0], vD[0], DO[vD[3]])
-                       }, OO[-vD[61]] = function(...DO) {
-                         return bD(DO[vD[1]] = vD[54], DO[vD[54]] = vD[19]), DO[vD[62]] >= DO[vD[15]].length ? vD[21] : DO[vD[33]]["" + DO[vD[14]] + DO[vD[63]] + DO[vD[62]]] !== vD[17] ? DO[vD[33]]["" + DO[vD[14]] + DO[vD[63]] + DO[vD[62]]] : (DO[vD[15]][DO[vD[62]]] === DO[vD[0]][ … [truncated]
-                       }, console.log(OO[vD[9]]))
+                       return UU[Mj[0]] = Mj[2], UU[Mj[1]] >>> UU[Mj[3]] | UU[Mj[1]] << Mj[57] - UU[Mj[3]]
```

#### 1149. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11140-L11142` → after: `L10988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10988) · [Before (L11140-L11142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11140-L11142)

```diff
-                     "Bs4aZ87" in VD && kO(), DO[vD[3]] = "q"
-                   } else if ((vD[0], LO[vD[4] + vD[5]])("ksafdu")) DO[vD[3]] = "r";
-                   else if ((vD[0], LO[vD[4] + vD[5]])("dfgaasdas")) {
+ 
```

#### 1150. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11144-L11148` → after: `L10990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10990) · [Before (L11144-L11148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11144-L11148)

```diff
-                       bD(OO[vD[1]] = vD[0], OO[-vD[65]] = function(...OO) {
-                         for (bD(OO[vD[1]] = vD[11], OO[-vD[64]] = OO[vD[0]].length, OO[vD[10]] = [], OO[vD[14]] = vD[0]), OO[vD[63]] = vD[0]; OO[vD[63]] < OO[-vD[64]]; OO[vD[63]]++) OO[vD[10]].push(OO[vD[63]] !== vD[0] && OO[vD[0]][OO[vD[63]]] > OO[vD[0]][OO[vD[63]] - vD[11]] ? O … [truncated]
-                         for (OO[vD[62]] = OO[-vD[64]] - vD[11]; OO[vD[62]] >= vD[0]; OO[vD[62]]--) OO[vD[62]] !== OO[-vD[64]] - vD[11] && OO[vD[0]][OO[vD[62]]] > OO[vD[0]][OO[vD[62]] + vD[11]] && (OO[vD[10]][OO[vD[62]]] = Math.max(OO[vD[10]][OO[vD[62]]], OO[vD[10]][OO[vD[62]] + v … [truncated]
-                         return OO[vD[14]]
-                       }, console.log(OO[-vD[65]]))
+                       return UU[Mj[0]] = Mj[2], UU[Mj[1]] >>> UU[Mj[3]]
```

#### 1151. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11150-L11152` → after: `L10992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10992) · [Before (L11150-L11152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11150-L11152)

```diff
-                     "KCynXe_" in VD && aO(), DO[vD[3]] = "s"
-                   } else if ((vD[0], LO[vD[4] + vD[5]])(vD[67] + vD[68])) DO[vD[3]] = (vD[0], wD[vD[66]])((vD[0], LO[vD[4] + vD[5]])(vD[67] + vD[68]));
-                   else {
+ 
```

#### 1152. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11154` → after: `L10994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10994) · [Before (L11154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11154)

```diff
-                       OO[vD[1]] = vD[0]
+                       return UU[Mj[0]] = Mj[5], UU[Mj[1]] & UU[Mj[3]] ^ ~UU[Mj[1]] & UU[Mj[2]]
```

#### 1153. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11156-L11197` → after: `L10996-L10998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10996-L10998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L10996-L10998) · [Before (L11156-L11197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11156-L11197)

```diff
-                     if ("S84RpW" in VD && QO(), (vD[0], LO[vD[4] + vD[5]])("lasedkhas")) DO[vD[3]] = "u";
-                     else if ((vD[0], LO[vD[4] + vD[5]])("qmzf8k3n")) {
-                       function zO(...OO) {
-                         OO[vD[1]] = vD[0]
-                       }
-                       "fErKjq" in VD && zO(), DO[vD[3]] = vD[3]
-                     } else if ((vD[0], LO[vD[4] + vD[5]])("nb7fq2")) DO[vD[3]] = vD[10];
-                     else {
-                       function EO(...OO) {
-                         bD(OO[vD[1]] = vD[0], OO[vD[3]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", OO[vD[11]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", OO[vD[15]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119) … [truncated]
-                       }
-                       if ("GCfaQU" in VD && EO(), (vD[0], LO[vD[4] + vD[5]])("lkq3m")) DO[vD[3]] = "mk:lk";
-                       else if ((vD[0], LO[vD[4] + vD[5]])(vD[69])) DO[vD[3]] = (vD[0], LO[vD[4] + vD[5]])(vD[69]);
-                       else {
-                         function PO(...OO) {
-                           bD(OO[vD[1]] = vD[0], OO[vD[3]] = function(...OO) {
- ... (26 more removed lines; see GitHub link above)
+ 
+                     function AU(...UU) {
+                       return UU[Mj[0]] = Mj[5], UU[Mj[1]] & UU[Mj[3]] ^ UU[Mj[1]] & UU[Mj[2]] ^ UU[Mj[3]] & UU[Mj[2]]
```

#### 1154. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11199-L11207` → after: `L11000-L11002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11000-L11002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11000-L11002) · [Before (L11199-L11207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11199-L11207)

```diff
-                   }
-                 }
-               } else {
-                 function XO() {
-                   ! function(...OO) {
-                     function DO(OO) {
-                       var DO, MO, TO, SO, HO = [];
-                       for (bD(DO = vD[0], MO = OO.length, TO = void 0, SO = void 0); DO < MO;) bD(TO = OO.charCodeAt(DO++), TO >= vD[31] && TO <= 56319 && DO < MO ? (64512 & (SO = OO.charCodeAt(DO++))) == vD[32] ? HO.push(((TO & vD[24]) << vD[30]) + (SO & vD[24]) + vD[27]) : (HO. … [truncated]
-                       return HO
+ 
+                     function lU(...UU) {
+                       return UU[Mj[0]] = Mj[3], wU(UU[Mj[1]], Mj[2]) ^ wU(UU[Mj[1]], Mj[94]) ^ wU(UU[Mj[1]], Mj[95])
```

#### 1155. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11211` → after: `L11006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11006) · [Before (L11211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11211)

```diff
-                       if (OO[vD[1]] = vD[11], OO[vD[0]] >= vD[31] && OO[vD[0]] <= 57343) throw Error("Lone surrogate U+" + OO[vD[0]].toString(16).toUpperCase() + " is not a scalar value")
+                       return UU[Mj[0]] = Mj[3], wU(UU[Mj[1]], Mj[17]) ^ wU(UU[Mj[1]], Mj[31]) ^ wU(UU[Mj[1]], Mj[96])
```

#### 1156. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11215` → after: `L11010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11010) · [Before (L11215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11215)

```diff
-                       return DO[vD[1]] = vD[15], OO[vD[29]](DO[vD[0]] >> DO[vD[11]] & vD[35] | vD[36])
+                       return UU[Mj[0]] = Mj[3], wU(UU[Mj[1]], Mj[53]) ^ wU(UU[Mj[1]], Mj[60]) ^ qU(UU[Mj[1]], Mj[5])
```

#### 1157. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11219` → after: `L11014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11014) · [Before (L11219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11219)

```diff
-                       return DO[vD[1]] = vD[11], (4294967168 & DO[vD[0]]) == vD[0] ? OO[vD[29]](DO[vD[0]]) : (DO[vD[3]] = "", (4294965248 & DO[vD[0]]) == vD[0] ? DO[vD[3]] = OO[vD[29]](DO[vD[0]] >> vD[33] & vD[49] | vD[42]) : (4294901760 & DO[vD[0]]) == vD[0] ? bD(MO(DO[vD[0]]),  … [truncated]
+                       return UU[Mj[0]] = Mj[3], wU(UU[Mj[1]], Mj[97]) ^ wU(UU[Mj[1]], Mj[62]) ^ qU(UU[Mj[1]], Mj[61])
```

#### 1158. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11223-L11225` → after: `L11018-L11023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11018-L11023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11018-L11023) · [Before (L11223-L11225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11223-L11225)

```diff
-                       if (DO[vD[1]] = vD[0], OO[vD[41]] >= OO[-vD[43]]) throw Error(vD[44]);
-                       if (bD(DO[vD[18]] = OO[-vD[45]][OO[vD[41]]] & vD[46], OO[vD[41]]++), (DO[vD[18]] & vD[42]) == vD[36]) return DO[vD[18]] & vD[35];
-                       throw Error(vD[50])
+                       var eU, nU, FU, OU, pU, KU, TU, wU, qU, zU, tU, HU;
+                       for (Pj(jU[Mj[0]] = Mj[2], jU[Mj[6]] = new Array(Mj[167], -Mj[168], Mj[169], -Mj[170], Mj[171], -Mj[172], Mj[173], Mj[174]), jU[Mj[4]] = new Array(Mj[63])), Pj(jU[Mj[1]][jU[Mj[3]] >> Mj[8]] |= Mj[52] << Mj[59] - jU[Mj[3]] % Mj[57], jU[Mj[1]][(jU[Mj[3]] + Mj[ … [truncated]
+                         for (Pj(eU = jU[Mj[6]][Mj[1]], nU = jU[Mj[6]][Mj[3]], FU = jU[Mj[6]][Mj[2]], OU = jU[Mj[6]][Mj[5]], pU = jU[Mj[6]][Mj[18]], KU = jU[Mj[6]][Mj[8]], TU = jU[Mj[6]][Mj[17]], wU = jU[Mj[6]][Mj[53]]), zU = Mj[1]; zU < Mj[63]; zU++) Pj(zU < Mj[36] ? jU[Mj[4]][zU … [truncated]
+                         Pj(jU[Mj[6]][Mj[1]] = fU(eU, jU[Mj[6]][Mj[1]]), jU[Mj[6]][Mj[3]] = fU(nU, jU[Mj[6]][Mj[3]]), jU[Mj[6]][Mj[2]] = fU(FU, jU[Mj[6]][Mj[2]]), jU[Mj[6]][Mj[5]] = fU(OU, jU[Mj[6]][Mj[5]]), jU[Mj[6]][Mj[18]] = fU(pU, jU[Mj[6]][Mj[18]]), jU[Mj[6]][Mj[8]] = fU(KU,  … [truncated]
+                       }
+                       return jU[Mj[6]]
```

#### 1159. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11229-L11234` → after: `L11027-L11106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11027-L11106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11027-L11106) · [Before (L11229-L11234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11229-L11234)

```diff
-                       if (bD(DO[vD[1]] = vD[0], DO[vD[3]] = vD[17], DO[vD[10]] = vD[17], DO[-vD[52]] = vD[17], DO[vD[20]] = vD[17], DO[vD[48]] = vD[17]), OO[vD[41]] > OO[-vD[43]]) throw Error(vD[44]);
-                       if (OO[vD[41]] == OO[-vD[43]]) return vD[19];
-                       if (bD(DO[vD[3]] = OO[-vD[45]][OO[vD[41]]] & vD[46], OO[vD[41]]++), (DO[vD[3]] & vD[36]) == vD[0]) return DO[vD[3]];
-                       if ((DO[vD[3]] & vD[47]) == vD[42]) {
-                         if (bD(DO[vD[10]] = HO(), DO[vD[48]] = (DO[vD[3]] & vD[49]) << vD[33] | DO[vD[10]]), DO[vD[48]] >= vD[36]) return DO[vD[48]];
-                         throw Error(vD[50])
+                       return Pj(UU[Mj[0]] = Mj[2], UU[Mj[65]] = (UU[Mj[1]] & Mj[64]) + (UU[Mj[3]] & Mj[64]), UU[Mj[5]] = (UU[Mj[1]] >> Mj[36]) + (UU[Mj[3]] >> Mj[36]) + (UU[Mj[65]] >> Mj[36])), UU[Mj[5]] << Mj[36] | UU[Mj[65]] & Mj[64]
+                     }
+                     return Pj(UU[Mj[0]] = Mj[1], UU[-Mj[72]] = Mj[1], UU[Mj[10]] = ""), UU[Mj[2]] = new Array(Mj[103], Mj[104], -Mj[105], -Mj[106], Mj[107], Mj[108], -Mj[109], -Mj[110], -Mj[111], Mj[112], Mj[113], Mj[114], Mj[115], -Mj[116], -Mj[117], -Mj[118], -Mj[119], -Mj[120] … [truncated]
+                       hex: function(...UU) {
+                         return UU[Mj[0]] = Mj[3], FU(function(...UU) {
+                           return UU[Mj[0]] = Mj[3], TU(zU(KU(UU[Mj[1]]), UU[Mj[1]].length * Mj[35]))
+                         }(pU(UU[Mj[1]])))
+                       },
+                       b64: jU,
+                       any: eU,
+                       hex_hmac: function(...UU) {
+                         return UU[Mj[0]] = Mj[2], FU(nU(pU(UU[Mj[1]]), pU(UU[Mj[3]])))
+                       },
+                       b64_hmac: jU,
+                       any_hmac: eU
+                     }
+ ... (64 more added lines; see GitHub link above)
```

#### 1160. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11236-L11238` → after: `L11108-L11149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11108-L11149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11108-L11149) · [Before (L11236-L11238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11236-L11238)

```diff
-                       if ((DO[vD[3]] & vD[51]) == vD[47]) {
-                         if (bD(DO[vD[10]] = HO(), DO[-vD[52]] = HO(), DO[vD[48]] = (DO[vD[3]] & vD[53]) << vD[34] | DO[vD[10]] << vD[33] | DO[-vD[52]]), DO[vD[48]] >= 2048) return MO(DO[vD[48]]), DO[vD[48]];
-                         throw Error(vD[50])
+                       "AieAcz" in vj && fU(), jU[Mj[6]] = "mk:lk"
+                     } else {
+                       function tU(...UU) {
+                         UU[Mj[0]] = Mj[1]
+                       }
+                       if ("TVjJnL" in vj && tU(), (Mj[1], uU[Mj[19] + Mj[20]])(Mj[191])) jU[Mj[6]] = (Mj[1], uU[Mj[19] + Mj[20]])(Mj[191]);
+                       else if ((Mj[1], LU[Mj[15]])()) jU[Mj[6]] = "mk:em";
+                       else {
+                         function HU(...UU) {
+                           function jU(...UU) {
+                             return UU[Mj[0]] = Mj[3], UU[Mj[1]][Mj[3]] * Mj[193] + (UU[Mj[1]][Mj[1]] < Mj[1] ? Mj[192] | UU[Mj[1]][Mj[1]] : UU[Mj[1]][Mj[1]])
+                           }
+ 
+                           function eU(...UU) {
+                             switch (UU[Mj[0]] = Mj[3], ((UU[Mj[1]] & Mj[192]) !== Mj[1]) * Mj[3] + (UU[Mj[1]] < Mj[1]) * Mj[2]) {
+                               case Mj[1]:
+ ... (26 more added lines; see GitHub link above)
```

#### 1161. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11243-L11254` → after: `L11152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11152) · [Before (L11243-L11254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11243-L11254)

```diff
-                     bD(OO[vD[1]] = vD[11], OO[vD[29]] = String.fromCharCode), bD(OO[-vD[45]] = vD[17], OO[-vD[43]] = vD[17], OO[vD[41]] = vD[17]), bD(OO[vD[0]].version = "3.0.0", OO[vD[0]].encode = function(...OO) {
-                       for (bD(OO[vD[1]] = vD[11], OO[vD[11]] = DO(OO[vD[0]]), OO[vD[38]] = OO[vD[11]].length, OO[-vD[37]] = -vD[11], OO[-vD[39]] = vD[17], OO[vD[40]] = ""); ++OO[-vD[37]] < OO[vD[38]];) bD(OO[-vD[39]] = OO[vD[11]][OO[-vD[37]]], OO[vD[40]] += SO(OO[-vD[39]]));
-                       return OO[vD[40]]
-                     }, OO[vD[0]].decode = function(...MO) {
-                       for (bD(MO[vD[1]] = vD[11], OO[-vD[45]] = DO(MO[vD[0]]), OO[-vD[43]] = OO[-vD[45]].length, OO[vD[41]] = vD[0], MO[vD[3]] = [], MO[vD[10]] = vD[17]);
-                         (MO[vD[10]] = IO()) !== vD[19];) MO[vD[3]].push(MO[vD[10]]);
-                       return function(...DO) {
-                         for (bD(DO[vD[1]] = vD[11], DO[-vD[26]] = DO[vD[0]].length, DO[vD[25]] = -vD[11], DO[vD[18]] = vD[17], DO[vD[28]] = ""); ++DO[vD[25]] < DO[-vD[26]];) DO[vD[18]] = DO[vD[0]][DO[vD[25]]], DO[vD[18]] > 65535 && bD(DO[vD[18]] -= vD[27], DO[vD[28]] += OO[vD[29] … [truncated]
-                         return DO[vD[28]]
-                       }(MO[vD[3]])
-                     })
-                   }("undefined" === typeof exports ? this.utf8 = {} : exports)
+                   }
```

#### 1162. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11258` → after: `L11155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11155) · [Before (L11258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11258)

```diff
-             }
+             else jU[Mj[6]] = Mj[24]
```

#### 1163. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11261` → after: `L11158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11158) · [Before (L11261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11261)

```diff
-         return DO[vD[3]]
+         return jU[Mj[6]]
```

#### 1164. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11264-L11265` → after: `L11161-L11162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11161-L11162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11161-L11162) · [Before (L11264-L11265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11264-L11265)

```diff
-     MO(1464), MO(102);
-     var GD = MO(664);
+     eU(1497), eU(123);
+     var dj = eU(773);
```

#### 1165. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11351` → after: `L11248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11248) · [Before (L11351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11351)

```diff
-         const SO = null !== (TO = null === DO || void 0 === DO ? void 0 : DO.rootName) && void 0 !== TO ? TO : OO.substring(0, MO);
+         const FU = null !== (nU = null === jU || void 0 === jU ? void 0 : jU.rootName) && void 0 !== nU ? nU : UU.substring(0, eU);
```

#### 1166. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11353-L11354` → after: `L11250-L11251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11250-L11251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11250-L11251) · [Before (L11353-L11354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11353-L11354)

```diff
-           const TO = DO ? DO.metaStr ? `|${DO.metaStr}` : "" : OO.substring(MO);
-           return `${OM[SO]}${TO}`
+           const nU = jU ? jU.metaStr ? `|${jU.metaStr}` : "" : UU.substring(eU);
+           return `${je[FU]}${nU}`
```

#### 1167. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11368-L11370` → after: `L11265-L11267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11265-L11267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11265-L11267) · [Before (L11368-L11370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11368-L11370)

```diff
-     var HM = MO(45410),
-       IM = MO(42206),
-       uM = MO(45267);
+     var pe = eU(45708),
+       Ke = eU(42571),
+       Te = eU(45605);
```

#### 1168. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11377` → after: `L11274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11274) · [Before (L11377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11377)

```diff
-       return (0, HM.d)(oO.l[OO], DO)
+       return (0, pe.c)(bU.q[UU], jU)
```

#### 1169. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11381` → after: `L11278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11278) · [Before (L11381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11381)

```diff
-         this.yg = void 0, this.state = void 0, this.numSlots = void 0, this.items = void 0, this._selectedSlotI = 0, this.temporaryClone = null, this.updatesHeld = !1, this.heldUpdate = null, this.yg = OO, this.state = DO, this.numSlots = MO, this.items = new Array(this.numSlots) … [truncated]
+         this.sA = void 0, this.state = void 0, this.numSlots = void 0, this.items = void 0, this._selectedSlotI = 0, this.temporaryClone = null, this.updatesHeld = !1, this.heldUpdate = null, this.sA = UU, this.state = jU, this.numSlots = eU, this.items = new Array(this.numSlots) … [truncated]
```

#### 1170. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11396` → after: `L11293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11293) · [Before (L11396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11396)

```diff
-               name: null !== (TO = oO.l[OO]) && void 0 !== TO && TO.keepMetaInChest ? OO : this.yg.bloxd.getMetaInfo(OO).rootName,
+               name: null !== (nU = bU.q[UU]) && void 0 !== nU && nU.keepMetaInChest ? UU : this.sA.bloxd.getMetaInfo(UU).rootName,
```

#### 1171. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11401` → after: `L11298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11298) · [Before (L11401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11401)

```diff
-         return (0, nO.u)(MO)
+         return (0, dU.E)(eU)
```

#### 1172. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11407` → after: `L11304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11304) · [Before (L11407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11407)

```diff
-           SO = MO ? MM : TM,
+           FU = eU ? ne : Fe,
```

#### 1173. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11416-L11417` → after: `L11313-L11314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11313-L11314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11313-L11314) · [Before (L11416-L11417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11416-L11417)

```diff
-           OO.name = SO(OO.name, null === (IO = this.yg.bloxd.pL.metadatas[OO.name]) || void 0 === IO ? void 0 : IO.meta);
-           if (SM(OO, void 0 !== this.yg.bloxd.pL.metadatas[OO.name] && this.yg.bloxd.getItemTypeObj(OO.name).stackable), !this.checkItem(OO)) {
+           UU.name = FU(UU.name, null === (pU = this.sA.bloxd.Ru.metadatas[UU.name]) || void 0 === pU ? void 0 : pU.meta);
+           if (Oe(UU, void 0 !== this.sA.bloxd.Ru.metadatas[UU.name] && this.sA.bloxd.getItemTypeObj(UU.name).stackable), !this.checkItem(UU)) {
```

#### 1174. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11429` → after: `L11326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11326) · [Before (L11429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11429)

```diff
-             typeObj: this.yg.bloxd.getItemTypeObj(DO)
+             typeObj: this.sA.bloxd.getItemTypeObj(jU)
```

#### 1175. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11439` → after: `L11336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11336) · [Before (L11439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11439)

```diff
-           inventory: new QM(this.yg, gM(this.state.gSO, null), 0),
+           inventory: new ue(this.sA, le(this.state.WFU, null), 0),
```

#### 1176. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11442` → after: `L11339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11339) · [Before (L11442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11442)

```diff
-         OO.yg = this.yg, OO.state.gSO = this.state.gSO, OO.numSlots = this.numSlots, OO._selectedSlotI = this._selectedSlotI, OO.items.length = this.items.length, DO.length > this.items.length && (DO.length = this.items.length);
+         UU.sA = this.sA, UU.state.WFU = this.state.WFU, UU.numSlots = this.numSlots, UU._selectedSlotI = this._selectedSlotI, UU.items.length = this.items.length, jU.length > this.items.length && (jU.length = this.items.length);
```

#### 1177. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11456` → after: `L11353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11353) · [Before (L11456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11456)

```diff
-         let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GD.e.length;
+         let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dj.c.length;
```

#### 1178. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11463-L11464` → after: `L11360-L11361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11360-L11361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11360-L11361) · [Before (L11463-L11464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11463-L11464)

```diff
-           if (OO.typeObj.stackable && (0 === OO.amount || null === OO.amount)) return console.error(new Error(`Stackable object ${OO.name} is being picked up with amount ${OO.amount}. Nothing will be added to inventory.`).stack), MO;
-           if (OO.amount < 0) return console.error(new Error(`Found item with amount less than 0 ${OO.name} ${OO.amount}`).stack), MO
+           if (UU.typeObj.stackable && (0 === UU.amount || null === UU.amount)) return console.error(new Error(`Stackable object ${UU.name} is being picked up with amount ${UU.amount}. Nothing will be added to inventory.`).stack), eU;
+           if (UU.amount < 0) return console.error(new Error(`Found item with amount less than 0 ${UU.name} ${UU.amount}`).stack), eU
```

#### 1179. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11473-L11474` → after: `L11370-L11371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11370-L11371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11370-L11371) · [Before (L11473-L11474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11473-L11474)

```diff
-             if (DO && (0, IM.b)(DO, OO)) {
-               if (DO.amount <= 0 || null === DO.amount) return console.error(new Error(`Found item with different amount type to current item ${OO.name} ${DO.name} ${OO.amount} ${DO.amount}`).stack), MO;
+             if (jU && (0, Ke.d)(jU, UU)) {
+               if (jU.amount <= 0 || null === jU.amount) return console.error(new Error(`Found item with different amount type to current item ${UU.name} ${jU.name} ${UU.amount} ${jU.amount}`).stack), eU;
```

#### 1180. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11513` → after: `L11410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11410) · [Before (L11513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11513)

```diff
-         return null !== this.items[OO] && (null === this.items[OO].amount ? this.items[OO] = null : (this.items[OO].amount <= 0 && console.error(new Error(`Found item with amount less than or equal to zero ${this.items[OO].name} ${this.items[OO].amount}`)), this.items[OO].amount  … [truncated]
+         return null !== this.items[UU] && (null === this.items[UU].amount ? this.items[UU] = null : (this.items[UU].amount <= 0 && console.error(new Error(`Found item with amount less than or equal to zero ${this.items[UU].name} ${this.items[UU].amount}`)), this.items[UU].amount  … [truncated]
```

#### 1181. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11542` → after: `L11439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11439) · [Before (L11542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11542)

```diff
-           const SO = this.yg.bloxd.getItemTypeObj(DO);
+           const FU = this.sA.bloxd.getItemTypeObj(jU);
```

#### 1182. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11554` → after: `L11451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11451) · [Before (L11554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11554)

```diff
-         let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GD.e.length;
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dj.c.length;
```

#### 1183. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11558` → after: `L11455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11455) · [Before (L11558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11558)

```diff
-         let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GD.e.length,
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dj.c.length,
```

#### 1184. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11564` → after: `L11461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11461) · [Before (L11564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11564)

```diff
-         let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.items.length - GD.e.length;
+         let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.items.length - dj.c.length;
```

#### 1185. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11582` → after: `L11479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11479) · [Before (L11582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11582)

```diff
-         this.state.selectedItem = this.items[this._selectedSlotI], TO && (this.updatesHeld ? this.heldUpdate = this.heldUpdate || OO : null === (DO = (MO = this.state).onInventoryUpdate) || void 0 === DO || DO.call(MO, OO))
+         this.state.selectedItem = this.items[this._selectedSlotI], nU && (this.updatesHeld ? this.heldUpdate = this.heldUpdate || UU : null === (jU = (eU = this.state).onInventoryUpdate) || void 0 === jU || jU.call(eU, UU))
```

#### 1186. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11607` → after: `L11504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11504) · [Before (L11607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11607)

```diff
-               console.error(new Error(`Found item ${MO.name} with amount ${MO.amount}`).stack);
+               console.error(new Error(`Found item ${eU.name} with amount ${eU.amount}`).stack);
```

#### 1187. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11620` → after: `L11517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11517) · [Before (L11620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11620)

```diff
-         let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GD.e.length,
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dj.c.length,
```

#### 1188. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11628-L11630` → after: `L11525-L11527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11525-L11527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11525-L11527) · [Before (L11628-L11630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11628-L11630)

```diff
-         if (!this.yg.bloxd.pL.metadatas[OO.name]) return console.warn(new Error(`Checked item with unknown/outdated name ${OO.name}`).stack), !1;
-         const DO = this.yg.bloxd.getItemTypeObj(OO.name);
-         return DO.stackable && null === OO.amount ? (console.error(new Error(`Checked stackable item ${OO.name} with null amount`).stack), !1) : DO.stackable || null === OO.amount ? DO.stackable && OO.amount <= 0 ? (console.error(new Error(`Checked stackable item ${OO.name} with  … [truncated]
+         if (!this.sA.bloxd.Ru.metadatas[UU.name]) return console.warn(new Error(`Checked item with unknown/outdated name ${UU.name}`).stack), !1;
+         const jU = this.sA.bloxd.getItemTypeObj(UU.name);
+         return jU.stackable && null === UU.amount ? (console.error(new Error(`Checked stackable item ${UU.name} with null amount`).stack), !1) : jU.stackable || null === UU.amount ? jU.stackable && UU.amount <= 0 ? (console.error(new Error(`Checked stackable item ${UU.name} with  … [truncated]
```

#### 1189. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11637` → after: `L11534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11534) · [Before (L11637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11637)

```diff
-         TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : nO.e;
+         nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : dU.g;
```

#### 1190. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11645` → after: `L11542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11542) · [Before (L11645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11645)

```diff
-         gSO: OO,
+         WFU: UU,
```

#### 1191. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11654` → after: `L11551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11551) · [Before (L11654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11654)

```diff
-         this.callbacks = MO, this.yg = void 0, this.playerInventory = void 0, this.rH = null, this.cH = null, this.JH = null, this.inCreative = !1, this.chestsWithUpdatesHeld = null, this.yg = OO, this.playerInventory = DO
+         this.callbacks = eU, this.sA = void 0, this.playerInventory = void 0, this.QO = null, this.CO = null, this.mO = null, this.inCreative = !1, this.chestsWithUpdatesHeld = null, this.sA = UU, this.playerInventory = jU
```

#### 1192. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11657-L11658` → after: `L11554-L11555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11554-L11555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11554-L11555) · [Before (L11657-L11658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11657-L11658)

```diff
-         let SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : nO.e;
-         this.loadOpenChestFromStr(OO, SO), this.chestOpenedWithExistingInventory(this.rH, DO, MO, TO)
+         let FU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : dU.g;
+         this.loadOpenChestFromStr(UU, FU), this.chestOpenedWithExistingInventory(this.QO, jU, eU, nU)
```

#### 1193. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11661` → after: `L11558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11558) · [Before (L11661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11661)

```diff
-         this.rH = OO, this.cH = DO, this.JH = MO, this.holdChestUpdates()
+         this.QO = UU, this.CO = jU, this.mO = eU, this.holdChestUpdates()
```

#### 1194. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11664` → after: `L11561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11561) · [Before (L11664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11664)

```diff
-         this.rH = null, this.cH = null, this.JH = null
+         this.QO = null, this.CO = null, this.mO = null
```

#### 1195. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11667` → after: `L11564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11564) · [Before (L11667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11667)

```diff
-         this.playerInventory.loadFromString(SO), this.rH ? this.rH.loadFromString(OO) : this.chestOpened(OO, DO, MO, null, TO)
+         this.playerInventory.loadFromString(FU), this.QO ? this.QO.loadFromString(UU) : this.chestOpened(UU, jU, eU, null, nU)
```

#### 1196. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11670` → after: `L11567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11567) · [Before (L11670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11670)

```diff
-         return !(OO >= this.playerInventory.numSlots && !this.rH && !this.inCreative) && (OO < this.playerInventory.numSlots ? this.playerInventory.removeItem(OO, DO) : this.rH ? this.rH.removeItem(OO - this.playerInventory.numSlots, DO) : (console.assert(this.inCreative, "Must b … [truncated]
+         return !(UU >= this.playerInventory.numSlots && !this.QO && !this.inCreative) && (UU < this.playerInventory.numSlots ? this.playerInventory.removeItem(UU, jU) : this.QO ? this.QO.removeItem(UU - this.playerInventory.numSlots, jU) : (console.assert(this.inCreative, "Must b … [truncated]
```

#### 1197. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11673` → after: `L11570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11570) · [Before (L11673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11673)

```diff
-         if (!this.rH && !this.inCreative && (OO >= this.playerInventory.numSlots || DO >= this.playerInventory.numSlots)) return !1;
+         if (!this.QO && !this.inCreative && (UU >= this.playerInventory.numSlots || jU >= this.playerInventory.numSlots)) return !1;
```

#### 1198. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11678` → after: `L11575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11575) · [Before (L11678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11678)

```diff
-         if (IO && TO && (0, KO.Gb)(TO.name) !== IO || HO && SO && (0, KO.Gb)(SO.name) !== HO) return !1;
+         if (pU && nU && (0, RU.xb)(nU.name) !== pU || OU && FU && (0, RU.xb)(FU.name) !== OU) return !1;
```

#### 1199. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11680-L11681` → after: `L11577-L11578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11577-L11578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11577-L11578) · [Before (L11680-L11681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11680-L11681)

```diff
-           if ("Name Tag" === TO.name && TO.attributes.customAttributes.text && null === SO.amount && !qO.g.nonRenameableItems.includes(SO.name)) return this.yg.bloxd.renameItem(SO, TO, MO), this.setItemAtIdx(OO, SO), this.removeItem(DO, 1), this.update(), !0;
-           if ("Name Tag" === SO.name && SO.attributes.customAttributes.text && null === TO.amount && !qO.g.nonRenameableItems.includes(TO.name)) return this.yg.bloxd.renameItem(TO, SO, MO), this.setItemAtIdx(DO, TO), this.removeItem(OO, 1), this.update(), !0
+           if ("Name Tag" === nU.name && nU.attributes.customAttributes.text && null === FU.amount && !VU.g.nonRenameableItems.includes(FU.name)) return this.sA.bloxd.renameItem(FU, nU, eU), this.setItemAtIdx(UU, FU), this.removeItem(jU, 1), this.update(), !0;
+           if ("Name Tag" === FU.name && FU.attributes.customAttributes.text && null === nU.amount && !VU.g.nonRenameableItems.includes(nU.name)) return this.sA.bloxd.renameItem(nU, FU, eU), this.setItemAtIdx(jU, nU), this.removeItem(UU, 1), this.update(), !0
```

#### 1200. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11686` → after: `L11583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11583) · [Before (L11686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11686)

```diff
-         return this.inCreative && !this.rH && OO >= this.playerInventory.numSlots
+         return this.inCreative && !this.QO && UU >= this.playerInventory.numSlots
```

#### 1201. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11689` → after: `L11586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11586) · [Before (L11689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11689)

```diff
-         if (!this.rH && !this.inCreative && (OO >= this.playerInventory.numSlots || DO >= this.playerInventory.numSlots)) return !1;
+         if (!this.QO && !this.inCreative && (UU >= this.playerInventory.numSlots || jU >= this.playerInventory.numSlots)) return !1;
```

#### 1202. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11694` → after: `L11591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11591) · [Before (L11694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11694)

```diff
-         if (SO && (!(0, IM.b)(TO, SO) || SO.amount + MO > qO.g.maxItemStackSize)) return !1;
+         if (FU && (!(0, Ke.d)(nU, FU) || FU.amount + eU > VU.g.maxItemStackSize)) return !1;
```

#### 1203. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11696` → after: `L11593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11593) · [Before (L11696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11696)

```diff
-         if (TO.amount <= 0) return console.error(new Error(`movePosWithAmt found item ${TO.name} with amount ${TO.amount}`).stack), !1;
+         if (nU.amount <= 0) return console.error(new Error(`movePosWithAmt found item ${nU.name} with amount ${nU.amount}`).stack), !1;
```

#### 1204. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11699` → after: `L11596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11596) · [Before (L11699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11699)

```diff
-         if (HO && (0, KO.Gb)(TO.name) !== HO) return !1;
+         if (OU && (0, RU.xb)(nU.name) !== OU) return !1;
```

#### 1205. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11712` → after: `L11609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11609) · [Before (L11712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11712)

```diff
-         if (null !== HO.amount && HO.amount <= 0) return console.error(new Error(`moveItemIntoIdxs found item ${HO.name} with amount ${HO.amount}`).stack), SO;
+         if (null !== OU.amount && OU.amount <= 0) return console.error(new Error(`moveItemIntoIdxs found item ${OU.name} with amount ${OU.amount}`).stack), FU;
```

#### 1206. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11720` → after: `L11617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11617) · [Before (L11720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11720)

```diff
-             if (OO && (0, IM.b)(OO, HO)) {
+             if (UU && (0, Ke.d)(UU, OU)) {
```

#### 1207. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11722` → after: `L11619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11619) · [Before (L11722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11722)

```diff
-                 console.error(new Error(`moveItemIntoIdxs found item ${OO.name} with amount ${OO.amount}`).stack);
+                 console.error(new Error(`moveItemIntoIdxs found item ${UU.name} with amount ${UU.amount}`).stack);
```

#### 1208. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11726` → after: `L11623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11623) · [Before (L11726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11726)

```diff
-               if (OO.amount + uO <= qO.g.maxItemStackSize) return OO.amount += uO, HO.amount -= uO, HO.amount <= 0 && (this.setItemAtIdx(MO, null), HO.amount < 0 && !(this.inCreative && !this.rH && MO >= this.playerInventory.numSlots) && console.error(new Error("Moved too much it … [truncated]
+               if (UU.amount + KU <= VU.g.maxItemStackSize) return UU.amount += KU, OU.amount -= KU, OU.amount <= 0 && (this.setItemAtIdx(eU, null), OU.amount < 0 && !(this.inCreative && !this.QO && eU >= this.playerInventory.numSlots) && console.error(new Error("Moved too much it … [truncated]
```

#### 1209. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11744` → after: `L11641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11641) · [Before (L11744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11744)

```diff
-           }), HO.amount -= uO, HO.amount <= 0 && (this.setItemAtIdx(MO, null), HO.amount < 0 && !(this.inCreative && !this.rH && MO >= this.playerInventory.numSlots) && console.error(new Error(`Moved too much item: tried to move ${uO} ${HO.name} from slot ${MO} that had ${OO} ${H … [truncated]
+           }), OU.amount -= KU, OU.amount <= 0 && (this.setItemAtIdx(eU, null), OU.amount < 0 && !(this.inCreative && !this.QO && eU >= this.playerInventory.numSlots) && console.error(new Error(`Moved too much item: tried to move ${KU} ${OU.name} from slot ${eU} that had ${UU} ${O … [truncated]
```

#### 1210. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11749` → after: `L11646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11646) · [Before (L11749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11749)

```diff
-         return this.update(), null === IO ? SO : {
+         return this.update(), null === pU ? FU : {
```

#### 1211. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11755` → after: `L11652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11652) · [Before (L11755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11755)

```diff
-         const MO = this.playerInventory.numSlots + (this.rH ? this.rH.numSlots : 0);
+         const eU = this.playerInventory.numSlots + (this.QO ? this.QO.numSlots : 0);
```

#### 1212. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11762` → after: `L11659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11659) · [Before (L11762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11762)

```diff
-           if (this.rH) this.rH.setItemSlot(OO - this.playerInventory.numSlots, DO, MO, TO);
+           if (this.QO) this.QO.setItemSlot(UU - this.playerInventory.numSlots, jU, eU, nU);
```

#### 1213. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11764-L11766` → after: `L11661-L11663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11661-L11663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11661-L11663) · [Before (L11764-L11766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11764-L11766)

```diff
-         } else if (OO >= this.playerInventory.numSlots - GD.e.length) {
-           const SO = OO - this.playerInventory.numSlots + GD.e.length;
-           if ("Air" !== DO && (0, KO.Gb)(DO) !== GD.e[SO]) throw new Error(`Attempting to put invalid item ${DO} ${MO} ${TO} \t\t\t\t\tinto armour inven slot idx ${OO}`);
+         } else if (UU >= this.playerInventory.numSlots - dj.c.length) {
+           const FU = UU - this.playerInventory.numSlots + dj.c.length;
+           if ("Air" !== jU && (0, RU.xb)(jU) !== dj.c[FU]) throw new Error(`Attempting to put invalid item ${jU} ${eU} ${nU} \t\t\t\t\tinto armour inven slot idx ${UU}`);
```

#### 1214. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11772-L11773` → after: `L11669-L11670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11669-L11670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11669-L11670) · [Before (L11772-L11773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11772-L11773)

```diff
-         if (DO && null !== DO.amount && (DO.amount < 0 || DO.amount > qO.g.maxItemStackSize) && (console.error(new Error(`Tried to setItemAtIdx ${OO} with invalid amount ${DO.amount}. Slot will be set to null instead`).stack), DO = null), OO >= this.playerInventory.numSlots) {
-           if (this.rH) this.rH.items[OO - this.playerInventory.numSlots] = DO;
+         if (jU && null !== jU.amount && (jU.amount < 0 || jU.amount > VU.g.maxItemStackSize) && (console.error(new Error(`Tried to setItemAtIdx ${UU} with invalid amount ${jU.amount}. Slot will be set to null instead`).stack), jU = null), UU >= this.playerInventory.numSlots) {
+           if (this.QO) this.QO.items[UU - this.playerInventory.numSlots] = jU;
```

#### 1215. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11775-L11776` → after: `L11672-L11673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11672-L11673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11672-L11673) · [Before (L11775-L11776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11775-L11776)

```diff
-         } else if (OO >= this.playerInventory.numSlots - GD.e.length) {
-           const IO = OO - this.playerInventory.numSlots + GD.e.length;
+         } else if (UU >= this.playerInventory.numSlots - dj.c.length) {
+           const pU = UU - this.playerInventory.numSlots + dj.c.length;
```

#### 1216. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11778` → after: `L11675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11675) · [Before (L11778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11778)

```diff
-           if (DO && (0, KO.Gb)(DO.name) !== GD.e[IO]) throw new Error(`Attempting to put invalid item ${null===(MO=DO)||void 0===MO?void 0:MO.name} ${null===(TO=DO)||void 0===TO?void 0:TO.amount} ${JSON.stringify(null!==(SO=null===(HO=DO)||void 0===HO?void 0:HO.attributes)&&void  … [truncated]
+           if (jU && (0, RU.xb)(jU.name) !== dj.c[pU]) throw new Error(`Attempting to put invalid item ${null===(eU=jU)||void 0===eU?void 0:eU.name} ${null===(nU=jU)||void 0===nU?void 0:nU.amount} ${JSON.stringify(null!==(FU=null===(OU=jU)||void 0===OU?void 0:OU.attributes)&&void  … [truncated]
```

#### 1217. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11784` → after: `L11681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11681) · [Before (L11784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11784)

```diff
-           if (this.rH) return this.rH.items[OO - this.playerInventory.numSlots];
+           if (this.QO) return this.QO.items[UU - this.playerInventory.numSlots];
```

#### 1218. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11787-L11788` → after: `L11684-L11685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11684-L11685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11684-L11685) · [Before (L11787-L11788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11787-L11788)

```diff
-               MO = this.yg.bloxd.getItemTypeObj(DO);
-             if (!MO) throw new Error(`item ${DO} defined in creativeItems but not elsewhere`);
+               eU = this.sA.bloxd.getItemTypeObj(jU);
+             if (!eU) throw new Error(`item ${jU} defined in creativeItems but not elsewhere`);
```

#### 1219. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11796` → after: `L11693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11693) · [Before (L11796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11796)

```diff
-           return this.yg.Ey(`Attempting to get item in high idx ${OO} when not in chest or creative`, new Error(`Attempting to get item in high idx ${OO} when not in chest or creative`)), null
+           return this.sA.HZ(`Attempting to get item in high idx ${UU} when not in chest or creative`, new Error(`Attempting to get item in high idx ${UU} when not in chest or creative`)), null
```

#### 1220. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11801-L11802` → after: `L11698-L11699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11698-L11699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11698-L11699) · [Before (L11801-L11802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11801-L11802)

```diff
-         const DO = OO - nO.l + GD.e.length;
-         return DO < 0 || DO >= GD.e.length ? null : GD.e[DO]
+         const jU = UU - dU.q + dj.c.length;
+         return jU < 0 || jU >= dj.c.length ? null : dj.c[jU]
```

#### 1221. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11806` → after: `L11703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11703) · [Before (L11806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11806)

```diff
-         this.playerInventory.update(!0), null === (OO = this.rH) || void 0 === OO || OO.update(!0)
+         this.playerInventory.update(!0), null === (UU = this.QO) || void 0 === UU || UU.update(!0)
```

#### 1222. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11819` → after: `L11716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11716) · [Before (L11819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11819)

```diff
-         this.rH && this.chestsWithUpdatesHeld && !this.chestsWithUpdatesHeld.has(this.rH) && (this.rH.holdUpdates(), this.chestsWithUpdatesHeld.add(this.rH))
+         this.QO && this.chestsWithUpdatesHeld && !this.chestsWithUpdatesHeld.has(this.QO) && (this.QO.holdUpdates(), this.chestsWithUpdatesHeld.add(this.QO))
```

#### 1223. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11823-L11827` → after: `L11720-L11724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11720-L11724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11720-L11724) · [Before (L11823-L11827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11823-L11827)

```diff
-           hM: this.playerInventory.stringify(),
-           rH: this.rH ? this.rH.stringify() : null,
-           cH: this.cH,
-           JH: JSON.stringify(this.JH),
-           BH: this.rH ? this.rH.numSlots : null
+           Ve: this.playerInventory.stringify(),
+           QO: this.QO ? this.QO.stringify() : null,
+           CO: this.CO,
+           mO: JSON.stringify(this.mO),
+           kO: this.QO ? this.QO.numSlots : null
```

#### 1224. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11832-L11836` → after: `L11729-L11733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11729-L11733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11729-L11733) · [Before (L11832-L11836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11832-L11836)

```diff
-           hM: DO,
-           rH: MO,
-           cH: TO,
-           JH: SO,
-           BH: HO
+           Ve: jU,
+           QO: eU,
+           CO: nU,
+           mO: FU,
+           kO: OU
```

#### 1225. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11838` → after: `L11735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11735) · [Before (L11838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11838)

```diff
-         this.playerInventory.loadFromString(DO), MO ? (this.loadOpenChestFromStr(MO, null !== HO && void 0 !== HO ? HO : nO.e), this.cH = TO || null, this.JH = JSON.parse(SO) || null) : (this.rH = null, this.cH = null, this.JH = null)
+         this.playerInventory.loadFromString(jU), eU ? (this.loadOpenChestFromStr(eU, null !== OU && void 0 !== OU ? OU : dU.g), this.CO = nU || null, this.mO = JSON.parse(FU) || null) : (this.QO = null, this.CO = null, this.mO = null)
```

#### 1226. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11841-L11842` → after: `L11738-L11739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11738-L11739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11738-L11739) · [Before (L11841-L11842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11841-L11842)

```diff
-         let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nO.e;
-         return this.rH = LM(this.yg, this.playerInventory.state.gSO, (OO => {
+         let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dU.g;
+         return this.QO = Ae(this.sA, this.playerInventory.state.WFU, (UU => {
```

#### 1227. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11845` → after: `L11742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11742) · [Before (L11845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11845)

```diff
-         }), DO), this.holdChestUpdates(), this.rH.loadFromString(OO), this.rH
+         }), jU), this.holdChestUpdates(), this.QO.loadFromString(UU), this.QO
```

#### 1228. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11853-L11857` → after: `L11750-L11754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11750-L11754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11750-L11754) · [Before (L11853-L11857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11853-L11857)

```diff
-         const OO = (0, gO.e)().client.inventoryPrediction.record(DD.swap(DO, MO));
-         (0, LO.sendColyMessage)(zO.Sc, {
-           ia: DO,
-           Ya: MO,
-           aI: OO
+         const UU = (0, AU.d)().client.inventoryPrediction.record(jj.swap(jU, eU));
+         (0, uU.sendColyMessage)(lU.Lc, {
+           Gw: jU,
+           hw: eU,
+           Ap: UU
```

#### 1229. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11865-L11866` → after: `L11762-L11763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11762-L11763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11762-L11763) · [Before (L11865-L11866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11865-L11866)

```diff
-       if (TO && !(0, gO.f)().pU.LuO(OO.yg.wW).isAlive) return !1;
-       if (DO >= OO.playerInventory.numSlots && !OO.rH && !OO.inCreative) return !1;
+       if (nU && !(0, AU.h)().OE.lKU(UU.sA.rG).isAlive) return !1;
+       if (jU >= UU.playerInventory.numSlots && !UU.QO && !UU.inCreative) return !1;
```

#### 1230. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11868` → after: `L11765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11765) · [Before (L11868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11868)

```diff
-       if (null !== SO && void 0 !== SO && SO.amount && SO.amount <= 0) return console.error(new Error(`Found item ${SO.name} with non-positive amount ${SO.amount}`).stack), !1;
+       if (null !== FU && void 0 !== FU && FU.amount && FU.amount <= 0) return console.error(new Error(`Found item ${FU.name} with non-positive amount ${FU.amount}`).stack), !1;
```

#### 1231. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11870-L11871` → after: `L11767-L11768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11767-L11768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11767-L11768) · [Before (L11870-L11871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11870-L11871)

```diff
-       if (DO < OO.playerInventory.numSlots ? HO = OO.playerInventory.removeItem(DO, MO) : OO.rH ? HO = OO.rH.removeItem(DO - OO.playerInventory.numSlots, MO) : (console.assert(OO.inCreative, "Must be in creative to get here"), HO = !0), !HO) return !1;
-       const IO = (0, gO.e)().client.inventoryPrediction.record(DD.remove(DO, MO, SO.name));
+       if (jU < UU.playerInventory.numSlots ? OU = UU.playerInventory.removeItem(jU, eU) : UU.QO ? OU = UU.QO.removeItem(jU - UU.playerInventory.numSlots, eU) : (console.assert(UU.inCreative, "Must be in creative to get here"), OU = !0), !OU) return !1;
+       const pU = (0, AU.d)().client.inventoryPrediction.record(jj.remove(jU, eU, FU.name));
```

#### 1232. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11875-L11882` → after: `L11772-L11779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11772-L11779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11772-L11779) · [Before (L11875-L11882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11875-L11882)

```diff
-           yg: TO
-         } = OO, HO = null !== (uO = TO.EuO) && void 0 !== uO ? uO : TO.camera.fTO(), kO = [HO[0], HO[1], HO[2]];
-         (0, LO.sendColyMessage)(zO.jb, {
-           Aa: DO,
-           Ra: SO.typeObj.id,
-           ja: MO,
-           aI: IO,
-           ea: kO
+           sA: nU
+         } = UU, OU = null !== (KU = nU.aKU) && void 0 !== KU ? KU : nU.camera.QnU(), TU = [OU[0], OU[1], OU[2]];
+         (0, uU.sendColyMessage)(lU.gb, {
+           Bw: jU,
+           Zw: FU.typeObj.id,
+           rw: eU,
+           Ap: pU,
+           Yw: TU
```

#### 1233. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11884` → after: `L11781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11781) · [Before (L11884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11884)

```diff
-         const aO = (0, gO.e)(),
+         const wU = (0, AU.d)(),
```

#### 1234. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11889-L11896` → after: `L11786-L11793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11786-L11793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11786-L11793) · [Before (L11889-L11896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11889-L11896)

```diff
-         QO && aO.getClientPredictedOption(TO.wW, "predictDroppedItems") && aO.client.itemDropPrediction.predictPlayerDrop(IO, SO.typeObj.id, MO, SO.attributes, aO.getLifeformEyePos(TO.wW, !1), QO), OO.yg.pU.kuO(OO.yg.wW).setArmsAreSwinging();
-         const EO = (0, gO.f)().pU.lN(OO.yg.wW);
-         EO.hasSwingAnimation() && EO.trySwingBlock(Date.now()), (0, gO.e)().client.triggerGameCallback("onPlayerDropItem", OO.yg.wW, SO.name, MO, DO)
-       } else(0, LO.sendColyMessage)(zO.Fc, {
-         II: DO,
-         uI: SO.typeObj.id,
-         kI: MO,
-         aI: IO
+         qU && wU.getClientPredictedOption(nU.rG, "predictDroppedItems") && wU.client.itemDropPrediction.predictPlayerDrop(pU, FU.typeObj.id, eU, FU.attributes, wU.getLifeformEyePos(nU.rG, !1), qU), UU.sA.OE.qKU(UU.sA.rG).setArmsAreSwinging();
+         const JU = (0, AU.h)().OE.yV(UU.sA.rG);
+         JU.hasSwingAnimation() && JU.trySwingBlock(Date.now()), (0, AU.d)().client.triggerGameCallback("onPlayerDropItem", UU.sA.rG, FU.name, eU, jU)
+       } else(0, uU.sendColyMessage)(lU.oc, {
+         Tp: jU,
+         wp: FU.typeObj.id,
+         qp: eU,
+         Ap: pU
```

#### 1235. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11903-L11908` → after: `L11800-L11805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11800-L11805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11800-L11805) · [Before (L11903-L11908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11903-L11908)

```diff
-         const OO = (0, gO.e)().client.inventoryPrediction.record(DD.moveWithAmount(DO, MO, TO));
-         (0, LO.sendColyMessage)(zO.Bb, {
-           HL: DO,
-           IL: MO,
-           uL: TO,
-           aI: OO
+         const UU = (0, AU.d)().client.inventoryPrediction.record(jj.moveWithAmount(jU, eU, nU));
+         (0, uU.sendColyMessage)(lU.zb, {
+           wu: jU,
+           qu: eU,
+           uu: nU,
+           Ap: UU
```

#### 1236. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11918-L11924` → after: `L11815-L11821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11815-L11821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11815-L11821) · [Before (L11918-L11924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11918-L11924)

```diff
-         const OO = (0, gO.e)().client.inventoryPrediction.record(DD.moveIntoIdxs(DO, MO, TO, IO));
-         (0, LO.sendColyMessage)(zO.Cb, {
-           eQ: DO,
-           yQ: MO,
-           iQ: TO,
-           YQ: IO,
-           aI: OO
+         const UU = (0, AU.d)().client.inventoryPrediction.record(jj.moveIntoIdxs(jU, eU, nU, pU));
+         (0, uU.sendColyMessage)(lU.Bb, {
+           Yq: jU,
+           Iq: eU,
+           Gq: nU,
+           hq: pU,
+           Ap: UU
```

#### 1237. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11929` → after: `L11826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11826) · [Before (L11929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11929)

```diff
-     atob("MnNhY3lhZ3ZyZm4="), (0, dO.k)("Air"), (0, dO.k)("Fat Cactus"), (0, dO.k)("Fat Cactus|Growing"), (0, dO.k)("Dry Fat Cactus"), (0, dO.k)("Obsidian"), rO.h.OneOne;
+     atob("OTN6bnE1eTB6azY="), (0, hU.m)("Air"), (0, hU.m)("Fat Cactus"), (0, hU.m)("Fat Cactus|Growing"), (0, hU.m)("Dry Fat Cactus"), (0, hU.m)("Obsidian"), iU.h.OneOne;
```

#### 1238. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11931` → after: `L11828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11828) · [Before (L11931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11931)

```diff
-     const XM = ["length", 0, null, 1, 2, !1, 5, 57, 4, 113, 3, "b", "a", "c", !0, 6, 24, "__GLOB", "AL__HE", "LPERS_", "_", 7, void 0, 104, 142];
+     const fe = ["length", 0, 232, 3, 1, 5, 2, 7, 4, "a", 108, !1, null, 176, 8, 144, "f", 19, "e", "k", 51, 14, 212, !0, "__GLOB", "AL__HE", "LPERS_", "_", 161, 166, 34, 33554432, 67108864, 117, 97, 120, "g", 223, "c", 169, "d", "b", 130];
```

#### 1239. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11938-L11948` → after: `L11835-L11876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11835-L11876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11835-L11876) · [Before (L11938-L11948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11938-L11948)

```diff
-     "Vc4IrS" in pM && function(...OO) {
-       OO[XM[0]] = XM[1]
-     }(), ((...OO) => {
-       OO[XM[0]] = XM[1], "uNjKBc" in pM && function(...OO) {
-         wM(OO[XM[0]] = XM[1], OO[XM[11]] = function(DO, MO) {
-           var TO, SO = [];
-           return wM(TO = DO.length, DO.sort(((OO, DO) => OO - DO)), OO[XM[3]](SO, [], XM[1], TO, DO, MO)), SO
-         }, OO[XM[3]] = function(...DO) {
-           if (wM(DO[XM[0]] = XM[15], DO[-XM[9]] = XM[2]), !(DO[XM[6]] < XM[1])) {
-             if (DO[XM[6]] === XM[1]) return DO[XM[1]].push(DO[XM[3]]);
-             for (DO[-XM[7]] = DO[XM[4]]; DO[-XM[7]] < DO[XM[10]] && !(DO[XM[8]][DO[-XM[7]]] > DO[XM[6]]); DO[-XM[7]]++) DO[-XM[7]] > DO[XM[4]] && DO[XM[8]][DO[-XM[7]]] === DO[XM[8]][DO[-XM[7]] - XM[3]] || wM(DO[-XM[9]] = Array.from(DO[XM[3]]), DO[-XM[9]].push(DO[XM[8]][DO[-XM[7]] … [truncated]
+     "PpX6rpv" in te && function(...UU) {
+       He(UU[fe[0]] = fe[1], UU[fe[10]] = function(...jU) {
+         return He(jU[fe[0]] = fe[6], jU[-fe[2]] = [], jU[fe[3]] = jU[fe[1]].length, jU[fe[1]].sort(((UU, jU) => UU - jU)), UU[fe[4]](jU[-fe[2]], [], fe[1], jU[fe[3]], jU[fe[1]], jU[fe[4]])), jU[-fe[2]]
+       }, UU[fe[4]] = function(...jU) {
+         if (He(jU[fe[0]] = 6, jU[fe[9]] = fe[12]), !(jU[fe[5]] < fe[1])) {
+           if (jU[fe[5]] === fe[1]) return jU[fe[1]].push(jU[fe[4]]);
+           for (jU[fe[7]] = jU[fe[6]]; jU[fe[7]] < jU[fe[3]] && !(jU[fe[8]][jU[fe[7]]] > jU[fe[5]]); jU[fe[7]]++) jU[fe[7]] > jU[fe[6]] && jU[fe[8]][jU[fe[7]]] === jU[fe[8]][jU[fe[7]] - fe[4]] || He(jU[fe[9]] = Array.from(jU[fe[4]]), jU[fe[9]].push(jU[fe[8]][jU[fe[7]]]), UU[fe[4]] … [truncated]
+         }
+       }, console.log(UU[fe[10]]))
+     }(), (() => {
+       "gOjBXww" in te && function(...UU) {
+         var jU;
+         He(UU[fe[0]] = fe[1], jU = function(...UU) {
+           He(UU[fe[0]] = fe[4], this.capacity = UU[fe[1]], this.length = fe[1], this.map = {}, this.head = fe[12], this.tail = fe[12])
+         }, jU.prototype.get = function(...UU) {
+           var jU;
+ ... (26 more added lines; see GitHub link above)
```

#### 1240. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11950-L11960` → after: `L11878-L11923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11878-L11923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11878-L11923) · [Before (L11950-L11960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11950-L11960)

```diff
-         }, console.log(OO[XM[11]]))
-       }(), wM(OO[-XM[23]] = XM[1], xM = (...DO) => {
-         if (DO[XM[0]] = XM[4], "znru0K4" in pM && function(...OO) {
-             wM(OO[XM[0]] = XM[1], OO[-XM[16]] = function(...DO) {
-               return wM(DO[XM[0]] = XM[10], DO[XM[12]] = {}), DO[XM[4]].length !== DO[XM[1]].length + DO[XM[3]].length ? XM[5] : OO[XM[13]](DO[XM[1]], DO[XM[3]], DO[XM[4]], XM[1], XM[1], XM[1], DO[XM[12]])
-             }, OO[XM[13]] = function(...DO) {
-               return wM(DO[XM[0]] = XM[21], DO[XM[12]] = XM[5]), DO[XM[6]] >= DO[XM[4]].length ? XM[14] : DO[XM[15]]["" + DO[XM[10]] + DO[XM[8]] + DO[XM[6]]] !== XM[22] ? DO[XM[15]]["" + DO[XM[10]] + DO[XM[8]] + DO[XM[6]]] : (DO[XM[4]][DO[XM[6]]] === DO[XM[1]][DO[XM[10]]] && DO[X … [truncated]
-             }, console.log(OO[-XM[16]]))
-           }(), wM(DO[-XM[8]] = DO[XM[1]].getItemId(DO[XM[3]] === XM[2] || void 0 === DO[XM[3]] ? void 0 : DO[XM[3]].name), DO[-XM[8]] = DO[-XM[8]] << XM[10]), (0, LO.isInitSendColyMessage)(LO.sendColyMessage))
-           if (tO) {
-             function MO() {
+           if ("eEKxjm0" in te && eU(), sU) {
+             function nU(...UU) {
+               function jU(...UU) {
+                 return UU[fe[0]] = fe[4], UU[fe[1]][fe[4]] * fe[32] + (UU[fe[1]][fe[1]] < fe[1] ? fe[31] | UU[fe[1]][fe[1]] : UU[fe[1]][fe[1]])
+               }
+ 
+               function eU(...UU) {
+                 switch (UU[fe[0]] = fe[4], ((UU[fe[1]] & fe[31]) !== fe[1]) * fe[4] + (UU[fe[1]] < fe[1]) * fe[6]) {
+                   case fe[1]:
+                     return [UU[fe[1]] % fe[31], Math.trunc(UU[fe[1]] / fe[32])];
+                   case fe[4]:
+                     return [UU[fe[1]] % fe[31] - fe[31], Math.trunc(UU[fe[1]] / fe[32]) + fe[4]];
+                   case fe[6]:
+                     return [((UU[fe[1]] + fe[31]) % fe[31] + fe[31]) % fe[31], Math.round(UU[fe[1]] / fe[32])];
+                   case fe[3]:
+                     return [UU[fe[1]] % fe[31], Math.trunc(UU[fe[1]] / fe[32])]
+ ... (30 more added lines; see GitHub link above)
```

#### 1241. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11976-L11977` → after: `L11939-L11942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11939-L11942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11939-L11942) · [Before (L11976-L11977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11976-L11977)

```diff
-             "OHiFsw" in pM && MO(), DO[-XM[8]] = DO[-XM[8]] | XM[8]
-           } else {
+             "QVrnTM" + fe[40] in te && OU(), UU++ === fe[8] ? (UU = fe[1], jU[fe[9]] = jU[fe[9]] | fe[6]) : jU[fe[9]] = jU[fe[9]] | fe[3]
+           }
+         } else {
+           function pU(...UU) {
```

#### 1242. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11979-L12006` → after: `L11944-L11969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11944-L11969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11944-L11969) · [Before (L11979-L12006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L11979-L12006)

```diff
-               function DO(...OO) {
-                 if (OO[XM[0]] = XM[3], !OO[XM[1]]) return -XM[3];
-                 const MO = DO(OO[XM[1]].left),
-                   TO = DO(OO[XM[1]].right),
-                   SO = Math.abs(MO - TO);
-                 if (MO === 1 / 0 || TO === 1 / 0 || SO > XM[3]) return 1 / 0;
-                 return Math.max(MO, TO) + XM[3]
-               }
-               OO[XM[0]] = XM[1], window[XM[17] + XM[18] + XM[19] + XM[20]] = {
-                 buildCharacterMap: function(...OO) {
-                   OO[XM[0]] = XM[3];
-                   const DO = {};
-                   for (let MO of OO[XM[1]].replace(/[^w]/g, "").toLowerCase()) DO[MO] = DO[MO] + XM[3] || XM[3];
-                   return DO
-                 },
-                 isAnagrams: function(...OO) {
- ... (12 more removed lines; see GitHub link above)
+               if (UU[fe[0]] = fe[4], !UU[fe[1]]) return -fe[4];
+               const eU = jU(UU[fe[1]].left),
+                 nU = jU(UU[fe[1]].right),
+                 FU = Math.abs(eU - nU);
+               if (eU === 1 / 0 || nU === 1 / 0 || FU > fe[4]) return 1 / 0;
+               return Math.max(eU, nU) + fe[4]
+             }
+             UU[fe[0]] = fe[1], window[fe[24] + fe[25] + fe[26] + fe[27]] = {
+               buildCharacterMap: function(...UU) {
+                 UU[fe[0]] = fe[4];
+                 const jU = {};
+                 for (let eU of UU[fe[1]].replace(/[^w]/g, "").toLowerCase()) jU[eU] = jU[eU] + fe[4] || fe[4];
+                 return jU
+               },
+               isAnagrams: function(...UU) {
+                 UU[fe[0]] = fe[6];
+ ... (10 more added lines; see GitHub link above)
```

#### 1243. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12037-L12039` → after: `L11972-L11975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11972-L11975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11972-L11975) · [Before (L12037-L12039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12037-L12039)

```diff
-         else DO[-XM[8]] = DO[-XM[8]] | XM[3];
-         return DO[-XM[8]]
-       })
+           "f3sQzf" in te && pU(), jU[fe[9]] = jU[fe[9]] | fe[4]
+         }
+         return jU[fe[9]]
+       }
```

#### 1244. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12041-L12045` → after: `L11977-L11981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11977-L11981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11977-L11981) · [Before (L12041-L12045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12041-L12045)

```diff
-     MO(1779), MO(45171), MO(45153), MO(44772), MO(44756);
-     MO(45038);
-     var CM = MO(44978),
-       ZM = MO(44807),
-       KM = MO(45565);
+     eU(1827), eU(45516), eU(45493), eU(45117), eU(45101);
+     eU(45344);
+     var De = eU(45289),
+       Re = eU(45149),
+       Le = eU(45863);
```

#### 1245. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12050-L12051` → after: `L11986-L11987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11986-L11987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11986-L11987) · [Before (L12050-L12051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12050-L12051)

```diff
-     MO(45302), MO(45336), MO(45363);
-     MO(44151), MO(3372);
+     eU(45631), eU(45656), eU(45678);
+     eU(44471), eU(3502);
```

#### 1246. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12053` → after: `L11989-L11991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11989-L11991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11989-L11991) · [Before (L12053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12053)

```diff
-     const sM = ["length", 0, 1, !1, void 0, "e", "a", 5, null, 2, 6, "d", 3];
+     const ce = ["length", 0, 1, 33554432, 67108864, 2, 4, "a", 111, "c", 176, "f", void 0, 137, null, 6, 40, 3, 91];
+ 
+     function Ne() {}
```

#### 1247. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12058-L12078` → after: `L11996-L12000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11996-L12000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L11996-L12000) · [Before (L12058-L12078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12058-L12078)

```diff
-     "czgetl" in function() {} && function(...OO) {
-       function DO(...OO) {
-         OO[sM[0]] = sM[2];
-         const DO = {};
-         for (let MO of OO[sM[1]].replace(/[^w]/g, "").toLowerCase()) DO[MO] = DO[MO] + sM[2] || sM[2];
-         return DO
-       }
- 
-       function MO(...OO) {
-         OO[sM[0]] = sM[9];
-         const DO = buildCharMap(OO[sM[1]]),
-           MO = buildCharMap(OO[sM[2]]);
-         for (let TO in DO)
-           if (DO[TO] !== MO[TO]) return sM[3];
-         return Object.keys(DO).length === Object.keys(MO).length || sM[3]
-       }
- ... (5 more removed lines; see GitHub link above)
+     Se = (...UU) => {
+       UU[ce[0]] = ce[6], "Cjwuf7u" in Ne && function(...UU) {
+         function jU(...UU) {
+           return UU[ce[0]] = ce[2], UU[ce[1]][ce[2]] * ce[4] + (UU[ce[1]][ce[1]] < ce[1] ? ce[3] | UU[ce[1]][ce[1]] : UU[ce[1]][ce[1]])
+         }
```

#### 1248. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12080-L12104` → after: `L12002-L12024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12002-L12024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12002-L12024) · [Before (L12080-L12104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12080-L12104)

```diff
-       function SO(...OO) {
-         if (OO[sM[0]] = sM[2], !OO[sM[1]]) return -sM[2];
-         const DO = SO(OO[sM[1]].left),
-           MO = SO(OO[sM[1]].right),
-           TO = Math.abs(DO - MO);
-         if (DO === 1 / 0 || MO === 1 / 0 || TO > sM[2]) return 1 / 0;
-         return Math.max(DO, MO) + sM[2]
-       }
-       OO[sM[0]] = sM[1], window.__GLOBAL__HELPERS__ = {
-         buildCharacterMap: DO,
-         isAnagrams: MO,
-         isBalanced: TO,
-         getHeightBalanced: SO
-       }
-     }(), UM = (...OO) => {
-       AM(OO[sM[0]] = 4, OO[sM[6]] = sM[4], OO[sM[7]] = sM[4], OO[sM[10]] = sM[4], OO[sM[11]] = sM[4], OO[sM[5]] = sM[4]);
- ... (9 more removed lines; see GitHub link above)
+         function eU(...UU) {
+           switch (UU[ce[0]] = ce[2], ((UU[ce[1]] & ce[3]) !== ce[1]) * ce[2] + (UU[ce[1]] < ce[1]) * ce[5]) {
+             case ce[1]:
+               return [UU[ce[1]] % ce[3], Math.trunc(UU[ce[1]] / ce[4])];
+             case ce[2]:
+               return [UU[ce[1]] % ce[3] - ce[3], Math.trunc(UU[ce[1]] / ce[4]) + ce[2]];
+             case ce[5]:
+               return [((UU[ce[1]] + ce[3]) % ce[3] + ce[3]) % ce[3], Math.round(UU[ce[1]] / ce[4])];
+             case ce[17]:
+               return [UU[ce[1]] % ce[3], Math.trunc(UU[ce[1]] / ce[4])]
+           }
+         }
+         UU[ce[0]] = ce[1], Xe(UU[ce[7]] = jU([ce[5], ce[6]]), UU[ce[8]] = jU([ce[2], ce[5]]), UU[ce[9]] = UU[ce[7]] + UU[ce[8]], UU[ce[10]] = UU[ce[9]] - UU[ce[8]], UU[ce[6]] = UU[ce[10]] * ce[5], UU[ce[11]] = UU[ce[6]] / ce[5], console.log(eU(UU[ce[9]])), console.log(eU(UU[ce[10 … [truncated]
+       }(), Xe(UU[ce[6]] = ce[12], UU[-ce[13]] = ce[12], UU[ce[15]] = ce[12], UU[ce[16]] = ce[12], UU[-ce[18]] = ce[12]);
+       const jU = (0, AU.d)().client.getMsgHandler().kKU.state.tickCounter;
+       (0, uU.sendColyMessage)(lU.ob, {
+ ... (7 more added lines; see GitHub link above)
```

#### 1249. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12111-L12115` → after: `L12031-L12035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12031-L12035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12031-L12035) · [Before (L12111-L12115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12111-L12115)

```diff
-     MO(44746);
-     new PO.g, new PO.e, new PO.e;
-     MO(45570);
-     var jM = MO(44742);
-     MO(45574), MO(45185), MO(44748);
+     eU(45091);
+     new WU.e, new WU.b, new WU.b;
+     eU(45868);
+     var Ee = eU(45088);
+     eU(45874), eU(45529), eU(45098);
```

#### 1250. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12118` → after: `L12038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12038) · [Before (L12118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12118)

```diff
-       const TO = OO.pU.getState(DO, "rigAnimation");
+       const nU = UU.OE.getState(jU, "rigAnimation");
```

#### 1251. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12124` → after: `L12044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12044) · [Before (L12124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12124)

```diff
-       return null !== (MO = OO.pU.getState(DO, "animator")) && void 0 !== MO ? MO : null
+       return null !== (eU = UU.OE.getState(jU, "animator")) && void 0 !== eU ? eU : null
```

#### 1252. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12128-L12129` → after: `L12048-L12049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12048-L12049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12048-L12049) · [Before (L12128-L12129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12128-L12129)

```diff
-       const MO = yM(OO, DO.gSO);
-       return null !== MO && MO.dF.tSO && !(0, jM.g)(OO, DO.gSO, DO.kF)
+       const eU = Ze(UU, jU.WFU);
+       return null !== eU && eU.Cx.MFU && !(0, Ee.g)(UU, jU.WFU, jU.rM)
```

#### 1253. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12131` → after: `L12051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12051) · [Before (L12131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12131)

```diff
-     new PO.k(1, 0, 0), new PO.g, new PO.e, new PO.g;
+     new WU.h(1, 0, 0), new WU.e, new WU.b, new WU.e;
```

#### 1254. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12137-L12138` → after: `L12057-L12058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12057-L12058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12057-L12058) · [Before (L12137-L12138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12137-L12138)

```diff
-     var fM = MO(45262),
-       NM = MO(9620);
+     var Ge = eU(45597),
+       he = eU(9986);
```

#### 1255. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12178-L12192` → after: `L12098-L12112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12098-L12112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12098-L12112) · [Before (L12178-L12192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12178-L12192)

```diff
-     MO(45589);
-     var rM = MO(9632),
-       cM = MO(1856),
-       JM = (MO(45581), MO(6126)),
-       BM = MO(6065),
-       mM = MO(45250),
-       FM = MO(6067),
-       tM = MO(45308),
-       oM = MO(44870),
-       vM = MO(44909),
-       VM = MO(44891),
-       bM = MO(44813),
-       GM = MO(45228),
-       nM = MO(45073),
-       OT = MO(45316);
+     eU(45894);
+     var Qe = eU(10001),
+       Ce = eU(1908),
+       me = (eU(45881), eU(6329)),
+       ke = eU(6252),
+       se = eU(45591),
+       be = eU(6260),
+       Me = eU(45634),
+       xe = eU(45203),
+       ve = eU(45230),
+       Pe = eU(45219),
+       de = eU(45151),
+       Un = eU(45571),
+       jn = eU(45398),
+       en = eU(45639);
```

#### 1256. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12196-L12197` → after: `L12116-L12117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12116-L12117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12116-L12117) · [Before (L12196-L12197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12196-L12197)

```diff
-       (0, OT.c)(OO);
-       const MO = BM.b.getTexture(DO, FM.k.BLOCK).url,
+       (0, en.e)(UU);
+       const eU = ke.e.getTexture(jU, be.e.BLOCK).url,
```

#### 1257. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12200` → after: `L12120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12120) · [Before (L12200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12200)

```diff
-       const SO = (0, VM.m)(OO, {
+       const FU = (0, Pe.k)(UU, {
```

#### 1258. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12204` → after: `L12124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12124) · [Before (L12204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12204)

```diff
-           samplingMode: VM.e.nearestNearestMipLinear,
+           samplingMode: Pe.f.nearestNearestMipLinear,
```

#### 1259. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12214-L12215` → after: `L12134-L12135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12134-L12135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12134-L12135) · [Before (L12214-L12215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12214-L12215)

```diff
-           name: `${DO}BlockModelMeshMat`,
-           TO: OO,
+           name: `${jU}BlockModelMeshMat`,
+           OF: UU,
```

#### 1260. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12238` → after: `L12158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12158) · [Before (L12238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12238)

```diff
-       return (0, GM.l)((0, gO.f)().YL, OO, (0, nM.g)({
+       return (0, Un.j)((0, AU.h)().hu, UU, (0, jn.j)({
```

#### 1261. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12253-L12254` → after: `L12173-L12174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12173-L12174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12173-L12174) · [Before (L12253-L12254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12253-L12254)

```diff
-         const MO = ST(`${DO}CstmPlnMdl1`);
-         MO.dW = !1, MO.rotation.set(...uO.rotation), MO.bakeCurrentTransformIntoVertices();
+         const eU = pn(`${jU}CstmPlnMdl1`);
+         eU.xG = !1, eU.rotation.set(...KU.rotation), eU.bakeCurrentTransformIntoVertices();
```

#### 1262. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12258-L12259` → after: `L12178-L12179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12178-L12179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12178-L12179) · [Before (L12258-L12259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12258-L12259)

```diff
-       const IO = (0, GM.i)(SO, HO.size > 1, !1);
-       return IO.dW = !1, IO
+       const pU = (0, Un.g)(FU, OU.size > 1, !1);
+       return pU.xG = !1, pU
```

#### 1263. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12290` → after: `L12210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12210) · [Before (L12290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12290)

```diff
-     new PO.k(.5, .5, .5);
+     new WU.h(.5, .5, .5);
```

#### 1264. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12294` → after: `L12214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12214) · [Before (L12294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12294)

```diff
-       (0, OT.c)(OO);
+       (0, en.e)(UU);
```

#### 1265. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12300` → after: `L12220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12220) · [Before (L12300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12300)

```diff
-       const SO = mM.b.getBlockAtlasMaterialForPlacement(OO, !!DO.transTex, !!DO.unlitStandaloneMesh),
+       const FU = se.c.getBlockAtlasMaterialForPlacement(UU, !!jU.transTex, !!jU.unlitStandaloneMesh),
```

#### 1266. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12306` → after: `L12226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12226) · [Before (L12306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12306)

```diff
-       return HO.eZ(!0), HO
+       return OU.iL(!0), OU
```

#### 1267. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12308-L12311` → after: `L12228-L12231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12228-L12231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12228-L12231) · [Before (L12308-L12311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12308-L12311)

```diff
-     var LT = MO(45360),
-       gT = MO(9626),
-       zT = MO(9668),
-       ET = MO(45236);
+     var Jn = eU(45676),
+       Wn = eU(9993),
+       an = eU(10022),
+       zn = eU(45578);
```

#### 1268. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12315` → after: `L12235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12235) · [Before (L12315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12315)

```diff
-         wS: MO,
+         SF: eU,
```

#### 1269. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12327` → after: `L12247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12247) · [Before (L12327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12327)

```diff
-           wS: MO[1],
+           SF: eU[1],
```

#### 1270. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12332-L12333` → after: `L12252-L12253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12252-L12253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12252-L12253) · [Before (L12332-L12333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12332-L12333)

```diff
-       }(DO((0, gT.l)(OO.postPiece, null))), IO = PO.e.Translation(-SO, -MO, -HO).multiply(PO.e.Scaling(1 / TO, 1 / TO, 1 / TO)).multiply(PO.e.Translation(0, -.5, 0)), uO = (OO, MO) => {
-         const TO = TO => (0, ET.k)((0, ET.e)(DO((0, gT.l)(OO, TO))), MO.m);
+       }(jU((0, Wn.l)(UU.postPiece, null))), pU = WU.b.Translation(-FU, -eU, -OU).multiply(WU.b.Scaling(1 / nU, 1 / nU, 1 / nU)).multiply(WU.b.Translation(0, -.5, 0)), KU = (UU, eU) => {
+         const nU = nU => (0, zn.h)((0, zn.c)(jU((0, Wn.l)(UU, nU))), eU.m);
```

#### 1271. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12336` → after: `L12256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12256) · [Before (L12336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12336)

```diff
-           arms: gT.n.map(((OO, DO) => TO(DO)))
+           arms: Wn.m.map(((UU, jU) => nU(jU)))
```

#### 1272. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12341` → after: `L12261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12261) · [Before (L12341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12341)

```diff
-         top: uO(OO.topPiece, IO.multiply(PO.e.Translation(0, -1, 0))),
+         top: KU(UU.topPiece, pU.multiply(WU.b.Translation(0, -1, 0))),
```

#### 1273. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12344` → after: `L12264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12264) · [Before (L12344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12344)

```diff
-           arms: kO.arms.map(((OO, DO) => (0, ET.i)([
+           arms: TU.arms.map(((UU, jU) => (0, zn.f)([
```

#### 1274. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12358` → after: `L12278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12278) · [Before (L12358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12358)

```diff
-       return (0, ET.i)([MO, ...SO].map((OO => [OO, null])))
+       return (0, zn.f)([eU, ...FU].map((UU => [UU, null])))
```

#### 1275. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12370-L12371` → after: `L12290-L12291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12290-L12291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12290-L12291) · [Before (L12370-L12371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12370-L12371)

```diff
-       if (!TO) throw new Error(`"${MO}" has no node named "${DO}"`);
-       if (!TO.length) throw new Error(`"${MO}" node "${DO}" has no mesh`);
+       if (!nU) throw new Error(`"${eU}" has no node named "${jU}"`);
+       if (!nU.length) throw new Error(`"${eU}" node "${jU}" has no mesh`);
```

#### 1276. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12374` → after: `L12294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12294) · [Before (L12374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12374)

```diff
-         return (0, ET.k)(MO, OO.worldMatrix(DO, !1)),
+         return (0, zn.h)(eU, UU.worldMatrix(jU, !1)),
```

#### 1277. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12388` → after: `L12308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12308) · [Before (L12388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12388)

```diff
-       return (0, ET.i)(SO)
+       return (0, zn.f)(FU)
```

#### 1278. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12390` → after: `L12310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12310) · [Before (L12390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12390)

```diff
-     var wT = MO(45298);
+     var Rn = eU(45626);
```

#### 1279. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12392` → after: `L12312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12312) · [Before (L12392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12392)

```diff
-         fence: gT.r
+         fence: Wn.n
```

#### 1280. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12398-L12399` → after: `L12318-L12319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12318-L12319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12318-L12319) · [Before (L12398-L12399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12398-L12399)

```diff
-       const TO = BM.b.getModel(DO, FM.g.BLOCK).url,
-         SO = await (0, vM.g)("", OO, TO, (() => BM.b.getModelOverride(DO) ? {
+       const nU = ke.e.getModel(jU, be.d.BLOCK).url,
+         FU = await (0, ve.i)("", UU, nU, (() => ke.e.getModelOverride(jU) ? {
```

#### 1281. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12402` → after: `L12322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12322) · [Before (L12402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12402)

```diff
-             rootUrl: BM.b.getModel(DO, FM.g.BLOCK, !0).url
+             rootUrl: ke.e.getModel(jU, be.d.BLOCK, !0).url
```

#### 1282. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12409` → after: `L12329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12329) · [Before (L12409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12409)

```diff
-       return DO ? MO & gT.e ? OO.stackedPost : OO.post : OO.top
+       return jU ? eU & Wn.g ? UU.stackedPost : UU.post : UU.top
```

#### 1283. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12414` → after: `L12334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12334) · [Before (L12414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12414)

```diff
-       const HO = dO.u[(0, zT.h)(DO.textureInfo)];
+       const OU = hU.w[(0, an.j)(jU.textureInfo)];
```

#### 1284. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12419-L12420` → after: `L12339-L12340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12339-L12340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12339-L12340) · [Before (L12419-L12420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12419-L12420)

```diff
-         const TO = (0, wT.i)();
-         for (let SO = 1; SO < MO.length; SO += 2) MO[SO] = (0, wT.g)(DO, MO[SO], TO)
+         const nU = (0, Rn.h)();
+         for (let FU = 1; FU < eU.length; FU += 2) eU[FU] = (0, Rn.d)(jU, eU[FU], nU)
```

#### 1285. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12426` → after: `L12346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12346) · [Before (L12426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12426)

```diff
-         } = null !== (SO = TO.named) && void 0 !== SO ? SO : {},
+         } = null !== (FU = nU.named) && void 0 !== FU ? FU : {},
```

#### 1286. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12428` → after: `L12348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12348) · [Before (L12428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12428)

```diff
-         QO = (0, GM.l)((0, gO.f)().YL, MO, {
+         qU = (0, Un.j)((0, AU.h)().hu, eU, {
```

#### 1287. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12433` → after: `L12353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12353) · [Before (L12433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12433)

```diff
-             color: (0, ZM.m)(IO, ZM.d, uO)
+             color: (0, Re.l)(pU, Re.b, KU)
```

#### 1288. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12436` → after: `L12356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12356) · [Before (L12436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12436)

```diff
-       return QO.material = mM.b.getBlockAtlasMaterialForPlacement(OO, !!DO.transTex, !!DO.unlitStandaloneMesh), QO.dW = !1, QO
+       return qU.material = se.c.getBlockAtlasMaterialForPlacement(UU, !!jU.transTex, !!jU.unlitStandaloneMesh), qU.xG = !1, qU
```

#### 1289. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12440` → after: `L12360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12360) · [Before (L12440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12440)

```diff
-       if (!MO) throw new Error(`"${DO.name}" has no connecting model GLB for model "${DO.model}"`);
+       if (!eU) throw new Error(`"${jU.name}" has no connecting model GLB for model "${jU.model}"`);
```

#### 1290. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12445-L12446` → after: `L12365-L12366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12365-L12366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12365-L12366) · [Before (L12445-L12446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12445-L12446)

```diff
-       }(OO, MO), SO = void 0 !== DO.attachedTop, HO = SO ? [...gT.c, ...gT.c.map((OO => OO | gT.e))] : gT.c, IO = new Map;
-       for (const uO of HO) IO.set(uO, (() => RT(OO, DO, `${DO.name}|${uO}ConnectingModel`, xT(AT(TO, SO, uO), uO))));
+       }(UU, eU), FU = void 0 !== jU.attachedTop, OU = FU ? [...Wn.f, ...Wn.f.map((UU => UU | Wn.g))] : Wn.f, pU = new Map;
+       for (const KU of OU) pU.set(KU, (() => Bn(UU, jU, `${jU.name}|${KU}ConnectingModel`, tn(En(nU, FU, KU), KU))));
```

#### 1291. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12466` → after: `L12386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12386) · [Before (L12466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12466)

```diff
-       const [DO, MO] = rM.m.bottom.map(OO), {
+       const [jU, eU] = Qe.o.bottom.map(UU), {
```

#### 1292. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12469` → after: `L12389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12389) · [Before (L12469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12469)

```diff
-       } = eT(DO, MO), HO = SO[0] - TO[0], IO = PO.e.Translation(-(TO[0] + SO[0]) / 2, -SO[1], -(TO[2] + SO[2]) / 2).multiply(PO.e.Scaling(1 / HO, 1 / HO, 1 / HO)).multiply(PO.e.Translation(0, .5, 0)), uO = (OO, DO) => {
+       } = rn(jU, eU), OU = FU[0] - nU[0], pU = WU.b.Translation(-(nU[0] + FU[0]) / 2, -FU[1], -(nU[2] + FU[2]) / 2).multiply(WU.b.Scaling(1 / OU, 1 / OU, 1 / OU)).multiply(WU.b.Translation(0, .5, 0)), KU = (UU, jU) => {
```

#### 1293. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12472-L12473` → after: `L12392-L12393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12392-L12393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12392-L12393) · [Before (L12472-L12473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12472-L12473)

```diff
-           left: (0, ET.k)((0, ET.e)(MO), DO.m),
-           right: (0, ET.k)((0, ET.e)(TO), DO.m)
+           left: (0, zn.h)((0, zn.c)(eU), jU.m),
+           right: (0, zn.h)((0, zn.c)(nU), jU.m)
```

#### 1294. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12475` → after: `L12395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12395) · [Before (L12475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12475)

```diff
-       }, [kO, aO] = rM.m.top.map(OO);
+       }, [TU, wU] = Qe.o.top.map(UU);
```

#### 1295. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12478` → after: `L12398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12398) · [Before (L12478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12478)

```diff
-         top: uO([kO, aO], IO.multiply(PO.e.Translation(0, -1, 0)))
+         top: KU([TU, wU], pU.multiply(WU.b.Translation(0, -1, 0)))
```

#### 1296. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12486-L12487` → after: `L12406-L12407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12406-L12407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/127.js#L12406-L12407) · [Before (L12486-L12487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/127.js#L12486-L12487)

```diff
-         IO = PO.e.Translation(-SO, 0, -HO).multiply(PO.e.RotationY(DO ? Math.PI / 2 : -Math.PI / 2)).multiply(PO.e.Translation(SO, 0, HO));
-       return (0, ET.k)((0, ET.e)(OO), IO.m)
+         pU = WU.b.Translation(-FU, 0, -OU).multiply(WU.b.RotationY(jU ? Math.PI / 2 : -Math.PI / 2)).multiply(WU.b.Translation(FU, 0, OU));
+       return (0, zn.h)((0, zn.c)(UU), pU.m)
```
