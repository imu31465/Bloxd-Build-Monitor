# Changed — Bundle Modifications Report (Part 019 / 102)

- **Updated at**: `2026-12-18T01:20 JST`
- **Part**: `19 / 102` (**389** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 018](part-018.md) · [Part 020 →](part-020.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/127.js` (awn0ps.888c7eee → kq0h7.48001e13 · continued)

- **File**: `bundles/bloxd.io/chunks/js/127.js` (2871 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009)

#### 939. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8307-L8308` → after: `L7968-L7969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7968-L7969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L7968-L7969) · [Before (L8307-L8308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8307-L8308)

```diff
-           const pw = dP.b.subscribe("showPlayersInUnloadedChunks", (Dw => {
-               jw = Dw, jw ? (Fw.setBooleanType("inLoadedChunk", !0), Uw.isLifeformMeshEnabled = !0) : (Fw.setBooleanType("inLoadedChunk", uw), Pw !== ww.nC && (Uw.isLifeformMeshEnabled = uw))
+           const uO = UD.c.subscribe("showPlayersInUnloadedChunks", (SO => {
+               IO = SO, IO ? (TO.setBooleanType("inLoadedChunk", !0), MO.isLifeformMeshEnabled = !0) : (TO.setBooleanType("inLoadedChunk", HO), DO !== OO.wW && (MO.isLifeformMeshEnabled = HO))
```

#### 940. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8310-L8311` → after: `L7971-L7972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7971-L7972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L7971-L7972) · [Before (L8310-L8311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8310-L8311)

```diff
-             ow = Bw.l.subscribe(`lifeformDisposed|${Pw}`, (() => {
-               pw(), Bw.l.unsubscribe(ow)
+             kO = iO.k.subscribe(`lifeformDisposed|${DO}`, (() => {
+               uO(), iO.k.unsubscribe(kO)
```

#### 941. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8313-L8315` → after: `L7974-L7976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7974-L7976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L7974-L7976) · [Before (L8313-L8315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8313-L8315)

```diff
-         }(Pw, Uw), lw.O4(Uw, "updateWalkingState", {
-           GV: qw,
-           rV: Mw,
+         }(DO, MO), UO.rG(MO, "updateWalkingState", {
+           kF: RO,
+           dF: jO,
```

#### 942. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8317-L8326` → after: `L7978-L7987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7978-L7987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L7978-L7987) · [Before (L8317-L8326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8317-L8326)

```diff
-         }), lw.O4(Uw, lw.names[dw.type], {
-           GV: qw,
-           rV: Mw,
-           heldItemPositionParams: null !== (pw = dw.heldItemPositionParams) && void 0 !== pw ? pw : {},
-           maxWalkingAngleOverride: null !== (Kw = dw.walkingLegSwingAngle) && void 0 !== Kw ? Kw : null
-         }), lw.O4(Uw, "animator", {
-           GV: qw,
-           rV: Mw,
-           modelLifeformType: null !== (tw = dw.lifeformTypeForModelOverride) && void 0 !== tw ? tw : ww
-         }), KU.d.hasAnimation(ww) && lw.O4(Uw, "rigAnimation", {
+         }), UO.rG(MO, UO.names[sO.type], {
+           kF: RO,
+           dF: jO,
+           heldItemPositionParams: null !== (uO = sO.heldItemPositionParams) && void 0 !== uO ? uO : {},
+           maxWalkingAngleOverride: null !== (QO = sO.walkingLegSwingAngle) && void 0 !== QO ? QO : null
+         }), UO.rG(MO, "animator", {
+           kF: RO,
+           dF: jO,
+           modelLifeformType: null !== (LO = sO.lifeformTypeForModelOverride) && void 0 !== LO ? LO : OO
+         }), aM.d.hasAnimation(OO) && UO.rG(MO, "rigAnimation", {
```

#### 943. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8328` → after: `L7989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L7989) · [Before (L8328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8328)

```diff
-           GV: qw
+           kF: RO
```

#### 944. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8332-L8333` → after: `L7993-L7994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7993-L7994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L7993-L7994) · [Before (L8332-L8333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8332-L8333)

```diff
-             vY: Fw
-           } = Pw, Dw = (0, jU.c)(ww), uw = Fw.gpw(Uw), pw = Fw.getState(Uw, Fw.names.Ot);
+             pU: TO
+           } = DO, SO = (0, HM.e)(OO), HO = TO.LuO(MO), uO = TO.getState(MO, TO.names.lL);
```

#### 945. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8336` → after: `L7997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R7997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L7997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L7997) · [Before (L8336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8336)

```diff
-               uw.meshEnabledCombinator.setBooleanType(ww, Pw), Fw.getState(Uw, Fw.names.Ot).enabledCombinator.setBooleanType(ww, Pw)
+               HO.meshEnabledCombinator.setBooleanType(OO, DO), TO.getState(MO, TO.names.lL).enabledCombinator.setBooleanType(OO, DO)
```

#### 946. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8339` → after: `L8000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8000) · [Before (L8339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8339)

```diff
-               const uw = Fw.getState((0, jw.b)(Uw), Dw.meshMetadata.type);
+               const HO = TO.getState((0, IO.e)(MO), SO.meshMetadata.type);
```

#### 947. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8341` → after: `L8002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8002) · [Before (L8341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8341)

```diff
-                 Pw.vt.yV.setVisibility(uw.GV, ww)
+                 DO.YL.jF.setVisibility(HO.kF, OO)
```

#### 948. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8345` → after: `L8006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8006) · [Before (L8345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8345)

```diff
-                 const Dw = Fw.o4(Uw);
+                 const SO = TO.wG(MO);
```

#### 949. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8348` → after: `L8009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8009) · [Before (L8348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8348)

```diff
-                     GV: Uw
+                     kF: MO
```

#### 950. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8351-L8352` → after: `L8012-L8013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8012-L8013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8012-L8013) · [Before (L8351-L8352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8351-L8352)

```diff
-                     Pw.vt.yV.XM(Uw, ww)
-                   } else Dw.mesh.name !== gw.e.SKYBOX && (Dw.mesh.isVisible = ww)
+                     DO.YL.jF.eZ(MO, OO)
+                   } else SO.mesh.name !== XO.d.SKYBOX && (SO.mesh.isVisible = OO)
```

#### 951. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8355` → after: `L8016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8016) · [Before (L8355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8355)

```diff
-               Fw.getState(Uw, Fw.names.Ot).enabledCombinator.setBooleanType("visible", ww)
+               TO.getState(MO, TO.names.lL).enabledCombinator.setBooleanType("visible", OO)
```

#### 952. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8359` → after: `L8020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8020) · [Before (L8359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8359)

```diff
-                 pw = Pw.vY.getState((0, jw.b)(Uw), Dw.meshMetadata.type);
+                 uO = DO.pU.getState((0, IO.e)(MO), SO.meshMetadata.type);
```

#### 953. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8361` → after: `L8022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8022) · [Before (L8361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8361)

```diff
-               const Lw = (0, Qw.f)().vt.yV,
+               const aO = (0, zO.f)().YL.jF,
```

#### 954. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8363` → after: `L8024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8024) · [Before (L8363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8363)

```diff
-                   GV: Kw
+                   kF: QO
```

#### 955. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8366` → after: `L8027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8027) · [Before (L8366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8366)

```diff
-               const tw = Pw.vY.getState((0, jw.b)(Uw), "animator"),
+               const LO = DO.pU.getState((0, IO.e)(MO), "animator"),
```

#### 956. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8368` → after: `L8029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8029) · [Before (L8368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8368)

```diff
-                 hw = ew ? pP.e : Lw.getNodeNames(Kw);
+                 EO = gO ? ID.m : aO.getNodeNames(QO);
```

#### 957. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8373` → after: `L8034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8034) · [Before (L8373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8373)

```diff
-                   Uw = null !== (Ew = uw[ww]) && void 0 !== Ew ? Ew : [1, 1, 1];
+                   MO = null !== (PO = HO[OO]) && void 0 !== PO ? PO : [1, 1, 1];
```

#### 958. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8377` → after: `L8038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8038) · [Before (L8377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8377)

```diff
-             ew = Pw.ee[Pw.nC][Uw];
+             gO = DO.Mg[DO.wW][MO];
```

#### 959. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8379` → after: `L8040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8040) · [Before (L8379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8379)

```diff
-           const hw = Bw.l.subscribe(`otherEntitySettingsClientifiedEId|${Uw}|_isAlive`, (ww => {
+           const EO = iO.k.subscribe(`otherEntitySettingsClientifiedEId|${MO}|_isAlive`, (OO => {
```

#### 960. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8382` → after: `L8043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8043) · [Before (L8382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8382)

```diff
-             Ew = Bw.l.subscribe(`otherEntitySettingsClientifiedEId|${Uw}|canSee`, (ww => {
+             PO = iO.k.subscribe(`otherEntitySettingsClientifiedEId|${MO}|canSee`, (OO => {
```

#### 961. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8385` → after: `L8046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8046) · [Before (L8385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8385)

```diff
-             Zw = Bw.l.subscribe(`otherEntitySettingsClientifiedEId|${Uw}|_invisibleEffect`, (ww => {
+             xO = iO.k.subscribe(`otherEntitySettingsClientifiedEId|${MO}|_invisibleEffect`, (OO => {
```

#### 962. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8388` → after: `L8049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8049) · [Before (L8388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8388)

```diff
-             Ww = Bw.l.subscribe(`otherEntitySettingsClientifiedEId|${Uw}|meshScaling`, (ww => {
+             pO = iO.k.subscribe(`otherEntitySettingsClientifiedEId|${MO}|meshScaling`, (OO => {
```

#### 963. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8392` → after: `L8053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8053) · [Before (L8392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8392)

```diff
-           if (Uw === Pw.nC) {
+           if (MO === DO.wW) {
```

#### 964. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8396-L8397` → after: `L8057-L8058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8057-L8058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8057-L8058) · [Before (L8396-L8397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8396-L8397)

```diff
-             nw = Bw.l.subscribe(`otherEntitySettingsClientifiedEId|${Pw.nC}|_isAlive`, (Uw => {
-               const Fw = Pw.vY.pDw(Pw.nC);
+             wO = iO.k.subscribe(`otherEntitySettingsClientifiedEId|${DO.wW}|_isAlive`, (MO => {
+               const TO = DO.pU.DSO(DO.wW);
```

#### 965. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8401` → after: `L8062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8062) · [Before (L8401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8401)

```diff
-               } else ww.gravityMultiplier = Fw.gravityMultiplier, Fw.gravityMultiplier = 0, Fw.jZ[0] = 0, Fw.jZ[1] = 0, Fw.jZ[2] = 0, Fw.RDw[0] = 0, Fw.RDw[1] = 0, Fw.RDw[2] = 0, Fw.ODw[0] = 0, Fw.ODw[1] = 0, Fw.ODw[2] = 0
+               } else OO.gravityMultiplier = TO.gravityMultiplier, TO.gravityMultiplier = 0, TO.Tx[0] = 0, TO.Tx[1] = 0, TO.Tx[2] = 0, TO.qSO[0] = 0, TO.qSO[1] = 0, TO.qSO[2] = 0, TO.hSO[0] = 0, TO.hSO[1] = 0, TO.hSO[2] = 0
```

#### 966. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8404-L8405` → after: `L8065-L8066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8065-L8066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8065-L8066) · [Before (L8404-L8405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8404-L8405)

```diff
-           const sw = Bw.l.subscribe(`lifeformDisposed|${Uw}`, (() => {
-             Bw.l.unsubscribe(hw), Bw.l.unsubscribe(Ew), Bw.l.unsubscribe(Zw), Bw.l.unsubscribe(Ww), Bw.l.unsubscribe(nw), Bw.l.unsubscribe(sw)
+           const CO = iO.k.subscribe(`lifeformDisposed|${MO}`, (() => {
+             iO.k.unsubscribe(EO), iO.k.unsubscribe(PO), iO.k.unsubscribe(xO), iO.k.unsubscribe(pO), iO.k.unsubscribe(wO), iO.k.unsubscribe(CO)
```

#### 967. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8407-L8408` → after: `L8068-L8069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8068-L8069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8068-L8069) · [Before (L8407-L8408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8407-L8408)

```diff
-         }(ww, Pw, Uw), lw.O4(Uw, lw.names.mesh, {
-           NDw: "humanoidMesh" === dw.type ? ww => {
+         }(OO, DO, MO), UO.rG(MO, UO.names.mesh, {
+           oSO: "humanoidMesh" === sO.type ? OO => {
```

#### 968. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8410` → after: `L8071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8071) · [Before (L8410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8410)

```diff
-             const uw = lw.Qpw(Uw),
+             const HO = UO.kuO(MO),
```

#### 969. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8414` → after: `L8075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8075) · [Before (L8414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8414)

```diff
-               pw = null !== (Fw = uw.ridingVehicleEId) && void 0 !== Fw ? Fw : null;
+               uO = null !== (TO = HO.ridingVehicleEId) && void 0 !== TO ? TO : null;
```

#### 970. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8417-L8418` → after: `L8078-L8079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8078-L8079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8078-L8079) · [Before (L8417-L8418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8417-L8418)

```diff
-               const Fw = Pw.bloxd.getEntityHeading(null !== pw && void 0 !== pw ? pw : Uw, !0);
-               lP().gQ(ww, jw, lP().ZERO, Fw)
+               const TO = DO.bloxd.getEntityHeading(null !== uO && void 0 !== uO ? uO : MO, !0);
+               KD().Iz(OO, IO, KD().ZERO, TO)
```

#### 971. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8422` → after: `L8083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8083) · [Before (L8422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8422)

```diff
-               const uw = ww.vY.getState(Pw, "animator");
+               const HO = OO.pU.getState(DO, "animator");
```

#### 972. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8426` → after: `L8087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8087) · [Before (L8426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8426)

```diff
-                 GV: pw
+                 kF: uO
```

#### 973. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8428-L8429` → after: `L8089-L8090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8089-L8090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8089-L8090) · [Before (L8428-L8429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8428-L8429)

```diff
-               if ((0, zw.e)(ww, Pw, pw)) return;
-               const ow = null !== (Fw = uw.getDrawnNode(zP)) && void 0 !== Fw ? Fw : uw.getDrawnNode(YP);
+               if ((0, YO.g)(OO, DO, uO)) return;
+               const kO = null !== (TO = HO.getDrawnNode(iD)) && void 0 !== TO ? TO : HO.getDrawnNode(YD);
```

#### 974. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8432` → after: `L8093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8093) · [Before (L8432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8432)

```diff
-               null !== Lw && (Dw.m.TransformNormalFromFloatsToRef(ow.currentPosX, ow.currentPosY, ow.currentPosZ, jw.getNodeWorldMatrix(pw, Lw), SP), Uw[0] += SP.x, Uw[1] += SP.y, Uw[2] += SP.z)
+               null !== aO && (SO.k.TransformNormalFromFloatsToRef(kO.currentPosX, kO.currentPosY, kO.currentPosZ, IO.getNodeWorldMatrix(uO, aO), WD), MO[0] += WD.x, MO[1] += WD.y, MO[2] += WD.z)
```

#### 975. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8435-L8436` → after: `L8096-L8097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8096-L8097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8096-L8097) · [Before (L8435-L8436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8435-L8436)

```diff
-           GV: qw,
-           rV: Mw,
+           kF: RO,
+           dF: jO,
```

#### 976. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8438-L8442` → after: `L8099-L8103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8099-L8103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8099-L8103) · [Before (L8438-L8442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8438-L8442)

```diff
-           Sy: !1,
-           w6: !1
-         }), lw.O4(Uw, lw.names.cape);
-       const Yw = (0, nw.d)(Pw).getFloating((0, jw.b)(Uw));
-       lw.O4(Uw, "floating", Yw ? {
+           dW: !1,
+           JG: !1
+         }), UO.rG(MO, UO.names.cape);
+       const WO = (0, wO.c)(DO).getFloating((0, IO.e)(MO));
+       UO.rG(MO, "floating", WO ? {
```

#### 977. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8444` → after: `L8105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8105) · [Before (L8444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8444)

```diff
-         jP: Yw.jP
+         rO: WO.rO
```

#### 978. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8446-L8448` → after: `L8107-L8109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8107-L8109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8107-L8109) · [Before (L8446-L8448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8446-L8448)

```diff
-       const Sw = lw.gpw(Uw).meshEnabledCombinator.getTotalBooleanVal();
-       if (Hw.XM(qw, Sw), Hw.setEntityId(qw, Uw), Hw.setPickable(qw, (0, LU.d)(Uw)), lU(ww)) {
-         lw.O4(Uw, lw.names.meshAttachments);
+       const fO = UO.LuO(MO).meshEnabledCombinator.getTotalBooleanVal();
+       if (AO.eZ(RO, fO), AO.setEntityId(RO, MO), AO.setPickable(RO, (0, kM.g)(MO)), KM(OO)) {
+         UO.rG(MO, UO.names.meshAttachments);
```

#### 979. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8451` → after: `L8112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8112) · [Before (L8451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8451)

```diff
-           for (const Pw of pP.b) {
+           for (const DO of ID.e) {
```

#### 980. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8457-L8458` → after: `L8118-L8119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8118-L8119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8118-L8119) · [Before (L8457-L8458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8457-L8458)

```diff
-           for (const Uw of (0, nw.d)(ww).getAttachments(Pw)) aw(ww, Uw)
-         }(Pw, (0, jw.b)(Uw)), "Player" === ww) {
+           for (const MO of (0, wO.c)(OO).getAttachments(DO)) ZO(OO, MO)
+         }(DO, (0, IO.e)(MO)), "Player" === OO) {
```

#### 981. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8461` → after: `L8122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8122) · [Before (L8461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8461)

```diff
-           const Pw = (0, jw.b)(Uw),
+           const DO = (0, IO.e)(MO),
```

#### 982. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8463` → after: `L8124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8124) · [Before (L8463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8463)

```diff
-           for (const ww of oP.o) Lw[Uw][ww] && Fw.updatePlayerCosmetic(Pw, qw, ww, Lw[Uw][ww])
+           for (const OO of uD.s) aO[MO][OO] && TO.updatePlayerCosmetic(DO, RO, OO, aO[MO][OO])
```

#### 983. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8465-L8466` → after: `L8126-L8127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8126-L8127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8126-L8127) · [Before (L8465-L8466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8465-L8466)

```diff
-         Uw === Pw.nC || null !== (iw = (0, Qw.e)().client) && void 0 !== iw && iw.isReplayMode() || (lw.O4(Uw, "proximityHide"), Bw.l.Kt(`otherPlayerTeleported|${Uw}`, {
-           pos: Pw.vY.pH(Uw)
+         MO === DO.wW || null !== (NO = (0, zO.e)().client) && void 0 !== NO && NO.isReplayMode() || (UO.rG(MO, "proximityHide"), iO.k.kL(`otherPlayerTeleported|${MO}`, {
+           pos: DO.pU.gC(MO)
```

#### 984. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8469-L8470` → after: `L8130-L8131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8130-L8131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8130-L8131) · [Before (L8469-L8470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8469-L8470)

```diff
-       lw.getState(Uw, lw.names.Ot).size = eP, lw.O4(Uw, "proximityFade", {
-         serverOpacity: null !== (ew = null === (hw = Pw.ee[Pw.nC][Uw]) || void 0 === hw ? void 0 : hw.opacity) && void 0 !== ew ? ew : 1
+       UO.getState(MO, UO.names.lL).size = LD, UO.rG(MO, "proximityFade", {
+         serverOpacity: null !== (gO = null === (EO = DO.Mg[DO.wW][MO]) || void 0 === EO ? void 0 : EO.opacity) && void 0 !== gO ? gO : 1
```

#### 985. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8473-L8474` → after: `L8134-L8135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8134-L8135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8134-L8135) · [Before (L8473-L8474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8473-L8474)

```diff
-       Uw === Pw.nC && (kw = Pw.gC, Bw.l.subscribe("initInfoReceived", (() => {
-         kw = Pw.gC
+       MO === DO.wW && (lO = DO.pW, iO.k.subscribe("initInfoReceived", (() => {
+         lO = DO.pW
```

#### 986. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8476-L8478` → after: `L8137-L8139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8137-L8139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8137-L8139) · [Before (L8476-L8478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8476-L8478)

```diff
-       const xw = (0, Qw.e)().jR(Uw);
-       nU[(0, jw.b)(Uw)] = xw, Jw(Pw, Uw, ww, xw);
-       const Gw = Bw.l.subscribe("otherEntitySettings|opacity", (ww => {
+       const dO = (0, zO.e)().yN(MO);
+       pM[(0, IO.e)(MO)] = dO, FO(DO, MO, OO, dO);
+       const qO = iO.k.subscribe("otherEntitySettings|opacity", (OO => {
```

#### 987. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8484` → after: `L8145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8145) · [Before (L8484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8484)

```diff
-           const uw = Pw.vY.Zpw(Uw);
+           const HO = DO.pU.QuO(MO);
```

#### 988. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8487` → after: `L8148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8148) · [Before (L8487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8487)

```diff
-         vw = Bw.l.subscribe(`otherEntitySettingsClientifiedEId|${Uw}|_invincible`, (ww => {
+         hO = iO.k.subscribe(`otherEntitySettingsClientifiedEId|${MO}|_invincible`, (OO => {
```

#### 989. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8492` → after: `L8153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8153) · [Before (L8492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8492)

```diff
-         !ww && lw.EDw(Uw, "flashingMeshOverlay") && lw.eDw(Uw, "flashingMeshOverlay"), ww && !lw.EDw(Uw, "flashingMeshOverlay") && lw.O4(Uw, "flashingMeshOverlay")
+         !OO && UO.zSO(MO, "flashingMeshOverlay") && UO.aSO(MO, "flashingMeshOverlay"), OO && !UO.zSO(MO, "flashingMeshOverlay") && UO.rG(MO, "flashingMeshOverlay")
```

#### 990. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8494-L8495` → after: `L8155-L8156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8155-L8156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8155-L8156) · [Before (L8494-L8495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8494-L8495)

```diff
-       Cw(null === (Ew = Pw.ee[Pw.nC][Uw]) || void 0 === Ew ? void 0 : Ew._invincible);
-       const yw = Bw.l.subscribe(`otherEntitySettingsClientifiedEId|${Uw}|zIndex`, (ww => {
+       rO(null === (PO = DO.Mg[DO.wW][MO]) || void 0 === PO ? void 0 : PO._invincible);
+       const cO = iO.k.subscribe(`otherEntitySettingsClientifiedEId|${MO}|zIndex`, (OO => {
```

#### 991. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8498-L8499` → after: `L8159-L8160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8159-L8160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8159-L8160) · [Before (L8498-L8499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8498-L8499)

```diff
-       Hw.setRenderingGroupId(qw, null !== (Zw = null === (Ww = Pw.ee[Pw.nC][Uw]) || void 0 === Ww ? void 0 : Ww.zIndex) && void 0 !== Zw ? Zw : 0);
-       const Rw = Bw.l.subscribe(`otherEntitySettingsClientifiedEId|${Uw}|overlayColour`, (ww => {
+       AO.setRenderingGroupId(RO, null !== (xO = null === (pO = DO.Mg[DO.wW][MO]) || void 0 === pO ? void 0 : pO.zIndex) && void 0 !== xO ? xO : 0);
+       const JO = iO.k.subscribe(`otherEntitySettingsClientifiedEId|${MO}|overlayColour`, (OO => {
```

#### 992. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8506-L8507` → after: `L8167-L8168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8167-L8168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8167-L8168) · [Before (L8506-L8507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8506-L8507)

```diff
-           const Pw = (0, WP.P)(ww);
-           Dw = new Fw.i(Pw[0] / 255, Pw[1] / 255, Pw[2] / 255, .5)
+           const DO = (0, XD.X)(OO);
+           SO = new TO.e(DO[0] / 255, DO[1] / 255, DO[2] / 255, .5)
```

#### 993. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8509` → after: `L8170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8170) · [Before (L8509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8509)

```diff
-         Pw.vY.tpw(Uw).overlayColourOverride = Dw
+         DO.pU.SuO(MO).overlayColourOverride = SO
```

#### 994. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8511-L8513` → after: `L8172-L8174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8172-L8174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8172-L8174) · [Before (L8511-L8513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8511-L8513)

```diff
-       Ow(null !== (sw = null === (Aw = Pw.ee[Pw.nC][Uw]) || void 0 === Aw ? void 0 : Aw.overlayColour) && void 0 !== sw ? sw : null);
-       const Tw = Bw.l.subscribe(`entityScale|${Uw}`, (Fw => {
-         nU[(0, jw.b)(Uw)] = Fw, Jw(Pw, Uw, ww, Fw)
+       BO(null !== (CO = null === (KO = DO.Mg[DO.wW][MO]) || void 0 === KO ? void 0 : KO.overlayColour) && void 0 !== CO ? CO : null);
+       const mO = iO.k.subscribe(`entityScale|${MO}`, (TO => {
+         pM[(0, IO.e)(MO)] = TO, FO(DO, MO, OO, TO)
```

#### 995. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8518-L8519` → after: `L8179-L8180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8179-L8180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8179-L8180) · [Before (L8518-L8519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8518-L8519)

```diff
-         const uw = (0, jU.c)(Uw),
-           pw = ww.vY.getState((0, jw.b)(Pw), uw.meshMetadata.type);
+         const HO = (0, HM.e)(MO),
+           uO = OO.pU.getState((0, IO.e)(DO), HO.meshMetadata.type);
```

#### 996. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8522` → after: `L8183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8183) · [Before (L8522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8522)

```diff
-           GV: ow
+           kF: kO
```

#### 997. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8527` → after: `L8188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8188) · [Before (L8527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8527)

```diff
-         } = gP(Fw, Uw), Kw = ww.vt.yV, tw = (0, jw.b)(Pw);
+         } = xD(TO, MO), QO = OO.YL.jF, LO = (0, IO.e)(DO);
```

#### 998. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8530` → after: `L8191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8191) · [Before (L8530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8530)

```diff
-           const ww = Kw.Qy(ow, 0).scale;
+           const OO = QO.fW(kO, 0).scale;
```

#### 999. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8533-L8535` → after: `L8194-L8196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8194-L8196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8194-L8196) · [Before (L8533-L8535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8533-L8535)

```diff
-         const Qw = Fw * (null !== (Dw = uw.modelScale) && void 0 !== Dw ? Dw : 1);
-         ww.vY.getState(tw, "animator").setNodeOwnScale(0, ew[0] * Qw, ew[1] * Qw, ew[2] * Qw);
-         const hw = ww.vY.getState(tw, ww.vY.names.Ot);
+         const zO = TO * (null !== (SO = HO.modelScale) && void 0 !== SO ? SO : 1);
+         OO.pU.getState(LO, "animator").setNodeOwnScale(0, gO[0] * zO, gO[1] * zO, gO[2] * zO);
+         const EO = OO.pU.getState(LO, OO.pU.names.lL);
```

#### 1000. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8538-L8539` → after: `L8199-L8200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8199-L8200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8199-L8200) · [Before (L8538-L8539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8538-L8539)

```diff
-       const Vw = Bw.l.subscribe(`lifeformDisposed|${Uw}`, (() => {
-         Bw.l.unsubscribe(Gw), Bw.l.unsubscribe(vw), Bw.l.unsubscribe(yw), Bw.l.unsubscribe(Rw), Bw.l.unsubscribe(Tw), Bw.l.unsubscribe(Vw), Uw !== Pw.nC && delete WU[Uw]
+       const tO = iO.k.subscribe(`lifeformDisposed|${MO}`, (() => {
+         iO.k.unsubscribe(qO), iO.k.unsubscribe(hO), iO.k.unsubscribe(cO), iO.k.unsubscribe(JO), iO.k.unsubscribe(mO), iO.k.unsubscribe(tO), MO !== DO.wW && delete XM[MO]
```

#### 1001. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8541` → after: `L8202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8202) · [Before (L8541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8541)

```diff
-       Bw.l.Kt(`lifeformSetupFinished|${Uw}`)
+       iO.k.kL(`lifeformSetupFinished|${MO}`)
```

#### 1002. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8550` → after: `L8211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8211) · [Before (L8550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8550)

```diff
-       return null !== (Pw = null === (Uw = WU[(0, jw.b)(ww)]) || void 0 === Uw || null === (Fw = Uw.Helmet) || void 0 === Fw ? void 0 : Fw.itemName) && void 0 !== Pw ? Pw : null
+       return null !== (DO = null === (MO = XM[(0, IO.e)(OO)]) || void 0 === MO || null === (TO = MO.Helmet) || void 0 === TO ? void 0 : TO.itemName) && void 0 !== DO ? DO : null
```

#### 1003. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8557` → after: `L8218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8218) · [Before (L8557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8557)

```diff
-         pw = (0, jw.b)(ww);
+         uO = (0, IO.e)(OO);
```

#### 1004. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8565-L8566` → after: `L8226-L8227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8226-L8227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8226-L8227) · [Before (L8565-L8566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8565-L8566)

```diff
-       const ow = uw.vY.Hpw(pw);
-       if (null === (null !== (Dw = null === ow || void 0 === ow ? void 0 : ow.GV) && void 0 !== Dw ? Dw : null) || !eU) return;
+       const kO = HO.pU.wuO(uO);
+       if (null === (null !== (SO = null === kO || void 0 === kO ? void 0 : kO.kF) && void 0 !== SO ? SO : null) || !LM) return;
```

#### 1005. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8569-L8571` → after: `L8230-L8232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8230-L8232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8230-L8232) · [Before (L8569-L8571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8569-L8571)

```diff
-       if (!(Kw instanceof kP.c)) return;
-       const tw = Uw ? nP.i[Uw] : void 0;
-       if (tw) Kw.updatePlayerArmour(pw, Pw, null, null, null), (0, hw.f)(pw, Pw, tw) && (0, Ew.g)(uw, pw);
+       if (!(QO instanceof ND.b)) return;
+       const LO = MO ? pD.l[MO] : void 0;
+       if (LO) QO.updatePlayerArmour(uO, DO, null, null, null), (0, EO.g)(uO, DO, LO) && (0, PO.f)(HO, uO);
```

#### 1006. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8573` → after: `L8234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8234) · [Before (L8573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8573)

```diff
-         (0, hw.f)(pw, Pw, null);
+         (0, EO.g)(uO, DO, null);
```

#### 1007. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8575` → after: `L8236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8236) · [Before (L8575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8575)

```diff
-           Dw = Uw ? (0, sP.i)(Uw) : null;
+           SO = MO ? (0, wD.f)(MO) : null;
```

#### 1008. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8577` → after: `L8238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8238) · [Before (L8577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8577)

```diff
-       }(0, hw.g)(pw)
+       }(0, EO.h)(uO)
```

#### 1009. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8581` → after: `L8242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8242) · [Before (L8581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8581)

```diff
-       return "Player" === ww || "Player" === (0, jU.c)(ww).meshMetadata.lifeformTypeForModelOverride
+       return "Player" === OO || "Player" === (0, HM.e)(OO).meshMetadata.lifeformTypeForModelOverride
```

#### 1010. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8584` → after: `L8245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8245) · [Before (L8584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8584)

```diff
-         nC: ww
+         wW: OO
```

#### 1011. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8586` → after: `L8247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8247) · [Before (L8586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8586)

```diff
-       for (const Pw of pP.b) AU(ww, Pw, null, null);
+       for (const DO of ID.e) ZM(OO, DO, null, null);
```

#### 1012. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8590` → after: `L8251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8251) · [Before (L8590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8590)

```diff
-   45163: (ww, Pw, Uw) => {
+   45201: (OO, DO, MO) => {
```

#### 1013. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8592` → after: `L8253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8253) · [Before (L8592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8592)

```diff
-       c: () => Lw
+       e: () => aO
```

#### 1014. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8594-L8598` → after: `L8255-L8259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8255-L8259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8255-L8259) · [Before (L8594-L8598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8594-L8598)

```diff
-     var Fw = Uw(43503),
-       Dw = Uw(3381),
-       uw = Uw(45006),
-       jw = Uw(43508),
-       pw = Uw(45171);
+     var TO = MO(43621),
+       SO = MO(3320),
+       HO = MO(45046),
+       IO = MO(43627),
+       uO = MO(45209);
```

#### 1015. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8612` → after: `L8273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8273) · [Before (L8612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8612)

```diff
-           if (void 0 !== Uw[ow.name]) ow.PDw("aAtlasIdx1", 1), ow.PDw("aArmourTint", 4), ow.PDw("aEnchantmentColour", 3), ow.PDw("aEnchantmentSpeed", 1), ow.IFw.aAtlasIdx1 = 0, ow.IFw.aArmourTint = new Fw.i(1, 1, 1, 0), ow.IFw.aEnchantmentColour = new Fw.e(0, 0, 0), ow.IFw.aEncha … [truncated]
+           if (void 0 !== MO[kO.name]) kO.tTO("aAtlasIdx1", 1), kO.tTO("aArmourTint", 4), kO.tTO("aEnchantmentColour", 3), kO.tTO("aEnchantmentSpeed", 1), kO.JTO.aAtlasIdx1 = 0, kO.JTO.aArmourTint = new TO.e(1, 1, 1, 0), kO.JTO.aEnchantmentColour = new TO.d(0, 0, 0), kO.JTO.aEncha … [truncated]
```

#### 1016. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8614-L8616` → after: `L8275-L8277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8275-L8277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8275-L8277) · [Before (L8614-L8616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8614-L8616)

```diff
-             const ww = (0, pw.h)(Dw.length);
-             for (let Pw = 1; Pw <= ww; Pw++) ow.PDw((0, pw.c)(Pw), 4);
-             for (let Pw = 1; Pw <= ww; Pw++) ow.IFw[(0, pw.c)(Pw)] = jw.n.FromArray(Dw, 4 * (Pw - 1))
+             const OO = (0, uO.m)(SO.length);
+             for (let DO = 1; DO <= OO; DO++) kO.tTO((0, uO.h)(DO), 4);
+             for (let DO = 1; DO <= OO; DO++) kO.JTO[(0, uO.h)(DO)] = IO.l.FromArray(SO, 4 * (DO - 1))
```

#### 1017. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8618` → after: `L8279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8279) · [Before (L8618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8618)

```diff
-           ow.PDw("aOpacity", 1), ow.IFw.aOpacity = 1, ow.PDw("aLightLevels", 4), ow.IFw.aLightLevels = (0, uw.l)()
+           kO.tTO("aOpacity", 1), kO.JTO.aOpacity = 1, kO.tTO("aLightLevels", 4), kO.JTO.aLightLevels = (0, HO.o)()
```

#### 1018. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8622` → after: `L8283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8283) · [Before (L8622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8622)

```diff
-         const Uw = (0, Dw.f)().vt.yV;
+         const MO = (0, SO.f)().YL.jF;
```

#### 1019. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8627` → after: `L8288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8288) · [Before (L8627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8627)

```diff
-         (0, Dw.f)().vt.yV.setGroupEnabled(ww, Pw, Uw)
+         (0, SO.f)().YL.jF.setGroupEnabled(OO, DO, MO)
```

#### 1020. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8630-L8631` → after: `L8291-L8292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8291-L8292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8291-L8292) · [Before (L8630-L8631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8630-L8631)

```diff
-         const Uw = (0, Dw.f)().vt.yV;
-         Uw.set(ww, "aOpacity", Pw), Uw.H6(ww, "aOpacity", Pw)
+         const MO = (0, SO.f)().YL.jF;
+         MO.set(OO, "aOpacity", DO), MO.vG(OO, "aOpacity", DO)
```

#### 1021. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8634-L8635` → after: `L8295-L8296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8295-L8296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8295-L8296) · [Before (L8634-L8635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8634-L8635)

```diff
-         const Uw = (0, Dw.f)().vt.yV;
-         Uw.set(ww, "aLightLevels", Pw), Uw.H6(ww, "aLightLevels", Pw)
+         const MO = (0, SO.f)().YL.jF;
+         MO.set(OO, "aLightLevels", DO), MO.vG(OO, "aLightLevels", DO)
```

#### 1022. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8638` → after: `L8299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8299) · [Before (L8638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8638)

```diff
-         const Uw = (0, Dw.f)().vt.yV;
+         const MO = (0, SO.f)().YL.jF;
```

#### 1023. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8644-L8645` → after: `L8305-L8306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8305-L8306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8305-L8306) · [Before (L8644-L8645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8644-L8645)

```diff
-           } = (0, pw.d)(Number(Fw));
-           this.playerAtlasVec4s[ww][Dw - 1][uw] = Pw[Fw], Uw.setGroup(ww, "notArmour", `aAtlasIdx${Dw}`, this.playerAtlasVec4s[ww][Dw - 1])
+           } = (0, uO.l)(Number(TO));
+           this.playerAtlasVec4s[OO][SO - 1][HO] = DO[TO], MO.setGroup(OO, "notArmour", `aAtlasIdx${SO}`, this.playerAtlasVec4s[OO][SO - 1])
```

#### 1024. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8650` → after: `L8311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8311) · [Before (L8650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8650)

```diff
-   45154: (ww, Pw, Uw) => {
+   45190: (OO, DO, MO) => {
```

#### 1025. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8652` → after: `L8313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8313) · [Before (L8652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8652)

```diff
-       c: () => Ww
+       b: () => pO
```

#### 1026. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8654` → after: `L8315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8315) · [Before (L8654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8654)

```diff
-     var Fw = Uw(478),
+     var TO = MO(398),
```

#### 1027. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8656-L8667` → after: `L8317-L8328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8317-L8328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8317-L8328) · [Before (L8656-L8667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8656-L8667)

```diff
-       uw = Uw(6087),
-       jw = Uw(45157),
-       pw = Uw(3313),
-       ow = Uw(45163),
-       Lw = Uw(3381),
-       Kw = Uw(472),
-       tw = Uw(45191),
-       ew = Uw(4619),
-       Qw = Uw(44740),
-       hw = Uw(45124),
-       Ew = Uw(45178),
-       Zw = Uw(45184);
+       HO = MO(6098),
+       IO = MO(45196),
+       uO = MO(3269),
+       kO = MO(45201),
+       aO = MO(3320),
+       QO = MO(390),
+       LO = MO(45226),
+       gO = MO(4513),
+       zO = MO(44785),
+       EO = MO(45153),
+       PO = MO(45216),
+       xO = MO(45220);
```

#### 1028. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8669` → after: `L8330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8330) · [Before (L8669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8669)

```diff
-     class Ww extends ow.c {
+     class pO extends kO.e {
```

#### 1029. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8677` → after: `L8338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8338) · [Before (L8677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8677)

```diff
-           const Pw = null === ww || Dw ? null : (0, Lw.f)().vY.Hpw(ww);
+           const DO = null === OO || SO ? null : (0, aO.f)().pU.wuO(OO);
```

#### 1030. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8679` → after: `L8340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8340) · [Before (L8679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8679)

```diff
-           if (Pw) Pw.walk = (0, Zw.c)(null !== (uw = Fw) && void 0 !== uw ? uw : (0, ew.e)("walk"));
+           if (DO) DO.walk = (0, xO.e)(null !== (HO = TO) && void 0 !== HO ? HO : (0, gO.e)("walk"));
```

#### 1031. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8683-L8684` → after: `L8344-L8345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8344-L8345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8344-L8345) · [Before (L8683-L8684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8683-L8684)

```diff
-         const jw = (0, pw.n)(Uw, Fw);
-         if (!jw) return void console.error(`Error: ${Fw} not a valid cosmetic of type ${Uw}`);
+         const IO = (0, uO.e)(MO, TO);
+         if (!IO) return void console.error(`Error: ${TO} not a valid cosmetic of type ${MO}`);
```

#### 1032. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8687` → after: `L8348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8348) · [Before (L8687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8687)

```diff
-         const Ew = tw.b.indexOf(Uw);
+         const PO = LO.c.indexOf(MO);
```

#### 1033. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8690` → after: `L8351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8351) · [Before (L8690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8690)

```diff
-           const ww = null !== (gw = jw.atlasIdx) && void 0 !== gw ? gw : (0, pw.n)(Uw, `${Uw}_none`).atlasIdx;
+           const OO = null !== (XO = IO.atlasIdx) && void 0 !== XO ? XO : (0, uO.e)(MO, `${MO}_none`).atlasIdx;
```

#### 1034. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8697` → after: `L8358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8358) · [Before (L8697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8697)

```diff
-             vY: Pw
+             pU: DO
```

#### 1035. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8702` → after: `L8363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8363) · [Before (L8702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8702)

```diff
-           const Pw = (0, Qw.h)(ww, Uw, jw);
+           const DO = (0, zO.j)(OO, MO, IO);
```

#### 1036. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8705` → after: `L8366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8366) · [Before (L8705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8705)

```diff
-         Kw && !Dw && (0, hw.g)(ow, ww)
+         QO && !SO && (0, EO.f)(kO, OO)
```

#### 1037. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8711-L8712` → after: `L8372-L8373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8372-L8373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8372-L8373) · [Before (L8711-L8712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8711-L8712)

```diff
-           tw = ow.vY.Hpw(ww);
-         if (!tw) return void console.error(`Error: ${ww} not ready for updatePlayerArmour, ${tw}`);
+           LO = kO.pU.wuO(OO);
+         if (!LO) return void console.error(`Error: ${OO} not ready for updatePlayerArmour, ${LO}`);
```

#### 1038. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8714` → after: `L8375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8375) · [Before (L8714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8714)

```diff
-           Qw = ow.vt.yV,
+           zO = kO.YL.jF,
```

#### 1039. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8716` → after: `L8377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8377) · [Before (L8716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8716)

```diff
-             GV: hw
+             kF: EO
```

#### 1040. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8723` → after: `L8384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8384) · [Before (L8723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8723)

```diff
-             const Pw = (0, Ew.d)(Dw);
+             const DO = (0, PO.c)(SO);
```

#### 1041. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8725` → after: `L8386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8386) · [Before (L8725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8725)

```diff
-             const pw = null !== (Zw = jw.l[Dw]) && void 0 !== Zw ? Zw : jw.l.None;
+             const uO = null !== (xO = IO.l[SO]) && void 0 !== xO ? xO : IO.l.None;
```

#### 1042. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8727` → after: `L8388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8388) · [Before (L8727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8727)

```diff
-             const ow = null !== (gw = Kw.pb[Dw]) && void 0 !== gw ? gw : Kw.pb.None;
+             const kO = null !== (XO = QO.rb[SO]) && void 0 !== XO ? XO : QO.rb.None;
```

#### 1043. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8736` → after: `L8397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8397) · [Before (L8736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8736)

```diff
-             vY: Fw
+             pU: TO
```

#### 1044. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8738-L8740` → after: `L8399-L8401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8399-L8401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8399-L8401) · [Before (L8738-L8740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8738-L8740)

```diff
-           uw = ww === Uw.nC ? Fw.qN(ww).zN : Fw.pH(ww),
-           jw = ww === Uw.nC ? Dw().ZERO : Uw.Sh,
-           pw = Uw.vt.yV;
+           HO = OO === MO.wW ? TO.tV(OO).GV : TO.gC(OO),
+           IO = OO === MO.wW ? SO().ZERO : MO.YE,
+           uO = MO.YL.jF;
```

#### 1045. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8745` → after: `L8406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8406) · [Before (L8745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8745)

```diff
-           uw = ww.Qy(Pw, 0);
+           HO = OO.fW(DO, 0);
```

#### 1046. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8773` → after: `L8434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8434) · [Before (L8773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8773)

```diff
-   45207: (ww, Pw, Uw) => {
+   45238: (OO, DO, MO) => {
```

#### 1047. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8775` → after: `L8436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8436) · [Before (L8775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8775)

```diff
-       c: () => Qj
+       e: () => QI
```

#### 1048. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8777-L8781` → after: `L8438-L8442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8438-L8442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8438-L8442) · [Before (L8777-L8781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8777-L8781)

```diff
-     var Fw = Uw(45558),
-       Dw = Uw(45566),
-       uw = Uw(38082),
-       jw = Uw(44733),
-       pw = Uw(478),
+     var TO = MO(45626),
+       SO = MO(45634),
+       HO = MO(38531),
+       IO = MO(44777),
+       uO = MO(398),
```

#### 1049. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8783-L8790` → after: `L8444-L8451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8444-L8451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8444-L8451) · [Before (L8783-L8790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8783-L8790)

```diff
-       Lw = Uw(45216),
-       Kw = Uw(44715),
-       tw = Uw(3366);
-     var ew = Uw(3381),
-       Qw = (Uw(45128), Uw(3474)),
-       hw = Uw(43503),
-       Ew = Uw(43508);
-     new hw.e(.2, .65, 1), new hw.e(1, .15, .05);
+       aO = MO(45244),
+       QO = MO(44762),
+       LO = MO(3311);
+     var gO = MO(3320),
+       zO = (MO(45156), MO(3411)),
+       EO = MO(43621),
+       PO = MO(43627);
+     new EO.d(.2, .65, 1), new EO.d(1, .15, .05);
```

#### 1050. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8792-L8807` → after: `L8453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8453) · [Before (L8792-L8807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8792-L8807)

```diff
-     const Ww = [1, 2, 0, "h", "c", 249, 177, 5, "f", 4, 8, 255, "length", 207, "d", 196, "e", "undefined", void 0, 3, "a", 63, 6, "fromCodePoint", 7, 12, "push", 123, "i", 91, 8191, 88, 13, 14, 60, 26, 117, 166, 9, 137, 153, 127, "b", 163, 165, 184, !1, !0, 158, 236, 128];
- 
-     function nw(...ww) {
-       return ww[Ww[12]] = Ww[0], typeof Zw[ww[Ww[2]]] === Ww[17] ? Zw[ww[Ww[2]]] = function(...ww) {
-         for (Aw(ww[Ww[12]] = Ww[0], ww[Ww[0]] = 'RTrWDho{x2!*g#:wN/~d,`56Q<%1BelckO?$sKP4JjHvCbyt(SuqX.p[8_AIf+;@EFM>G}]nm=&|i9^3Vz)UY0L7Z"a', ww[Ww[1]] = "" + (ww[Ww[2]] || ""), ww[Ww[4]] = ww[Ww[1]].length, ww[Ww[9]] = [], ww[Ww[7]] = Ww[2], ww[Ww[8]] = Ww[2], ww[Ww[6]] = -Ww[0 … [truncated]
-           if (ww[-Ww[5]] = ww[Ww[0]].indexOf(ww[Ww[1]][ww[Ww[3]]]), ww[-Ww[5]] !== -Ww[0])
-             if (ww[Ww[6]] < Ww[2]) ww[Ww[6]] = ww[-Ww[5]];
-             else {
-               Aw(ww[Ww[6]] += ww[-Ww[5]] * Ww[29], ww[Ww[7]] |= ww[Ww[6]] << ww[Ww[8]], ww[Ww[8]] += (ww[Ww[6]] & Ww[30]) > Ww[31] ? Ww[32] : Ww[33]);
-               do {
-                 Aw(ww[Ww[9]].push(ww[Ww[7]] & Ww[11]), ww[Ww[7]] >>= Ww[10], ww[Ww[8]] -= Ww[10])
-               } while (ww[Ww[8]] > Ww[24]);
-               ww[Ww[6]] = -Ww[0]
-             } return ww[Ww[6]] > -Ww[0] && ww[Ww[9]].push((ww[Ww[7]] | ww[Ww[6]] << ww[Ww[8]]) & Ww[11]), sw(ww[Ww[9]])
-       }(gw[ww[Ww[2]]]) : Zw[ww[Ww[2]]]
-     }
+     const pO = [239, 0, 1, 149, 3, 173, 54, "g", 35, 6, 45, 8, 255, "length", 158, 2, 247, "a", "e", "undefined", void 0, "c", "d", "b", 63, "fromCodePoint", 7, 12, "push", 136, 10, 167, 91, 170, "f", 8191, 88, 13, 14, 4, 5, 113, 184, "h", 9, 174, 238, null, 234, 152, 230, 181, ! … [truncated]
```

#### 1051. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8810` → after: `L8456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8456) · [Before (L8810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8810)

```diff
-       return ww[Ww[12]] = Ww[0], typeof cu !== Ww[17] && cu ? (new cu).decode(new Tu(ww[Ww[2]])) : typeof Ju !== Ww[17] && Ju ? Ju.from(ww[Ww[2]]).toString("utf-8") : Iu(ww[Ww[2]])
+       return OO[pO[13]] = pO[2], typeof mH !== pO[19] && mH ? (new mH).decode(new FH(OO[pO[1]])) : typeof tH !== pO[19] && tH ? tH.from(OO[pO[1]]).toString("utf-8") : VH(OO[pO[1]])
```

#### 1052. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8818-L8819` → after: `L8464-L8465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8464-L8465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8464-L8465) · [Before (L8818-L8819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8818-L8819)

```diff
-     Aw(Zw = {}, gw = ["PW[S?I]lOfH`sITcqg/oM(sQ(~mS1%f$??W", 'f2|h].w#Dd,[gU?QfI|&XY@eTpht"(Tc~2#!', '$W^BAf4|;xc{2(cKzWMqLbprz~V.KD"$uqTq,UFekgO', "cyl[];5X]A]~snxdBGVo~^,r~@eie+{<iGxpjSsQhA7s$r:", '$69ca^[#T2ji*%E~&8R2/zw{cgNWz(,B"=0nA.5x<FB(4r', "Cn;S/Xde=,~oQWDKS_L=BIYQqg?",  … [truncated]
-       Aw(ww[Ww[12]] = Ww[2], ww[Ww[15]] = [function() {
+     ZO(xO = {}, XO = ['x*k2e$7[8<11,l&#7@oF"UXWSDHwJMd', ';qsuD_iHZ@P_Py<"N?iRX`1^[<.Syhi', "dq2)G&.dE", "AqHo9O]/AKgIB{6|", ',.U2zSYmhK$lC8@lR#;)XJ2"c@HTca1YR@hiL8po*6+SVA', "ZBc7mCP/YqrZe3V%s69)@{co06$o,ua", "$jfBQH=m^YftnMuYLAyRi(t#6a", "Zqa;RHP~YM?U(:er@+|HU2)OJ6~ltAcT<7KBDsk … [truncated]
+       ZO(OO[pO[13]] = pO[1], OO[pO[17]] = [function() {
```

#### 1053. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8827` → after: `L8473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8473) · [Before (L8827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8827)

```diff
-       }], ww[Ww[0]] = Ww[18], ww[-Ww[13]] = []);
+       }], OO[-pO[14]] = pO[20], OO[pO[15]] = []);
```

#### 1054. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8829` → after: `L8475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8475) · [Before (L8829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8829)

```diff
-         Aw(ww[Ww[0]] = Object, ww[-Ww[13]][Ww[26]]("".__proto__.constructor.name))
+         ZO(OO[-pO[14]] = Object, OO[pO[15]][pO[28]]("".__proto__.constructor.name))
```

#### 1055. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8831-L8834` → after: `L8477-L8480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8477-L8480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8477-L8480) · [Before (L8831-L8834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8831-L8834)

```diff
-       ww: for (ww[Ww[14]] = Ww[2]; ww[Ww[14]] < ww[Ww[15]][Ww[12]]; ww[Ww[14]]++) try {
-         for (ww[Ww[0]] = ww[Ww[15]][ww[Ww[14]]](), ww[Ww[16]] = Ww[2]; ww[Ww[16]] < ww[-Ww[13]][Ww[12]]; ww[Ww[16]]++)
-           if (typeof ww[Ww[0]][ww[-Ww[13]][ww[Ww[16]]]] === Ww[17]) continue ww;
-         return ww[Ww[0]]
+       OO: for (OO[-pO[16]] = pO[1]; OO[-pO[16]] < OO[pO[17]][pO[13]]; OO[-pO[16]]++) try {
+         for (OO[-pO[14]] = OO[pO[17]][OO[-pO[16]]](), OO[pO[18]] = pO[1]; OO[pO[18]] < OO[pO[15]][pO[13]]; OO[pO[18]]++)
+           if (typeof OO[-pO[14]][OO[pO[15]][OO[pO[18]]]] === pO[19]) continue OO;
+         return OO[-pO[14]]
```

#### 1056. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8836-L8839` → after: `L8482-L8484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8482-L8484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8482-L8484) · [Before (L8836-L8839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8836-L8839)

```diff
-       return ww[Ww[0]] || this
-     }() || {}, cu = Ou.TextDecoder, Tu = Ou.Uint8Array, Ju = Ou.tt, Vu = Ou.String || String, ru = Ou.Array || Array, Iu = function() {
-       var ww, Pw, Uw = new ru(Ww[50]);
-       return Aw(ww = Vu[Ww[23]] || Vu.fromCharCode, Pw = []),
+       return OO[-pO[14]] || this
+     }() || {}, mH = BH.TextDecoder, FH = BH.Uint8Array, tH = BH.aL, oH = BH.String || String, vH = BH.Array || Array, VH = function(...OO) {
+       return ZO(OO[pO[13]] = pO[1], OO[-pO[29]] = new vH(128), OO[pO[2]] = oH[pO[25]] || oH.fromCharCode, OO[pO[21]] = []),
```

#### 1057. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8841-L8842` → after: `L8486-L8487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8486-L8487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8486-L8487) · [Before (L8841-L8842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8841-L8842)

```diff
-           for (Aw(Fw[Ww[12]] = Ww[0], Fw[Ww[20]] = Ww[18], Fw[-Ww[5]] = Ww[18], Fw[Ww[19]] = Fw[Ww[2]][Ww[12]], Pw[Ww[12]] = Ww[2]), Fw[Ww[14]] = Ww[2]; Fw[Ww[14]] < Fw[Ww[19]];) Aw(Fw[-Ww[5]] = Fw[Ww[2]][Fw[Ww[14]]++], Fw[-Ww[5]] <= Ww[41] ? Fw[Ww[20]] = Fw[-Ww[5]] : Fw[-Ww[5]]  … [truncated]
-           return Pw.join("")
+           for (ZO(DO[pO[13]] = pO[2], DO[-pO[3]] = pO[20], DO[pO[23]] = pO[20], DO[pO[4]] = DO[pO[1]][pO[13]], OO[pO[21]][pO[13]] = pO[1]), DO[pO[22]] = pO[1]; DO[pO[22]] < DO[pO[4]];) ZO(DO[pO[23]] = DO[pO[1]][DO[pO[22]]++], DO[pO[23]] <= 127 ? DO[-pO[3]] = DO[pO[23]] : DO[pO[23 … [truncated]
+           return OO[pO[21]].join("")
```

#### 1058. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8844-L8847` → after: `L8489-L8517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8489-L8517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8489-L8517) · [Before (L8844-L8847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8844-L8847)

```diff
-     }()), nw(Ww[27]) in aw && function(...ww) {
-       ww[Ww[12]] = Ww[2]
-     }(), (() => {
-       if (Ww[47]) {
+     }()), (() => {
+       if ([][pO[13]] = pO[1], function(OO) {
+           return typeof xO[OO] === pO[19] ? xO[OO] = function(...OO) {
+             for (ZO(OO[pO[13]] = pO[2], OO[pO[2]] = 'fgc#1O0ms2VbF8Ky3h$%^qT6CG4LxpjXWJH?M;7._RAvt~ki(}BoZQ/9<eY]NDSundPIa)|{wUl,E>!"`=z*@[:+5&r', OO[pO[15]] = "" + (OO[pO[1]] || ""), OO[pO[4]] = OO[pO[15]].length, OO[pO[39]] = [], OO[-pO[33]] = pO[1], OO[pO[34]] = pO[1], OO[pO[2 … [truncated]
+               if (OO[-pO[31]] = OO[pO[2]].indexOf(OO[pO[15]][OO[pO[30]]]), OO[-pO[31]] !== -pO[2])
+                 if (OO[pO[26]] < pO[1]) OO[pO[26]] = OO[-pO[31]];
+                 else {
+                   ZO(OO[pO[26]] += OO[-pO[31]] * pO[32], OO[-pO[33]] |= OO[pO[26]] << OO[pO[34]], OO[pO[34]] += (OO[pO[26]] & pO[35]) > pO[36] ? pO[37] : pO[38]);
+                   do {
+                     ZO(OO[pO[39]].push(OO[-pO[33]] & pO[12]), OO[-pO[33]] >>= pO[11], OO[pO[34]] -= pO[11])
+                   } while (OO[pO[34]] > pO[26]);
+                   OO[pO[26]] = -pO[2]
+                 } return OO[pO[26]] > -pO[2] && OO[pO[39]].push((OO[-pO[33]] | OO[pO[26]] << OO[pO[34]]) & pO[12]), wO(OO[pO[39]])
+           }(XO[OO]) : xO[OO]
+         }(83) + "B" in CO && function(...OO) {
+           ZO(OO[pO[13]] = pO[1], OO[pO[22]] = function(...OO) {
+ ... (13 more added lines; see GitHub link above)
```

#### 1059. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8849-L8851` → after: `L8519-L8521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8519-L8521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8519-L8521) · [Before (L8849-L8851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8849-L8851)

```diff
-           for (Aw(ww[Ww[12]] = Ww[0], ww[Ww[0]] = '{aKxt]6w}H/DTr0jo^N#|u_nXbJ<;Az?*I)&(2~@hpMl,=1"[QVR>ZL35GsOi.%$y7Yqe:f`9UEF4vBgcm+WdCkPS!8', ww[Ww[1]] = "" + (ww[Ww[2]] || ""), ww[Ww[4]] = ww[Ww[1]].length, ww[Ww[9]] = [], ww[Ww[16]] = Ww[2], ww[Ww[40]] = Ww[2], ww[Ww[39]] =  … [truncated]
-             if (ww[Ww[38]] = ww[Ww[0]].indexOf(ww[Ww[1]][ww[Ww[10]]]), ww[Ww[38]] !== -Ww[0])
-               if (ww[Ww[39]] < Ww[2]) ww[Ww[39]] = ww[Ww[38]];
+           for (ZO(OO[pO[13]] = pO[2], OO[pO[17]] = '!(~%"&C1_gw$Nu8DTSWxznljdY[^i7F@,|IPrEM6c)VABXsh/RUe<*Z2H4amp#b;:}]+.q{yJof3kO?vL>`9KQ=05Gt', OO[pO[42]] = "" + (OO[pO[1]] || ""), OO[pO[4]] = OO[pO[42]].length, OO[pO[45]] = [], OO[pO[18]] = pO[1], OO[pO[34]] = pO[1], OO[pO[26] … [truncated]
+             if (OO[pO[44]] = OO[pO[17]].indexOf(OO[pO[42]][OO[pO[43]]]), OO[pO[44]] !== -pO[2])
+               if (OO[pO[26]] < pO[1]) OO[pO[26]] = OO[pO[44]];
```

#### 1060. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8853` → after: `L8523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8523) · [Before (L8853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8853)

```diff
-                 Aw(ww[Ww[39]] += ww[Ww[38]] * Ww[29], ww[Ww[16]] |= ww[Ww[39]] << ww[Ww[40]], ww[Ww[40]] += (ww[Ww[39]] & Ww[30]) > Ww[31] ? Ww[32] : Ww[33]);
+                 ZO(OO[pO[26]] += OO[pO[44]] * pO[32], OO[pO[18]] |= OO[pO[26]] << OO[pO[34]], OO[pO[34]] += (OO[pO[26]] & pO[35]) > pO[36] ? pO[37] : pO[38]);
```

#### 1061. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8855-L8858` → after: `L8525-L8528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8525-L8528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8525-L8528) · [Before (L8855-L8858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8855-L8858)

```diff
-                   Aw(ww[Ww[9]].push(ww[Ww[16]] & Ww[11]), ww[Ww[16]] >>= Ww[10], ww[Ww[40]] -= Ww[10])
-                 } while (ww[Ww[40]] > Ww[24]);
-                 ww[Ww[39]] = -Ww[0]
-               } return ww[Ww[39]] > -Ww[0] && ww[Ww[9]].push((ww[Ww[16]] | ww[Ww[39]] << ww[Ww[40]]) & Ww[11]), sw(ww[Ww[9]])
+                   ZO(OO[pO[45]].push(OO[pO[18]] & pO[12]), OO[pO[18]] >>= pO[11], OO[pO[34]] -= pO[11])
+                 } while (OO[pO[34]] > pO[26]);
+                 OO[pO[26]] = -pO[2]
+               } return OO[pO[26]] > -pO[2] && OO[pO[45]].push((OO[pO[18]] | OO[pO[26]] << OO[pO[34]]) & pO[12]), wO(OO[pO[45]])
```

#### 1062. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8862` → after: `L8532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8532) · [Before (L8862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8862)

```diff
-           return Pw[Ww[12]] = Ww[0], typeof Zw[Pw[Ww[2]]] === Ww[17] ? Zw[Pw[Ww[2]]] = ww(gw[Pw[Ww[2]]]) : Zw[Pw[Ww[2]]]
+           return DO[pO[13]] = pO[2], typeof xO[DO[pO[1]]] === pO[19] ? xO[DO[pO[1]]] = OO(XO[DO[pO[1]]]) : xO[DO[pO[1]]]
```

#### 1063. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8866-L8883` → after: `L8536-L8540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8536-L8540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8536-L8540) · [Before (L8866-L8883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8866-L8883)

```diff
-           Aw(ww[Ww[12]] = Ww[2], ww[Ww[20]] = function(...Pw) {
-             return Aw(Pw[Ww[12]] = Ww[0], Pw[-Ww[32]] = []), (Pw[Ww[2]] === Ww[0] || Pw[Ww[2]] >= Ww[9]) && ww[Ww[42]](Pw[-Ww[32]], [], Pw[Ww[2]], Ww[2]), Pw[-Ww[32]]
-           }, ww[Ww[42]] = function(...Pw) {
-             for (Pw[Ww[12]] = Ww[9], Pw[Ww[9]] = Pw[Ww[19]]; Pw[Ww[9]] < Pw[Ww[1]]; Pw[Ww[9]]++) {
-               if (Pw[Ww[0]].length !== Pw[Ww[9]]) return;
-               for (Pw[Ww[7]] = Ww[2]; Pw[Ww[7]] < Pw[Ww[1]]; Pw[Ww[7]]++) ww[Ww[4]](Pw[Ww[0]], [Pw[Ww[9]], Pw[Ww[7]]]) && (Aw(Pw[Ww[0]].push([Pw[Ww[9]], Pw[Ww[7]]]), ww[Ww[42]](Pw[Ww[2]], Pw[Ww[0]], Pw[Ww[1]], Pw[Ww[9]] + Ww[0])), Pw[Ww[0]].length === Pw[Ww[1]] && Pw[Ww[2]].push( … [truncated]
-             }
-           }, ww[Ww[14]] = function(...ww) {
-             for (Aw(ww[Ww[12]] = Ww[0], ww[Ww[0]] = [], ww[Ww[44]] = ww[Ww[2]].length), ww[Ww[43]] = Ww[2]; ww[Ww[43]] < ww[Ww[44]]; ww[Ww[43]]++)
-               for (ww[Ww[0]][ww[Ww[43]]] = "", ww[Ww[14]] = Ww[2]; ww[Ww[14]] < ww[Ww[44]]; ww[Ww[14]]++) ww[Ww[0]][ww[Ww[43]]] += ww[Ww[2]][ww[Ww[43]]][Ww[0]] === ww[Ww[14]] ? "Q" : ".";
-             return ww[Ww[0]]
-           }, ww[Ww[4]] = function(...ww) {
-             for (Aw(ww[Ww[12]] = Ww[1], ww[-Ww[45]] = ww[Ww[2]].length), ww[Ww[42]] = Ww[2]; ww[Ww[42]] < ww[-Ww[45]]; ww[Ww[42]]++) {
-               if (ww[Ww[2]][ww[Ww[42]]][Ww[2]] === ww[Ww[0]][Ww[2]] || ww[Ww[2]][ww[Ww[42]]][Ww[0]] === ww[Ww[0]][Ww[0]]) return Ww[46];
-               if (Math.abs((ww[Ww[2]][ww[Ww[42]]][Ww[2]] - ww[Ww[0]][Ww[2]]) / (ww[Ww[2]][ww[Ww[42]]][Ww[0]] - ww[Ww[0]][Ww[0]])) === Ww[0]) return Ww[46]
-             }
- ... (2 more removed lines; see GitHub link above)
+           function DO() {}
+           OO[pO[13]] = pO[1], ZO(OO[-pO[49]] = function(...OO) {
+             for (ZO(OO[pO[13]] = pO[15], OO[pO[17]] = pO[1], OO[pO[48]] = pO[1], OO[pO[21]] = new DO(pO[1]), OO[pO[40]] = OO[pO[21]], OO[-pO[15]] = OO[pO[1]], OO[-pO[46]] = OO[pO[2]]); OO[-pO[15]] !== pO[47] || OO[-pO[46]] !== pO[47];) ZO(OO[pO[48]] = (OO[-pO[15]] ? OO[-pO[15]].v … [truncated]
+             return OO[pO[17]] && (OO[pO[40]].next = new DO(OO[pO[17]])), OO[pO[21]].next
+           }, console.log(OO[-pO[49]]))
```

#### 1064. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8885-L8886` → after: `L8542-L8543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8542-L8543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8542-L8543) · [Before (L8885-L8886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8885-L8886)

```diff
-         nw(Ww[41]) in aw && Uw();
-         let Fw = Ww[46];
+         DO(84) + "H" in CO && MO();
+         let TO = pO[53];
```

#### 1065. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8888` → after: `L8545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8545) · [Before (L8888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8888)

```diff
-           if (!Fw && (0, ew[Ww[8]])()) {
+           if (!TO && (0, gO[pO[34]])()) {
```

#### 1066. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8890-L8892` → after: `L8547-L8549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8547-L8549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8547-L8549) · [Before (L8890-L8892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8890-L8892)

```diff
-               for (Aw(ww[Ww[12]] = Ww[0], ww[Ww[0]] = 'KS21~pJkh0|)RzLg3=m!IiOq@sHGyxPMbQ&w+;8jFd/EDZ?"ae75{(9Vc4NYCBv^#lntu<}XAU*6Tf`%rW:_]>[$,.o', ww[Ww[1]] = "" + (ww[Ww[2]] || ""), ww[Ww[19]] = ww[Ww[1]].length, ww[Ww[14]] = [], ww[Ww[7]] = Ww[2], ww[Ww[8]] = Ww[2], ww[-Ww[49 … [truncated]
-                 if (ww[Ww[28]] = ww[Ww[0]].indexOf(ww[Ww[1]][ww[-Ww[48]]]), ww[Ww[28]] !== -Ww[0])
-                   if (ww[-Ww[49]] < Ww[2]) ww[-Ww[49]] = ww[Ww[28]];
+               for (ZO(OO[pO[13]] = pO[2], OO[pO[50]] = '{fEhgBFVCHlTJqRDOkKZAe94&d>s<Y[p:@t318]zuLcv+.o|G)X^;Uy=/%rQ!wax`*iIN,~?#M_06$j2W5}7S"Pn(mb', OO[pO[23]] = "" + (OO[pO[1]] || ""), OO[pO[4]] = OO[pO[23]].length, OO[pO[39]] = [], OO[pO[18]] = pO[1], OO[pO[9]] = pO[1], OO[pO[ … [truncated]
+                 if (OO[pO[44]] = OO[pO[50]].indexOf(OO[pO[23]][OO[pO[43]]]), OO[pO[44]] !== -pO[2])
+                   if (OO[pO[51]] < pO[1]) OO[pO[51]] = OO[pO[44]];
```

#### 1067. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8894` → after: `L8551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8551) · [Before (L8894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8894)

```diff
-                     Aw(ww[-Ww[49]] += ww[Ww[28]] * Ww[29], ww[Ww[7]] |= ww[-Ww[49]] << ww[Ww[8]], ww[Ww[8]] += (ww[-Ww[49]] & Ww[30]) > Ww[31] ? Ww[32] : Ww[33]);
+                     ZO(OO[pO[51]] += OO[pO[44]] * pO[32], OO[pO[18]] |= OO[pO[51]] << OO[pO[9]], OO[pO[9]] += (OO[pO[51]] & pO[35]) > pO[36] ? pO[37] : pO[38]);
```

#### 1068. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8896-L8899` → after: `L8553-L8556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8553-L8556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8553-L8556) · [Before (L8896-L8899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8896-L8899)

```diff
-                       Aw(ww[Ww[14]].push(ww[Ww[7]] & Ww[11]), ww[Ww[7]] >>= Ww[10], ww[Ww[8]] -= Ww[10])
-                     } while (ww[Ww[8]] > Ww[24]);
-                     ww[-Ww[49]] = -Ww[0]
-                   } return ww[-Ww[49]] > -Ww[0] && ww[Ww[14]].push((ww[Ww[7]] | ww[-Ww[49]] << ww[Ww[8]]) & Ww[11]), sw(ww[Ww[14]])
+                       ZO(OO[pO[39]].push(OO[pO[18]] & pO[12]), OO[pO[18]] >>= pO[11], OO[pO[9]] -= pO[11])
+                     } while (OO[pO[9]] > pO[26]);
+                     OO[pO[51]] = -pO[2]
+                   } return OO[pO[51]] > -pO[2] && OO[pO[39]].push((OO[pO[18]] | OO[pO[51]] << OO[pO[9]]) & pO[12]), wO(OO[pO[39]])
```

#### 1069. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8903` → after: `L8560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8560) · [Before (L8903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8903)

```diff
-               return Pw[Ww[12]] = Ww[0], typeof Zw[Pw[Ww[2]]] === Ww[17] ? Zw[Pw[Ww[2]]] = ww(gw[Pw[Ww[2]]]) : Zw[Pw[Ww[2]]]
+               return DO[pO[13]] = pO[2], typeof xO[DO[pO[1]]] === pO[19] ? xO[DO[pO[1]]] = OO(XO[DO[pO[1]]]) : xO[DO[pO[1]]]
```

#### 1070. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8905-L8916` → after: `L8562-L8563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8562-L8563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8562-L8563) · [Before (L8905-L8916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8905-L8916)

```diff
-             let Uw = {
-               [nw(Ww[50])]: Pw(129) + Pw(130) + "8",
-               [Pw(131) + Pw(132)]: Pw(133),
-               [Pw(134)]: Pw(135),
-               [Pw(136) + Pw(Ww[39]) + "4"]: "20",
-               [Pw(138)]: Pw(139) + Pw(140) + "qr",
-               [Pw(141)]: Pw(142),
-               [Pw(143) + "4y"]: Pw(144),
-               [Pw(145)]: Pw(146),
-               [Pw(147) + Pw(148)]: Pw(149) + Pw(150)
-             };
-             Aw(Fw = Ww[47], (0, tw[Pw(151)])(Qw.Qb, Uw))
+             let MO = pO[20];
+             ZO(TO = pO[52], (0, LO[DO(85)])(zO.lc, MO))
```

#### 1071. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8918-L8919` → after: `L8565-L8566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8565-L8566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8565-L8566) · [Before (L8918-L8919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8918-L8919)

```diff
-         }), 10878), (0, tw[Pw(152) + Pw(Ww[40])])((() => {
-           Fw = Ww[46]
+         }), 8968), (0, LO[DO(86) + DO(87)])((() => {
+           TO = pO[53]
```

#### 1072. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8923-L8927` → after: `L8570-L8574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8570-L8574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8570-L8574) · [Before (L8923-L8927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8923-L8927)

```diff
-     var lw = Uw(472),
-       dw = Uw(25),
-       Hw = Uw(42601),
-       qw = Uw(824),
-       Mw = Uw(789);
+     var KO = MO(390),
+       UO = MO(18),
+       sO = MO(9737),
+       AO = MO(706),
+       RO = MO(672);
```

#### 1073. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8938` → after: `L8585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8585) · [Before (L8938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8938)

```diff
-           ...Object.fromEntries(lw.Mc.map((Pw => [`Invisible ${Pw} Light`, {
+           ...Object.fromEntries(KO.Tc.map((DO => [`Invisible ${DO} Light`, {
```

#### 1074. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8940` → after: `L8587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8587) · [Before (L8940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8940)

```diff
-             altNames: [`${Pw} Light Block`]
+             altNames: [`${DO} Light Block`]
```

#### 1075. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8948` → after: `L8595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R8595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L8595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L8595) · [Before (L8948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8948)

```diff
-       fw = ["Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Dry Grass Block", "Sand", "Red Sand", "Ash", "Clay", "Snow", "Ice", "Maple Log", "Ancient Maple Log", "Maple Wood Planks", "Stone", "Messy Stone", "Smooth Stone", "Diorite", "Smooth Diorite", "Andesite" … [truncated]
+       eO = ["Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Dry Grass Block", "Sand", "Red Sand", "Ash", "Clay", "Snow", "Ice", "Maple Log", "Ancient Maple Log", "Maple Wood Planks", "Stone", "Messy Stone", "Smooth Stone", "Diorite", "Smooth Diorite", "Andesite" … [truncated]
```

#### 1076. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10267` → after: `L9914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L9914) · [Before (L10267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10267)

```diff
-       ...Object.fromEntries(qw.p.map((ww => [ww, {
+       ...Object.fromEntries(AO.v.map((OO => [OO, {
```

#### 1077. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10308` → after: `L9955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L9955) · [Before (L10308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10308)

```diff
-       [(0, lw.cc)("Sheep")]: {
+       [(0, KO.dc)("Sheep")]: {
```

#### 1078. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10311` → after: `L9958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L9958) · [Before (L10311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10311)

```diff
-       [(0, lw.cc)("Cow")]: {
+       [(0, KO.dc)("Cow")]: {
```

#### 1079. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10314` → after: `L9961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L9961) · [Before (L10314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10314)

```diff
-       [(0, lw.cc)("Pig")]: {
+       [(0, KO.dc)("Pig")]: {
```

#### 1080. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10317` → after: `L9964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L9964) · [Before (L10317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10317)

```diff
-       [(0, lw.cc)("Horse")]: {
+       [(0, KO.dc)("Horse")]: {
```

#### 1081. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10320` → after: `L9967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L9967) · [Before (L10320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10320)

```diff
-       [(0, lw.cc)("Camel")]: {
+       [(0, KO.dc)("Camel")]: {
```

#### 1082. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10323` → after: `L9970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L9970) · [Before (L10323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10323)

```diff
-       [(0, lw.cc)("Wolf")]: {
+       [(0, KO.dc)("Wolf")]: {
```

#### 1083. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10326` → after: `L9973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L9973) · [Before (L10326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10326)

```diff
-       [(0, lw.cc)("Deer")]: {
+       [(0, KO.dc)("Deer")]: {
```

#### 1084. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10329` → after: `L9976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R9976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L9976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L9976) · [Before (L10329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10329)

```diff
-       [(0, lw.cc)("Wildcat")]: {
+       [(0, KO.dc)("Wildcat")]: {
```

#### 1085. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10366` → after: `L10013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10013) · [Before (L10366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10366)

```diff
-       return Object.fromEntries(Mw.t.map((ww => [(0, lw.fc)(ww), kw(ww, [`Mob ${ww} Spawn Egg`])])))
+       return Object.fromEntries(RO.t.map((OO => [(0, KO.hc)(OO), NO(OO, [`Mob ${OO} Spawn Egg`])])))
```

#### 1086. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10370` → after: `L10017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10017) · [Before (L10370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10370)

```diff
-       return Object.fromEntries(Mw.t.map((ww => [(0, lw.ic)(ww), kw(ww, [`${ww} Mob Spawner Block`])])))
+       return Object.fromEntries(RO.t.map((OO => [(0, KO.jc)(OO), NO(OO, [`${OO} Mob Spawner Block`])])))
```

#### 1087. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10374` → after: `L10021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10021) · [Before (L10374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10374)

```diff
-       const Uw = Mw.l.includes(ww);
+       const MO = RO.h.includes(OO);
```

#### 1088. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10378-L10389` → after: `L10025-L10036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10025-L10036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10025-L10036) · [Before (L10378-L10389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10378-L10389)

```diff
-         isDisabled: Uw ? Bw : void 0
-       }
-     }
-     var xw = Uw(448),
-       Gw = (Uw(45361), Uw(12847), Uw(12813)),
-       vw = Uw(958),
-       Cw = Uw(45006),
-       yw = Uw(4014);
-     Uw(45369), Uw(45347);
-     var Rw = Uw(45120),
-       Ow = (Uw(45324), Uw(9371), Uw(4009));
-     new Map(Object.entries(Ow.f).map((ww => {
+         isDisabled: MO ? yO : void 0
+       }
+     }
+     var lO = MO(372),
+       dO = (MO(45428), MO(9611), MO(9579)),
+       qO = MO(861),
+       hO = MO(45046),
+       rO = MO(3911);
+     MO(45441), MO(45415);
+     var cO = MO(45146),
+       JO = (MO(45376), MO(9426), MO(3903));
+     new Map(Object.entries(JO.d).map((OO => {
```

#### 1089. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10399` → after: `L10046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10046) · [Before (L10399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10399)

```diff
-       } = Uw, Kw = (null !== pw && void 0 !== pw ? pw : []).map((ww => {
+       } = MO, QO = (null !== uO && void 0 !== uO ? uO : []).map((OO => {
```

#### 1090. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10407` → after: `L10054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10054) · [Before (L10407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10407)

```diff
-         food: new Set([...null !== Dw && void 0 !== Dw ? Dw : [], ...null !== uw && void 0 !== uw ? uw : [], ...null !== jw && void 0 !== jw ? jw : [], ...Kw]),
+         food: new Set([...null !== SO && void 0 !== SO ? SO : [], ...null !== HO && void 0 !== HO ? HO : [], ...null !== IO && void 0 !== IO ? IO : [], ...QO]),
```

#### 1091. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10409` → after: `L10056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10056) · [Before (L10409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10409)

```diff
-         saddle: ow ? null !== Lw && void 0 !== Lw ? Lw : "Saddle" : null
+         saddle: kO ? null !== aO && void 0 !== aO ? aO : "Saddle" : null
```

#### 1092. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10412-L10413` → after: `L10059-L10060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10059-L10060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10059-L10060) · [Before (L10412-L10413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10412-L10413)

```diff
-     var Tw = Uw(38072),
-       Jw = (Uw(12782), Uw(1392), Uw(45376)),
+     var BO = MO(38521),
+       mO = (MO(13260), MO(1357), MO(45443)),
```

#### 1093. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10415-L10416` → after: `L10062-L10063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10062-L10063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10062-L10063) · [Before (L10415-L10416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10415-L10416)

```diff
-     Uw(45384), Uw(45388);
-     Uw(45388), Uw(45384), Uw(45393), Uw(45397), Uw(45464), Uw(45473);
+     MO(45453), MO(45459);
+     MO(45459), MO(45453), MO(45463), MO(45472), MO(45537), MO(45546);
```

#### 1094. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10419` → after: `L10066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10066) · [Before (L10419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10419)

```diff
-     var Iw = Uw(42591);
+     var oO = MO(9572);
```

#### 1095. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10421` → after: `L10068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10068) · [Before (L10421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10421)

```diff
-         let Fw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Iw.b;
+         let TO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : oO.e;
```

#### 1096. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10430` → after: `L10077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10077) · [Before (L10430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10430)

```diff
-         const tw = Gw.h[ww].id,
+         const LO = dO.j[OO].id,
```

#### 1097. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10456` → after: `L10103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10103) · [Before (L10456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10456)

```diff
-         const jw = (0, lw.Pb)(uw);
+         const IO = (0, KO.Mb)(HO);
```

#### 1098. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10465` → after: `L10112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10112) · [Before (L10465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10465)

```diff
-         const Kw = Gw.h[ww].id,
+         const QO = dO.j[OO].id,
```

#### 1099. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10467` → after: `L10114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10114) · [Before (L10467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10467)

```diff
-           ew = Gw.h[`Maple Ladder${tw}`].id,
+           gO = dO.j[`Maple Ladder${LO}`].id,
```

#### 1100. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10492` → after: `L10139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10139) · [Before (L10492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10492)

```diff
-               uw = Gw.h[ww].id;
+               HO = dO.j[OO].id;
```

#### 1101. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10513-L10514` → after: `L10160-L10161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10160-L10161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10160-L10161) · [Before (L10513-L10514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10513-L10514)

```diff
-         ...lw.Mc.reduce(((ww, Pw) => (ww[`${Pw} Popup Tower`] = {
-           block: `${Pw} Wool`,
+         ...KO.Tc.reduce(((OO, DO) => (OO[`${DO} Popup Tower`] = {
+           block: `${DO} Wool`,
```

#### 1102. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10529` → after: `L10176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10176) · [Before (L10529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10529)

```diff
-     var PP = Uw(797);
+     var nO = MO(675);
```

#### 1103. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10532` → after: `L10179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10179) · [Before (L10532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10532)

```diff
-       const Fw = Pw => ww.ye.bloxd.getMetaInfo(Pw).rootName,
+       const TO = DO => OO.yg.bloxd.getMetaInfo(DO).rootName,
```

#### 1104. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10534` → after: `L10181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10181) · [Before (L10534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10534)

```diff
-       return Dw && Fw(Dw.name) === Fw(Uw) ? Dw : null
+       return SO && TO(SO.name) === TO(MO) ? SO : null
```

#### 1105. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10548` → after: `L10195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10195) · [Before (L10548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10548)

```diff
-         return !(!uw || (null !== (Dw = uw.amount) && void 0 !== Dw ? Dw : 1) < Pw) && Fw.removeItem(ww, Pw)
+         return !(!HO || (null !== (SO = HO.amount) && void 0 !== SO ? SO : 1) < DO) && TO.removeItem(OO, DO)
```

#### 1106. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10565` → after: `L10212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10212) · [Before (L10565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10565)

```diff
-       return uw => ww.craftItem(Pw, uw.playerInventory, Uw, Fw, Dw).kj === Dw
+       return HO => OO.craftItem(DO, HO.playerInventory, MO, TO, SO).mI === SO
```

#### 1107. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10570` → after: `L10217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10217) · [Before (L10570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10570)

```diff
-         return null !== uw && Uw <= (null !== (Dw = uw.amount) && void 0 !== Dw ? Dw : 0) && ww.salvageItem(Fw.playerInventory, Pw, uw.name, Uw)
+         return null !== HO && MO <= (null !== (SO = HO.amount) && void 0 !== SO ? SO : 0) && OO.salvageItem(TO.playerInventory, DO, HO.name, MO)
```

#### 1108. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10585` → after: `L10232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10232) · [Before (L10585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10585)

```diff
-         return !!uw && (Dw.playerInventory.setItemSlot(ww, Uw, 1, null !== Fw && void 0 !== Fw ? Fw : uw.attributes), !0)
+         return !!HO && (SO.playerInventory.setItemSlot(OO, MO, 1, null !== TO && void 0 !== TO ? TO : HO.attributes), !0)
```

#### 1109. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10591` → after: `L10238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10238) · [Before (L10591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10591)

```diff
-         return (null === jw || void 0 === jw ? void 0 : jw.name) === Pw && (1 === jw.amount || null === jw.amount ? (uw.setItemSlot(ww, Uw, 1, {}), !0) : !(null === Fw || Fw < 0 || Fw >= PP.n || null !== uw.getItemAtIdx(Fw)) && (uw.setItemSlot(ww, Pw, jw.amount - 1, {}), uw.setIt … [truncated]
+         return (null === IO || void 0 === IO ? void 0 : IO.name) === DO && (1 === IO.amount || null === IO.amount ? (HO.setItemSlot(OO, MO, 1, {}), !0) : !(null === TO || TO < 0 || TO >= nO.k || null !== HO.getItemAtIdx(TO)) && (HO.setItemSlot(OO, DO, IO.amount - 1, {}), HO.setIt … [truncated]
```

#### 1110. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10594` → after: `L10241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10241) · [Before (L10594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10594)

```diff
-       return Fw => !!UP(Fw, Pw, Uw) && (Fw.ye.bloxd.removeEatenItem(ww, Fw.playerInventory, Pw), !0)
+       return TO => !!OD(TO, DO, MO) && (TO.yg.bloxd.removeEatenItem(OO, TO.playerInventory, DO), !0)
```

#### 1111. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10604` → after: `L10251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10251) · [Before (L10604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10604)

```diff
-         ow().copy(uP, ww.jZ), uP[1] = 0, ow().set(ww.RDw, 0, 0, 0), ow().set(ww.ODw, 0, 0, 0), ow().copy(ww.jZ, uP)
+         kO().copy(TD, OO.Tx), TD[1] = 0, kO().set(OO.qSO, 0, 0, 0), kO().set(OO.hSO, 0, 0, 0), kO().copy(OO.Tx, TD)
```

#### 1112. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10615-L10617` → after: `L10262-L10264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10262-L10264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10262-L10264) · [Before (L10615-L10617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10615-L10617)

```diff
-             jw = Fw.vY.pH(Fw.nC);
-           if (!uw.posSatisfiesModifyConstraints(Fw.nC, ...jw)) return !1;
-           const pw = null !== (Dw = Fw.spw) && void 0 !== Dw ? Dw : Fw.camera.yFw(),
+             IO = TO.pU.gC(TO.wW);
+           if (!HO.posSatisfiesModifyConstraints(TO.wW, ...IO)) return !1;
+           const uO = null !== (SO = TO.EuO) && void 0 !== SO ? SO : TO.camera.fTO(),
```

#### 1113. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10620` → after: `L10267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10267) · [Before (L10620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10620)

```diff
-           const Kw = uw.getItemStat(Fw.nC, ww, "bridgeLength"),
+           const QO = HO.getItemStat(TO.wW, OO, "bridgeLength"),
```

#### 1114. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10626-L10627` → after: `L10273-L10274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10273-L10274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10273-L10274) · [Before (L10626-L10627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10626-L10627)

```diff
-             of hw) uw.Qe(ww[0], ww[1], ww[2], Gw.h[Pw].id);
-           const Ew = uw.qpw(Fw.nC).getSelectedSlotIndex(),
+             of EO) HO.Tg(OO[0], OO[1], OO[2], dO.j[DO].id);
+           const PO = HO.CuO(TO.wW).getSelectedSlotIndex(),
```

#### 1115. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10629-L10633` → after: `L10276-L10280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10276-L10280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10276-L10280) · [Before (L10629-L10633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10629-L10633)

```diff
-           return (0, tw.sendColyMessage)(Qw.ib, {
-             aj: Lw,
-             Aj: Pw,
-             jj: pw,
-             nj: Zw
+           return (0, LO.sendColyMessage)(zO.mb, {
+             NI: aO,
+             lI: DO,
+             eI: uO,
+             aI: xO
```

#### 1116. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10638-L10640` → after: `L10285-L10287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10285-L10287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10285-L10287) · [Before (L10638-L10640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10638-L10640)

```diff
-     Uw(45350), Uw(42284), Uw(12938);
-     var pP = Uw(5664),
-       oP = Uw(45330),
+     MO(45423), MO(42365), MO(9721);
+     var HD = MO(5617),
+       ID = MO(45382),
```

#### 1117. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10733` → after: `L10380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10380) · [Before (L10733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10733)

```diff
-     const eP = new(Uw(41160).e)(new URL(Uw.p + Uw.u(68), Uw.b), {
+     const QD = new(MO(41217).b)(new URL(MO.p + MO.u(68), MO.b), {
```

#### 1118. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10799` → after: `L10446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10446) · [Before (L10799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10799)

```diff
-         const Fw = Array.isArray(Pw) ? Pw : null !== (Uw = null === Pw || void 0 === Pw ? void 0 : Pw.transfer) && void 0 !== Uw ? Uw : [];
+         const TO = Array.isArray(DO) ? DO : null !== (MO = null === DO || void 0 === DO ? void 0 : DO.transfer) && void 0 !== MO ? MO : [];
```

#### 1119. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10837` → after: `L10484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10484) · [Before (L10837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10837)

```diff
-     var hP = Uw(5814);
+     var gD = MO(5759);
```

#### 1120. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10891` → after: `L10538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10538) · [Before (L10891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10891)

```diff
-         const ww = await Uw.e(309).then((() => Uw(66092)));
+         const OO = await MO.e(313).then((() => MO(66335)));
```

#### 1121. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10905-L10906` → after: `L10552-L10553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10552-L10553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10552-L10553) · [Before (L10905-L10906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10905-L10906)

```diff
-     Uw(6362);
-     var gP = Uw(18);
+     MO(6383);
+     var PD = MO(13);
```

#### 1122. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10909` → after: `L10556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10556) · [Before (L10909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10909)

```diff
-       ww && (ww.Tuw = gP.d.get("clientEscMenuOptions").chunkFadeIn)
+       OO && (OO.JHO = PD.e.get("clientEscMenuOptions").chunkFadeIn)
```

#### 1123. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10911` → after: `L10558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10558) · [Before (L10911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10911)

```diff
-     dw.l.subscribe("localPlayerTeleported", (ww => {
+     UO.k.subscribe("localPlayerTeleported", (OO => {
```

#### 1124. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10915-L10916` → after: `L10562-L10563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10562-L10563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10562-L10563) · [Before (L10915-L10916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10915-L10916)

```diff
-       Pw || (0, ew.f)().vt.Zjw(1500)
-     })), dw.l.subscribe("appManagerUpdated|clientEscMenuOptions", (() => {
+       DO || (0, gO.f)().YL.gIO(1500)
+     })), UO.k.subscribe("appManagerUpdated|clientEscMenuOptions", (() => {
```

#### 1125. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10918` → after: `L10565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10565) · [Before (L10918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10918)

```diff
-       WP(null === (ww = (0, ew.f)()) || void 0 === ww ? void 0 : ww.vt)
+       xD(null === (OO = (0, gO.f)()) || void 0 === OO ? void 0 : OO.YL)
```

#### 1126. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10921-L10922` → after: `L10568-L10569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10568-L10569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10568-L10569) · [Before (L10921-L10922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10921-L10922)

```diff
-     var aP = Uw(44019),
-       AP = Uw(7592);
+     var wD = MO(44124),
+       CD = MO(7561);
```

#### 1127. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10926` → after: `L10573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10573) · [Before (L10926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10926)

```diff
-     var HP = Uw(44015);
+     var UD = MO(44118);
```

#### 1128. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10929-L10931` → after: `L10576-L10578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10576-L10578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10576-L10578) · [Before (L10929-L10931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10929-L10931)

```diff
-     var mP = Uw(6364),
-       fP = (Uw(5805), Uw(44998)),
-       BP = Uw(45342);
+     var RD = MO(6391),
+       jD = (MO(5753), MO(45033)),
+       eD = MO(45402);
```

#### 1129. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10935` → after: `L10582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10582) · [Before (L10935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10935)

```diff
-         this.Xpw = null
+         this.tuO = null
```

#### 1130. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10938-L10939` → after: `L10585-L10586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10585-L10586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10585-L10586) · [Before (L10938-L10939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10938-L10939)

```diff
-         var Fw = (0, fP.g)(ww, Pw, Uw);
-         this.Xpw || (this.Xpw = new Map), this.Xpw.has(Fw) || this.Xpw.set(Fw, [ww, Pw, Uw])
+         var TO = (0, jD.i)(OO, DO, MO);
+         this.tuO || (this.tuO = new Map), this.tuO.has(TO) || this.tuO.set(TO, [OO, DO, MO])
```

#### 1131. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10942` → after: `L10589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10589) · [Before (L10942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10942)

```diff
-         this.Xpw && this.Xpw.delete((0, fP.g)(ww, Pw, Uw))
+         this.tuO && this.tuO.delete((0, jD.i)(OO, DO, MO))
```

#### 1132. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10945` → after: `L10592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10592) · [Before (L10945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10945)

```diff
-         this.Xpw && this.Xpw.clear()
+         this.tuO && this.tuO.clear()
```

#### 1133. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10948` → after: `L10595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10595) · [Before (L10948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10948)

```diff
-         this.Xpw && this.Xpw.forEach((Pw => ww(Pw)))
+         this.tuO && this.tuO.forEach((DO => OO(DO)))
```

#### 1134. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10955` → after: `L10602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10602) · [Before (L10955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10955)

```diff
-       this.ye = ww, this.xI = !1, this.vPw = 0, this.Npw = [0, 0, 0], this.yUw = Pw, this.Be = jw, this.uC = pw, this.i = Uw, this.j = Fw, this.k = Dw, this.size = uw, this.x = Uw * uw, this.y = Fw * uw, this.z = Dw * uw, this.pos = [this.x, this.y, this.z], this.qDw = !1, this.P … [truncated]
+       this.yg = OO, this.mF = !1, this.ADO = 0, this.ouO = [0, 0, 0], this.iMO = DO, this.wg = IO, this.bY = uO, this.i = MO, this.j = TO, this.k = SO, this.size = HO, this.x = MO * HO, this.y = TO * HO, this.z = SO * HO, this.pos = [this.x, this.y, this.z], this.USO = !1, this.b … [truncated]
```

#### 1135. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10957` → after: `L10604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10604) · [Before (L10957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10957)

```diff
-       this.oow = LP()(Kw, [3, 3, 3]).lo(1, 1, 1), this.oow.set(0, 0, 0, this), this.Kow = 0, this.eow = 0, this.Qow = !1, this.Zow = 0, this.gow = !1, this.sow = !1, this.aow = null, this.Aow = new YP, this.Bx = null, this.Mow = !1, this.mow = !1, this.fow = !1, xP(this, Lw)
+       this.SkO = uD()(QO, [3, 3, 3]).lo(1, 1, 1), this.SkO.set(0, 0, 0, this), this.IkO = 0, this.ukO = 0, this.kkO = !1, this.QkO = 0, this.gkO = !1, this.zkO = !1, this.PkO = null, this.xkO = new iD, this.Iy = null, this.CkO = !1, this.ZkO = !1, this.KkO = !1, ND(this, aO)
```

#### 1136. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10972` → after: `L10619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10619) · [Before (L10972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10972)

```diff
-         for (var Uw = Pw.Fy, Fw = 0; Fw < Uw.length; Fw++) {
+         for (var MO = DO.VY, TO = 0; TO < MO.length; TO++) {
```

#### 1137. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10974` → after: `L10621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10621) · [Before (L10974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10974)

```diff
-           GP(ww, ww.Be.data[Dw], Dw >> 10, Dw >> 5 & 31, 31 & Dw)
+           lD(OO, OO.wg.data[SO], SO >> 10, SO >> 5 & 31, 31 & SO)
```

#### 1138. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10976` → after: `L10623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10623) · [Before (L10976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10976)

```diff
-         ww.zE.set(Pw.oLw), ww.uow = Pw.xG, ww.jow = Pw.isEmpty, ww.qDw = !ww.jow
+         OO.iP.set(DO.vkO), OO.MkO = DO.RY, OO.TkO = DO.isEmpty, OO.USO = !OO.TkO
```

#### 1139. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10979-L10980` → after: `L10626-L10627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10626-L10627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10626-L10627) · [Before (L10979-L10980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10979-L10980)

```diff
-         for (var Uw = ww.Be, Fw = Uw.data, Dw = Uw.shape[0], uw = ww.ye.st.Jow, jw = ww.ye.st.Vow, pw = ww.ye.st.pLw, ow = ww.ye.st.Tow, Lw = !0, Kw = !0, tw = 0; tw < Dw; ++tw) {
-           var ew = ww.zE[tw];
+         for (var MO = OO.wg, TO = MO.data, SO = MO.shape[0], HO = OO.yg.pL.lkO, IO = OO.yg.pL.dkO, uO = OO.yg.pL.okO, kO = OO.yg.pL.NkO, aO = !0, QO = !0, LO = 0; LO < SO; ++LO) {
+           var gO = OO.iP[LO];
```

#### 1140. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10987` → after: `L10634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10634) · [Before (L10987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10987)

```diff
-             Qw !== zP && (ww.zE[tw] = Qw)
+             zO !== yD && (OO.iP[LO] = zO)
```

#### 1141. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10990` → after: `L10637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10637) · [Before (L10990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10990)

```diff
-         ww.uow = Lw, ww.jow = Kw, ww.qDw = !ww.jow
+         OO.MkO = aO, OO.TkO = QO, OO.USO = !OO.TkO
```

#### 1142. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L10995-L10997` → after: `L10642-L10644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10642-L10644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10642-L10644) · [Before (L10995-L10997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L10995-L10997)

```diff
-       ww.ye.st.Tow[Pw] && (ww.ye.Dow.wLw(ww, Pw, Uw, Fw, Dw), ww.Pow = !0);
-       var uw = ww.ye.st.Vow[Pw];
-       uw && (ww.Aow.add(Uw, Fw, Dw), kP(ww, uw, "onLoad", Uw, Fw, Dw))
+       OO.yg.pL.NkO[DO] && (OO.yg.DkO.hkO(OO, DO, MO, TO, SO), OO.buO = !0);
+       var HO = OO.yg.pL.dkO[DO];
+       HO && (OO.xkO.add(MO, TO, SO), fD(OO, HO, "onLoad", MO, TO, SO))
```

#### 1143. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11001-L11003` → after: `L10648-L10650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10648-L10650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10648-L10650) · [Before (L11001-L11003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11001-L11003)

```diff
-       var Uw = ww.Be,
-         Fw = ww.ye.st.Vow;
-       ww.Aow.forEach((Dw => {
+       var MO = OO.wg,
+         TO = OO.yg.pL.dkO;
+       OO.xkO.forEach((SO => {
```

#### 1144. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11009` → after: `L10656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10656) · [Before (L11009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11009)

```diff
-     SP.prototype.zow = function(ww) {
+     YD.prototype.UkO = function(OO) {
```

#### 1145. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11012-L11019` → after: `L10659-L10666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10659-L10666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10659-L10666) · [Before (L11012-L11019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11012-L11019)

```diff
-       vP(this, "Yow");
-       var Fw = this.jow;
-       this.ye.Dow.Sow(this), this.ye.rY.Sow(this), this.Be = ww, this.ye.Tt.Xk.iow(this.i, this.j, this.k, ww), this.vPw++;
-       for (var Dw = 0; Dw < 3; Dw++) this.Npw[Dw]++;
-       this.qDw = !1, this.Pow = !1, this.bpw = !0, this.Zow = 0, this.gow = !1, this.Aow.empty(), this.ye.Dow.Fow(this), this.ye.rY.Fow(this);
-       var uw = !!this.Bx;
-       (0, BP.c)(this), this.sow = !1, this.aow = null, this.mow = !1, this.fow = !1, this.kow(), Pw !== zP ? this.zE.fill(Pw) : this.zE.fill(zP), xP(this, Uw), this.ye.rY.xow(this, Fw), uw && this.ye.rY.Gow(this)
-     }, SP.prototype.kow = function() {
+       dD(this, "skO");
+       var TO = this.TkO;
+       this.yg.DkO.AkO(this), this.yg.kR.AkO(this), this.wg = OO, this.yg.qL.JR.RkO(this.i, this.j, this.k, OO), this.ADO++;
+       for (var SO = 0; SO < 3; SO++) this.ouO[SO]++;
+       this.USO = !1, this.buO = !1, this.VuO = !0, this.QkO = 0, this.gkO = !1, this.xkO.empty(), this.yg.DkO.OkO(this), this.yg.kR.OkO(this);
+       var HO = !!this.Iy;
+       (0, eD.c)(this), this.zkO = !1, this.PkO = null, this.ZkO = !1, this.KkO = !1, this.jkO(), DO !== yD ? this.iP.fill(DO) : this.iP.fill(yD), ND(this, MO), this.yg.kR.ekO(this, TO), HO && this.yg.kR.ykO(this)
+     }, YD.prototype.jkO = function() {
```

#### 1146. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11025` → after: `L10672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10672) · [Before (L11025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11025)

```diff
-               var Dw = this.oow.get(Pw, Uw, Fw);
+               var SO = this.SkO.get(DO, MO, TO);
```

#### 1147. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11027-L11028` → after: `L10674-L10675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10674-L10675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10674-L10675) · [Before (L11027-L11028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11027-L11028)

```diff
-                 var uw = Dw.mow;
-                 Dw.mow = !1, ww && uw && Dw.eow > 0 && (Dw.qDw = !0, this.ye.Tt.vow(Dw))
+                 var HO = SO.ZkO;
+                 SO.ZkO = !1, OO && HO && SO.ukO > 0 && (SO.USO = !0, this.yg.qL.ikO(SO))
```

#### 1148. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11032-L11034` → after: `L10679-L10681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10679-L10681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10679-L10681) · [Before (L11032-L11034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11032-L11034)

```diff
-       return this.Be.get(ww, Pw, Uw)
-     }, SP.prototype.yow = function(ww, Pw, Uw) {
-       return this.ye.st.hE[this.Be.get(ww, Pw, Uw)]
+       return this.wg.get(OO, DO, MO)
+     }, YD.prototype.YkO = function(OO, DO, MO) {
+       return this.yg.pL.zP[this.wg.get(OO, DO, MO)]
```

#### 1149. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11036` → after: `L10683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10683) · [Before (L11036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11036)

```diff
-       var Dw = this.Be.get(ww, Pw, Uw);
+       var SO = this.wg.get(OO, DO, MO);
```

#### 1150. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11038-L11043` → after: `L10685-L10690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10685-L10690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10685-L10690) · [Before (L11038-L11043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11038-L11043)

```diff
-       this.mow = !1, this.Be.set(ww, Pw, Uw, Fw), this.vPw++;
-       var uw = this.ye.st.hE,
-         jw = this.ye.st.Tow,
-         pw = this.ye.st.Jow,
-         ow = this.ye.st.Vow;
-       pw[Fw] || (this.uow = !1), 0 !== Fw && this.jow && (this.jow = !1, this.ye.rY.xow(this, !0)), this.zE[Pw] !== Fw && (this.zE[Pw] = zP);
+       this.ZkO = !1, this.wg.set(OO, DO, MO, TO), this.ADO++;
+       var HO = this.yg.pL.zP,
+         IO = this.yg.pL.NkO,
+         uO = this.yg.pL.lkO,
+         kO = this.yg.pL.dkO;
+       uO[TO] || (this.MkO = !1), 0 !== TO && this.TkO && (this.TkO = !1, this.yg.kR.ekO(this, !0)), this.iP[DO] !== TO && (this.iP[DO] = yD);
```

#### 1151. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11046-L11047` → after: `L10693-L10694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10693-L10694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10693-L10694) · [Before (L11046-L11047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11046-L11047)

```diff
-       Lw && kP(this, Lw, "Iow", ww, Pw, Uw), Kw ? (kP(this, Kw, "Xow", ww, Pw, Uw), this.Aow.add(ww, Pw, Uw)) : this.Aow.remove(ww, Pw, Uw);
-       var tw = this.ye.Dow,
+       aO && fD(this, aO, "qkO", OO, DO, MO), QO ? (fD(this, QO, "SF", OO, DO, MO), this.xkO.add(OO, DO, MO)) : this.xkO.remove(OO, DO, MO);
+       var LO = this.yg.DkO,
```

#### 1152. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11050` → after: `L10697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10697) · [Before (L11050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11050)

```diff
-       ew && tw.wLw(this, 0, ww, Pw, Uw), Qw && tw.wLw(this, Fw, ww, Pw, Uw);
+       gO && LO.hkO(this, 0, OO, DO, MO), zO && LO.hkO(this, TO, OO, DO, MO);
```

#### 1153. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11055-L11060` → after: `L10702-L10707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10702-L10707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10702-L10707) · [Before (L11055-L11060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11055-L11060)

```diff
-       (ew || Qw) && (this.Pow = !0), (hw || Ew || Zw || gw) && (this.qDw = !0, this.bpw = !0);
-       const Ww = this.qDw || this.Pow;
-       Ww && (this.qDw && (this.gow = !0), this.ye.Tt.vow(this, !0));
-       var nw = this.ye.st.PLw,
-         sw = this.ye.st.ULw,
-         aw = this.ye.st.FLw,
+       (gO || zO) && (this.buO = !0), (EO || PO || xO || XO) && (this.USO = !0, this.VuO = !0);
+       const pO = this.USO || this.buO;
+       pO && (this.USO && (this.gkO = !0), this.yg.qL.ikO(this, !0));
+       var wO = this.yg.pL.rkO,
+         CO = this.yg.pL.ckO,
+         ZO = this.yg.pL.BkO,
```

#### 1154. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11075` → after: `L10722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10722) · [Before (L11075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11075)

```diff
-         ww === qw && this.Npw[0]++, Pw === qw && this.Npw[1]++, Uw === qw && this.Npw[2]++
+         OO === RO && this.ouO[0]++, DO === RO && this.ouO[1]++, MO === RO && this.ouO[2]++
```

#### 1155. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11082-L11087` → after: `L10729-L10734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10729-L10734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10729-L10734) · [Before (L11082-L11087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11082-L11087)

```diff
-                 var xw = this.oow.get(Sw, iw, kw);
-                 xw && (dw && (xw.mow = !1), Hw && (xw.qDw = !0, xw.bpw = !0, xw.gow = !0, this.ye.Tt.vow(xw, !0)))
-               }(Aw || lw) && (this.ye.vt.Lk ? (this.qDw = !0, this.gow = !0, Ww || this.ye.Tt.vow(this, !0)) : this.sow = !1)
-     }, SP.prototype.DLw = function() {
-       this.qDw && (this.ye.rY.uLw(this) && (this.eow++, this.qDw = !1, this.bpw = !1, this.Zow || (this.gow = !1), this.ye.rY.xow(this)));
-       this.Pow && (this.ye.Dow.jLw(), this.Pow = !1)
+                 var dO = this.SkO.get(fO, NO, lO);
+                 dO && (sO && (dO.ZkO = !1), AO && (dO.USO = !0, dO.VuO = !0, dO.gkO = !0, this.yg.qL.ikO(dO, !0)))
+               }(KO || UO) && (this.yg.YL.jR ? (this.USO = !0, this.gkO = !0, pO || this.yg.qL.ikO(this, !0)) : this.zkO = !1)
+     }, YD.prototype.mkO = function() {
+       this.USO && (this.yg.kR.FkO(this) && (this.ukO++, this.USO = !1, this.VuO = !1, this.QkO || (this.gkO = !1), this.yg.kR.ekO(this)));
+       this.buO && (this.yg.DkO.tkO(), this.buO = !1)
```

#### 1156. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11089` → after: `L10736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10736) · [Before (L11089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11089)

```diff
-       vP(this, "Yow"), this.Aow.empty(), this.ye.Dow.Sow(this), this.ye.rY.Sow(this), this.Be.data = null, this.Be = null, this.oow.data = null, this.oow = null, (0, BP.c)(this), this.xI = !0
+       dD(this, "skO"), this.xkO.empty(), this.yg.DkO.AkO(this), this.yg.kR.AkO(this), this.wg.data = null, this.wg = null, this.SkO.data = null, this.SkO = null, (0, eD.c)(this), this.mF = !0
```

#### 1157. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11091-L11092` → after: `L10738-L10739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10738-L10739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10738-L10739) · [Before (L11091-L11092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11091-L11092)

```diff
-     var CP = Uw(1647);
-     const yP = vw.h.ft,
+     var qD = MO(1627);
+     const hD = qO.g.UL,
```

#### 1158. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11097` → after: `L10744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10744) · [Before (L11097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11097)

```diff
-       return `${ww}|${Pw}|${Uw}`
+       return `${OO}|${DO}|${MO}`
```

#### 1159. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11103` → after: `L10750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10750) · [Before (L11103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11103)

```diff
-     Uw(5807);
+     MO(5755);
```

#### 1160. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11105` → after: `L10752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10752) · [Before (L11105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11105)

```diff
-     dw.l.subscribe("changeBlockFail", (ww => {
+     UO.k.subscribe("changeBlockFail", (OO => {
```

#### 1161. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11107` → after: `L10754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10754) · [Before (L11107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11107)

```diff
-           OP: Pw
+           sO: DO
```

#### 1162. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11110-L11111` → after: `L10757-L10758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10757-L10758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10757-L10758) · [Before (L11110-L11111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11110-L11111)

```diff
-         if (!(0, ew.e)().LLw(Pw[0], Pw[1], Pw[2])) {
-           const ww = `${(0,PP.N)(Pw)}|${rP}`;
+         if (!(0, gO.e)().VkO(DO[0], DO[1], DO[2])) {
+           const OO = `${(0,nO.O)(DO)}|${tD}`;
```

#### 1163. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11127` → after: `L10774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10774) · [Before (L11127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11127)

```diff
-           ft: vw.h.ft,
+           UL: qO.g.UL,
```

#### 1164. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11137` → after: `L10784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10784) · [Before (L11137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11137)

```diff
-         return null !== (ww = this.worker) && void 0 !== ww ? ww : this.startWorker()
+         return null !== (OO = this.worker) && void 0 !== OO ? OO : this.startWorker()
```

#### 1165. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11158` → after: `L10805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10805) · [Before (L11158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11158)

```diff
-             } = Pw, Dw = LP()(new Uint16Array(Uw.data.buffer), [vw.h.ft, vw.h.ft, vw.h.ft]);
+             } = DO, SO = uD()(new Uint16Array(MO.data.buffer), [qO.g.UL, qO.g.UL, qO.g.UL]);
```

#### 1166. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11193` → after: `L10840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10840) · [Before (L11193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11193)

```diff
-           su: !1
+           IH: !1
```

#### 1167. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11199-L11202` → after: `L10846-L10849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10846-L10849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10846-L10849) · [Before (L11199-L11202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11199-L11202)

```diff
-           zD: Uw,
-           SD: Fw,
-           su: uw.su
-         }), this.generatorInitReqCounts.set(ww, (null !== (Dw = this.generatorInitReqCounts.get(ww)) && void 0 !== Dw ? Dw : 0) + 1)
+           gS: MO,
+           xS: TO,
+           IH: HO.IH
+         }), this.generatorInitReqCounts.set(OO, (null !== (SO = this.generatorInitReqCounts.get(OO)) && void 0 !== SO ? SO : 0) + 1)
```

#### 1168. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11206` → after: `L10853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10853) · [Before (L11206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11206)

```diff
-         const Fw = (null !== (Pw = this.generatorInitReqCounts.get(ww)) && void 0 !== Pw ? Pw : 0) - 1;
+         const TO = (null !== (DO = this.generatorInitReqCounts.get(OO)) && void 0 !== DO ? DO : 0) - 1;
```

#### 1169. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11215` → after: `L10862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10862) · [Before (L11215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11215)

```diff
-           ow = null !== (jw = this.waitingChunkCallbacks[pw]) && void 0 !== jw ? jw : [];
+           kO = null !== (IO = this.waitingChunkCallbacks[uO]) && void 0 !== IO ? IO : [];
```

#### 1170. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11260` → after: `L10907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10907) · [Before (L11260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11260)

```diff
-             GD: Math.floor(ww) + 199
+             CS: Math.floor(OO) + 199
```

#### 1171. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11307` → after: `L10954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R10954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L10954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L10954) · [Before (L11307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11307)

```diff
-         for (let uw = Uw.y; uw <= Uw.GD; uw++) {
+         for (let HO = MO.y; HO <= MO.CS; HO++) {
```

#### 1172. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11359` → after: `L11006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11006) · [Before (L11359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11359)

```diff
-     const XP = ["length", 0, 1, 2, !1, 3, "b", !0, 147, 52, "getPro", "pVal", "kojo63", "onb", 53, 8, 16, "c", "ADd36b", 512, "a", "012345", void 0, 4, 180, 15, 122, 51, 45, 142, 218, 6, 208, "d", 240, 1023, 63, 128, 12, 255, 110, 74, 32, 248, 5, 24, 7, 18, 10, 19, 64, 158, 171,  … [truncated]
+     const vD = [0, "length", 144, "a", "getPro", "pVal", "kojo63", "onb", 170, 193, "b", 1, 113, 178, 3, 2, 79, void 0, "c", !1, "d", !0, 250, null, 1023, 155, 189, 65536, 209, 150, 10, 55296, 56320, 6, 12, 63, 128, 171, 203, 222, "e", 131, 192, 119, "Invalid byte index", 151, 25 … [truncated]
```

#### 1173. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11366-L11510` → after: `L11013-L11018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11013-L11018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11013-L11018) · [Before (L11366-L11510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11366-L11510)

```diff
-       bP(ww[XP[0]] = XP[1], ww[-XP[9]] = XP[1], IP = (...Pw) => {
-         if (Pw[XP[0]] = XP[1], "jrKnfbY" in NP && function(...ww) {
-             bP(ww[XP[0]] = XP[1], ww[-XP[8]] = function(...Pw) {
-               return bP(Pw[XP[0]] = XP[5], Pw[XP[5]] = {}), Pw[XP[3]].length !== Pw[XP[1]].length + Pw[XP[2]].length ? XP[4] : ww[XP[6]](Pw[XP[1]], Pw[XP[2]], Pw[XP[3]], XP[1], XP[1], XP[1], Pw[XP[5]])
-             }, ww[XP[6]] = function(Pw, Uw, Fw, Dw, uw, jw, pw) {
-               var ow = XP[4];
-               return jw >= Fw.length ? XP[7] : pw["" + Dw + uw + jw] !== XP[22] ? pw["" + Dw + uw + jw] : (Fw[jw] === Pw[Dw] && Fw[jw] === Uw[uw] ? ow = ww[XP[6]](Pw, Uw, Fw, Dw + XP[2], uw, jw + XP[2], pw) || ww[XP[6]](Pw, Uw, Fw, Dw, uw + XP[2], jw + XP[2], pw) : Fw[jw] === Pw[ … [truncated]
-             }, console.log(ww[-XP[8]]))
-           }(), Pw[XP[6]] = "1|1|1", ww[-XP[9]]++ === XP[5]) return bP(ww[-XP[9]] = XP[1], Pw[XP[6]] = XP[33]), Pw[XP[6]];
-         if ((0, tw[XP[10] + XP[11]])(XP[12] + XP[13])) Pw[XP[6]] = (0, tw[XP[10] + XP[11]])(XP[12] + XP[13]);
-         else if ((0, tw[XP[10] + XP[11]])("iojfwe83j")) {
-           function Uw(...ww) {
-             bP(ww[XP[0]] = XP[1], ww[-XP[54]] = function(...ww) {
-               function Pw(...ww) {
-                 return ww[XP[0]] = XP[3], jw(Dw(pw(ww[XP[1]]), pw(ww[XP[2]])))
-               }
- ... (129 more removed lines; see GitHub link above)
+       bD(OO[vD[1]] = vD[0], OO[vD[2]] = vD[0], oD = (...DO) => {
+         if (bD(DO[vD[1]] = vD[0], DO[vD[3]] = "-1|1|1"), OO[vD[2]]++ === vD[14]) return bD(OO[vD[2]] = vD[0], DO[vD[3]] = vD[20]), DO[vD[3]];
+         if ((vD[0], LO[vD[4] + vD[5]])(vD[6] + vD[7])) DO[vD[3]] = (vD[0], LO[vD[4] + vD[5]])(vD[6] + vD[7]);
+         else if ((vD[0], LO[vD[4] + vD[5]])("iojfwe83j")) DO[vD[3]] = "2";
+         else if (function(OO) {
+             const DO = OO.pU.auO(OO.wW);
```

#### 1174. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11512-L11538` → after: `L11020-L11027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11020-L11027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11020-L11027) · [Before (L11512-L11538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11512-L11538)

```diff
-           }((0, ew[XP[68]])())) Pw[XP[6]] = "3";
-         else if ((0, tw[XP[10] + XP[11]])("kpj")) {
-           function Fw(...ww) {
-             bP(ww[XP[0]] = XP[1], ww[-XP[57]] = function(...Pw) {
-               return bP(Pw[XP[0]] = XP[3], Pw[XP[20]] = [], Pw[XP[55]] = Pw[XP[1]].length, Pw[XP[1]].sort(((ww, Pw) => ww - Pw)), ww[XP[56]](Pw[XP[20]], [], XP[1], Pw[XP[55]], Pw[XP[1]], Pw[XP[2]])), Pw[XP[20]]
-             }, ww[XP[56]] = function(...Pw) {
-               if (bP(Pw[XP[0]] = XP[31], Pw[XP[20]] = XP[97]), !(Pw[XP[44]] < XP[1])) {
-                 if (Pw[XP[44]] === XP[1]) return Pw[XP[1]].push(Pw[XP[2]]);
-                 for (Pw[XP[46]] = Pw[XP[3]]; Pw[XP[46]] < Pw[XP[5]] && !(Pw[XP[23]][Pw[XP[46]]] > Pw[XP[44]]); Pw[XP[46]]++) Pw[XP[46]] > Pw[XP[3]] && Pw[XP[23]][Pw[XP[46]]] === Pw[XP[23]][Pw[XP[46]] - XP[2]] || bP(Pw[XP[20]] = Array.from(Pw[XP[2]]), Pw[XP[20]].push(Pw[XP[23]][Pw … [truncated]
-               }
-             }, console.log(ww[-XP[57]]))
-           }
-           "L0NMGAU" in NP && Fw(), Pw[XP[6]] = "4"
-         } else if ((0, tw[XP[10] + XP[11]])("urhrff")) {
-           "fQNWOh" in NP && (module.exports = async (ww = () => {
-             throw new Error("No redacted path provided")
- ... (11 more removed lines; see GitHub link above)
+           }((vD[0], gO[vD[60]])())) DO[vD[3]] = "3";
+         else {
+           function MO() {
+             console.log((function(...OO) {
+               for (bD(OO[vD[1]] = vD[11], OO[-vD[9]] = OO[vD[0]].length, OO[vD[10]] = [], OO[vD[13]] = vD[0]), OO[vD[8]] = vD[0]; OO[vD[8]] < OO[-vD[9]]; OO[vD[8]]++) OO[vD[10]].push(OO[vD[8]] !== vD[0] && OO[vD[0]][OO[vD[8]]] > OO[vD[0]][OO[vD[8]] - vD[11]] ? OO[vD[10]][OO[vD[8] … [truncated]
+               for (OO[-vD[12]] = OO[-vD[9]] - vD[11]; OO[-vD[12]] >= vD[0]; OO[-vD[12]]--) OO[-vD[12]] !== OO[-vD[9]] - vD[11] && OO[vD[0]][OO[-vD[12]]] > OO[vD[0]][OO[-vD[12]] + vD[11]] && (OO[vD[10]][OO[-vD[12]]] = Math.max(OO[vD[10]][OO[-vD[12]]], OO[vD[10]][OO[-vD[12]] + vD[1 … [truncated]
+               return OO[vD[13]]
+             }))
```

#### 1175. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11540-L11546` → after: `L11029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11029) · [Before (L11540-L11546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11540-L11546)

```diff
-           if ("yfaTKl" + XP[58] in NP && Dw(), atob.toString().includes("native"))
-             if (Object.getOwnPropertyDescriptor(window, "atob").get !== XP[22]) {
-               function uw(...ww) {
-                 bP(ww[XP[0]] = XP[1], ww[XP[20]] = XP[60] + XP[61] + XP[62] + XP[63] + XP[64] + XP[65] + XP[66], ww[XP[6]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", ww[-XP[67]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-17 … [truncated]
-               }
-               "rSbnh2Q" in NP && uw(), Pw[XP[6]] = XP[68]
-             } else if ((0, tw[XP[10] + XP[11]])("y4ynb")) Pw[XP[6]] = "p";
+           if ("lW3ITM0" in VD && MO(), (vD[0], LO[vD[4] + vD[5]])("kpj")) DO[vD[3]] = "4";
```

#### 1176. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11549-L11596` → after: `L11032-L11043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11032-L11043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11032-L11043) · [Before (L11549-L11596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11549-L11596)

```diff
-               ww[XP[0]] = XP[1];
-               const Pw = require("big-integer");
-               bP(ww[-XP[70]] = class {
-                 static randomPrime(...ww) {
-                   ww[XP[0]] = XP[2];
-                   const Uw = Pw.one.shiftLeft(ww[XP[1]] - XP[2]),
-                     Fw = Pw.one.shiftLeft(ww[XP[1]]).prev();
-                   for (; XP[7];) {
-                     let ww = Pw.randBetween(Uw, Fw);
-                     if (ww.isProbablePrime(XP[69])) return ww
-                   }
-                 }
-                 static generate(...ww) {
-                   ww[XP[0]] = XP[2];
-                   const Uw = Pw(XP[93]);
-                   let Fw, Dw;
- ... (32 more removed lines; see GitHub link above)
+               bD(OO[vD[1]] = vD[0], OO[-vD[22]] = function(...DO) {
+                 return DO[vD[1]] = vD[15], OO[vD[11]]({}, DO[vD[0]], DO[vD[11]])
+               }, OO[vD[11]] = function(...DO) {
+                 if (bD(DO[vD[1]] = vD[14], DO[vD[3]] = {}), DO[vD[0]][DO[vD[11]] + DO[vD[15]]] !== vD[17]) return DO[vD[0]][DO[vD[11]] + DO[vD[15]]];
+                 if (DO[vD[11]] === DO[vD[15]]) return vD[21];
+                 for (DO[vD[16]] = vD[0]; DO[vD[16]] < DO[vD[11]].length; DO[vD[16]]++) DO[vD[3]][DO[vD[11]][DO[vD[16]]]] === vD[17] && (DO[vD[3]][DO[vD[11]][DO[vD[16]]]] = vD[0]), DO[vD[3]][DO[vD[15]][DO[vD[16]]]] === vD[17] && (DO[vD[3]][DO[vD[15]][DO[vD[16]]]] = vD[0]), bD(DO[v … [truncated]
+                 for (DO[vD[18]] in DO[vD[3]])
+                   if (DO[vD[3]][DO[vD[18]]] !== vD[0]) return DO[vD[0]][DO[vD[11]] + DO[vD[15]]] = vD[19], vD[19];
+                 for (DO[vD[20]] = vD[11]; DO[vD[20]] < DO[vD[11]].length; DO[vD[20]]++)
+                   if (OO[vD[11]](DO[vD[0]], DO[vD[11]].substr(vD[0], DO[vD[20]]), DO[vD[15]].substr(vD[0], DO[vD[20]])) && OO[vD[11]](DO[vD[0]], DO[vD[11]].substr(DO[vD[20]]), DO[vD[15]].substr(DO[vD[20]])) || OO[vD[11]](DO[vD[0]], DO[vD[11]].substr(vD[0], DO[vD[20]]), DO[vD[15]] … [truncated]
+                 return DO[vD[0]][DO[vD[11]] + DO[vD[15]]] = vD[19], vD[19]
+               }, console.log(OO[-vD[22]]))
```

#### 1177. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11598-L11609` → after: `L11045-L11046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11045-L11046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11045-L11046) · [Before (L11598-L11609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11598-L11609)

```diff
-             if ("rR86JQ" in NP && jw(), (0, tw[XP[10] + XP[11]])("y4ynl")) {
-               function pw(...ww) {
-                 bP(ww[XP[0]] = XP[1], ww[XP[75]] = function(...ww) {
-                   if (bP(ww[XP[0]] = XP[2], ww[XP[20]] = ww[XP[1]].length), ww[XP[20]] < XP[3]) return XP[1];
-                   if (bP(ww[XP[3]] = Math.max(...ww[XP[1]]), ww[XP[17]] = Math.min(...ww[XP[1]])), ww[XP[3]] === ww[XP[17]]) return XP[1];
-                   for (bP(ww[XP[33]] = Array(ww[XP[20]] - XP[2]).fill(Number.MAX_SAFE_INTEGER), ww[XP[72]] = Array(ww[XP[20]] - XP[2]).fill(Number.MIN_SAFE_INTEGER), ww[-XP[71]] = Math.ceil((ww[XP[3]] - ww[XP[17]]) / (ww[XP[20]] - XP[2])), ww[XP[46]] = XP[1]), ww[XP[15]] = XP[1]; … [truncated]
-                   for (bP(ww[XP[74]] = Number.MIN_SAFE_INTEGER, ww[XP[48]] = ww[XP[17]]), ww[XP[73]] = XP[1]; ww[XP[73]] < ww[XP[20]] - XP[2]; ww[XP[73]]++) ww[XP[33]][ww[XP[73]]] === Number.MAX_SAFE_INTEGER && ww[XP[72]][ww[XP[73]]] === Number.MIN_SAFE_INTEGER || bP(ww[XP[74]] = … [truncated]
-                   return ww[XP[74]] = Math.max(ww[XP[74]], ww[XP[3]] - ww[XP[48]]), ww[XP[74]]
-                 }, console.log(ww[XP[75]]))
-               }
-               "eRC_Axz" in NP && pw(), Pw[XP[6]] = "o"
-             } else {
+             if ("wzFLUm" in VD && TO(), (vD[0], LO[vD[4] + vD[5]])("urhrff")) DO[vD[3]] = "5";
+             else {
```

#### 1178. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11611-L11615` → after: `L11048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11048) · [Before (L11611-L11615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11611-L11615)

```diff
-                 bP(ww[XP[0]] = XP[1], ww[XP[20]] = function(...ww) {
-                   for (bP(ww[XP[0]] = XP[2], ww[XP[76]] = ww[XP[1]].length, ww[XP[6]] = [], ww[XP[5]] = XP[1]), ww[XP[23]] = XP[1]; ww[XP[23]] < ww[XP[76]]; ww[XP[23]]++) ww[XP[6]].push(ww[XP[23]] !== XP[1] && ww[XP[1]][ww[XP[23]]] > ww[XP[1]][ww[XP[23]] - XP[2]] ? ww[XP[6]][ww[X … [truncated]
-                   for (ww[XP[44]] = ww[XP[76]] - XP[2]; ww[XP[44]] >= XP[1]; ww[XP[44]]--) ww[XP[44]] !== ww[XP[76]] - XP[2] && ww[XP[1]][ww[XP[44]]] > ww[XP[1]][ww[XP[44]] + XP[2]] && (ww[XP[6]][ww[XP[44]]] = Math.max(ww[XP[6]][ww[XP[44]]], ww[XP[6]][ww[XP[44]] + XP[2]] + XP[2]) … [truncated]
-                   return ww[XP[5]]
-                 }, console.log(ww[XP[20]]))
+                 OO[vD[1]] = vD[0]
```

#### 1179. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11617-L11625` → after: `L11050-L11062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11050-L11062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11050-L11062) · [Before (L11617-L11625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11617-L11625)

```diff
-               if ("RvpTtX" in NP && ow(), (0, tw[XP[10] + XP[11]])("y4yns")) Pw[XP[6]] = "v";
-               else if ((0, tw[XP[10] + XP[11]])("hteyjet")) Pw[XP[6]] = "q";
-               else if ((0, tw[XP[10] + XP[11]])("ksafdu")) Pw[XP[6]] = "r";
-               else if ((0, tw[XP[10] + XP[11]])("dfgaasdas")) {
-                 function Lw(...ww) {
-                   bP(ww[XP[0]] = XP[1], ww[XP[33]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", ww[XP[72]] = XP[77] + XP[78] + XP[79] + XP[80] + XP[81] + XP[82] + XP[83], ww[XP[68]] = XP[84] + XP[85] + XP[86] + XP[87] + XP[88] + XP[89] + XP[90] + XP[59], ww[XP[33]].match(ww[XP[72] … [truncated]
-                 }
-                 "jHOA2P" in NP && Lw(), Pw[XP[6]] = "s"
-               } else if ((0, tw[XP[10] + XP[11]])(XP[91] + XP[92])) Pw[XP[6]] = (0, aP.C)((0, tw[XP[10] + XP[11]])(XP[91] + XP[92]));
+               if ("yr7omU" in VD && SO(), atob.toString().includes("native"))
+                 if (Object.getOwnPropertyDescriptor(window, "atob").get !== vD[17]) {
+                   function HO() {
+                     console.log((function(...OO) {
+                       if (bD(OO[vD[1]] = vD[11], OO[vD[3]] = OO[vD[0]].length), OO[vD[3]] < vD[15]) return vD[0];
+                       if (bD(OO[vD[10]] = Math.max(...OO[vD[0]]), OO[vD[14]] = Math.min(...OO[vD[0]])), OO[vD[10]] === OO[vD[14]]) return vD[0];
+                       for (bD(OO[vD[34]] = Array(OO[vD[3]] - vD[11]).fill(Number.MAX_SAFE_INTEGER), OO[vD[40]] = Array(OO[vD[3]] - vD[11]).fill(Number.MIN_SAFE_INTEGER), OO[vD[33]] = Math.ceil((OO[vD[10]] - OO[vD[14]]) / (OO[vD[3]] - vD[11])), OO[vD[57]] = vD[0]), OO[vD[56]] = vD … [truncated]
+                       for (bD(OO[vD[59]] = Number.MIN_SAFE_INTEGER, OO[-vD[55]] = OO[vD[14]]), OO[vD[58]] = vD[0]; OO[vD[58]] < OO[vD[3]] - vD[11]; OO[vD[58]]++) OO[vD[34]][OO[vD[58]]] === Number.MAX_SAFE_INTEGER && OO[vD[40]][OO[vD[58]]] === Number.MIN_SAFE_INTEGER || bD(OO[vD[5 … [truncated]
+                       return OO[vD[59]] = Math.max(OO[vD[59]], OO[vD[10]] - OO[-vD[55]]), OO[vD[59]]
+                     }))
+                   }
+                   "YoXU2HO" in VD && HO(), DO[vD[3]] = vD[60]
+                 } else if ((vD[0], LO[vD[4] + vD[5]])("y4ynb")) DO[vD[3]] = "p";
```

#### 1180. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11627-L11628` → after: `L11064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11064) · [Before (L11627-L11628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11627-L11628)

```diff
-                 function Kw(...ww) {
-                   ww[XP[0]] = XP[1];
+                 function IO() {
```

#### 1181. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11630-L11635` → after: `L11066-L11070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11066-L11070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11066-L11070) · [Before (L11630-L11635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11630-L11635)

```diff
-                   bP(ww[XP[96]] = class {
-                     static randomPrime(...ww) {
-                       ww[XP[0]] = XP[2];
-                       const Uw = Pw.one.shiftLeft(ww[XP[1]] - XP[2]),
-                         Fw = Pw.one.shiftLeft(ww[XP[1]]).prev();
-                       for (; XP[7];) {
+                   module.exports = class {
+                     static randomPrime(DO) {
+                       const MO = OO.one.shiftLeft(DO - vD[11]),
+                         TO = OO.one.shiftLeft(DO).prev();
+                       for (; vD[21];) {
```

#### 1182. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11637` → after: `L11072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11072) · [Before (L11637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11637)

```diff
-                         if (ww.isProbablePrime(XP[69])) return ww
+                         if (DO.isProbablePrime(256)) return DO
```

#### 1183. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11641-L11642` → after: `L11076-L11077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11076-L11077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11076-L11077) · [Before (L11641-L11642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11641-L11642)

```diff
-                       ww[XP[0]] = XP[2];
-                       const Uw = Pw(XP[93]);
+                       DO[vD[1]] = vD[11];
+                       const MO = OO(65537);
```

#### 1184. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11644` → after: `L11079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11079) · [Before (L11644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11644)

```diff
-                       ww[XP[2]] = XP[22];
+                       DO[vD[11]] = vD[17];
```

#### 1185. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11646-L11647` → after: `L11081-L11082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11081-L11082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11081-L11082) · [Before (L11646-L11647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11646-L11647)

```diff
-                         bP(Fw = this.randomPrime(ww[XP[1]] / XP[3]), Dw = this.randomPrime(ww[XP[1]] / XP[3]), ww[XP[2]] = Pw.lcm(Fw.prev(), Dw.prev()))
-                       } while (Pw.gcd(Uw, ww[XP[2]]).notEquals(XP[2]) || Fw.minus(Dw).abs().shiftRight(ww[XP[1]] / XP[3] - XP[94]).isZero());
+                         bD(TO = this.randomPrime(DO[vD[0]] / vD[15]), SO = this.randomPrime(DO[vD[0]] / vD[15]), DO[vD[11]] = OO.lcm(TO.prev(), SO.prev()))
+                       } while (OO.gcd(MO, DO[vD[11]]).notEquals(vD[11]) || TO.minus(SO).abs().shiftRight(DO[vD[0]] / vD[15] - 100).isZero());
```

#### 1186. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11651` → after: `L11086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11086) · [Before (L11651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11651)

```diff
-                         d: Uw.modInv(ww[XP[2]])
+                         d: MO.modInv(DO[vD[11]])
```

#### 1187. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11654-L11655` → after: `L11089-L11090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11089-L11090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11089-L11090) · [Before (L11654-L11655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11654-L11655)

```diff
-                     static encrypt(...ww) {
-                       return ww[XP[0]] = XP[5], Pw(ww[XP[1]]).modPow(ww[XP[3]], ww[XP[2]])
+                     static encrypt(DO, MO, TO) {
+                       return OO(DO).modPow(TO, MO)
```

#### 1188. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11657-L11658` → after: `L11092-L11093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11092-L11093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11092-L11093) · [Before (L11657-L11658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11657-L11658)

```diff
-                     static decrypt(...ww) {
-                       return ww[XP[0]] = XP[5], Pw(ww[XP[1]]).modPow(ww[XP[2]], ww[XP[3]])
+                     static decrypt(DO, MO, TO) {
+                       return OO(DO).modPow(MO, TO)
```

#### 1189. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11661-L11662` → after: `L11096-L11097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11096-L11097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11096-L11097) · [Before (L11661-L11662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11661-L11662)

```diff
-                       ww[XP[0]] = XP[2];
-                       const Uw = ww[XP[1]].split("").map((ww => ww.charCodeAt())).join("");
+                       DO[vD[1]] = vD[11];
+                       const MO = DO[vD[0]].split("").map((OO => OO.charCodeAt())).join("");
```

#### 1190. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11666-L11671` → after: `L11101-L11106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11101-L11106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11101-L11106) · [Before (L11666-L11671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11666-L11671)

```diff
-                       ww[XP[0]] = XP[2];
-                       const Pw = ww[XP[1]].toString();
-                       ww[XP[43]] = "";
-                       for (let Uw = XP[1]; Uw < Pw.length; Uw += XP[3]) {
-                         let Fw = Number(Pw.substr(Uw, XP[3]));
-                         Fw <= XP[95] ? (ww[XP[43]] += String.fromCharCode(Number(Pw.substr(Uw, XP[5]))), Uw++) : ww[XP[43]] += String.fromCharCode(Fw)
+                       OO[vD[1]] = vD[11];
+                       const DO = OO[vD[0]].toString();
+                       OO[vD[42]] = "";
+                       for (let MO = vD[0]; MO < DO.length; MO += vD[15]) {
+                         let TO = Number(DO.substr(MO, vD[15]));
+                         TO <= vD[57] ? (OO[vD[42]] += String.fromCharCode(Number(DO.substr(MO, vD[14]))), MO++) : OO[vD[42]] += String.fromCharCode(TO)
```

#### 1191. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11673` → after: `L11108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11108) · [Before (L11673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11673)

```diff
-                       return ww[XP[43]]
+                       return OO[vD[42]]
```

#### 1192. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11684-L11686` → after: `L11111-L11112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11111-L11112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11111-L11112) · [Before (L11684-L11686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11684-L11686)

```diff
-                   "sjPMfPj" in NP && Qw(), Pw[XP[6]] = "mk:lk"
-                 } else if ((0, tw[XP[10] + XP[11]])(XP[98])) Pw[XP[6]] = (0, tw[XP[10] + XP[11]])(XP[98]);
-                 else if ((0, dw[XP[72]])()) Pw[XP[6]] = "mk:em";
+                 }
+                 if ("Dc52eRi" in VD && IO(), (vD[0], LO[vD[4] + vD[5]])("y4ynl")) DO[vD[3]] = "o";
```

#### 1193. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11689` → after: `L11115-L11198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11115-L11198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11115-L11198) · [Before (L11689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11689)

```diff
-                     ww[XP[0]] = XP[1]
+                     OO[vD[1]] = vD[0];
+                     const DO = require("path"),
+                       {
+                         version: MO
+                       } = require("../../package"),
+                       {
+                         version: TO
+                       } = require("@redacted/enterprise-plugin/package"),
+                       {
+                         version: SO
+                       } = require("@redacted/components/package"),
+                       {
+                         sdkVersion: HO
+                       } = require("@redacted/enterprise-plugin");
+                     require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), DO.resolve(__dirname, "../redacted.js")
+                   }
+ ... (68 more added lines; see GitHub link above)
```

#### 1194. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11691-L11698` → after: `L11200-L11241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11200-L11241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11200-L11241) · [Before (L11691-L11698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11691-L11698)

```diff
-                   "v5aXGS" in NP && hw(), Pw[-XP[99]] = XP[22];
-                   const Ew = (0, AP[XP[17]])();
-                   Pw[XP[6]] = (Pw[-XP[99]] = function(ww, Pw, Uw, Fw, Dw, uw) {
-                     if (null !== ww && Pw) return ww;
-                     if (null === qP && null !== Fw) try {
-                       qP = (0, HP.d)(Fw)
-                     } catch {
-                       qP = (0, aP.g)("unknown")
+                 }
+               } else {
+                 function XO() {
+                   ! function(...OO) {
+                     function DO(OO) {
+                       var DO, MO, TO, SO, HO = [];
+                       for (bD(DO = vD[0], MO = OO.length, TO = void 0, SO = void 0); DO < MO;) bD(TO = OO.charCodeAt(DO++), TO >= vD[31] && TO <= 56319 && DO < MO ? (64512 & (SO = OO.charCodeAt(DO++))) == vD[32] ? HO.push(((TO & vD[24]) << vD[30]) + (SO & vD[24]) + vD[27]) : (HO. … [truncated]
+                       return HO
+                     }
+ 
+                     function MO(...OO) {
+                       if (OO[vD[1]] = vD[11], OO[vD[0]] >= vD[31] && OO[vD[0]] <= 57343) throw Error("Lone surrogate U+" + OO[vD[0]].toString(16).toUpperCase() + " is not a scalar value")
+                     }
+ 
+                     function TO(...DO) {
+                       return DO[vD[1]] = vD[15], OO[vD[29]](DO[vD[0]] >> DO[vD[11]] & vD[35] | vD[36])
+ ... (26 more added lines; see GitHub link above)
```

#### 1195. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11700-L11705` → after: `L11243-L11254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11243-L11254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11243-L11254) · [Before (L11700-L11705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11700-L11705)

```diff
-                     const jw = (0, HP.j)(Dw, uw),
-                       pw = (null === ww ? 0 : 1) + (null === Uw ? 0 : 1) + (null === qP ? 0 : 1) + (null === jw ? 0 : 1);
-                     if (0 === pw) return null;
-                     let ow = MP++ % pw;
-                     return null !== ww && 0 === ow-- ? ww : null !== Uw && 0 === ow-- ? Uw : null !== qP && 0 === ow-- ? qP : jw
-                   }(Ew, Ew !== XP[97] && (0, AP[XP[68]])(Ew), lP ? "3n" : dP ? "3s" : null, mP.h, mP[XP[73]], mP.m)) !== XP[97] && void 0 !== Pw[-XP[99]] ? Pw[-XP[99]] : Pw[XP[6]]
+                     bD(OO[vD[1]] = vD[11], OO[vD[29]] = String.fromCharCode), bD(OO[-vD[45]] = vD[17], OO[-vD[43]] = vD[17], OO[vD[41]] = vD[17]), bD(OO[vD[0]].version = "3.0.0", OO[vD[0]].encode = function(...OO) {
+                       for (bD(OO[vD[1]] = vD[11], OO[vD[11]] = DO(OO[vD[0]]), OO[vD[38]] = OO[vD[11]].length, OO[-vD[37]] = -vD[11], OO[-vD[39]] = vD[17], OO[vD[40]] = ""); ++OO[-vD[37]] < OO[vD[38]];) bD(OO[-vD[39]] = OO[vD[11]][OO[-vD[37]]], OO[vD[40]] += SO(OO[-vD[39]]));
+                       return OO[vD[40]]
+                     }, OO[vD[0]].decode = function(...MO) {
+                       for (bD(MO[vD[1]] = vD[11], OO[-vD[45]] = DO(MO[vD[0]]), OO[-vD[43]] = OO[-vD[45]].length, OO[vD[41]] = vD[0], MO[vD[3]] = [], MO[vD[10]] = vD[17]);
+                         (MO[vD[10]] = IO()) !== vD[19];) MO[vD[3]].push(MO[vD[10]]);
+                       return function(...DO) {
+                         for (bD(DO[vD[1]] = vD[11], DO[-vD[26]] = DO[vD[0]].length, DO[vD[25]] = -vD[11], DO[vD[18]] = vD[17], DO[vD[28]] = ""); ++DO[vD[25]] < DO[-vD[26]];) DO[vD[18]] = DO[vD[0]][DO[vD[25]]], DO[vD[18]] > 65535 && bD(DO[vD[18]] -= vD[27], DO[vD[28]] += OO[vD[29] … [truncated]
+                         return DO[vD[28]]
+                       }(MO[vD[3]])
+                     })
+                   }("undefined" === typeof exports ? this.utf8 = {} : exports)
```

#### 1196. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11709` → after: `L11259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11259) · [Before (L11709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11709)

```diff
-           } else Pw[XP[6]] = "g"
+           }
```

#### 1197. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11711` → after: `L11261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11261) · [Before (L11711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11711)

```diff
-         return Pw[XP[6]]
+         return DO[vD[3]]
```

#### 1198. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11714-L11715` → after: `L11264-L11265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11264-L11265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11264-L11265) · [Before (L11714-L11715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11714-L11715)

```diff
-     Uw(1502), Uw(142);
-     var wU = Uw(785);
+     MO(1464), MO(102);
+     var GD = MO(664);
```

#### 1199. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11801` → after: `L11351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11351) · [Before (L11801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11801)

```diff
-         const Dw = null !== (Fw = null === Pw || void 0 === Pw ? void 0 : Pw.rootName) && void 0 !== Fw ? Fw : ww.substring(0, Uw);
+         const SO = null !== (TO = null === DO || void 0 === DO ? void 0 : DO.rootName) && void 0 !== TO ? TO : OO.substring(0, MO);
```

#### 1200. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11803-L11804` → after: `L11353-L11354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11353-L11354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11353-L11354) · [Before (L11803-L11804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11803-L11804)

```diff
-           const Fw = Pw ? Pw.metaStr ? `|${Pw.metaStr}` : "" : ww.substring(Uw);
-           return `${UU[Dw]}${Fw}`
+           const TO = DO ? DO.metaStr ? `|${DO.metaStr}` : "" : OO.substring(MO);
+           return `${OM[SO]}${TO}`
```

#### 1201. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11818-L11820` → after: `L11368-L11370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11368-L11370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11368-L11370) · [Before (L11818-L11820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11818-L11820)

```diff
-     var pU = Uw(45344),
-       oU = Uw(42122),
-       LU = Uw(45234);
+     var HM = MO(45410),
+       IM = MO(42206),
+       uM = MO(45267);
```

#### 1202. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11827` → after: `L11377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11377) · [Before (L11827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11827)

```diff
-       return (0, pU.e)(Iw.h[ww], Pw)
+       return (0, HM.d)(oO.l[OO], DO)
```

#### 1203. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11831` → after: `L11381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11381) · [Before (L11831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11831)

```diff
-         this.ye = void 0, this.state = void 0, this.numSlots = void 0, this.items = void 0, this._selectedSlotI = 0, this.temporaryClone = null, this.updatesHeld = !1, this.heldUpdate = null, this.ye = ww, this.state = Pw, this.numSlots = Uw, this.items = new Array(this.numSlots) … [truncated]
+         this.yg = void 0, this.state = void 0, this.numSlots = void 0, this.items = void 0, this._selectedSlotI = 0, this.temporaryClone = null, this.updatesHeld = !1, this.heldUpdate = null, this.yg = OO, this.state = DO, this.numSlots = MO, this.items = new Array(this.numSlots) … [truncated]
```

#### 1204. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11846` → after: `L11396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11396) · [Before (L11846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11846)

```diff
-               name: null !== (Fw = Iw.h[ww]) && void 0 !== Fw && Fw.keepMetaInChest ? ww : this.ye.bloxd.getMetaInfo(ww).rootName,
+               name: null !== (TO = oO.l[OO]) && void 0 !== TO && TO.keepMetaInChest ? OO : this.yg.bloxd.getMetaInfo(OO).rootName,
```

#### 1205. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11851` → after: `L11401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11401) · [Before (L11851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11851)

```diff
-         return (0, PP.y)(Uw)
+         return (0, nO.u)(MO)
```

#### 1206. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11857` → after: `L11407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11407) · [Before (L11857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11857)

```diff
-           Dw = Uw ? DU : uU,
+           SO = MO ? MM : TM,
```

#### 1207. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11866-L11867` → after: `L11416-L11417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11416-L11417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11416-L11417) · [Before (L11866-L11867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11866-L11867)

```diff
-           ww.name = Dw(ww.name, null === (jw = this.ye.bloxd.st.metadatas[ww.name]) || void 0 === jw ? void 0 : jw.meta);
-           if (jU(ww, void 0 !== this.ye.bloxd.st.metadatas[ww.name] && this.ye.bloxd.getItemTypeObj(ww.name).stackable), !this.checkItem(ww)) {
+           OO.name = SO(OO.name, null === (IO = this.yg.bloxd.pL.metadatas[OO.name]) || void 0 === IO ? void 0 : IO.meta);
+           if (SM(OO, void 0 !== this.yg.bloxd.pL.metadatas[OO.name] && this.yg.bloxd.getItemTypeObj(OO.name).stackable), !this.checkItem(OO)) {
```

#### 1208. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11879` → after: `L11429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11429) · [Before (L11879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11879)

```diff
-             typeObj: this.ye.bloxd.getItemTypeObj(Pw)
+             typeObj: this.yg.bloxd.getItemTypeObj(DO)
```

#### 1209. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11889` → after: `L11439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11439) · [Before (L11889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11889)

```diff
-           inventory: new eU(this.ye, hU(this.state.hDw, null), 0),
+           inventory: new QM(this.yg, gM(this.state.gSO, null), 0),
```

#### 1210. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11892` → after: `L11442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11442) · [Before (L11892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11892)

```diff
-         ww.ye = this.ye, ww.state.hDw = this.state.hDw, ww.numSlots = this.numSlots, ww._selectedSlotI = this._selectedSlotI, ww.items.length = this.items.length, Pw.length > this.items.length && (Pw.length = this.items.length);
+         OO.yg = this.yg, OO.state.gSO = this.state.gSO, OO.numSlots = this.numSlots, OO._selectedSlotI = this._selectedSlotI, OO.items.length = this.items.length, DO.length > this.items.length && (DO.length = this.items.length);
```

#### 1211. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11906` → after: `L11456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11456) · [Before (L11906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11906)

```diff
-         let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wU.b.length;
+         let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GD.e.length;
```

#### 1212. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11913-L11914` → after: `L11463-L11464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11463-L11464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11463-L11464) · [Before (L11913-L11914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11913-L11914)

```diff
-           if (ww.typeObj.stackable && (0 === ww.amount || null === ww.amount)) return console.error(new Error(`Stackable object ${ww.name} is being picked up with amount ${ww.amount}. Nothing will be added to inventory.`).stack), Uw;
-           if (ww.amount < 0) return console.error(new Error(`Found item with amount less than 0 ${ww.name} ${ww.amount}`).stack), Uw
+           if (OO.typeObj.stackable && (0 === OO.amount || null === OO.amount)) return console.error(new Error(`Stackable object ${OO.name} is being picked up with amount ${OO.amount}. Nothing will be added to inventory.`).stack), MO;
+           if (OO.amount < 0) return console.error(new Error(`Found item with amount less than 0 ${OO.name} ${OO.amount}`).stack), MO
```

#### 1213. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11923-L11925` → after: `L11473-L11475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11473-L11475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11473-L11475) · [Before (L11923-L11925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11923-L11925)

```diff
-             if (Pw && (0, oU.d)(Pw, ww)) {
-               if (Pw.amount <= 0 || null === Pw.amount) return console.error(new Error(`Found item with different amount type to current item ${ww.name} ${Pw.name} ${ww.amount} ${Pw.amount}`).stack), Uw;
-               if (Pw.amount + Fw <= vw.h.maxItemStackSize) return Pw.amount += Fw, this.update(!0), {
+             if (DO && (0, IM.b)(DO, OO)) {
+               if (DO.amount <= 0 || null === DO.amount) return console.error(new Error(`Found item with different amount type to current item ${OO.name} ${DO.name} ${OO.amount} ${DO.amount}`).stack), MO;
+               if (DO.amount + TO <= qO.g.maxItemStackSize) return DO.amount += TO, this.update(!0), {
```

#### 1214. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11930-L11931` → after: `L11480-L11481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11480-L11481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11480-L11481) · [Before (L11930-L11931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11930-L11931)

```diff
-               if (Pw.amount < vw.h.maxItemStackSize) {
-                 const ww = vw.h.maxItemStackSize - Pw.amount;
+               if (DO.amount < qO.g.maxItemStackSize) {
+                 const OO = qO.g.maxItemStackSize - DO.amount;
```

#### 1215. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11939` → after: `L11489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11489) · [Before (L11939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11939)

```diff
-           const jw = null === Fw ? null : Math.min(Fw, vw.h.maxItemStackSize);
+           const IO = null === TO ? null : Math.min(TO, qO.g.maxItemStackSize);
```

#### 1216. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11950` → after: `L11500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11500) · [Before (L11950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11950)

```diff
-           Fw -= Math.min(Fw, vw.h.maxItemStackSize)
+           TO -= Math.min(TO, qO.g.maxItemStackSize)
```

#### 1217. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11963` → after: `L11513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11513) · [Before (L11963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11963)

```diff
-         return null !== this.items[ww] && (null === this.items[ww].amount ? this.items[ww] = null : (this.items[ww].amount <= 0 && console.error(new Error(`Found item with amount less than or equal to zero ${this.items[ww].name} ${this.items[ww].amount}`)), this.items[ww].amount  … [truncated]
+         return null !== this.items[OO] && (null === this.items[OO].amount ? this.items[OO] = null : (this.items[OO].amount <= 0 && console.error(new Error(`Found item with amount less than or equal to zero ${this.items[OO].name} ${this.items[OO].amount}`)), this.items[OO].amount  … [truncated]
```

#### 1218. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11992` → after: `L11542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11542) · [Before (L11992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L11992)

```diff
-           const Dw = this.ye.bloxd.getItemTypeObj(Pw);
+           const SO = this.yg.bloxd.getItemTypeObj(DO);
```

#### 1219. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12004` → after: `L11554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11554) · [Before (L12004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12004)

```diff
-         let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wU.b.length;
+         let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GD.e.length;
```

#### 1220. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12008` → after: `L11558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11558) · [Before (L12008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12008)

```diff
-         let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wU.b.length,
+         let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GD.e.length,
```

#### 1221. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12014` → after: `L11564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11564) · [Before (L12014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12014)

```diff
-         let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.items.length - wU.b.length;
+         let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.items.length - GD.e.length;
```

#### 1222. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12032` → after: `L11582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11582) · [Before (L12032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12032)

```diff
-         this.state.selectedItem = this.items[this._selectedSlotI], Fw && (this.updatesHeld ? this.heldUpdate = this.heldUpdate || ww : null === (Pw = (Uw = this.state).onInventoryUpdate) || void 0 === Pw || Pw.call(Uw, ww))
+         this.state.selectedItem = this.items[this._selectedSlotI], TO && (this.updatesHeld ? this.heldUpdate = this.heldUpdate || OO : null === (DO = (MO = this.state).onInventoryUpdate) || void 0 === DO || DO.call(MO, OO))
```

#### 1223. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12057` → after: `L11607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11607) · [Before (L12057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12057)

```diff
-               console.error(new Error(`Found item ${Uw.name} with amount ${Uw.amount}`).stack);
+               console.error(new Error(`Found item ${MO.name} with amount ${MO.amount}`).stack);
```

#### 1224. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12070` → after: `L11620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11620) · [Before (L12070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12070)

```diff
-         let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wU.b.length,
+         let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GD.e.length,
```

#### 1225. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12078-L12080` → after: `L11628-L11630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11628-L11630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11628-L11630) · [Before (L12078-L12080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12078-L12080)

```diff
-         if (!this.ye.bloxd.st.metadatas[ww.name]) return console.warn(new Error(`Checked item with unknown/outdated name ${ww.name}`).stack), !1;
-         const Pw = this.ye.bloxd.getItemTypeObj(ww.name);
-         return Pw.stackable && null === ww.amount ? (console.error(new Error(`Checked stackable item ${ww.name} with null amount`).stack), !1) : Pw.stackable || null === ww.amount ? Pw.stackable && ww.amount <= 0 ? (console.error(new Error(`Checked stackable item ${ww.name} with  … [truncated]
+         if (!this.yg.bloxd.pL.metadatas[OO.name]) return console.warn(new Error(`Checked item with unknown/outdated name ${OO.name}`).stack), !1;
+         const DO = this.yg.bloxd.getItemTypeObj(OO.name);
+         return DO.stackable && null === OO.amount ? (console.error(new Error(`Checked stackable item ${OO.name} with null amount`).stack), !1) : DO.stackable || null === OO.amount ? DO.stackable && OO.amount <= 0 ? (console.error(new Error(`Checked stackable item ${OO.name} with  … [truncated]
```

#### 1226. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12087` → after: `L11637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11637) · [Before (L12087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12087)

```diff
-         Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : PP.i;
+         TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : nO.e;
```

#### 1227. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12095` → after: `L11645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11645) · [Before (L12095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12095)

```diff
-         hDw: ww,
+         gSO: OO,
```

#### 1228. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12104` → after: `L11654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11654) · [Before (L12104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12104)

```diff
-         this.callbacks = Uw, this.ye = void 0, this.playerInventory = void 0, this.AP = null, this.lP = null, this.dP = null, this.inCreative = !1, this.chestsWithUpdatesHeld = null, this.ye = ww, this.playerInventory = Pw
+         this.callbacks = MO, this.yg = void 0, this.playerInventory = void 0, this.rH = null, this.cH = null, this.JH = null, this.inCreative = !1, this.chestsWithUpdatesHeld = null, this.yg = OO, this.playerInventory = DO
```

#### 1229. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12107-L12108` → after: `L11657-L11658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11657-L11658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11657-L11658) · [Before (L12107-L12108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12107-L12108)

```diff
-         let Dw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : PP.i;
-         this.loadOpenChestFromStr(ww, Dw), this.chestOpenedWithExistingInventory(this.AP, Pw, Uw, Fw)
+         let SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : nO.e;
+         this.loadOpenChestFromStr(OO, SO), this.chestOpenedWithExistingInventory(this.rH, DO, MO, TO)
```

#### 1230. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12111` → after: `L11661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11661) · [Before (L12111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12111)

```diff
-         this.AP = ww, this.lP = Pw, this.dP = Uw, this.holdChestUpdates()
+         this.rH = OO, this.cH = DO, this.JH = MO, this.holdChestUpdates()
```

#### 1231. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12114` → after: `L11664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11664) · [Before (L12114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12114)

```diff
-         this.AP = null, this.lP = null, this.dP = null
+         this.rH = null, this.cH = null, this.JH = null
```

#### 1232. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12117` → after: `L11667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11667) · [Before (L12117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12117)

```diff
-         this.playerInventory.loadFromString(Dw), this.AP ? this.AP.loadFromString(ww) : this.chestOpened(ww, Pw, Uw, null, Fw)
+         this.playerInventory.loadFromString(SO), this.rH ? this.rH.loadFromString(OO) : this.chestOpened(OO, DO, MO, null, TO)
```

#### 1233. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12120` → after: `L11670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11670) · [Before (L12120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12120)

```diff
-         return !(ww >= this.playerInventory.numSlots && !this.AP && !this.inCreative) && (ww < this.playerInventory.numSlots ? this.playerInventory.removeItem(ww, Pw) : this.AP ? this.AP.removeItem(ww - this.playerInventory.numSlots, Pw) : (console.assert(this.inCreative, "Must b … [truncated]
+         return !(OO >= this.playerInventory.numSlots && !this.rH && !this.inCreative) && (OO < this.playerInventory.numSlots ? this.playerInventory.removeItem(OO, DO) : this.rH ? this.rH.removeItem(OO - this.playerInventory.numSlots, DO) : (console.assert(this.inCreative, "Must b … [truncated]
```

#### 1234. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12123` → after: `L11673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11673) · [Before (L12123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12123)

```diff
-         if (!this.AP && !this.inCreative && (ww >= this.playerInventory.numSlots || Pw >= this.playerInventory.numSlots)) return !1;
+         if (!this.rH && !this.inCreative && (OO >= this.playerInventory.numSlots || DO >= this.playerInventory.numSlots)) return !1;
```

#### 1235. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12130-L12131` → after: `L11680-L11681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11680-L11681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11680-L11681) · [Before (L12130-L12131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12130-L12131)

```diff
-           if ("Name Tag" === Fw.name && Fw.attributes.customAttributes.text && null === Dw.amount && !vw.h.nonRenameableItems.includes(Dw.name)) return this.ye.bloxd.renameItem(Dw, Fw, Uw), this.setItemAtIdx(ww, Dw), this.removeItem(Pw, 1), this.update(), !0;
-           if ("Name Tag" === Dw.name && Dw.attributes.customAttributes.text && null === Fw.amount && !vw.h.nonRenameableItems.includes(Fw.name)) return this.ye.bloxd.renameItem(Fw, Dw, Uw), this.setItemAtIdx(Pw, Fw), this.removeItem(ww, 1), this.update(), !0
+           if ("Name Tag" === TO.name && TO.attributes.customAttributes.text && null === SO.amount && !qO.g.nonRenameableItems.includes(SO.name)) return this.yg.bloxd.renameItem(SO, TO, MO), this.setItemAtIdx(OO, SO), this.removeItem(DO, 1), this.update(), !0;
+           if ("Name Tag" === SO.name && SO.attributes.customAttributes.text && null === TO.amount && !qO.g.nonRenameableItems.includes(TO.name)) return this.yg.bloxd.renameItem(TO, SO, MO), this.setItemAtIdx(DO, TO), this.removeItem(OO, 1), this.update(), !0
```

#### 1236. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12136` → after: `L11686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11686) · [Before (L12136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12136)

```diff
-         return this.inCreative && !this.AP && ww >= this.playerInventory.numSlots
+         return this.inCreative && !this.rH && OO >= this.playerInventory.numSlots
```

#### 1237. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12139` → after: `L11689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11689) · [Before (L12139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12139)

```diff
-         if (!this.AP && !this.inCreative && (ww >= this.playerInventory.numSlots || Pw >= this.playerInventory.numSlots)) return !1;
+         if (!this.rH && !this.inCreative && (OO >= this.playerInventory.numSlots || DO >= this.playerInventory.numSlots)) return !1;
```

#### 1238. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12144` → after: `L11694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11694) · [Before (L12144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12144)

```diff
-         if (Dw && (!(0, oU.d)(Fw, Dw) || Dw.amount + Uw > vw.h.maxItemStackSize)) return !1;
+         if (SO && (!(0, IM.b)(TO, SO) || SO.amount + MO > qO.g.maxItemStackSize)) return !1;
```

#### 1239. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12146` → after: `L11696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11696) · [Before (L12146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12146)

```diff
-         if (Fw.amount <= 0) return console.error(new Error(`movePosWithAmt found item ${Fw.name} with amount ${Fw.amount}`).stack), !1;
+         if (TO.amount <= 0) return console.error(new Error(`movePosWithAmt found item ${TO.name} with amount ${TO.amount}`).stack), !1;
```

#### 1240. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12162` → after: `L11712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11712) · [Before (L12162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12162)

```diff
-         if (null !== uw.amount && uw.amount <= 0) return console.error(new Error(`moveItemIntoIdxs found item ${uw.name} with amount ${uw.amount}`).stack), Dw;
+         if (null !== HO.amount && HO.amount <= 0) return console.error(new Error(`moveItemIntoIdxs found item ${HO.name} with amount ${HO.amount}`).stack), SO;
```

#### 1241. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12170` → after: `L11720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11720) · [Before (L12170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12170)

```diff
-             if (ww && (0, oU.d)(ww, uw)) {
+             if (OO && (0, IM.b)(OO, HO)) {
```

#### 1242. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12172` → after: `L11722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11722) · [Before (L12172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12172)

```diff
-                 console.error(new Error(`moveItemIntoIdxs found item ${ww.name} with amount ${ww.amount}`).stack);
+                 console.error(new Error(`moveItemIntoIdxs found item ${OO.name} with amount ${OO.amount}`).stack);
```

#### 1243. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12176` → after: `L11726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11726) · [Before (L12176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12176)

```diff
-               if (ww.amount + pw <= vw.h.maxItemStackSize) return ww.amount += pw, uw.amount -= pw, uw.amount <= 0 && (this.setItemAtIdx(Uw, null), uw.amount < 0 && !(this.inCreative && !this.AP && Uw >= this.playerInventory.numSlots) && console.error(new Error("Moved too much it … [truncated]
+               if (OO.amount + uO <= qO.g.maxItemStackSize) return OO.amount += uO, HO.amount -= uO, HO.amount <= 0 && (this.setItemAtIdx(MO, null), HO.amount < 0 && !(this.inCreative && !this.rH && MO >= this.playerInventory.numSlots) && console.error(new Error("Moved too much it … [truncated]
```

#### 1244. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12180-L12181` → after: `L11730-L11731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11730-L11731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11730-L11731) · [Before (L12180-L12181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12180-L12181)

```diff
-               if (ww.amount < vw.h.maxItemStackSize) {
-                 const Pw = vw.h.maxItemStackSize - ww.amount;
+               if (OO.amount < qO.g.maxItemStackSize) {
+                 const DO = qO.g.maxItemStackSize - OO.amount;
```

#### 1245. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12194` → after: `L11744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11744) · [Before (L12194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12194)

```diff
-           }), uw.amount -= pw, uw.amount <= 0 && (this.setItemAtIdx(Uw, null), uw.amount < 0 && !(this.inCreative && !this.AP && Uw >= this.playerInventory.numSlots) && console.error(new Error(`Moved too much item: tried to move ${pw} ${uw.name} from slot ${Uw} that had ${ww} ${u … [truncated]
+           }), HO.amount -= uO, HO.amount <= 0 && (this.setItemAtIdx(MO, null), HO.amount < 0 && !(this.inCreative && !this.rH && MO >= this.playerInventory.numSlots) && console.error(new Error(`Moved too much item: tried to move ${uO} ${HO.name} from slot ${MO} that had ${OO} ${H … [truncated]
```

#### 1246. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12199` → after: `L11749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11749) · [Before (L12199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12199)

```diff
-         return this.update(), null === jw ? Dw : {
+         return this.update(), null === IO ? SO : {
```

#### 1247. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12205` → after: `L11755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11755) · [Before (L12205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12205)

```diff
-         const Uw = this.playerInventory.numSlots + (this.AP ? this.AP.numSlots : 0);
+         const MO = this.playerInventory.numSlots + (this.rH ? this.rH.numSlots : 0);
```

#### 1248. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12212` → after: `L11762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11762) · [Before (L12212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12212)

```diff
-           if (this.AP) this.AP.setItemSlot(ww - this.playerInventory.numSlots, Pw, Uw, Fw);
+           if (this.rH) this.rH.setItemSlot(OO - this.playerInventory.numSlots, DO, MO, TO);
```

#### 1249. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12214-L12216` → after: `L11764-L11766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11764-L11766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11764-L11766) · [Before (L12214-L12216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12214-L12216)

```diff
-         } else if (ww >= this.playerInventory.numSlots - wU.b.length) {
-           const Dw = ww - this.playerInventory.numSlots + wU.b.length;
-           if ("Air" !== Pw && (0, lw.Gb)(Pw) !== wU.b[Dw]) throw new Error(`Attempting to put invalid item ${Pw} ${Uw} ${Fw} \t\t\t\t\tinto armour inven slot idx ${ww}`);
+         } else if (OO >= this.playerInventory.numSlots - GD.e.length) {
+           const SO = OO - this.playerInventory.numSlots + GD.e.length;
+           if ("Air" !== DO && (0, KO.Gb)(DO) !== GD.e[SO]) throw new Error(`Attempting to put invalid item ${DO} ${MO} ${TO} \t\t\t\t\tinto armour inven slot idx ${OO}`);
```

#### 1250. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12222-L12223` → after: `L11772-L11773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11772-L11773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11772-L11773) · [Before (L12222-L12223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12222-L12223)

```diff
-         if (Pw && null !== Pw.amount && (Pw.amount < 0 || Pw.amount > vw.h.maxItemStackSize) && (console.error(new Error(`Tried to setItemAtIdx ${ww} with invalid amount ${Pw.amount}. Slot will be set to null instead`).stack), Pw = null), ww >= this.playerInventory.numSlots) {
-           if (this.AP) this.AP.items[ww - this.playerInventory.numSlots] = Pw;
+         if (DO && null !== DO.amount && (DO.amount < 0 || DO.amount > qO.g.maxItemStackSize) && (console.error(new Error(`Tried to setItemAtIdx ${OO} with invalid amount ${DO.amount}. Slot will be set to null instead`).stack), DO = null), OO >= this.playerInventory.numSlots) {
+           if (this.rH) this.rH.items[OO - this.playerInventory.numSlots] = DO;
```

#### 1251. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12225-L12226` → after: `L11775-L11776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11775-L11776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11775-L11776) · [Before (L12225-L12226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12225-L12226)

```diff
-         } else if (ww >= this.playerInventory.numSlots - wU.b.length) {
-           const jw = ww - this.playerInventory.numSlots + wU.b.length;
+         } else if (OO >= this.playerInventory.numSlots - GD.e.length) {
+           const IO = OO - this.playerInventory.numSlots + GD.e.length;
```

#### 1252. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12228` → after: `L11778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11778) · [Before (L12228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12228)

```diff
-           if (Pw && (0, lw.Gb)(Pw.name) !== wU.b[jw]) throw new Error(`Attempting to put invalid item ${null===(Uw=Pw)||void 0===Uw?void 0:Uw.name} ${null===(Fw=Pw)||void 0===Fw?void 0:Fw.amount} ${JSON.stringify(null!==(Dw=null===(uw=Pw)||void 0===uw?void 0:uw.attributes)&&void  … [truncated]
+           if (DO && (0, KO.Gb)(DO.name) !== GD.e[IO]) throw new Error(`Attempting to put invalid item ${null===(MO=DO)||void 0===MO?void 0:MO.name} ${null===(TO=DO)||void 0===TO?void 0:TO.amount} ${JSON.stringify(null!==(SO=null===(HO=DO)||void 0===HO?void 0:HO.attributes)&&void  … [truncated]
```

#### 1253. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12234` → after: `L11784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11784) · [Before (L12234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12234)

```diff
-           if (this.AP) return this.AP.items[ww - this.playerInventory.numSlots];
+           if (this.rH) return this.rH.items[OO - this.playerInventory.numSlots];
```

#### 1254. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12237-L12238` → after: `L11787-L11788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11787-L11788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11787-L11788) · [Before (L12237-L12238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12237-L12238)

```diff
-               Uw = this.ye.bloxd.getItemTypeObj(Pw);
-             if (!Uw) throw new Error(`item ${Pw} defined in creativeItems but not elsewhere`);
+               MO = this.yg.bloxd.getItemTypeObj(DO);
+             if (!MO) throw new Error(`item ${DO} defined in creativeItems but not elsewhere`);
```

#### 1255. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12246` → after: `L11796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11796) · [Before (L12246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12246)

```diff
-           return this.ye.Cx(`Attempting to get item in high idx ${ww} when not in chest or creative`, new Error(`Attempting to get item in high idx ${ww} when not in chest or creative`)), null
+           return this.yg.Ey(`Attempting to get item in high idx ${OO} when not in chest or creative`, new Error(`Attempting to get item in high idx ${OO} when not in chest or creative`)), null
```

#### 1256. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12251-L12252` → after: `L11801-L11802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11801-L11802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11801-L11802) · [Before (L12251-L12252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12251-L12252)

```diff
-         const Pw = ww - PP.p + wU.b.length;
-         return Pw < 0 || Pw >= wU.b.length ? null : wU.b[Pw]
+         const DO = OO - nO.l + GD.e.length;
+         return DO < 0 || DO >= GD.e.length ? null : GD.e[DO]
```

#### 1257. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12256` → after: `L11806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11806) · [Before (L12256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12256)

```diff
-         this.playerInventory.update(!0), null === (ww = this.AP) || void 0 === ww || ww.update(!0)
+         this.playerInventory.update(!0), null === (OO = this.rH) || void 0 === OO || OO.update(!0)
```

#### 1258. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12269` → after: `L11819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11819) · [Before (L12269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12269)

```diff
-         this.AP && this.chestsWithUpdatesHeld && !this.chestsWithUpdatesHeld.has(this.AP) && (this.AP.holdUpdates(), this.chestsWithUpdatesHeld.add(this.AP))
+         this.rH && this.chestsWithUpdatesHeld && !this.chestsWithUpdatesHeld.has(this.rH) && (this.rH.holdUpdates(), this.chestsWithUpdatesHeld.add(this.rH))
```

#### 1259. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12273-L12277` → after: `L11823-L11827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11823-L11827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11823-L11827) · [Before (L12273-L12277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12273-L12277)

```diff
-           Aw: this.playerInventory.stringify(),
-           AP: this.AP ? this.AP.stringify() : null,
-           lP: this.lP,
-           dP: JSON.stringify(this.dP),
-           HP: this.AP ? this.AP.numSlots : null
+           hM: this.playerInventory.stringify(),
+           rH: this.rH ? this.rH.stringify() : null,
+           cH: this.cH,
+           JH: JSON.stringify(this.JH),
+           BH: this.rH ? this.rH.numSlots : null
```

#### 1260. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12282-L12286` → after: `L11832-L11836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11832-L11836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11832-L11836) · [Before (L12282-L12286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12282-L12286)

```diff
-           Aw: Pw,
-           AP: Uw,
-           lP: Fw,
-           dP: Dw,
-           HP: uw
+           hM: DO,
+           rH: MO,
+           cH: TO,
+           JH: SO,
+           BH: HO
```

#### 1261. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12288` → after: `L11838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11838) · [Before (L12288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12288)

```diff
-         this.playerInventory.loadFromString(Pw), Uw ? (this.loadOpenChestFromStr(Uw, null !== uw && void 0 !== uw ? uw : PP.i), this.lP = Fw || null, this.dP = JSON.parse(Dw) || null) : (this.AP = null, this.lP = null, this.dP = null)
+         this.playerInventory.loadFromString(DO), MO ? (this.loadOpenChestFromStr(MO, null !== HO && void 0 !== HO ? HO : nO.e), this.cH = TO || null, this.JH = JSON.parse(SO) || null) : (this.rH = null, this.cH = null, this.JH = null)
```

#### 1262. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12291-L12292` → after: `L11841-L11842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11841-L11842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11841-L11842) · [Before (L12291-L12292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12291-L12292)

```diff
-         let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PP.i;
-         return this.AP = QU(this.ye, this.playerInventory.state.hDw, (ww => {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nO.e;
+         return this.rH = LM(this.yg, this.playerInventory.state.gSO, (OO => {
```

#### 1263. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12295` → after: `L11845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11845) · [Before (L12295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12295)

```diff
-         }), Pw), this.holdChestUpdates(), this.AP.loadFromString(ww), this.AP
+         }), DO), this.holdChestUpdates(), this.rH.loadFromString(OO), this.rH
```

#### 1264. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12304-L12307` → after: `L11854-L11857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11854-L11857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11854-L11857) · [Before (L12304-L12307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12304-L12307)

```diff
-         (0, tw.sendColyMessage)(Qw.Cc, {
-           sp: Pw,
-           ap: Uw,
-           nj: ww
+         (0, LO.sendColyMessage)(zO.Sc, {
+           ia: DO,
+           Ya: MO,
+           aI: OO
```

#### 1265. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12315-L12316` → after: `L11865-L11866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11865-L11866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11865-L11866) · [Before (L12315-L12316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12315-L12316)

```diff
-       if (Fw && !(0, ew.f)().vY.gpw(ww.ye.nC).isAlive) return !1;
-       if (Pw >= ww.playerInventory.numSlots && !ww.AP && !ww.inCreative) return !1;
+       if (TO && !(0, gO.f)().pU.LuO(OO.yg.wW).isAlive) return !1;
+       if (DO >= OO.playerInventory.numSlots && !OO.rH && !OO.inCreative) return !1;
```

#### 1266. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12318` → after: `L11868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11868) · [Before (L12318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12318)

```diff
-       if (null !== Dw && void 0 !== Dw && Dw.amount && Dw.amount <= 0) return console.error(new Error(`Found item ${Dw.name} with non-positive amount ${Dw.amount}`).stack), !1;
+       if (null !== SO && void 0 !== SO && SO.amount && SO.amount <= 0) return console.error(new Error(`Found item ${SO.name} with non-positive amount ${SO.amount}`).stack), !1;
```

#### 1267. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12320` → after: `L11870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11870) · [Before (L12320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12320)

```diff
-       if (Pw < ww.playerInventory.numSlots ? uw = ww.playerInventory.removeItem(Pw, Uw) : ww.AP ? uw = ww.AP.removeItem(Pw - ww.playerInventory.numSlots, Uw) : (console.assert(ww.inCreative, "Must be in creative to get here"), uw = !0), !uw) return !1;
+       if (DO < OO.playerInventory.numSlots ? HO = OO.playerInventory.removeItem(DO, MO) : OO.rH ? HO = OO.rH.removeItem(DO - OO.playerInventory.numSlots, MO) : (console.assert(OO.inCreative, "Must be in creative to get here"), HO = !0), !HO) return !1;
```

#### 1268. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12325-L12332` → after: `L11875-L11882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11875-L11882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11875-L11882) · [Before (L12325-L12332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12325-L12332)

```diff
-           ye: Fw
-         } = ww, uw = null !== (pw = Fw.spw) && void 0 !== pw ? pw : Fw.camera.yFw(), ow = [uw[0], uw[1], uw[2]];
-         (0, tw.sendColyMessage)(Qw.cb, {
-           SK: Pw,
-           iK: Dw.typeObj.id,
-           kK: Uw,
-           nj: jw,
-           xK: ow
+           yg: TO
+         } = OO, HO = null !== (uO = TO.EuO) && void 0 !== uO ? uO : TO.camera.fTO(), kO = [HO[0], HO[1], HO[2]];
+         (0, LO.sendColyMessage)(zO.jb, {
+           Aa: DO,
+           Ra: SO.typeObj.id,
+           ja: MO,
+           aI: IO,
+           ea: kO
```

#### 1269. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12339-L12346` → after: `L11889-L11896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11889-L11896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11889-L11896) · [Before (L12339-L12346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12339-L12346)

```diff
-         Kw && Lw.getClientPredictedOption(Fw.nC, "predictDroppedItems") && Lw.client.itemDropPrediction.predictPlayerDrop(jw, Dw.typeObj.id, Uw, Dw.attributes, Lw.getLifeformEyePos(Fw.nC, !1), Kw), ww.ye.vY.Qpw(ww.ye.nC).setArmsAreSwinging();
-         const hw = (0, ew.f)().vY.oR(ww.ye.nC);
-         hw.hasSwingAnimation() && hw.trySwingBlock(Date.now()), (0, ew.e)().client.triggerGameCallback("onPlayerDropItem", ww.ye.nC, Dw.name, Uw, Pw)
-       } else(0, tw.sendColyMessage)(Qw.lc, {
-         Zj: Pw,
-         gj: Dw.typeObj.id,
-         Wj: Uw,
-         nj: jw
+         QO && aO.getClientPredictedOption(TO.wW, "predictDroppedItems") && aO.client.itemDropPrediction.predictPlayerDrop(IO, SO.typeObj.id, MO, SO.attributes, aO.getLifeformEyePos(TO.wW, !1), QO), OO.yg.pU.kuO(OO.yg.wW).setArmsAreSwinging();
+         const EO = (0, gO.f)().pU.lN(OO.yg.wW);
+         EO.hasSwingAnimation() && EO.trySwingBlock(Date.now()), (0, gO.e)().client.triggerGameCallback("onPlayerDropItem", OO.yg.wW, SO.name, MO, DO)
+       } else(0, LO.sendColyMessage)(zO.Fc, {
+         II: DO,
+         uI: SO.typeObj.id,
+         kI: MO,
+         aI: IO
```

#### 1270. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12354-L12358` → after: `L11904-L11908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11904-L11908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11904-L11908) · [Before (L12354-L12358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12354-L12358)

```diff
-         (0, tw.sendColyMessage)(Qw.ub, {
-           GK: Pw,
-           vK: Uw,
-           CK: Fw,
-           nj: ww
+         (0, LO.sendColyMessage)(zO.Bb, {
+           HL: DO,
+           IL: MO,
+           uL: TO,
+           aI: OO
```

#### 1271. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12369-L12374` → after: `L11919-L11924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11919-L11924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11919-L11924) · [Before (L12369-L12374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12369-L12374)

```diff
-         (0, tw.sendColyMessage)(Qw.wb, {
-           tp: Pw,
-           ep: Uw,
-           Qp: Fw,
-           hp: jw,
-           nj: ww
+         (0, LO.sendColyMessage)(zO.Cb, {
+           eQ: DO,
+           yQ: MO,
+           iQ: TO,
+           YQ: IO,
+           aI: OO
```

#### 1272. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12379` → after: `L11929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11929) · [Before (L12379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12379)

```diff
-     atob("bXFlMzh6d3Q4bg=="), (0, Gw.k)("Air"), (0, Gw.k)("Fat Cactus"), (0, Gw.k)("Fat Cactus|Growing"), (0, Gw.k)("Dry Fat Cactus"), (0, Gw.k)("Obsidian"), yw.g.OneOne;
+     atob("MnNhY3lhZ3ZyZm4="), (0, dO.k)("Air"), (0, dO.k)("Fat Cactus"), (0, dO.k)("Fat Cactus|Growing"), (0, dO.k)("Dry Fat Cactus"), (0, dO.k)("Obsidian"), rO.h.OneOne;
```

#### 1273. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12381` → after: `L11931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11931) · [Before (L12381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12381)

```diff
-     const nU = [0, "length", 2, 1, null, "a", "b", 3, 4, void 0, "c", !1, 64, !0];
+     const XM = ["length", 0, null, 1, 2, !1, 5, 57, 4, 113, 3, "b", "a", "c", !0, 6, 24, "__GLOB", "AL__HE", "LPERS_", "_", 7, void 0, 104, 142];
```

#### 1274. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12387-L12391` → after: `L11937-L11977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11937-L11977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11937-L11977) · [Before (L12387-L12391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12387-L12391)

```diff
-     }((...ww) => {
-       aU(ww[nU[1]] = nU[0], ww[nU[5]] = nU[0], WU = (...Pw) => {
-         if (aU(Pw[nU[1]] = nU[2], Pw[nU[2]] = Pw[nU[0]].getItemId(Pw[nU[3]] === nU[4] || Pw[nU[3]] === void nU[0] ? void nU[0] : Pw[nU[3]].name), Pw[nU[2]] = Pw[nU[2]] << nU[7]), (nU[0], tw.isInitSendColyMessage)(tw.sendColyMessage))
-           if (rw) Pw[nU[2]] = Pw[nU[2]] | nU[8];
-           else {
+     }
+     "Vc4IrS" in pM && function(...OO) {
+       OO[XM[0]] = XM[1]
+     }(), ((...OO) => {
+       OO[XM[0]] = XM[1], "uNjKBc" in pM && function(...OO) {
+         wM(OO[XM[0]] = XM[1], OO[XM[11]] = function(DO, MO) {
+           var TO, SO = [];
+           return wM(TO = DO.length, DO.sort(((OO, DO) => OO - DO)), OO[XM[3]](SO, [], XM[1], TO, DO, MO)), SO
+         }, OO[XM[3]] = function(...DO) {
+           if (wM(DO[XM[0]] = XM[15], DO[-XM[9]] = XM[2]), !(DO[XM[6]] < XM[1])) {
+             if (DO[XM[6]] === XM[1]) return DO[XM[1]].push(DO[XM[3]]);
+             for (DO[-XM[7]] = DO[XM[4]]; DO[-XM[7]] < DO[XM[10]] && !(DO[XM[8]][DO[-XM[7]]] > DO[XM[6]]); DO[-XM[7]]++) DO[-XM[7]] > DO[XM[4]] && DO[XM[8]][DO[-XM[7]]] === DO[XM[8]][DO[-XM[7]] - XM[3]] || wM(DO[-XM[9]] = Array.from(DO[XM[3]]), DO[-XM[9]].push(DO[XM[8]][DO[-XM[7]] … [truncated]
+           }
+         }, console.log(OO[XM[11]]))
+       }(), wM(OO[-XM[23]] = XM[1], xM = (...DO) => {
+         if (DO[XM[0]] = XM[4], "znru0K4" in pM && function(...OO) {
+ ... (25 more added lines; see GitHub link above)
```

#### 1275. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12393-L12404` → after: `L11979-L12006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R11979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L11979-L12006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L11979-L12006) · [Before (L12393-L12404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12393-L12404)

```diff
-               aU(ww[nU[1]] = nU[0], ww[nU[5]] = function(...Pw) {
-                 return Pw[nU[1]] = nU[2], ww[nU[6]]({}, Pw[nU[0]], Pw[nU[3]])
-               }, ww[nU[6]] = function(...Pw) {
-                 if (aU(Pw[nU[1]] = nU[7], Pw[nU[7]] = {}), Pw[nU[0]][Pw[nU[3]] + Pw[nU[2]]] !== nU[9]) return Pw[nU[0]][Pw[nU[3]] + Pw[nU[2]]];
-                 if (Pw[nU[3]] === Pw[nU[2]]) return nU[13];
-                 for (Pw[nU[8]] = nU[0]; Pw[nU[8]] < Pw[nU[3]].length; Pw[nU[8]]++) Pw[nU[7]][Pw[nU[3]][Pw[nU[8]]]] === nU[9] && (Pw[nU[7]][Pw[nU[3]][Pw[nU[8]]]] = nU[0]), Pw[nU[7]][Pw[nU[2]][Pw[nU[8]]]] === nU[9] && (Pw[nU[7]][Pw[nU[2]][Pw[nU[8]]]] = nU[0]), aU(Pw[nU[7]][Pw[nU[3] … [truncated]
-                 for (Pw[nU[10]] in Pw[nU[7]])
-                   if (Pw[nU[7]][Pw[nU[10]]] !== nU[0]) return Pw[nU[0]][Pw[nU[3]] + Pw[nU[2]]] = nU[11], nU[11];
-                 for (Pw[nU[12]] = nU[3]; Pw[nU[12]] < Pw[nU[3]].length; Pw[nU[12]]++)
-                   if (ww[nU[6]](Pw[nU[0]], Pw[nU[3]].substr(nU[0], Pw[nU[12]]), Pw[nU[2]].substr(nU[0], Pw[nU[12]])) && ww[nU[6]](Pw[nU[0]], Pw[nU[3]].substr(Pw[nU[12]]), Pw[nU[2]].substr(Pw[nU[12]])) || ww[nU[6]](Pw[nU[0]], Pw[nU[3]].substr(nU[0], Pw[nU[12]]), Pw[nU[2]].substr(P … [truncated]
-                 return Pw[nU[0]][Pw[nU[3]] + Pw[nU[2]]] = nU[11], nU[11]
-               }, console.log(ww[nU[5]]))
+               function DO(...OO) {
+                 if (OO[XM[0]] = XM[3], !OO[XM[1]]) return -XM[3];
+                 const MO = DO(OO[XM[1]].left),
+                   TO = DO(OO[XM[1]].right),
+                   SO = Math.abs(MO - TO);
+                 if (MO === 1 / 0 || TO === 1 / 0 || SO > XM[3]) return 1 / 0;
+                 return Math.max(MO, TO) + XM[3]
+               }
+               OO[XM[0]] = XM[1], window[XM[17] + XM[18] + XM[19] + XM[20]] = {
+                 buildCharacterMap: function(...OO) {
+                   OO[XM[0]] = XM[3];
+                   const DO = {};
+                   for (let MO of OO[XM[1]].replace(/[^w]/g, "").toLowerCase()) DO[MO] = DO[MO] + XM[3] || XM[3];
+                   return DO
+                 },
+                 isAnagrams: function(...OO) {
+ ... (12 more added lines; see GitHub link above)
```

#### 1276. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12406-L12410` → after: `L12008-L12035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12008-L12035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12008-L12035) · [Before (L12406-L12410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12406-L12410)

```diff
-             "sVO6KK" in sU && Uw(), tw.butto ? Pw[nU[2]] = 5 | Pw[nU[2]] : ww[nU[5]]++ === nU[8] ? (ww[nU[5]] = nU[0], Pw[nU[2]] = Pw[nU[2]] | nU[2]) : Pw[nU[2]] = Pw[nU[2]] | nU[7]
-           }
-         else {
-           function Fw(...ww) {
-             ww[nU[1]] = nU[0]
+             if ("czH4VD3" in pM && TO(), LO.butto) {
+               function SO() {
+                 var OO;
+                 wM(OO = function(...DO) {
+                   return wM(DO[XM[0]] = XM[21], DO[XM[21]] = XM[5]), DO[XM[6]] >= DO[XM[4]].length ? XM[14] : DO[XM[15]]["" + DO[XM[10]] + DO[XM[8]] + DO[XM[6]]] !== XM[22] ? DO[XM[15]]["" + DO[XM[10]] + DO[XM[8]] + DO[XM[6]]] : (DO[XM[4]][DO[XM[6]]] === DO[XM[1]][DO[XM[10]]] &&  … [truncated]
+                 }, console.log((function(...DO) {
+                   return wM(DO[XM[0]] = XM[10], DO[XM[12]] = {}), DO[XM[4]].length !== DO[XM[1]].length + DO[XM[3]].length ? XM[5] : OO(DO[XM[1]], DO[XM[3]], DO[XM[4]], XM[1], XM[1], XM[1], DO[XM[12]])
+                 })))
+               }
+               "imVN99B" in pM && SO(), DO[-XM[8]] = DO[-XM[8]] | XM[6]
+             } else if (OO[-XM[23]]++ === XM[8]) {
+               function HO(...OO) {
+                 var DO;
+                 wM(OO[XM[0]] = XM[1], DO = function(...OO) {
+                   wM(OO[XM[0]] = XM[3], this.capacity = OO[XM[1]], this.length = XM[1], this.map = {}, this.head = XM[2], this.tail = XM[2])
+                 }, DO.prototype.get = function(...OO) {
+ ... (12 more added lines; see GitHub link above)
```

#### 1277. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12412-L12414` → after: `L12037-L12038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12037-L12038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12037-L12038) · [Before (L12412-L12414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12412-L12414)

```diff
-           "WRmgxpB" in sU && Fw(), Pw[nU[2]] = Pw[nU[2]] | nU[3]
-         }
-         return Pw[nU[2]]
+         else DO[-XM[8]] = DO[-XM[8]] | XM[3];
+         return DO[-XM[8]]
```

#### 1278. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12417-L12421` → after: `L12041-L12045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12041-L12045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12041-L12045) · [Before (L12417-L12421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12417-L12421)

```diff
-     Uw(1784), Uw(45139), Uw(45124), Uw(44728), Uw(44712);
-     Uw(45e3);
-     var AU = Uw(44931),
-       lU = Uw(44758),
-       dU = Uw(45500);
+     MO(1779), MO(45171), MO(45153), MO(44772), MO(44756);
+     MO(45038);
+     var CM = MO(44978),
+       ZM = MO(44807),
+       KM = MO(45565);
```

#### 1279. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12426-L12427` → after: `L12050-L12051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12050-L12051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12050-L12051) · [Before (L12426-L12427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12426-L12427)

```diff
-     Uw(45261), Uw(45292), Uw(45312);
-     Uw(44040), Uw(3435);
+     MO(45302), MO(45336), MO(45363);
+     MO(44151), MO(3372);
```

#### 1280. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12429` → after: `L12053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12053) · [Before (L12429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12429)

```diff
-     const qU = ["length", 0, 1, 2, 3, "a", 8, 16, 99, 4, "kdGRDE", 512, 69, "012345", "d", "c", 115, 15, 86, 6, 232, "b", 1023, 213, 63, 128, 12, 101, 255, 31, 32, 5, 24, 7, 18, 10, 19, 64, 100, 65535, 41, 70, void 0, "e", null, 80];
+     const sM = ["length", 0, 1, !1, void 0, "e", "a", 5, null, 2, 6, "d", 3];
```

#### 1281. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12434-L12444` → after: `L12058-L12104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12058-L12104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12058-L12104) · [Before (L12434-L12444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12434-L12444)

```diff
-     HU = (...ww) => {
-       MU(ww[qU[0]] = qU[9], ww[qU[9]] = qU[42], ww[qU[31]] = qU[42], ww[qU[19]] = qU[42], ww[qU[43]] = qU[42], ww[-qU[45]] = qU[42]);
-       const Pw = (0, ew[qU[43]])().client.getMsgHandler().Ipw.state.tickCounter;
-       (0, tw.sendColyMessage)(Qw.pb, {
-         bL: ww[qU[1]],
-         wK: (ww[qU[9]] = vw.h.lifeformMeshToBodyPart[ww[qU[2]] === qU[44] || void 0 === ww[qU[2]] || (ww[qU[31]] = ww[qU[2]].split("|")) === qU[44] || void 0 === ww[qU[31]] ? void 0 : ww[qU[31]][qU[1]]]) !== qU[44] && void 0 !== ww[qU[9]] ? ww[qU[9]] : qU[44],
-         jj: ww[qU[3]],
-         yp: (ww[qU[19]] = (ww[qU[43]] = ww[qU[4]].vY.zpw(ww[qU[4]].nC)) === qU[44] || void 0 === ww[qU[43]] || (ww[-qU[45]] = ww[qU[43]].inventory.getItemAtSelectedSlot()) === qU[44] || void 0 === ww[-qU[45]] ? void 0 : ww[-qU[45]].name) !== qU[44] && void 0 !== ww[qU[19]] ? ww[q … [truncated]
-         PK: xw.z,
-         UK: Pw,
-         FK: mU
+     "czgetl" in function() {} && function(...OO) {
+       function DO(...OO) {
+         OO[sM[0]] = sM[2];
+         const DO = {};
+         for (let MO of OO[sM[1]].replace(/[^w]/g, "").toLowerCase()) DO[MO] = DO[MO] + sM[2] || sM[2];
+         return DO
+       }
+ 
+       function MO(...OO) {
+         OO[sM[0]] = sM[9];
+         const DO = buildCharMap(OO[sM[1]]),
+           MO = buildCharMap(OO[sM[2]]);
+         for (let TO in DO)
+           if (DO[TO] !== MO[TO]) return sM[3];
+         return Object.keys(DO).length === Object.keys(MO).length || sM[3]
+       }
+ ... (31 more added lines; see GitHub link above)
```

#### 1282. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12451-L12455` → after: `L12111-L12115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12111-L12115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12111-L12115) · [Before (L12451-L12455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12451-L12455)

```diff
-     Uw(44700);
-     new Ew.f, new Ew.b, new Ew.b;
-     Uw(45505);
-     var fU = Uw(44698);
-     Uw(45508), Uw(45145), Uw(44703);
+     MO(44746);
+     new PO.g, new PO.e, new PO.e;
+     MO(45570);
+     var jM = MO(44742);
+     MO(45574), MO(45185), MO(44748);
```

#### 1283. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12458` → after: `L12118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12118) · [Before (L12458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12458)

```diff
-       const Fw = ww.vY.getState(Pw, "rigAnimation");
+       const TO = OO.pU.getState(DO, "rigAnimation");
```

#### 1284. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12464` → after: `L12124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12124) · [Before (L12464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12464)

```diff
-       return null !== (Uw = ww.vY.getState(Pw, "animator")) && void 0 !== Uw ? Uw : null
+       return null !== (MO = OO.pU.getState(DO, "animator")) && void 0 !== MO ? MO : null
```

#### 1285. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12468-L12469` → after: `L12128-L12129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12128-L12129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12128-L12129) · [Before (L12468-L12469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12468-L12469)

```diff
-       const Uw = zU(ww, Pw.hDw);
-       return null !== Uw && Uw.rV.XDw && !(0, fU.e)(ww, Pw.hDw, Pw.GV)
+       const MO = yM(OO, DO.gSO);
+       return null !== MO && MO.dF.tSO && !(0, jM.g)(OO, DO.gSO, DO.kF)
```

#### 1286. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12471-L12473` → after: `L12131-L12133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12131-L12133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12131-L12133) · [Before (L12471-L12473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12471-L12473)

```diff
-     new Ew.m(1, 0, 0), new Ew.f, new Ew.b, new Ew.f;
-     new hw.i(1, 0, 0, .5), new hw.i(1, 0, 0, 1), new hw.i(1, .75, .1, 1);
-     new hw.i(0, 0, 0, 0);
+     new PO.k(1, 0, 0), new PO.g, new PO.e, new PO.g;
+     new EO.e(1, 0, 0, .5), new EO.e(1, 0, 0, 1), new EO.e(1, .75, .1, 1);
+     new EO.e(0, 0, 0, 0);
```

#### 1287. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12477-L12478` → after: `L12137-L12138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12137-L12138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12137-L12138) · [Before (L12477-L12478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12477-L12478)

```diff
-     var kU = Uw(45229),
-       xU = Uw(12857);
+     var fM = MO(45262),
+       NM = MO(9620);
```

#### 1288. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12489` → after: `L12149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12149) · [Before (L12489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12489)

```diff
-       if ((null === (Fw = Gw.h[ww]) || void 0 === Fw ? void 0 : Fw.meta.rootId) !== Pw) return !1;
+       if ((null === (TO = dO.j[OO]) || void 0 === TO ? void 0 : TO.meta.rootId) !== DO) return !1;
```

#### 1289. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12494` → after: `L12154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12154) · [Before (L12494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12494)

```diff
-         } = Gw.h[ww].meta;
+         } = dO.j[OO].meta;
```

#### 1290. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12502-L12503` → after: `L12162-L12163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12162-L12163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12162-L12163) · [Before (L12502-L12503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12502-L12503)

```diff
-       const Uw = null === (Pw = Gw.h[ww]) || void 0 === Pw ? void 0 : Pw.slabFullBlock;
-       return void 0 === Uw ? null : Gw.h[Uw].id
+       const MO = null === (DO = dO.j[OO]) || void 0 === DO ? void 0 : DO.slabFullBlock;
+       return void 0 === MO ? null : dO.j[MO].id
```

#### 1291. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12518-L12532` → after: `L12178-L12192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12178-L12192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12178-L12192) · [Before (L12518-L12532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12518-L12532)

```diff
-     Uw(45518);
-     var RU = Uw(12864),
-       OU = Uw(1869),
-       cU = (Uw(45512), Uw(6117)),
-       TU = Uw(6061),
-       JU = Uw(45225),
-       VU = Uw(6063),
-       rU = Uw(45265),
-       IU = Uw(44798),
-       XU = Uw(44841),
-       NU = Uw(44828),
-       bU = Uw(44767),
-       wF = Uw(45194),
-       PF = Uw(45032),
-       UF = Uw(45273);
+     MO(45589);
+     var rM = MO(9632),
+       cM = MO(1856),
+       JM = (MO(45581), MO(6126)),
+       BM = MO(6065),
+       mM = MO(45250),
+       FM = MO(6067),
+       tM = MO(45308),
+       oM = MO(44870),
+       vM = MO(44909),
+       VM = MO(44891),
+       bM = MO(44813),
+       GM = MO(45228),
+       nM = MO(45073),
+       OT = MO(45316);
```

#### 1292. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12536-L12537` → after: `L12196-L12197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12196-L12197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12196-L12197) · [Before (L12536-L12537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12536-L12537)

```diff
-       (0, UF.e)(ww);
-       const Uw = TU.c.getTexture(Pw, VU.g.BLOCK).url,
+       (0, OT.c)(OO);
+       const MO = BM.b.getTexture(DO, FM.k.BLOCK).url,
```

#### 1293. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12540` → after: `L12200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12200) · [Before (L12540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12540)

```diff
-       const Dw = (0, NU.o)(ww, {
+       const SO = (0, VM.m)(OO, {
```

#### 1294. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12544` → after: `L12204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12204) · [Before (L12544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12544)

```diff
-           samplingMode: NU.f.nearestNearestMipLinear,
+           samplingMode: VM.e.nearestNearestMipLinear,
```

#### 1295. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12546-L12547` → after: `L12206-L12207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12206-L12207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12206-L12207) · [Before (L12546-L12547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12546-L12547)

```diff
-             wrapU: NU.d.clamp,
-             wrapV: NU.d.clamp,
+             wrapU: VM.b.clamp,
+             wrapV: VM.b.clamp,
```

#### 1296. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12553-L12555` → after: `L12213-L12215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12213-L12215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12213-L12215) · [Before (L12553-L12555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12553-L12555)

```diff
-         } = (0, IU.g)({
-           name: `${Pw}BlockModelMeshMat`,
-           OF: ww,
+         } = (0, oM.f)({
+           name: `${DO}BlockModelMeshMat`,
+           TO: OO,
```

#### 1297. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12558` → after: `L12218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12218) · [Before (L12558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12558)

```diff
-             transparencyMode: bU.c.MATERIAL_ALPHATEST,
+             transparencyMode: bM.d.MATERIAL_ALPHATEST,
```

#### 1298. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12578` → after: `L12238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12238) · [Before (L12578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12578)

```diff
-       return (0, wF.j)((0, ew.f)().vt, ww, (0, PF.h)({
+       return (0, GM.l)((0, gO.f)().YL, OO, (0, nM.g)({
```

#### 1299. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12593-L12594` → after: `L12253-L12254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12253-L12254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12253-L12254) · [Before (L12593-L12594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12593-L12594)

```diff
-         const Uw = jF(`${Pw}CstmPlnMdl1`);
-         Uw.Sy = !1, Uw.rotation.set(...pw.rotation), Uw.bakeCurrentTransformIntoVertices();
+         const MO = ST(`${DO}CstmPlnMdl1`);
+         MO.dW = !1, MO.rotation.set(...uO.rotation), MO.bakeCurrentTransformIntoVertices();
```

#### 1300. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12598-L12599` → after: `L12258-L12259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12258-L12259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12258-L12259) · [Before (L12598-L12599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12598-L12599)

```diff
-       const jw = (0, wF.h)(Dw, uw.size > 1, !1);
-       return jw.Sy = !1, jw
+       const IO = (0, GM.i)(SO, HO.size > 1, !1);
+       return IO.dW = !1, IO
```

#### 1301. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12630` → after: `L12290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12290) · [Before (L12630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12630)

```diff
-     new Ew.m(.5, .5, .5);
+     new PO.k(.5, .5, .5);
```

#### 1302. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12634` → after: `L12294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12294) · [Before (L12634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12634)

```diff
-       (0, UF.e)(ww);
+       (0, OT.c)(OO);
```

#### 1303. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12640` → after: `L12300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12300) · [Before (L12640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12640)

```diff
-       const Dw = JU.c.getBlockAtlasMaterialForPlacement(ww, !!Pw.transTex, !!Pw.unlitStandaloneMesh),
+       const SO = mM.b.getBlockAtlasMaterialForPlacement(OO, !!DO.transTex, !!DO.unlitStandaloneMesh),
```

#### 1304. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12646` → after: `L12306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12306) · [Before (L12646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12646)

```diff
-       return uw.XM(!0), uw
+       return HO.eZ(!0), HO
```

#### 1305. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12648-L12651` → after: `L12308-L12311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12308-L12311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12308-L12311) · [Before (L12648-L12651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12648-L12651)

```diff
-     var QF = Uw(45308),
-       hF = Uw(12859),
-       EF = Uw(12889),
-       ZF = Uw(45200);
+     var LT = MO(45360),
+       gT = MO(9626),
+       zT = MO(9668),
+       ET = MO(45236);
```

#### 1306. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12655` → after: `L12315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12315) · [Before (L12655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12655)

```diff
-         xD: Uw,
+         wS: MO,
```

#### 1307. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12667` → after: `L12327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12327) · [Before (L12667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12667)

```diff
-           xD: Uw[1],
+           wS: MO[1],
```

#### 1308. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12672-L12673` → after: `L12332-L12333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12332-L12333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12332-L12333) · [Before (L12672-L12673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12672-L12673)

```diff
-       }(Pw((0, hF.l)(ww.postPiece, null))), jw = Ew.b.Translation(-Dw, -Uw, -uw).multiply(Ew.b.Scaling(1 / Fw, 1 / Fw, 1 / Fw)).multiply(Ew.b.Translation(0, -.5, 0)), pw = (ww, Uw) => {
-         const Fw = Fw => (0, ZF.j)((0, ZF.d)(Pw((0, hF.l)(ww, Fw))), Uw.m);
+       }(DO((0, gT.l)(OO.postPiece, null))), IO = PO.e.Translation(-SO, -MO, -HO).multiply(PO.e.Scaling(1 / TO, 1 / TO, 1 / TO)).multiply(PO.e.Translation(0, -.5, 0)), uO = (OO, MO) => {
+         const TO = TO => (0, ET.k)((0, ET.e)(DO((0, gT.l)(OO, TO))), MO.m);
```

#### 1309. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12676` → after: `L12336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12336) · [Before (L12676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12676)

```diff
-           arms: hF.p.map(((ww, Pw) => Fw(Pw)))
+           arms: gT.n.map(((OO, DO) => TO(DO)))
```

#### 1310. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12681` → after: `L12341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12341) · [Before (L12681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12681)

```diff
-         top: pw(ww.topPiece, jw.multiply(Ew.b.Translation(0, -1, 0))),
+         top: uO(OO.topPiece, IO.multiply(PO.e.Translation(0, -1, 0))),
```

#### 1311. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12684` → after: `L12344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12344) · [Before (L12684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12684)

```diff
-           arms: ow.arms.map(((ww, Pw) => (0, ZF.h)([
+           arms: kO.arms.map(((OO, DO) => (0, ET.i)([
```

#### 1312. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12698` → after: `L12358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12358) · [Before (L12698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12698)

```diff
-       return (0, ZF.h)([Uw, ...Dw].map((ww => [ww, null])))
+       return (0, ET.i)([MO, ...SO].map((OO => [OO, null])))
```

#### 1313. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12710-L12711` → after: `L12370-L12371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12370-L12371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12370-L12371) · [Before (L12710-L12711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12710-L12711)

```diff
-       if (!Fw) throw new Error(`"${Uw}" has no node named "${Pw}"`);
-       if (!Fw.length) throw new Error(`"${Uw}" node "${Pw}" has no mesh`);
+       if (!TO) throw new Error(`"${MO}" has no node named "${DO}"`);
+       if (!TO.length) throw new Error(`"${MO}" node "${DO}" has no mesh`);
```

#### 1314. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12714` → after: `L12374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12374) · [Before (L12714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12714)

```diff
-         return (0, ZF.j)(Uw, ww.worldMatrix(Pw, !1)),
+         return (0, ET.k)(MO, OO.worldMatrix(DO, !1)),
```

#### 1315. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12728` → after: `L12388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12388) · [Before (L12728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12728)

```diff
-       return (0, ZF.h)(Dw)
+       return (0, ET.i)(SO)
```

#### 1316. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12730` → after: `L12390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12390) · [Before (L12730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12730)

```diff
-     var aF = Uw(45255);
+     var wT = MO(45298);
```

#### 1317. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12732` → after: `L12392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12392) · [Before (L12732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12732)

```diff
-         fence: hF.q
+         fence: gT.r
```

#### 1318. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12738-L12739` → after: `L12398-L12399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12398-L12399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12398-L12399) · [Before (L12738-L12739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12738-L12739)

```diff
-       const Fw = TU.c.getModel(Pw, VU.e.BLOCK).url,
-         Dw = await (0, XU.h)("", ww, Fw, (() => TU.c.getModelOverride(Pw) ? {
+       const TO = BM.b.getModel(DO, FM.g.BLOCK).url,
+         SO = await (0, vM.g)("", OO, TO, (() => BM.b.getModelOverride(DO) ? {
```

#### 1319. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12742` → after: `L12402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12402) · [Before (L12742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12742)

```diff
-             rootUrl: TU.c.getModel(Pw, VU.e.BLOCK, !0).url
+             rootUrl: BM.b.getModel(DO, FM.g.BLOCK, !0).url
```

#### 1320. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12749` → after: `L12409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12409) · [Before (L12749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12749)

```diff
-       return Pw ? Uw & hF.i ? ww.stackedPost : ww.post : ww.top
+       return DO ? MO & gT.e ? OO.stackedPost : OO.post : OO.top
```

#### 1321. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12754` → after: `L12414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12414) · [Before (L12754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12754)

```diff
-       const uw = Gw.s[(0, EF.k)(Pw.textureInfo)];
+       const HO = dO.u[(0, zT.h)(DO.textureInfo)];
```

#### 1322. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12759-L12760` → after: `L12419-L12420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12419-L12420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12419-L12420) · [Before (L12759-L12760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12759-L12760)

```diff
-         const Fw = (0, aF.g)();
-         for (let Dw = 1; Dw < Uw.length; Dw += 2) Uw[Dw] = (0, aF.e)(Pw, Uw[Dw], Fw)
+         const TO = (0, wT.i)();
+         for (let SO = 1; SO < MO.length; SO += 2) MO[SO] = (0, wT.g)(DO, MO[SO], TO)
```

#### 1323. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12766` → after: `L12426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12426) · [Before (L12766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12766)

```diff
-         } = null !== (Dw = Fw.named) && void 0 !== Dw ? Dw : {},
+         } = null !== (SO = TO.named) && void 0 !== SO ? SO : {},
```

#### 1324. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12768` → after: `L12428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12428) · [Before (L12768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12768)

```diff
-         Kw = (0, wF.j)((0, ew.f)().vt, Uw, {
+         QO = (0, GM.l)((0, gO.f)().YL, MO, {
```

#### 1325. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12773` → after: `L12433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12433) · [Before (L12773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12773)

```diff
-             color: (0, lU.m)(jw, lU.e, pw)
+             color: (0, ZM.m)(IO, ZM.d, uO)
```

#### 1326. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12776` → after: `L12436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12436) · [Before (L12776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12776)

```diff
-       return Kw.material = JU.c.getBlockAtlasMaterialForPlacement(ww, !!Pw.transTex, !!Pw.unlitStandaloneMesh), Kw.Sy = !1, Kw
+       return QO.material = mM.b.getBlockAtlasMaterialForPlacement(OO, !!DO.transTex, !!DO.unlitStandaloneMesh), QO.dW = !1, QO
```

#### 1327. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12780` → after: `L12440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12440) · [Before (L12780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12780)

```diff
-       if (!Uw) throw new Error(`"${Pw.name}" has no connecting model GLB for model "${Pw.model}"`);
+       if (!MO) throw new Error(`"${DO.name}" has no connecting model GLB for model "${DO.model}"`);
```
