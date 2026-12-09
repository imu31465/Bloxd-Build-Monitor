# Changed — Bundle Modifications Report (Part 152 / 168)

- **Updated at**: `2026-12-09T10:25 JST`
- **Part**: `152 / 168` (**400** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 151](part-151.md) · [Part 153 →](part-153.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (i61msn.7a9e44af → pj3onf.6e808522 · continued)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (174 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab)

#### 55. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L768` → after: `L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L768) · [Before (L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L768)

```diff
-           furthestStep: null !== (RP = JP.ladder.furthest) && void 0 !== RP ? RP : void 0,
+           furthestStep: null !== (je = Qe.ladder.furthest) && void 0 !== je ? je : void 0,
```

#### 56. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L794` → after: `L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L794) · [Before (L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L794)

```diff
-           AP = null !== (PP = null === (JP = this.currentStay) || void 0 === JP ? void 0 : JP.playableAtMs) && void 0 !== PP ? PP : null;
+           le = null !== (ee = null === (Qe = this.currentStay) || void 0 === Qe ? void 0 : Qe.playableAtMs) && void 0 !== ee ? ee : null;
```

#### 57. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L801-L802` → after: `L801-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L801-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L801-L802) · [Before (L801-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L801-L802)

```diff
-         this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(AP.q.frustration, {
-           signal: HJ.f.indexOf(PP)
+         this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(le.l.frustration, {
+           signal: pQ.e.indexOf(ee)
```

#### 58. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L814` → after: `L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L814) · [Before (L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L814)

```diff
-         if (0 === this.moveSubscriptions.length && (null !== (PP = null === (JP = this.currentStay) || void 0 === JP ? void 0 : JP.ladder.furthestStepIndex) && void 0 !== PP ? PP : 1 / 0) < YJ) {
+         if (0 === this.moveSubscriptions.length && (null !== (ee = null === (Qe = this.currentStay) || void 0 === Qe ? void 0 : Qe.ladder.furthestStepIndex) && void 0 !== ee ? ee : 1 / 0) < gQ) {
```

#### 59. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L818` → after: `L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L818) · [Before (L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L818)

```diff
-           this.moveSubscriptions = [lJ.m.subscribe("usedKeyboard", PP), lJ.m.subscribe("stickMoved", PP)]
+           this.moveSubscriptions = [YQ.i.subscribe("usedKeyboard", ee), YQ.i.subscribe("stickMoved", ee)]
```

#### 60. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L822` → after: `L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L822) · [Before (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L822)

```diff
-         for (const PP of this.moveSubscriptions) lJ.m.unsubscribe(PP);
+         for (const ee of this.moveSubscriptions) YQ.i.unsubscribe(ee);
```

#### 61. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L831` → after: `L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L831) · [Before (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L831)

```diff
-       return null !== (JP = OJ.find((JP => PP.includes(JP)))) && void 0 !== JP ? JP : "none"
+       return null !== (Qe = LQ.find((Qe => ee.includes(Qe)))) && void 0 !== Qe ? Qe : "none"
```

#### 62. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L885` → after: `L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L885) · [Before (L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L885)

```diff
-             return XJ(JP.lastHitchAtMs, PP.nowMs, 15e3) && fP.push("quit_after_hitch"), XJ(JP.lastDeathAtMs, PP.nowMs, 15e3) && fP.push("quit_after_death"), PP.loading ? fP.push("quit_during_load") : "page" !== PP.quitFrom || PP.inGame && !PP.menuOpen || fP.push("quit_in_menu"),  … [truncated]
+             return UQ(Qe.lastHitchAtMs, ee.nowMs, 15e3) && Me.push("quit_after_hitch"), UQ(Qe.lastDeathAtMs, ee.nowMs, 15e3) && Me.push("quit_after_death"), ee.loading ? Me.push("quit_during_load") : "page" !== ee.quitFrom || ee.inGame && !ee.menuOpen || Me.push("quit_in_menu"),  … [truncated]
```

#### 63. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L889` → after: `L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L889) · [Before (L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L889)

```diff
-             return XJ(JP.lastDeathAtMs, PP, 1e4) || XJ(null !== (RP = JP.lastErrorAtMs) && void 0 !== RP ? RP : null, PP, 1e4)
+             return UQ(Qe.lastDeathAtMs, ee, 1e4) || UQ(null !== (je = Qe.lastErrorAtMs) && void 0 !== je ? je : null, ee, 1e4)
```

#### 64. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L900-L901` → after: `L900-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L900-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L900-L901) · [Before (L900-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L900-L901)

```diff
-         JP.includes("quit_during_load") && (AP.last_load_step = null !== (fP = this.lastLoadStep) && void 0 !== fP ? fP : "none");
-         null !== PP.gameName && (AP.game_name_with_variation = PP.gameName, AP.game_name = (0, RJ.ec)(PP.gameName));
+         Qe.includes("quit_during_load") && (le.last_load_step = null !== (Me = this.lastLoadStep) && void 0 !== Me ? Me : "none");
+         null !== ee.gameName && (le.game_name_with_variation = ee.gameName, le.game_name = (0, jQ.dc)(ee.gameName));
```

#### 65. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1010` → after: `L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1010) · [Before (L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1010)

```diff
-     var cJ = RP(8600);
+     var WQ = je(8543);
```

#### 66. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1025-L1026` → after: `L1025-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1025-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1025-L1026) · [Before (L1025-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1025-L1026)

```diff
-             in_game: "inGame" === SJ.e.get("gameState"),
-             menu_open: (0, vJ.n)(),
+             in_game: "inGame" === RQ.d.get("gameState"),
+             menu_open: (0, AQ.q)(),
```

#### 67. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1029` → after: `L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1029) · [Before (L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1029)

```diff
-         })), lJ.m.subscribe("leaveGame", (() => {
+         })), YQ.i.subscribe("leaveGame", (() => {
```

#### 68. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1037` → after: `L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1037) · [Before (L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1037)

```diff
-         const AP = (0, wJ.c)().gameNameWithVariation;
+         const le = (0, rQ.d)().gameNameWithVariation;
```

#### 69. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1039-L1040` → after: `L1039-L1040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1039-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1039-L1040) · [Before (L1039-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1039-L1040)

```diff
-         const fP = null !== (JP = (0, cJ.g)(PP)) && void 0 !== JP ? JP : PP;
-         this.counts.set(fP, (null !== (RP = this.counts.get(fP)) && void 0 !== RP ? RP : 0) + 1), this.timer ??= setTimeout((() => {
+         const Me = null !== (Qe = (0, WQ.h)(ee)) && void 0 !== Qe ? Qe : ee;
+         this.counts.set(Me, (null !== (je = this.counts.get(Me)) && void 0 !== je ? je : 0) + 1), this.timer ??= setTimeout((() => {
```

#### 70. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1058` → after: `L1058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1058) · [Before (L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1058)

```diff
-           game_name: null === this.game ? null : (0, RJ.ec)(this.game),
+           game_name: null === this.game ? null : (0, jQ.dc)(this.game),
```

#### 71. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1064` → after: `L1064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1064) · [Before (L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1064)

```diff
-     var kJ = RP(756);
+     var yQ = je(713);
```

#### 72. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1068` → after: `L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1068) · [Before (L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1068)

```diff
-       return null !== (JP = null === (RP = kJ.p[PP]) || void 0 === RP ? void 0 : RP.toLowerCase()) && void 0 !== JP ? JP : String(PP)
+       return null !== (Qe = null === (je = yQ.p[ee]) || void 0 === je ? void 0 : je.toLowerCase()) && void 0 !== Qe ? Qe : String(ee)
```

#### 73. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1113` → after: `L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1113) · [Before (L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1113)

```diff
-     var dJ = RP(805);
+     var sQ = je(782);
```

#### 74. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1153` → after: `L1153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1153) · [Before (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1153)

```diff
-         const PP = (0, dJ.b)();
+         const ee = (0, sQ.c)();
```

#### 75. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1234` → after: `L1234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1234) · [Before (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1234)

```diff
-             load_ms: Math.round(null !== (PP = null === (JP = CJ()) || void 0 === JP ? void 0 : JP.loadEventStart) && void 0 !== PP ? PP : performance.now())
+             load_ms: Math.round(null !== (ee = null === (Qe = OQ()) || void 0 === Qe ? void 0 : Qe.loadEventStart) && void 0 !== ee ? ee : performance.now())
```

#### 76. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1244` → after: `L1244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1244) · [Before (L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1244)

```diff
-         this.replay = PP, this.quitContext = JP, this.settings = SJ.e.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
+         this.replay = ee, this.quitContext = Qe, this.settings = RQ.d.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
```

#### 77. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1247` → after: `L1247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1247) · [Before (L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1247)

```diff
-         lJ.m.subscribe("purchaseStarted", (PP => {
+         YQ.i.subscribe("purchaseStarted", (ee => {
```

#### 78. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1254` → after: `L1254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1254) · [Before (L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1254)

```diff
-         })), lJ.m.subscribe("purchaseEnded", (PP => {
+         })), YQ.i.subscribe("purchaseEnded", (ee => {
```

#### 79. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1261` → after: `L1261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1261) · [Before (L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1261)

```diff
-         })), lJ.m.subscribe("adRequested", (PP => {
+         })), YQ.i.subscribe("adRequested", (ee => {
```

#### 80. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1271` → after: `L1271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1271) · [Before (L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1271)

```diff
-         })), lJ.m.subscribe("appManagerUpdated|soundOnFromAd", (PP => {
+         })), YQ.i.subscribe("appManagerUpdated|soundOnFromAd", (ee => {
```

#### 81. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1273-L1274` → after: `L1273-L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1273-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1273-L1274) · [Before (L1273-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1273-L1274)

```diff
-         })), lJ.m.subscribe("appManagerUpdated|clientEscMenuOptions", (PP => {
-           SJ.e.isApplyingDefaults ? this.settings = PP : this.onSettingsChanged(PP)
+         })), YQ.i.subscribe("appManagerUpdated|clientEscMenuOptions", (ee => {
+           RQ.d.isApplyingDefaults ? this.settings = ee : this.onSettingsChanged(ee)
```

#### 82. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1282-L1283` → after: `L1282-L1283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1282-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1282-L1283) · [Before (L1282-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1282-L1283)

```diff
-           ad_kind: null !== (PP = null === AP || void 0 === AP ? void 0 : AP.adKind) && void 0 !== PP ? PP : "unknown",
-           provider: null !== (JP = null === AP || void 0 === AP ? void 0 : AP.provider) && void 0 !== JP ? JP : null,
+           ad_kind: null !== (ee = null === le || void 0 === le ? void 0 : le.adKind) && void 0 !== ee ? ee : "unknown",
+           provider: null !== (Qe = null === le || void 0 === le ? void 0 : le.provider) && void 0 !== Qe ? Qe : null,
```

#### 83. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1300` → after: `L1300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1300) · [Before (L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1300)

```diff
-           in_game: "inGame" === SJ.e.get("gameState")
+           in_game: "inGame" === RQ.d.get("gameState")
```

#### 84. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1318-L1319` → after: `L1318-L1319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1318-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1318-L1319) · [Before (L1318-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1318-L1319)

```diff
-       switch ((0, PJ.B)(PP)) {
-         case JJ.b.DISCORD_GUILD:
+       switch ((0, eQ.v)(ee)) {
+         case QQ.e.DISCORD_GUILD:
```

#### 85. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1321` → after: `L1321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1321) · [Before (L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1321)

```diff
-         case JJ.b.DISCORD_DM:
+         case QQ.e.DISCORD_DM:
```

#### 86. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1324` → after: `L1324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1324) · [Before (L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1324)

```diff
-           return (0, PJ.O)(PP) ? "public" : "private"
+           return (0, eQ.J)(ee) ? "public" : "private"
```

#### 87. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1342` → after: `L1342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1342) · [Before (L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1342)

```diff
-             lJ.m.lg("sessionReplayGameQuit", {
+             YQ.i.iK("sessionReplayGameQuit", {
```

#### 88. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1344` → after: `L1344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1344) · [Before (L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1344)

```diff
-               gameName: "string" === typeof AP ? AP : null
+               gameName: "string" === typeof le ? le : null
```

#### 89. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1347-L1348` → after: `L1347-L1348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1347-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1347-L1348) · [Before (L1347-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1347-L1348)

```diff
-           isMenuOpen: vJ.n,
-           isJoinAbandoned: jJ.f,
+           isMenuOpen: AQ.q,
+           isJoinAbandoned: iQ.c,
```

#### 90. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1353-L1354` → after: `L1353-L1354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1353-L1354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1353-L1354) · [Before (L1353-L1354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1353-L1354)

```diff
-             isTouchScreen: () => SJ.e.get("isTouchScreen"),
-             getInputDevice: () => SJ.e.get("activeInputDevice"),
+             isTouchScreen: () => RQ.d.get("isTouchScreen"),
+             getInputDevice: () => RQ.d.get("activeInputDevice"),
```

#### 91. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1358` → after: `L1358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1358) · [Before (L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1358)

```diff
-               lJ.m.lg("sessionReplayStayProgress", PP)
+               YQ.i.iK("sessionReplayStayProgress", ee)
```

#### 92. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1364` → after: `L1364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1364) · [Before (L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1364)

```diff
-         const PP = (0, yJ.e)(),
+         const ee = (0, wQ.c)(),
```

#### 93. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1367-L1368` → after: `L1367-L1368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1367-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1367-L1368) · [Before (L1367-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1367-L1368)

```diff
-         const RP = SJ.e.get("gameState");
-         "inGame" === RP ? this.joinConnectedGame() : "loadingScreen" !== RP && "findingLobby" !== RP || this.leaves.joinStarted(), this.subscribeToGameFlow(), new UJ(this.replay, this.leaves.quitContext).start(), new BJ(this.replay).start(), this.health.start(), this.trackInput() … [truncated]
+         const je = RQ.d.get("gameState");
+         "inGame" === je ? this.joinConnectedGame() : "loadingScreen" !== je && "findingLobby" !== je || this.leaves.joinStarted(), this.subscribeToGameFlow(), new xQ(this.replay, this.leaves.quitContext).start(), new dQ(this.replay).start(), this.health.start(), this.trackInput() … [truncated]
```

#### 94. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1371` → after: `L1371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1371) · [Before (L1371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1371)

```diff
-           this.nH()
+           this.QG()
```

#### 95. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1382` → after: `L1382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1382) · [Before (L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1382)

```diff
-           const AP = null !== (JP = null === (RP = this.flows.stay) || void 0 === RP ? void 0 : RP.playableAtMs) && void 0 !== JP ? JP : null;
+           const le = null !== (Qe = null === (je = this.flows.stay) || void 0 === je ? void 0 : je.playableAtMs) && void 0 !== Qe ? Qe : null;
```

#### 96. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1391` → after: `L1391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1391) · [Before (L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1391)

```diff
-         lJ.m.subscribe("joinedGame", (PP => {
+         YQ.i.subscribe("joinedGame", (ee => {
```

#### 97. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1396-L1397` → after: `L1396-L1397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1396-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1396-L1397) · [Before (L1396-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1396-L1397)

```diff
-           (0, jJ.f)() || this.onJoinedGame(JP, RP)
-         })), lJ.m.subscribe("leaveGame", (() => {
+           (0, iQ.c)() || this.onJoinedGame(Qe, je)
+         })), YQ.i.subscribe("leaveGame", (() => {
```

#### 98. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1399` → after: `L1399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1399) · [Before (L1399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1399)

```diff
-           const RP = null !== (PP = null === (JP = this.flows.stay) || void 0 === JP ? void 0 : JP.name) && void 0 !== PP ? PP : null;
+           const je = null !== (ee = null === (Qe = this.flows.stay) || void 0 === Qe ? void 0 : Qe.name) && void 0 !== ee ? ee : null;
```

#### 99. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1401` → after: `L1401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1401) · [Before (L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1401)

```diff
-         })), lJ.m.subscribe("replayViewer|replayLoaded", (() => {
+         })), YQ.i.subscribe("replayViewer|replayLoaded", (() => {
```

#### 100. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1404` → after: `L1404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1404) · [Before (L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1404)

```diff
-         })), lJ.m.subscribe("matchmakeAndPlayStepCompleted", (PP => {
+         })), YQ.i.subscribe("matchmakeAndPlayStepCompleted", (ee => {
```

#### 101. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1409` → after: `L1409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1409) · [Before (L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1409)

```diff
-         })), lJ.m.subscribe("leftPlayPage", (() => {
+         })), YQ.i.subscribe("leftPlayPage", (() => {
```

#### 102. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1411` → after: `L1411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1411) · [Before (L1411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1411)

```diff
-         })), lJ.m.subscribe("joinFailed", (PP => {
+         })), YQ.i.subscribe("joinFailed", (ee => {
```

#### 103. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1419` → after: `L1419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1419) · [Before (L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1419)

```diff
-             game_name_with_variation: (0, wJ.c)().requestedGameNameWithVariation,
+             game_name_with_variation: (0, rQ.d)().requestedGameNameWithVariation,
```

#### 104. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1422` → after: `L1422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1422) · [Before (L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1422)

```diff
-         })), lJ.m.subscribe("kickedForAfk", (() => {
+         })), YQ.i.subscribe("kickedForAfk", (() => {
```

#### 105. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1424-L1425` → after: `L1424-L1425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1424-L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1424-L1425) · [Before (L1424-L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1424-L1425)

```diff
-           this.leaves.kickedForAfk(null !== (PP = null === (JP = this.flows.stay) || void 0 === JP ? void 0 : JP.name) && void 0 !== PP ? PP : null)
-         })), lJ.m.subscribe("unwantedLeftGame", (PP => {
+           this.leaves.kickedForAfk(null !== (ee = null === (Qe = this.flows.stay) || void 0 === Qe ? void 0 : Qe.name) && void 0 !== ee ? ee : null)
+         })), YQ.i.subscribe("unwantedLeftGame", (ee => {
```

#### 106. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1432` → after: `L1432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1432) · [Before (L1432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1432)

```diff
-         })), lJ.m.subscribe("appManagerUpdated|gameState", (PP => {
+         })), YQ.i.subscribe("appManagerUpdated|gameState", (ee => {
```

#### 107. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1434` → after: `L1434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1434) · [Before (L1434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1434)

```diff
-             entry_source: SJ.e.get("gameEntrySource")
+             entry_source: RQ.d.get("gameEntrySource")
```

#### 108. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1438` → after: `L1438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1438) · [Before (L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1438)

```diff
-         })), lJ.m.subscribe("appManagerUpdated|gameEntrySource", (PP => {
+         })), YQ.i.subscribe("appManagerUpdated|gameEntrySource", (ee => {
```

#### 109. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1442` → after: `L1442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1442) · [Before (L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1442)

```diff
-         })), lJ.m.subscribe("sessionReplayPlayerKill", (PP => {
+         })), YQ.i.subscribe("sessionReplayPlayerKill", (ee => {
```

#### 110. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1452` → after: `L1452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1452) · [Before (L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1452)

```diff
-         (0, jJ.f)() || (0, wJ.d)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
+         (0, iQ.c)() || (0, rQ.h)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
```

#### 111. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1458` → after: `L1458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1458) · [Before (L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1458)

```diff
-         if ((0, wJ.d)()) return;
+         if ((0, rQ.h)()) return;
```

#### 112. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1462` → after: `L1462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1462) · [Before (L1462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1462)

```diff
-         } = (0, wJ.c)();
+         } = (0, rQ.d)();
```

#### 113. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1467-L1469` → after: `L1467-L1469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1467-L1469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1467-L1469) · [Before (L1467-L1469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1467-L1469)

```diff
-         const RP = (0, PJ.O)(JP),
-           AP = SJ.e.get("gameEntrySource");
-         this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, PP, "autoReconnect" === AP || "manualReconnect" === AP), "inGame" === SJ.e.get("gameState") && this.flows.gamePlayable();
+         const je = (0, eQ.J)(Qe),
+           le = RQ.d.get("gameEntrySource");
+         this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, ee, "autoReconnect" === le || "manualReconnect" === le), "inGame" === RQ.d.get("gameState") && this.flows.gamePlayable();
```

#### 114. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1472` → after: `L1472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1472) · [Before (L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1472)

```diff
-             game_name: (0, RJ.ec)(PP),
+             game_name: (0, jQ.dc)(ee),
```

#### 115. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1475-L1476` → after: `L1475-L1476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1475-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1475-L1476) · [Before (L1475-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1475-L1476)

```diff
-             game_analytics_id: (0, AJ.f)(PP, RP),
-             is_custom_game: (0, fJ.o)(PP),
+             game_analytics_id: (0, lQ.d)(ee, je),
+             is_custom_game: (0, MQ.j)(ee),
```

#### 116. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1485` → after: `L1485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1485) · [Before (L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1485)

```diff
-           $screen_name: sP.is_custom_game ? `custom: ${sP.game_analytics_id}` : sP.game_name
+           $screen_name: ae.is_custom_game ? `custom: ${ae.game_analytics_id}` : ae.game_name
```

#### 117. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1515` → after: `L1515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1515) · [Before (L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1515)

```diff
-             }), this.replay.addReplayMarker(AP.q.death, sP)
+             }), this.replay.addReplayMarker(le.l.death, ae)
```

#### 118. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1535` → after: `L1535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1535) · [Before (L1535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1535)

```diff
-         this.flows.cg();
+         this.flows.IK();
```

#### 119. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1537-L1538` → after: `L1537-L1538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1537-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1537-L1538) · [Before (L1537-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1537-L1538)

```diff
-         this.replay.addFpsSample(sP && RP && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / JP : null);
-         const SP = sP ? sJ.e.getLastColyseusPingMs() : null;
+         this.replay.addFpsSample(ae && je && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / Qe : null);
+         const Re = ae ? aQ.d.getLastColyseusPingMs() : null;
```

#### 120. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1540` → after: `L1540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1540) · [Before (L1540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1540)

```diff
-         (null !== SP && this.replay.addPingSample(SP), this.framesThisTick = 0, this.lastTickMs = PP, this.ticks++, this.ticks % 2 === 0) && (sP && (this.inputSinceActiveMarker || !0 === (null === (GP = (0, yJ.e)()) || void 0 === GP ? void 0 : GP.isHeld())) && this.replay.addRepl … [truncated]
+         (null !== Re && this.replay.addPingSample(Re), this.framesThisTick = 0, this.lastTickMs = ee, this.ticks++, this.ticks % 2 === 0) && (ae && (this.inputSinceActiveMarker || !0 === (null === (ne = (0, wQ.c)()) || void 0 === ne ? void 0 : ne.isHeld())) && this.replay.addRepl … [truncated]
```

#### 121. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1544-L1548` → after: `L1544-L1548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1544-L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1544-L1548) · [Before (L1544-L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1544-L1548)

```diff
-     var VJ = RP(43991),
-       EJ = RP(1471),
-       uJ = RP(1453),
-       PR = RP(43997),
-       JR = RP(44082);
+     var uQ = je(43913),
+       ZQ = je(1441),
+       DQ = je(1426),
+       ej = je(43917),
+       Qj = je(44e3);
```

#### 122. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1567` → after: `L1567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1567) · [Before (L1567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1567)

```diff
-       return PR.g.fetch(PP, {
+       return ej.i.fetch(ee, {
```

#### 123. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1573` → after: `L1573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1573) · [Before (L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1573)

```diff
-         signal: (0, EJ.y)(3e4)
+         signal: (0, ZQ.A)(3e4)
```

#### 124. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1580` → after: `L1580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1580) · [Before (L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1580)

```diff
-         this.uploadToken = PP, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (JP = … [truncated]
+         this.uploadToken = ee, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (Qe = … [truncated]
```

#### 125. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1613-L1614` → after: `L1613-L1614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1613-L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1613-L1614) · [Before (L1613-L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1613-L1614)

```diff
-           AP = (0, PR.i)(JSON.stringify(RP));
-         RP.properties.length > VJ.m || RP.event.length > VJ.i || AR(this.uploadToken) + AP > VJ.c ? console.warn(`Session replay timeline event ${RP.event.slice(0,VJ.i)} is too large for index-server; dropped.`) : (this.queue.push({
+           le = (0, ej.k)(JSON.stringify(je));
+         je.properties.length > uQ.j || je.event.length > uQ.g || lj(this.uploadToken) + le > uQ.b ? console.warn(`Session replay timeline event ${je.event.slice(0,uQ.g)} is too large for index-server; dropped.`) : (this.queue.push({
```

#### 126. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1663` → after: `L1663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1663) · [Before (L1663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1663)

```diff
-         for (; this.queue.length > 0 && JP.length < VJ.g && this.queue[0].uploadToken === PP.uploadToken && RP + this.queue[0].bytes <= 32768;) {
+         for (; this.queue.length > 0 && Qe.length < uQ.c && this.queue[0].uploadToken === ee.uploadToken && je + this.queue[0].bytes <= 32768;) {
```

#### 127. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1680-L1681` → after: `L1680-L1681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1680-L1681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1680-L1681) · [Before (L1680-L1681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1680-L1681)

```diff
-         for (const sP of PP.events)(++sP.attempts < 3 ? AP : fP).push(sP);
-         fP.length > 0 && (this.settle(PP, fP), console.error(`Session replay timeline: dropped ${fP.length} events after 3 attempts.`)), this.rejournal(PP, AP), this.retries.push(...AP), this.trimToCap()
+         for (const ae of ee.events)(++ae.attempts < 3 ? le : Me).push(ae);
+         Me.length > 0 && (this.settle(ee, Me), console.error(`Session replay timeline: dropped ${Me.length} events after 3 attempts.`)), this.rejournal(ee, le), this.retries.push(...le), this.trimToCap()
```

#### 128. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1692` → after: `L1692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1692) · [Before (L1692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1692)

```diff
-           fP = await this.post(this.url, AP, (0, PR.i)(AP), JP), sP = await (0, JR.e)(fP)
+           Me = await this.post(this.url, le, (0, ej.k)(le), Qe), ae = await (0, Qj.c)(Me)
```

#### 129. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1696` → after: `L1696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1696) · [Before (L1696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1696)

```diff
-         return "dropped" === sP.outcome ? console.error(`Session replay timeline upload failed with ${fP.status}; dropped ${PP.events.length} events.`) : "refused" === sP.outcome && console.warn(`Session replay timeline refused: ${sP.reason}; dropping this recording's events.`),  … [truncated]
+         return "dropped" === ae.outcome ? console.error(`Session replay timeline upload failed with ${Me.status}; dropped ${ee.events.length} events.`) : "refused" === ae.outcome && console.warn(`Session replay timeline refused: ${ae.reason}; dropping this recording's events.`),  … [truncated]
```

#### 130. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1699-L1701` → after: `L1699-L1701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1699-L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1699-L1701) · [Before (L1699-L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1699-L1701)

```diff
-     var GR = RP(43972),
-       lR = RP(6371),
-       wR = RP(1556);
+     var nj = je(43900),
+       Yj = je(6369),
+       rj = je(1539);
```

#### 131. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1735` → after: `L1735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1735) · [Before (L1735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1735)

```diff
-           }(PP.posthog.projectApiKey), fP.h.init(PP.posthog.projectApiKey, kP({
+           }(ee.posthog.projectApiKey), Me.f.init(ee.posthog.projectApiKey, ye({
```

#### 132. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1741-L1742` → after: `L1741-L1742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1741-L1742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1741-L1742) · [Before (L1741-L1742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1741-L1742)

```diff
-             showsChat: (0, AP.A)(RP),
-             allowAutomatedBrowsers: (0, lR.c)((0, lR.i)(), !1),
+             showsChat: (0, le.z)(je),
+             allowAutomatedBrowsers: (0, Yj.b)((0, Yj.f)(), !1),
```

#### 133. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1751` → after: `L1751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1751) · [Before (L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1751)

```diff
-           })), GP && fP.h.startSessionRecording({
+           })), ne && Me.f.startSessionRecording({
```

#### 134. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1753-L1754` → after: `L1753-L1754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1753-L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1753-L1754) · [Before (L1753-L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1753-L1754)

```diff
-           }), this.expectedSessionId = RP.recordingId, fP.h.onSessionId((PP => {
-             PP !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${PP} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
+           }), this.expectedSessionId = je.recordingId, Me.f.onSessionId((ee => {
+             ee !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${ee} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
```

#### 135. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1767` → after: `L1767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1767) · [Before (L1767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1767)

```diff
-               client_build: eP.c
+               client_build: He.b
```

#### 136. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1769` → after: `L1769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1769) · [Before (L1769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1769)

```diff
-             fP.h.register(AP), null !== PP.videoStatus && fP.h.register({
+             Me.f.register(le), null !== ee.videoStatus && Me.f.register({
```

#### 137. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1771` → after: `L1771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1771) · [Before (L1771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1771)

```diff
-             }), fP.h.setPersonProperties(AP, {
+             }), Me.f.setPersonProperties(le, {
```

#### 138. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1779` → after: `L1779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1779) · [Before (L1779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1779)

```diff
-                 fP.h.register({
+                 Me.f.register({
```

#### 139. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1789` → after: `L1789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1789) · [Before (L1789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1789)

```diff
-               }), lJ.m.lg("sessionReplayLowFps", {
+               }), YQ.i.iK("sessionReplayLowFps", {
```

#### 140. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1798` → after: `L1798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1798) · [Before (L1798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1798)

```diff
-               }), lJ.m.lg("sessionReplayLowFps", {
+               }), YQ.i.iK("sessionReplayLowFps", {
```

#### 141. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1803` → after: `L1803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1803) · [Before (L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1803)

```diff
-             dashboardHost: null !== (JP = PP.posthog.dashboardHost) && void 0 !== JP ? JP : PP.posthog.apiHost,
+             dashboardHost: null !== (Qe = ee.posthog.dashboardHost) && void 0 !== Qe ? Qe : ee.posthog.apiHost,
```

#### 142. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1805` → after: `L1805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1805) · [Before (L1805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1805)

```diff
-             getSessionId: () => fP.h.get_session_id(),
+             getSessionId: () => Me.f.get_session_id(),
```

#### 143. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1814` → after: `L1814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1814) · [Before (L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1814)

```diff
-         fP.h.capture(PP, JP)
+         Me.f.capture(ee, Qe)
```

#### 144. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1817` → after: `L1817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1817) · [Before (L1817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1817)

```diff
-         fP.h.capture(PP, JP, {
+         Me.f.capture(ee, Qe, {
```

#### 145. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1823` → after: `L1823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1823) · [Before (L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1823)

```diff
-         fP.h.capture(PP, JP, {
+         Me.f.capture(ee, Qe, {
```

#### 146. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1844` → after: `L1844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1844) · [Before (L1844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1844)

```diff
-         fP.h.register({
+         Me.f.register({
```

#### 147. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1856` → after: `L1856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1856) · [Before (L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1856)

```diff
-         this.heldMarkers.add(AP.q.videoPaused, {
+         this.heldMarkers.add(le.l.videoPaused, {
```

#### 148. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1862` → after: `L1862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1862) · [Before (L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1862)

```diff
-         fP.h.stopSessionRecording(), fP.h.register({
+         Me.f.stopSessionRecording(), Me.f.register({
```

#### 149. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1867` → after: `L1867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1867) · [Before (L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1867)

```diff
-         this.stopDomRecording(), fP.h.set_config({
+         this.stopDomRecording(), Me.f.set_config({
```

#### 150. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1876` → after: `L1876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1876) · [Before (L1876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1876)

```diff
-         return !(null === (PP = fP.h.sessionRecording) || void 0 === PP || !PP.started) && (qP().rrweb.record.takeFullSnapshot(), !0)
+         return !(null === (ee = Me.f.sessionRecording) || void 0 === ee || !ee.started) && (Ie().rrweb.record.takeFullSnapshot(), !0)
```

#### 151. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1895-L1896` → after: `L1895-L1896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1895-L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1895-L1896) · [Before (L1895-L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1895-L1896)

```diff
-         this.clockMarked = this.addReplayMarker(AP.q.clock, {
-           epochMs: (0, GR.e)(),
+         this.clockMarked = this.addReplayMarker(le.l.clock, {
+           epochMs: (0, nj.c)(),
```

#### 152. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1906` → after: `L1906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1906) · [Before (L1906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1906)

```diff
-         return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || fP.h.sessionRecordingStarted()) && null !== (JP = null === (RP = fP.h.sessionRecording) || void 0 === RP ? void 0 : RP.tryAddCustomEvent(PP, AP)) && void 0 !== JP && JP
+         return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || Me.f.sessionRecordingStarted()) && null !== (Qe = null === (je = Me.f.sessionRecording) || void 0 === je ? void 0 : je.tryAddCustomEvent(ee, le)) && void 0 !== Qe && Qe
```

#### 153. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1909` → after: `L1909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1909) · [Before (L1909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1909)

```diff
-         this.unregisterGameContext(), this.gameContextKeys = Object.keys(JP), fP.h.register(JP), this.firstGameJoined || (this.firstGameJoined = !0, fP.h.setPersonProperties(void 0, {
+         this.unregisterGameContext(), this.gameContextKeys = Object.keys(Qe), Me.f.register(Qe), this.firstGameJoined || (this.firstGameJoined = !0, Me.f.setPersonProperties(void 0, {
```

#### 154. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1926` → after: `L1926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1926) · [Before (L1926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1926)

```diff
-         fP.h.register(PP), JP && fP.h.setPersonProperties(PP)
+         Me.f.register(ee), Qe && Me.f.setPersonProperties(ee)
```

#### 155. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1948-L1949` → after: `L1948-L1949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1948-L1949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1948-L1949) · [Before (L1948-L1949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1948-L1949)

```diff
-         JP !== this.lastTagsJson && (this.lastTagsJson = JP, fP.h.register(PP), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
-           this.personUpdateTimer = null, fP.h.setPersonProperties(this.tags.toProperties())
+         Qe !== this.lastTagsJson && (this.lastTagsJson = Qe, Me.f.register(ee), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
+           this.personUpdateTimer = null, Me.f.setPersonProperties(this.tags.toProperties())
```

#### 156. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1953` → after: `L1953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1953) · [Before (L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1953)

```diff
-         for (const PP of this.gameContextKeys) fP.h.unregister(PP);
+         for (const ee of this.gameContextKeys) Me.f.unregister(ee);
```

#### 157. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1958` → after: `L1958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1958) · [Before (L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1958)

```diff
-   43972: (PP, JP, RP) => {
+   43900: (ee, Qe, je) => {
```

#### 158. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1960` → after: `L1960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1960) · [Before (L1960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1960)

```diff
-       e: () => sP
+       c: () => ae
```

#### 159. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1971` → after: `L1971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1971) · [Before (L1971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1971)

```diff
-   43997: (PP, JP, RP) => {
+   43917: (ee, Qe, je) => {
```

#### 160. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1973-L1975` → after: `L1973-L1975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1973-L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1973-L1975) · [Before (L1973-L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1973-L1975)

```diff
-       d: () => fP,
-       g: () => SP,
-       i: () => sP
+       e: () => Me,
+       i: () => Re,
+       k: () => ae
```

#### 161. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1977` → after: `L1977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1977) · [Before (L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1977)

```diff
-     var AP = RP(2044);
+     var le = je(2027);
```

#### 162. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2001` → after: `L2001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2001) · [Before (L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2001)

```diff
-           if (SP(), null !== (lP = JP.signal) && void 0 !== lP && lP.aborted || (0, AP.b)()) throw wP;
+           if (Re(), null !== (Ye = Qe.signal) && void 0 !== Ye && Ye.aborted || (0, le.d)()) throw re;
```

#### 163. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2008` → after: `L2008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2008) · [Before (L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2008)

```diff
-         return (null !== (JP = this.inFlightLabels.get(PP)) && void 0 !== JP ? JP : 0) > 0
+         return (null !== (Qe = this.inFlightLabels.get(ee)) && void 0 !== Qe ? Qe : 0) > 0
```

#### 164. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2021` → after: `L2021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2021) · [Before (L2021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2021)

```diff
-         void 0 !== PP && this.inFlightLabels.set(PP, (null !== (RP = this.inFlightLabels.get(PP)) && void 0 !== RP ? RP : 0) + JP)
+         void 0 !== ee && this.inFlightLabels.set(ee, (null !== (je = this.inFlightLabels.get(ee)) && void 0 !== je ? je : 0) + Qe)
```

#### 165. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2030` → after: `L2030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2030) · [Before (L2030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2030)

```diff
-   44082: (PP, JP, RP) => {
+   44e3: (ee, Qe, je) => {
```

#### 166. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2033-L2034` → after: `L2034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2034) · [Before (L2033-L2034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2033-L2034)

```diff
-       e: () => GP,
-       h: () => SP
+       e: () => Re
```

#### 167. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2036-L2037` → after: `L2036-L2037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2036-L2037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2036-L2037) · [Before (L2036-L2037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2036-L2037)

```diff
-     var AP = RP(43997),
-       fP = RP(1471);
+     var le = je(43917),
+       Me = je(1441);
```

#### 168. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2041` → after: `L2041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2041) · [Before (L2041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2041)

```diff
-       const sP = (0, AP.i)(JSON.stringify({
+       const ae = (0, le.k)(JSON.stringify({
```

#### 169. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2050` → after: `L2050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2050) · [Before (L2050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2050)

```diff
-         const JP = (0, AP.i)(JSON.stringify(wP)) + 1;
+         const Qe = (0, le.k)(JSON.stringify(re)) + 1;
```

#### 170. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2076` → after: `L2076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2076) · [Before (L2076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2076)

```diff
-       const AP = (0, fP.y)(sP);
+       const le = (0, Me.A)(ae);
```

#### 171. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2084` → after: `L2084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2084) · [Before (L2084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2084)

```diff
-             signal: void 0 === RP ? AP : (0, fP.m)([AP, RP])
+             signal: void 0 === je ? le : (0, Me.p)([le, je])
```

#### 172. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2090` → after: `L2090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2090) · [Before (L2090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2090)

```diff
-         return "refused" === SP || "dropped" === SP ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==lP&&void 0!==lP?lP:sP.status}`), SP) : "sent" === SP ? "uploaded" : "retryLater"
+         return "refused" === Re || "dropped" === Re ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==Ye&&void 0!==Ye?Ye:ae.status}`), Re) : "sent" === Re ? "uploaded" : "retryLater"
```

#### 173. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2096` → after: `L2096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2096) · [Before (L2096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2096)

```diff
-   43991: (PP, JP, RP) => {
+   43913: (ee, Qe, je) => {
```

#### 174. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2100-L2102` → after: `L2101-L2102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2101-L2102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2101-L2102) · [Before (L2100-L2102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2100-L2102)

```diff
-       i: () => SP,
-       m: () => GP,
-       o: () => AP
+       j: () => ne,
+       l: () => le
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (i61msn.7a9e44af → pj3onf.6e808522)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (151 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db)

#### 1. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4)

```diff
-   44059: () => {
+   43989: () => {
```

#### 2. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L26)

```diff
-           return "symbol" == PP(RP) ? RP : RP + ""
+           return "symbol" == ee(je) ? je : je + ""
```

#### 3. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L114` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L114) · [Before (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L114)

```diff
-       new RegExp(`^${zP.source}`, "i"), new RegExp(zP.source, "gi"), "0".repeat(32), "0".repeat(16);
+       new RegExp(`^${fe.source}`, "i"), new RegExp(fe.source, "gi"), "0".repeat(32), "0".repeat(16);
```

#### 4. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L179` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L179) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L179)

```diff
-         const AP = `${PP}.${String(RP)}`;
+         const le = `${ee}.${String(je)}`;
```

#### 5. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L213` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L213) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L213)

```diff
-               return "function" == typeof PP ? null !== (JP = PP.__rrweb_layer__) && void 0 !== JP ? JP : PP.__posthog_layer__ : void 0
+               return "function" == typeof ee ? null !== (Qe = ee.__rrweb_layer__) && void 0 !== Qe ? Qe : ee.__posthog_layer__ : void 0
```

#### 6. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L235` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L235) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L235)

```diff
-             DP = (null == PP ? void 0 : PP.toString().includes("[native code]")) ? PP : null
+             Se = (null == ee ? void 0 : ee.toString().includes("[native code]")) ? ee : null
```

#### 7. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L306` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L306) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L306)

```diff
-         }, dP = [], KP = 0, eP = (JP = PP) && JP > 0 ? JP : null, cP = WP(), FP = mP)
+         }, se = [], be = 0, He = (Qe = ee) && Qe > 0 ? Qe : null, We = Be(), Ce = ze)
```

#### 8. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L317` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L317) · [Before (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L317)

```diff
-         } : (NP -= 1) > 0 ? kP : (kP.durationMs = WP() - cP, kP.deferredStylesheetCount = KP, CP.deferredCount += KP, eP = null, oP(kP.durationMs, FP) ? kP : qP = kP)
+         } : (Je -= 1) > 0 ? ye : (ye.durationMs = Be() - We, ye.deferredStylesheetCount = be, Oe.deferredCount += be, He = null, qe(ye.durationMs, Ce) ? ye : Ie = ye)
```

#### 9. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L408` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L408) · [Before (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L408)

```diff
-           return "symbol" == AJ(JP) ? JP : JP + ""
+           return "symbol" == lQ(Qe) ? Qe : Qe + ""
```

#### 10. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L439-L440` → after: `L439-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L439-L440) · [Before (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L439-L440)

```diff
-         const RP = ["@import", `url(${JSON.stringify(PP.href)})`];
-         return "" === PP.layerName ? RP.push("layer") : PP.layerName && RP.push(`layer(${PP.layerName})`), PP.supportsText && RP.push(`supports(${PP.supportsText})`), PP.media.length && RP.push(PP.media.mediaText), RP.join(" ") + ";"
+         const je = ["@import", `url(${JSON.stringify(ee.href)})`];
+         return "" === ee.layerName ? je.push("layer") : ee.layerName && je.push(`layer(${ee.layerName})`), ee.supportsText && je.push(`supports(${ee.supportsText})`), ee.media.length && je.push(ee.media.mediaText), je.join(" ") + ";"
```

#### 11. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L499` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L499) · [Before (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L499)

```diff
-           return PP && null !== (JP = null === (RP = this.getMeta(PP)) || void 0 === RP ? void 0 : RP.id) && void 0 !== JP ? JP : -1
+           return ee && null !== (Qe = null === (je = this.getMeta(ee)) || void 0 === je ? void 0 : je.id) && void 0 !== Qe ? Qe : -1
```

#### 12. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L501` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L501) · [Before (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L501)

```diff
-         hSP(PP) {
+         wRe(ee) {
```

#### 13. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L527` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L527) · [Before (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L527)

```diff
-           const RP = this.hSP(PP);
+           const je = this.wRe(ee);
```

#### 14. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L566` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L566) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L566)

```diff
-         return AP ? fP ? SP && nJ.has(ZJ(RP)) ? AP : "*".repeat(AP.length) : sP ? sP(RP, AP, JP) : AP : AP
+         return le ? Me ? Re && vQ.has(cQ(je)) ? le : "*".repeat(le.length) : ae ? ae(je, le, Qe) : le : le
```

#### 15. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L588-L590` → after: `L588-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L588-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L588-L590) · [Before (L588-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L588-L590)

```diff
-           if (YJ.test(GP) || iJ.test(GP)) return `url(${lP}${GP}${lP})`;
-           if (WJ.test(GP)) return `url(${lP}${GP}${lP})`;
-           if ("/" === GP[0]) return `url(${lP}${function(PP){let JP="";return JP=PP.indexOf("//")>-1?PP.split("/").slice(0,3).join("/"):PP.split("/")[0],JP=JP.split("?")[0],JP}(JP)+GP}${lP})`;
+           if (gQ.test(ne) || tQ.test(ne)) return `url(${Ye}${ne}${Ye})`;
+           if (BQ.test(ne)) return `url(${Ye}${ne}${Ye})`;
+           if ("/" === ne[0]) return `url(${Ye}${function(ee){let Qe="";return Qe=ee.indexOf("//")>-1?ee.split("/").slice(0,3).join("/"):ee.split("/")[0],Qe=Qe.split("?")[0],Qe}(Qe)+ne}${Ye})`;
```

#### 16. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L595` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L595) · [Before (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L595)

```diff
-           return `url(${lP}${wP.join("/")}${lP})`
+           return `url(${Ye}${re.join("/")}${Ye})`
```

#### 17. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L652-L653` → after: `L652-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L652-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L652-L653) · [Before (L652-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L652-L653)

```diff
-                   const SP = fP.toDataURL(RP || "image/webp", null != AP ? AP : .4),
-                     GP = JP.length > SP.length ? SP : JP;
+                   const Re = Me.toDataURL(je || "image/webp", null != le ? le : .4),
+                     ne = Qe.length > Re.length ? Re : Qe;
```

#### 18. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L712` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L712) · [Before (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L712)

```diff
-         }(PP, AP) : "style" === RP ? mJ(AP, KJ(PP)) : "object" === JP && "data" === RP ? dJ(PP, AP) : AP : dJ(PP, AP)
+         }(ee, le) : "style" === je ? zQ(le, bQ(ee)) : "object" === Qe && "data" === je ? sQ(ee, le) : le : sQ(ee, le)
```

#### 19. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L742` → after: `L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L742) · [Before (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L742)

```diff
-               if (fP.closest(`.${JP}`)) return !0
+               if (Me.closest(`.${Qe}`)) return !0
```

#### 20. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L805` → after: `L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L805) · [Before (L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L805)

```diff
-         if (OP >= rP) return JR = !0, PR || (PR = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${rP}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
+         if (Le >= Te) return Qj = !0, ej || (ej = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${Te}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
```

#### 21. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L967` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L967) · [Before (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L967)

```diff
-                         console.warn(`Cannot inline img src=${AP}! Error: ${PP}`)
+                         console.warn(`Cannot inline img src=${le}! Error: ${ee}`)
```

#### 22. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L987-L990` → after: `L987-L990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L987-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L987-L990) · [Before (L987-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L987-L990)

```diff
-                     rr_width: `${JP}px`,
-                     rr_height: `${AP}px`,
-                     rr_left: `${Math.floor(fP+((null===(WP=RP.defaultView)||void 0===WP?void 0:WP.scrollX)||0))}px`,
-                     rr_top: `${Math.floor(sP+((null===(mP=RP.defaultView)||void 0===mP?void 0:mP.scrollY)||0))}px`
+                     rr_width: `${Qe}px`,
+                     rr_height: `${le}px`,
+                     rr_left: `${Math.floor(Me+((null===(Be=je.defaultView)||void 0===Be?void 0:Be.scrollX)||0))}px`,
+                     rr_top: `${Math.floor(ae+((null===(ze=je.defaultView)||void 0===ze?void 0:ze.scrollY)||0))}px`
```

#### 23. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1054` → after: `L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1054) · [Before (L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1054)

```diff
-                     console.warn(`Cannot get CSS styles from text's parentNode. Error: ${JP}`, PP)
+                     console.warn(`Cannot get CSS styles from text's parentNode. Error: ${Qe}`, ee)
```

#### 24. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1114` → after: `L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1114) · [Before (L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1114)

```diff
-                 return null !== (JP = null == AP ? void 0 : AP[1]) && void 0 !== JP ? JP : null
+                 return null !== (Qe = null == le ? void 0 : le[1]) && void 0 !== Qe ? Qe : null
```

#### 25. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1413` → after: `L1413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1413) · [Before (L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1413)

```diff
-           hSP: () => (console.warn(wR), null),
+           wRe: () => (console.warn(rj), null),
```

#### 26. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1500` → after: `L1500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1500) · [Before (L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1500)

```diff
-         return PP ? PP.nodeType === PP.ELEMENT_NODE ? PP : iP.parentElement(PP) : null
+         return ee ? ee.nodeType === ee.ELEMENT_NODE ? ee : te.parentElement(ee) : null
```

#### 27. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1554` → after: `L1554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1554) · [Before (L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1554)

```diff
-           return null !== (JP = this.styleIDMap.get(PP)) && void 0 !== JP ? JP : -1
+           return null !== (Qe = this.styleIDMap.get(ee)) && void 0 !== Qe ? Qe : -1
```

#### 28. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1586` → after: `L1586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1586) · [Before (L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1586)

```diff
-         return "boolean" == typeof RP ? RP : function(PP) {
+         return "boolean" == typeof je ? je : function(ee) {
```

#### 29. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1631` → after: `L1631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1631) · [Before (L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1631)

```diff
-         rR = (PP, JP) => `${PP}@${JP}`,
+         Tj = (ee, Qe) => `${ee}@${Qe}`,
```

#### 30. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1643` → after: `L1643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1643) · [Before (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1643)

```diff
-                 RP = WP() - PP, AP = JP, NP > 0 || oP(RP, null != AP ? AP : mP) || RP > QP.slowestBatchMs && (QP.slowestBatchMs = RP)
+                 je = Be() - ee, le = Qe, Je > 0 || qe(je, null != le ? le : ze) || je > ke.slowestBatchMs && (ke.slowestBatchMs = je)
```

#### 31. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1815` → after: `L1815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1815) · [Before (L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1815)

```diff
-                     SP = null !== (JP = PP.attributeNamespace) && void 0 !== JP ? JP : null;
+                     Re = null !== (Qe = ee.attributeNamespace) && void 0 !== Qe ? Qe : null;
```

#### 32. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1820-L1822` → after: `L1820-L1822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1820-L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1820-L1822) · [Before (L1820-L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1820-L1822)

```diff
-                       if ("http://www.w3.org/1999/xlink" === RP) return `xlink:${JP}`;
-                       if ("http://www.w3.org/XML/1998/namespace" === RP) return `xml:${JP}`;
-                       if ("http://www.w3.org/2000/xmlns/" === RP) return "xmlns" === JP ? JP : `xmlns:${JP}`;
+                       if ("http://www.w3.org/1999/xlink" === je) return `xlink:${Qe}`;
+                       if ("http://www.w3.org/XML/1998/namespace" === je) return `xml:${Qe}`;
+                       if ("http://www.w3.org/2000/xmlns/" === je) return "xmlns" === Qe ? Qe : `xmlns:${Qe}`;
```

#### 33. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1824` → after: `L1824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1824) · [Before (L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1824)

```diff
-                       return fP ? `${fP}:${JP}` : JP
+                       return Me ? `${Me}:${Qe}` : Qe
```

#### 34. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1864` → after: `L1864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1864) · [Before (L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1864)

```diff
-                         AP !== JP.style.getPropertyValue(PP) || fP !== JP.style.getPropertyPriority(PP) ? wP.styleDiff[PP] = "" === fP ? AP : [AP, fP] : wP._unchangedStyles[PP] = [AP, fP]
+                         le !== Qe.style.getPropertyValue(ee) || Me !== Qe.style.getPropertyPriority(ee) ? re.styleDiff[ee] = "" === Me ? le : [le, Me] : re._unchangedStyles[ee] = [le, Me]
```

#### 35. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2066` → after: `L2066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2066) · [Before (L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2066)

```diff
-             const gP = `${wP},${IP}`;
+             const Ke = `${re},${oe}`;
```

#### 36. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2117` → after: `L2117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2117) · [Before (L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2117)

```diff
-         SP = RP.getId("#document" === JP.nodeName ? JP : iP.host(JP));
+         Re = je.getId("#document" === Qe.nodeName ? Qe : te.host(Qe));
```

#### 37. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2383` → after: `L2383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2383) · [Before (L2383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2383)

```diff
-                 "radio" === pP && xP && zP && RP.querySelectorAll(`input[type="radio"][name="${xP}"]`).forEach((PP => {
+                 "radio" === Ne && Pe && fe && je.querySelectorAll(`input[type="radio"][name="${Pe}"]`).forEach((ee => {
```

#### 38. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2552` → after: `L2552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2552) · [Before (L2552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2552)

```diff
-                 return sP.CSSStyleSheet.prototype.insertRule.apply(this, [`${PP} { ${JP} }`, RP])
+                 return ae.CSSStyleSheet.prototype.insertRule.apply(this, [`${ee} { ${Qe} }`, je])
```

#### 39. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2765` → after: `L2765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2765) · [Before (L2765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2765)

```diff
-                   fontSource: "string" == typeof JP ? JP : JSON.stringify(Array.from(new Uint8Array(JP)))
+                   fontSource: "string" == typeof Qe ? Qe : JSON.stringify(Array.from(new Uint8Array(Qe)))
```

#### 40. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2813` → after: `L2813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2813) · [Before (L2813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2813)

```diff
-                 Dp: GP
+                 tN: ne
```

#### 41. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2832` → after: `L2832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2832) · [Before (L2832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2832)

```diff
-                   console.warn(`Custom element callback failed for ${JP}`)
+                   console.warn(`Custom element callback failed for ${Qe}`)
```

#### 42. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2838` → after: `L2838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2838) · [Before (L2838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2838)

```diff
-           for (const JP of PP.plugins) gP(`plugin:${JP.name}`, (() => JP.observer(JP.callback, RP, JP.options)))
+           for (const Qe of ee.plugins) Ke(`plugin:${Qe.name}`, (() => Qe.observer(Qe.callback, je, Qe.options)))
```

#### 43. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2873` → after: `L2873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2873) · [Before (L2873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2873)

```diff
-             return "number" != typeof JP || 0 > JP ? JP : null !== (AP = (RP || this.getLocalIdToRemoteIdMap(PP)).get(JP)) && void 0 !== AP ? AP : -1
+             return "number" != typeof Qe || 0 > Qe ? Qe : null !== (le = (je || this.getLocalIdToRemoteIdMap(ee)).get(Qe)) && void 0 !== le ? le : -1
```

#### 44. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2906` → after: `L2906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2906) · [Before (L2906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2906)

```diff
-             return null !== (JP = null !== (RP = null === (AP = this.attachedIframes.get(PP)) || void 0 === AP ? void 0 : AP.element) && void 0 !== RP ? RP : this.iframeElementsById.get(PP)) && void 0 !== JP ? JP : null
+             return null !== (Qe = null !== (je = null === (le = this.attachedIframes.get(ee)) || void 0 === le ? void 0 : le.element) && void 0 !== je ? je : this.iframeElementsById.get(ee)) && void 0 !== Qe ? Qe : null
```

#### 45. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3058` → after: `L3058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3058) · [Before (L3058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3058)

```diff
-                     return JP.data.Dp.forEach((JP => {
+                     return Qe.data.tN.forEach((Qe => {
```

#### 46. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3092` → after: `L3092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3092) · [Before (L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3092)

```diff
-               RP = (null == JP ? void 0 : JP.element) || this.iframeElementsById.get(PP) || this.mirror.hSP(PP);
+               je = (null == Qe ? void 0 : Qe.element) || this.iframeElementsById.get(ee) || this.mirror.wRe(ee);
```

#### 47. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3159` → after: `L3159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3159) · [Before (L3159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3159)

```diff
-             const sP = null !== (RP = null === (fP = iP.host(PP)) || void 0 === fP ? void 0 : fP.ownerDocument) && void 0 !== RP ? RP : JP,
+             const ae = null !== (je = null === (Me = te.host(ee)) || void 0 === Me ? void 0 : Me.ownerDocument) && void 0 !== je ? je : Qe,
```

#### 48. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3334` → after: `L3334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3334) · [Before (L3334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3334)

```diff
-                     return JP && "object" == typeof JP ? JP : null
+                     return Qe && "object" == typeof Qe ? Qe : null
```

#### 49. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3343` → after: `L3343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3343) · [Before (L3343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3343)

```diff
-                     usage: "number" == typeof sP.usage ? sP.usage | GP : GP
+                     usage: "number" == typeof ae.usage ? ae.usage | ne : ne
```

#### 50. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3440` → after: `L3440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3440) · [Before (L3440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3440)

```diff
-         console.warn(`[replay] canvas capture: ${PP}`, ...RP)
+         console.warn(`[replay] canvas capture: ${ee}`, ...je)
```

#### 51. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3501` → after: `L3501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3501) · [Before (L3501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3501)

```diff
-               return DA(`disabled because the encode worker did not start. ${nA}`, PP), void lP()
+               return Sl(`disabled because the encode worker did not start. ${vl}`, ee), void Ye()
```

#### 52. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3506` → after: `L3506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3506) · [Before (L3506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3506)

```diff
-               jP = !0, DA(`stopped because the encode worker failed. ${nA}`, PP), cancelAnimationFrame(pP), null === (JP = IP.terminate) || void 0 === JP || JP.call(IP), this.resetFrameDedup = null
+               ie = !0, Sl(`stopped because the encode worker failed. ${vl}`, ee), cancelAnimationFrame(Ne), null === (Qe = oe.terminate) || void 0 === Qe || Qe.call(oe), this.resetFrameDedup = null
```

#### 53. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3812` → after: `L3812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3812) · [Before (L3812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3812)

```diff
-                           if (JP.media && "string" == typeof JP.media.mediaText) return `@media ${JP.media.mediaText} {`;
+                           if (Qe.media && "string" == typeof Qe.media.mediaText) return `@media ${Qe.media.mediaText} {`;
```

#### 54. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3816` → after: `L3816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3816) · [Before (L3816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3816)

```diff
-                             return `${PP.selectorText} {${RP?" "+RP:""}`
+                             return `${ee.selectorText} {${je?" "+je:""}`
```

#### 55. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3818` → after: `L3818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3818) · [Before (L3818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3818)

```diff
-                           if ("containerName" in JP) return "string" != typeof JP.containerQuery || JP.containerName && !pJ.test(JP.containerName) ? null : `@container ${JP.containerName?`${JP.containerName} `:""}${JP.containerQuery} {`;
+                           if ("containerName" in Qe) return "string" != typeof Qe.containerQuery || Qe.containerName && !NQ.test(Qe.containerName) ? null : `@container ${Qe.containerName?`${Qe.containerName} `:""}${Qe.containerQuery} {`;
```

#### 56. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3827` → after: `L3827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3827) · [Before (L3827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3827)

```diff
-                             return "" === AP || "Object" === AP || "CSSSupportsRule" === AP ? `@supports ${JP.conditionText} {` : null
+                             return "" === le || "Object" === le || "CSSSupportsRule" === le ? `@supports ${Qe.conditionText} {` : null
```

#### 57. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3829` → after: `L3829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3829) · [Before (L3829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3829)

```diff
-                           return "string" == typeof JP.name ? "keyText" in JP.cssRules[0] ? pJ.test(JP.name) ? `@keyframes ${JP.name} {` : null : "" === JP.name ? "@layer {" : xJ.test(JP.name) ? `@layer ${JP.name} {` : null : null
+                           return "string" == typeof Qe.name ? "keyText" in Qe.cssRules[0] ? NQ.test(Qe.name) ? `@keyframes ${Qe.name} {` : null : "" === Qe.name ? "@layer {" : PQ.test(Qe.name) ? `@layer ${Qe.name} {` : null : null
```

#### 58. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3913` → after: `L3913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3913) · [Before (L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3913)

```diff
-                     let SP = PP > 0 ? PP : 1;
+                     let Re = ee > 0 ? ee : 1;
```

#### 59. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3942` → after: `L3942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3942) · [Before (L3942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3942)

```diff
-                   text: () => RP ? AP : null,
+                   text: () => je ? le : null,
```

#### 60. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3981` → after: `L3981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3981) · [Before (L3981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3981)

```diff
-                   IP && this.pendingDeferredSheets.delete(SP), oP(gP = WP() - lP, null != (jP = wP) ? jP : mP) || (CP.totalMs += gP, gP > CP.slowestSliceMs && (CP.slowestSliceMs = gP))
+                   oe && this.pendingDeferredSheets.delete(Re), qe(Ke = Be() - Ye, null != (ie = re) ? ie : ze) || (Oe.totalMs += Ke, Ke > Oe.slowestSliceMs && (Oe.slowestSliceMs = Ke))
```

#### 61. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4187` → after: `L4187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4187) · [Before (L4187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4187)

```diff
-           } : void 0 !== HP ? HP : {
+           } : void 0 !== pe ? pe : {
```

#### 62. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4228` → after: `L4228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4228) · [Before (L4228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4228)

```diff
-                   const PP = rA.hSP(AP.node.id);
+                   const ee = Tl.wRe(le.node.id);
```

#### 63. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4562` → after: `L4562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4562) · [Before (L4562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4562)

```diff
-               const RP = rA.hSP(JP);
+               const je = Tl.wRe(Qe);
```

#### 64. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4712` → after: `L4712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4712) · [Before (L4712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4712)

```diff
-                 sP = null !== (PP = null !== (JP = null !== (RP = null !== (AP = fP.fullscreenElement) && void 0 !== AP ? AP : fP.webkitFullscreenElement) && void 0 !== RP ? RP : fP.mozFullScreenElement) && void 0 !== JP ? JP : fP.msFullscreenElement) && void 0 !== PP ? PP : null … [truncated]
+                 ae = null !== (ee = null !== (Qe = null !== (je = null !== (le = Me.fullscreenElement) && void 0 !== le ? le : Me.webkitFullscreenElement) && void 0 !== je ? je : Me.mozFullScreenElement) && void 0 !== Qe ? Qe : Me.msFullscreenElement) && void 0 !== ee ? ee : null … [truncated]
```

#### 65. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4765` → after: `L4765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4765) · [Before (L4765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4765)

```diff
-       new RegExp(`^${cA.source}`, "i"), new RegExp(cA.source, "gi"), "0".repeat(32), "0".repeat(16);
+       new RegExp(`^${Wl.source}`, "i"), new RegExp(Wl.source, "gi"), "0".repeat(32), "0".repeat(16);
```

#### 66. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4788` → after: `L4788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4788) · [Before (L4788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4788)

```diff
-           return "symbol" == kA(JP) ? JP : JP + ""
+           return "symbol" == yl(Qe) ? Qe : Qe + ""
```

#### 67. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4804` → after: `L4804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4804) · [Before (L4804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4804)

```diff
-             return this.functionName ? `${this.functionName} (${this.fileName}:${PP}:${JP})` : `${this.fileName}:${PP}:${JP}`
+             return this.functionName ? `${this.functionName} (${this.fileName}:${ee}:${Qe})` : `${this.fileName}:${ee}:${Qe}`
```

#### 68. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4817` → after: `L4817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4817) · [Before (L4817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4817)

```diff
-             if (!JP) throw new Error(`Cannot parse given url: ${PP}`);
+             if (!Qe) throw new Error(`Cannot parse given url: ${ee}`);
```

#### 69. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4919` → after: `L4919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4919) · [Before (L4919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4919)

```diff
-           fP.length > 1 && (RP += `:eq(${fP.indexOf(PP)})`), JP = RP + (JP ? ">" + JP : ""), PP = AP
+           Me.length > 1 && (je += `:eq(${Me.indexOf(ee)})`), Qe = je + (Qe ? ">" + Qe : ""), ee = le
```

#### 70. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4957` → after: `L4957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4957) · [Before (L4957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4957)

```diff
-             return RP.stringLengthLimit && JP.length > RP.stringLengthLimit && (JP = `${JP.slice(0,RP.stringLengthLimit)}...`), JP
+             return je.stringLengthLimit && Qe.length > je.stringLengthLimit && (Qe = `${Qe.slice(0,je.stringLengthLimit)}...`), Qe
```

#### 71. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5002` → after: `L5002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5002) · [Before (L5002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5002)

```diff
-             JP.reason instanceof Error ? (RP = JP.reason, fP = [bA(`Uncaught (in promise) ${RP.name}: ${RP.message}`, AP.stringifyOptions)]) : (RP = new Error, fP = [bA("Uncaught (in promise)", AP.stringifyOptions), bA(JP.reason, AP.stringifyOptions)]), PP({
+             Qe.reason instanceof Error ? (je = Qe.reason, Me = [Vl(`Uncaught (in promise) ${je.name}: ${je.message}`, le.stringifyOptions)]) : (je = new Error, Me = [Vl("Uncaught (in promise)", le.stringifyOptions), Vl(Qe.reason, le.stringifyOptions)]), ee({
```

#### 72. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5064` → after: `L5064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5064) · [Before (L5064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5064)

```diff
-                   return "function" == typeof PP ? null !== (JP = PP.__rrweb_layer__) && void 0 !== JP ? JP : PP.__posthog_layer__ : void 0
+                   return "function" == typeof ee ? null !== (Qe = ee.__rrweb_layer__) && void 0 !== Qe ? Qe : ee.__posthog_layer__ : void 0
```

#### 73. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5086` → after: `L5086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5086) · [Before (L5086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5086)

```diff
-       const ff = null != uA ? uA : {},
+       const MM = null != Dl ? Dl : {},
```

#### 74. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5104` → after: `L5104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5104) · [Before (L5104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5104)

```diff
-         return JP > RP && (AP.warn("min cannot be greater than max."), JP = RP), zf(PP) ? PP > RP ? (AP.warn(" cannot be  greater than max: " + RP + ". Using max value instead."), RP) : JP > PP ? (AP.warn(" cannot be less than min: " + JP + ". Using min value instead."), JP) : PP … [truncated]
+         return Qe > je && (le.warn("min cannot be greater than max."), Qe = je), fM(ee) ? ee > je ? (le.warn(" cannot be  greater than max: " + je + ". Using max value instead."), je) : Qe > ee ? (le.warn(" cannot be less than min: " + Qe + ". Using min value instead."), Qe) : ee … [truncated]
```

#### 75. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5146` → after: `L5146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5146) · [Before (L5146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5146)

```diff
-           }(nf, `Native gzip produced invalid output: ${PP}`)
+           }(vM, `Native gzip produced invalid output: ${ee}`)
```

#### 76. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5245` → after: `L5245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5245) · [Before (L5245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5245)

```diff
-               RP.error(`You must initialize PostHog before calling ${PP}`)
+               je.error(`You must initialize PostHog before calling ${ee}`)
```

#### 77. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5247` → after: `L5247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5247) · [Before (L5247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5247)

```diff
-             createLogger: (JP, RP) => Of(`${PP} ${JP}`, RP)
+             createLogger: (Qe, je) => zM(`${ee} ${Qe}`, je)
```

#### 78. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5254` → after: `L5254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5254) · [Before (L5254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5254)

```diff
-       function of(PP, JP) {
+       function UM(ee, Qe) {
```

#### 79. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5266` → after: `L5266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5266) · [Before (L5266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5266)

```diff
-         } = null != AP ? AP : {};
+         } = null != le ? le : {};
```

#### 80. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5280` → after: `L5280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5280) · [Before (L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5280)

```diff
-           if (wf(PP)) return null !== (JP = PP.__posthog_layer__) && void 0 !== JP ? JP : PP.__rrweb_layer__
+           if (rM(ee)) return null !== (Qe = ee.__posthog_layer__) && void 0 !== Qe ? Qe : ee.__rrweb_layer__
```

#### 81. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5347` → after: `L5347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5347) · [Before (L5347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5347)

```diff
-             return jf(PP) && PP ? PP : JP
+             return iM(ee) && ee ? ee : Qe
```

#### 82. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5374` → after: `L5374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5374) · [Before (L5374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5374)

```diff
-         return Math.min(uf, null !== (JP = PP.payloadSizeLimitBytes) && void 0 !== JP ? JP : uf)
+         return Math.min(uM, null !== (Qe = ee.payloadSizeLimitBytes) && void 0 !== Qe ? Qe : uM)
```

#### 83. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5392` → after: `L5392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5392) · [Before (L5392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5392)

```diff
-           yf(PP) || of(Object.keys(PP), (JP => {
+           wM(ee) || UM(Object.keys(ee), (Qe => {
```

#### 84. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5406` → after: `L5406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5406) · [Before (L5406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5406)

```diff
-         return jf(fP) && (fP = parseInt(fP)), fP > RP ? `[SessionRecording] ${AP} body too large to record (${fP} bytes)` : PP
+         return iM(Me) && (Me = parseInt(Me)), Me > je ? `[SessionRecording] ${le} body too large to record (${Me} bytes)` : ee
```

#### 85. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5444` → after: `L5444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5444) · [Before (L5444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5444)

```diff
-         }(RP, !1) || (RP = "[SessionRecording] " + JP + " body redacted"), of(fs, (PP => {
+         }(je, !1) || (je = "[SessionRecording] " + Qe + " body redacted"), UM(Qa, (ee => {
```

#### 86. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5506` → after: `L5506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5506) · [Before (L5506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5506)

```diff
-         return pf(SP) ? SP : sP(SP)
+         return NM(Re) ? Re : ae(Re)
```

#### 87. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5545` → after: `L5545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5545) · [Before (L5545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5545)

```diff
-           return of(PP, (function(PP, AP) {
+           return UM(ee, (function(ee, le) {
```

#### 88. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5557` → after: `L5557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5557) · [Before (L5557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5557)

```diff
-       function as(PP, JP) {
+       function va(ee, Qe) {
```

#### 89. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5608` → after: `L5608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5608) · [Before (L5608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5608)

```diff
-         return `${ms}: ${PP}`
+         return `${Fa}: ${ee}`
```

#### 90. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5612` → after: `L5612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5612) · [Before (L5612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5612)

```diff
-         return `[SessionReplay] Body too large to record (> ${PP} bytes)`
+         return `[SessionReplay] Body too large to record (> ${ee} bytes)`
```

#### 91. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5739` → after: `L5739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5739) · [Before (L5739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5739)

```diff
-             if (sP && SP) return `Content-Type ${sP} is not supported`;
+             if (ae && Re) return `Content-Type ${ae} is not supported`;
```

#### 92. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5782` → after: `L5782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5782) · [Before (L5782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5782)

```diff
-                 requests: xs(JP, RP).flatMap((PP => as(JP, {
+                 requests: Aa(Qe, je).flatMap((ee => va(Qe, {
```

#### 93. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5801` → after: `L5801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5801) · [Before (L5801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5801)

```diff
-                 requests: AP.getEntries().filter((PP => vs(PP) || ys(PP) && RP.initiatorTypes.includes(PP.initiatorType) && (PP => !RP.recordBody && !RP.recordHeaders || "xmlhttprequest" !== PP.initiatorType && "fetch" !== PP.initiatorType)(PP))).flatMap((PP => as(JP, {
+                 requests: le.getEntries().filter((ee => ra(ee) || oa(ee) && je.initiatorTypes.includes(ee.initiatorType) && (ee => !je.recordBody && !je.recordHeaders || "xmlhttprequest" !== ee.initiatorType && "fetch" !== ee.initiatorType)(ee))).flatMap((ee => va(Qe, {
```

#### 94. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5869` → after: `L5869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5869) · [Before (L5869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5869)

```diff
-                         requests: as(JP, {
+                         requests: va(Qe, {
```

#### 95. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5981` → after: `L5981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5981) · [Before (L5981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5981)

```diff
-                       requests: as(JP, {
+                       requests: va(Qe, {
```

#### 96. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6054` → after: `L6054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6054) · [Before (L6054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6054)

```diff
-                       requests: as(JP, {
+                       requests: va(Qe, {
```

#### 97. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6110` → after: `L6110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6110) · [Before (L6110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6110)

```diff
-         return 0 === JP ? zS : (null == PP ? void 0 : PP.get_property(RP ? AP + RP : fP)) === sP ? vS : yS
+         return 0 === Qe ? KR : (null == ee ? void 0 : ee.get_property(je ? le + je : Me)) === ae ? rR : oR
```

#### 98. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6116` → after: `L6116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6116) · [Before (L6116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6116)

```diff
-           return "regex" === JP.matching && (null !== (AP = null == RP ? void 0 : RP.get(JP.url)) && void 0 !== AP ? AP : new RegExp(JP.url)).test(PP)
+           return "regex" === Qe.matching && (null !== (le = null == je ? void 0 : je.get(Qe.url)) && void 0 !== le ? le : new RegExp(Qe.url)).test(ee)
```

#### 99. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6121` → after: `L6121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6121) · [Before (L6121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6121)

```diff
-         return PP.includes("trigger_activated") ? vS : PP.includes("trigger_pending") ? yS : zS
+         return ee.includes("trigger_activated") ? rR : ee.includes("trigger_pending") ? oR : KR
```

#### 100. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6268` → after: `L6268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6268) · [Before (L6268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6268)

```diff
-                   sP = pf(JP) ? !0 === JP : RP ? JP === RP : !!JP
+                   ae = NM(Qe) ? !0 === Qe : je ? Qe === je : !!Qe
```

#### 101. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6381` → after: `L6381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6381) · [Before (L6381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6381)

```diff
-         return JP ? lS : "trigger_activated" === RP ? wS : "trigger_pending" === RP ? IS : !1 === PP.isSampled ? GS : wS
+         return Qe ? MR : "trigger_activated" === je ? aR : "trigger_pending" === je ? RR : !1 === ee.isSampled ? lR : aR
```

#### 102. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6392` → after: `L6392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6392) · [Before (L6392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6392)

```diff
-         return RP && "trigger_pending" === JP ? IS : RP && "trigger_disabled" === JP || AP && !PP.isSampled ? GS : !0 === PP.isSampled ? lS : wS
+         return je && "trigger_pending" === Qe ? RR : je && "trigger_disabled" === Qe || le && !ee.isSampled ? lR : !0 === ee.isSampled ? MR : aR
```

#### 103. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6520` → after: `L6520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6520) · [Before (L6520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6520)

```diff
-           var AP = new(PP instanceof cS ? cS : PP instanceof FS ? FS : NS)(RP - JP);
+           var le = new(ee instanceof TR ? TR : ee instanceof UR ? UR : LR)(je - Qe);
```

#### 104. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6696` → after: `L6696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6696) · [Before (L6696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6696)

```diff
-           }, this.vt = PP => this._rrweb.mirror.hSP(PP), this.bt = PP => {
+           }, this.vt = ee => this._rrweb.mirror.wRe(ee), this.bt = ee => {
```

#### 105. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6698` → after: `L6698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6698) · [Before (L6698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6698)

```diff
-             return (null !== (JP = null === (RP = PP.removes) || void 0 === RP ? void 0 : RP.length) && void 0 !== JP ? JP : 0) + (null !== (AP = null === (fP = PP.attributes) || void 0 === fP ? void 0 : fP.length) && void 0 !== AP ? AP : 0) + (null !== (sP = null === (SP = PP.te … [truncated]
+             return (null !== (Qe = null === (je = ee.removes) || void 0 === je ? void 0 : je.length) && void 0 !== Qe ? Qe : 0) + (null !== (le = null === (Me = ee.attributes) || void 0 === Me ? void 0 : Me.length) && void 0 !== le ? le : 0) + (null !== (ae = null === (Re = ee.te … [truncated]
```

#### 106. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6728-L6729` → after: `L6728-L6729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6728-L6729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6728-L6729) · [Before (L6728-L6729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6728-L6729)

```diff
-             bucketSize: null !== (RP = this.it.bucketSize) && void 0 !== RP ? RP : 100,
-             refillRate: null !== (AP = this.it.refillRate) && void 0 !== AP ? AP : 10,
+             bucketSize: null !== (je = this.it.bucketSize) && void 0 !== je ? je : 100,
+             refillRate: null !== (le = this.it.refillRate) && void 0 !== le ? le : 10,
```

#### 107. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6733` → after: `L6733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6733) · [Before (L6733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6733)

```diff
-           }), this.dt = null !== (fP = this.it.bytesBucketSize) && void 0 !== fP ? fP : 0, this.ht = null !== (sP = this.it.bytesRefillRate) && void 0 !== sP ? sP : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
+           }), this.dt = null !== (Me = this.it.bytesBucketSize) && void 0 !== Me ? Me : 0, this.ht = null !== (ae = this.it.bytesRefillRate) && void 0 !== ae ? ae : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
```

#### 108. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6735` → after: `L6735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6735) · [Before (L6735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6735)

```diff
-           this.xt = zf(SP) && Number.isFinite(SP) && SP > 0 ? SP : 3e5
+           this.xt = fM(Re) && Number.isFinite(Re) && Re > 0 ? Re : 3e5
```

#### 109. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6858` → after: `L6858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6858) · [Before (L6858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6858)

```diff
-           const AP = "person" === PP.type ? RP : JP,
+           const le = "person" === ee.type ? je : Qe,
```

#### 110. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6869` → after: `L6869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6869) · [Before (L6869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6869)

```diff
-         return JP ? PP : "!" + PP
+         return Qe ? ee : "!" + ee
```

#### 111. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6904` → after: `L6904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6904) · [Before (L6904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6904)

```diff
-             return zf(RP) ? RP : null
+             return fM(je) ? je : null
```

#### 112. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6930` → after: `L6930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6930) · [Before (L6930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6930)

```diff
-             IP && (gP ? this.qt("sampled") : aG.warn(`Sample rate (${RP}) has determined that this sessionId (${PP}) will not be sent to the server.`)), null === (JP = this._instance.persistence) || void 0 === JP || JP.register({
+             oe && (Ke ? this.qt("sampled") : Gn.warn(`Sample rate (${je}) has determined that this sessionId (${ee}) will not be sent to the server.`)), null === (Qe = this._instance.persistence) || void 0 === Qe || Qe.register({
```

#### 113. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7008` → after: `L7008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7008) · [Before (L7008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7008)

```diff
-               return fP ? lS : AP ? IS : GS
+               return Me ? MR : le ? RR : lR
```

#### 114. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7069` → after: `L7069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7069) · [Before (L7069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7069)

```diff
-                 wP = "string" == typeof JP && JP !== PP, IP = zf(RP) && RP !== sP, lP = JP === PP && zf(RP) && RP === sP && pf(AP) ? AP : null
+                 re = "string" == typeof Qe && Qe !== ee, oe = fM(je) && je !== ae, Ye = Qe === ee && fM(je) && je === ae && NM(le) ? le : null
```

#### 115. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7125` → after: `L7125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7125) · [Before (L7125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7125)

```diff
-             return this.Gt.flatMap((JP => "trigger_pending" !== JP.triggerStatusNoSideEffects(PP) ? [] : JP.getPendingTriggerConditions(PP).map((PP => `trigger group "${JP.group.name}": ${PP}`))))
+             return this.Gt.flatMap((Qe => "trigger_pending" !== Qe.triggerStatusNoSideEffects(ee) ? [] : Qe.getPendingTriggerConditions(ee).map((ee => `trigger group "${Qe.group.name}": ${ee}`))))
```

#### 116. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7280` → after: `L7280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7280) · [Before (L7280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7280)

```diff
-           fP = 0 > AP ? RP : RP.slice(AP + 1);
+           Me = 0 > le ? je : je.slice(le + 1);
```

#### 117. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7282` → after: `L7282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7282) · [Before (L7282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7282)

```diff
-           return JP(fP) ? fP : void 0
+           return Qe(Me) ? Me : void 0
```

#### 118. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7306` → after: `L7306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7306) · [Before (L7306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7306)

```diff
-           return fP.length ? fP : void 0
+           return Me.length ? Me : void 0
```

#### 119. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7318` → after: `L7318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7318) · [Before (L7318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7318)

```diff
-               RP = "string" == typeof PP ? [PP] : lf(PP) ? PP : [],
+               je = "string" == typeof ee ? [ee] : YM(ee) ? ee : [],
```

#### 120. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7330` → after: `L7330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7330) · [Before (L7330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7330)

```diff
-           const AP = "@type" === wP ? sP.length ? "string" == typeof fP ? sP[0] : sP : void 0 : "@id" === wP ? MG(KG(PP, wP), JP) : CG(KG(PP, wP), RP.maskUrl);
+           const le = "@type" === re ? ae.length ? "string" == typeof Me ? ae[0] : ae : void 0 : "@id" === re ? On(sn(ee, re), Qe) : kn(sn(ee, re), je.maskUrl);
```

#### 121. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7348` → after: `L7348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7348) · [Before (L7348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7348)

```diff
-         return gf(lP) || tG(GP, "@graph", lP), Object.keys(GP).length ? GP : null
+         return KM(Ye) || xn(ne, "@graph", Ye), Object.keys(ne).length ? ne : null
```

#### 122. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7534` → after: `L7534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7534) · [Before (L7534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7534)

```diff
-         return lf(PP) && 0 === PP.length ? (vl = null !== (JP = vl) && void 0 !== JP ? JP : Il([]), vl) : Il(PP)
+         return YM(ee) && 0 === ee.length ? (iY = null !== (Qe = iY) && void 0 !== Qe ? Qe : rY([]), iY) : rY(ee)
```

#### 123. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7544` → after: `L7544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7544) · [Before (L7544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7544)

```diff
-           return lf(PP) && 0 === PP.length ? vl || (yl = null !== (JP = yl) && void 0 !== JP ? JP : gl([]).then((PP => (vl = PP, PP))).catch((PP => {
+           return YM(ee) && 0 === ee.length ? iY || (AY = null !== (Qe = AY) && void 0 !== Qe ? Qe : oY([]).then((ee => (iY = ee, ee))).catch((ee => {
```

#### 124. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7665` → after: `L7665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7665) · [Before (L7665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7665)

```diff
-           return zf(JP) ? JP : null
+           return fM(Qe) ? Qe : null
```

#### 125. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7669` → after: `L7669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7669) · [Before (L7669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7669)

```diff
-           return null !== (PP = null === (JP = this.re) || void 0 === JP ? void 0 : JP.getMinimumDuration(this.sessionId)) && void 0 !== PP ? PP : null
+           return null !== (ee = null === (Qe = this.re) || void 0 === Qe ? void 0 : Qe.getMinimumDuration(this.sessionId)) && void 0 !== ee ? ee : null
```

#### 126. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7712` → after: `L7712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7712) · [Before (L7712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7712)

```diff
-             return zf(RP) && zf(AP) ? AP - RP : null
+             return fM(je) && fM(le) ? le - je : null
```

#### 127. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7757-L7760` → after: `L7757-L7760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7757-L7760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7757-L7760) · [Before (L7757-L7760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7757-L7760)

```diff
-             gP = null !== (sP = null == IP ? void 0 : IP.maskAllInputs) && void 0 !== sP ? sP : null == wP ? void 0 : wP.maskAllInputs,
-             jP = null !== (SP = null == IP ? void 0 : IP.maskTextSelector) && void 0 !== SP ? SP : null == wP ? void 0 : wP.maskTextSelector,
-             vP = null !== (GP = null == IP ? void 0 : IP.blockSelector) && void 0 !== GP ? GP : null == wP ? void 0 : wP.blockSelector,
-             yP = null !== (lP = null == IP ? void 0 : IP.maskAllElementAttributes) && void 0 !== lP ? lP : null == wP ? void 0 : wP.maskAllElementAttributes;
+             Ke = null !== (ae = null == oe ? void 0 : oe.maskAllInputs) && void 0 !== ae ? ae : null == re ? void 0 : re.maskAllInputs,
+             ie = null !== (Re = null == oe ? void 0 : oe.maskTextSelector) && void 0 !== Re ? Re : null == re ? void 0 : re.maskTextSelector,
+             Ae = null !== (ne = null == oe ? void 0 : oe.blockSelector) && void 0 !== ne ? ne : null == re ? void 0 : re.blockSelector,
+             we = null !== (Ye = null == oe ? void 0 : oe.maskAllElementAttributes) && void 0 !== Ye ? Ye : null == re ? void 0 : re.maskAllElementAttributes;
```

#### 128. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7797-L7799` → after: `L7797-L7799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7797-L7799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7797-L7799) · [Before (L7797-L7799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7797-L7799)

```diff
-             wP = null !== (JP = null !== (RP = null == GP ? void 0 : GP.recordCanvas) && void 0 !== RP ? RP : null == lP ? void 0 : lP.enabled) && void 0 !== JP && JP,
-             IP = null !== (AP = null !== (fP = null == GP ? void 0 : GP.canvasFps) && void 0 !== fP ? fP : null == lP ? void 0 : lP.fps) && void 0 !== AP ? AP : 4;
-           let gP = null !== (sP = null !== (SP = null == GP ? void 0 : GP.canvasQuality) && void 0 !== SP ? SP : null == lP ? void 0 : lP.quality) && void 0 !== sP ? sP : .4;
+             re = null !== (Qe = null !== (je = null == ne ? void 0 : ne.recordCanvas) && void 0 !== je ? je : null == Ye ? void 0 : Ye.enabled) && void 0 !== Qe && Qe,
+             oe = null !== (le = null !== (Me = null == ne ? void 0 : ne.canvasFps) && void 0 !== Me ? Me : null == Ye ? void 0 : Ye.fps) && void 0 !== le ? le : 4;
+           let Ke = null !== (ae = null !== (Re = null == ne ? void 0 : ne.canvasQuality) && void 0 !== Re ? Re : null == Ye ? void 0 : Ye.quality) && void 0 !== ae ? ae : .4;
```

#### 129. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7814` → after: `L7814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7814) · [Before (L7814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7814)

```diff
-           return null != RP ? RP : JP
+           return null != je ? je : Qe
```

#### 130. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7827` → after: `L7827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7827) · [Before (L7827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7827)

```diff
-             wP = !!(pf(GP) ? GP : lP);
+             re = !!(NM(ne) ? ne : Ye);
```

#### 131. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7840` → after: `L7840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7840) · [Before (L7840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7840)

```diff
-           if (this.pg && wf(sP))
+           if (this.pK && rM(ae))
```

#### 132. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7873` → after: `L7873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7873) · [Before (L7873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7873)

```diff
-                   return !RP && JP.isInitial ? RP : AP(AP({}, JP), {}, {
+                   return !je && Qe.isInitial ? je : le(le({}, Qe), {}, {
```

#### 133. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7891` → after: `L7891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7891) · [Before (L7891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7891)

```diff
-                   return yf(SP) && sP ? (Is.add(sP), sP) : null != SP ? SP : void 0
+                   return wM(Re) && ae ? (na.add(ae), ae) : null != Re ? Re : void 0
```

#### 134. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7901` → after: `L7901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7901) · [Before (L7901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7901)

```diff
-               })(this._instance.config, this.pg, PP)), {}, {
+               })(this._instance.config, this.pK, ee)), {}, {
```

#### 135. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7937` → after: `L7937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7937) · [Before (L7937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7937)

```diff
-             return null !== (RP = null == AP ? void 0 : AP.name) && void 0 !== RP ? RP : null == AP ? void 0 : AP.url
+             return null !== (je = null == le ? void 0 : le.name) && void 0 !== je ? je : null == le ? void 0 : le.url
```

#### 136. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8007` → after: `L8007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8007) · [Before (L8007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8007)

```diff
-             return zf(PP) && Number.isFinite(PP) && PP >= 1e3 && 36e5 >= PP ? PP : 6e4
+             return fM(ee) && Number.isFinite(ee) && ee >= 1e3 && 36e5 >= ee ? ee : 6e4
```

#### 137. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8009` → after: `L8009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8009) · [Before (L8009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8009)

```diff
-           return null !== (JP = null === (RP = this._instance.config.session_recording) || void 0 === RP ? void 0 : RP.full_snapshot_interval_millis) && void 0 !== JP ? JP : 3e5
+           return null !== (Qe = null === (je = this._instance.config.session_recording) || void 0 === je ? void 0 : je.full_snapshot_interval_millis) && void 0 !== Qe ? Qe : 3e5
```

#### 138. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8039` → after: `L8039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8039) · [Before (L8039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8039)

```diff
-               const RP = "url" === PP ? Cs : Ms;
+               const je = "url" === ee ? sa : ba;
```

#### 139. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8058` → after: `L8058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8058) · [Before (L8058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8058)

```diff
-             JP = If(PP) ? PP : JSON.parse(PP)
+             Qe = oM(ee) ? ee : JSON.parse(ee)
```

#### 140. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8064` → after: `L8064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8064) · [Before (L8064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8064)

```diff
-             const AP = null !== (RP = JP.cache_timestamp) && void 0 !== RP ? RP : Date.now();
+             const le = null !== (je = Qe.cache_timestamp) && void 0 !== je ? je : Date.now();
```

#### 141. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8186-L8187` → after: `L8186-L8187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8186-L8187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8186-L8187) · [Before (L8186-L8187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8186-L8187)

```diff
-           const RP = `${this.sessionId}:${PP}`;
-           RP !== this.Vn && (this.Vn = RP, fl.info(`holding buffer: ${PP}. nothing is uploaded until the user interacts with the page`))
+           const je = `${this.sessionId}:${ee}`;
+           je !== this.Vn && (this.Vn = je, lY.info(`holding buffer: ${ee}. nothing is uploaded until the user interacts with the page`))
```

#### 142. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8342-L8343` → after: `L8342-L8343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8342-L8343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8342-L8343) · [Before (L8342-L8343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8342-L8343)

```diff
-           const HP = null !== (AP = null !== (fP = null !== (sP = null == pP ? void 0 : pP.currentSessionId) && void 0 !== sP ? sP : null == xP ? void 0 : xP.nextSessionId) && void 0 !== fP ? fP : null == LP ? void 0 : LP.sessionId) && void 0 !== AP ? AP : this.Xt,
-             ZP = null !== (SP = null !== (GP = null !== (lP = null == pP ? void 0 : pP.currentWindowId) && void 0 !== lP ? lP : null == xP ? void 0 : xP.nextWindowId) && void 0 !== GP ? GP : null == LP ? void 0 : LP.windowId) && void 0 !== SP ? SP : this.je;
+           const pe = null !== (le = null !== (Me = null !== (ae = null == Ne ? void 0 : Ne.currentSessionId) && void 0 !== ae ? ae : null == Pe ? void 0 : Pe.nextSessionId) && void 0 !== Me ? Me : null == me ? void 0 : me.sessionId) && void 0 !== le ? le : this.Xt,
+             ce = null !== (Re = null !== (ne = null !== (Ye = null == Ne ? void 0 : Ne.currentWindowId) && void 0 !== Ye ? Ye : null == Pe ? void 0 : Pe.nextWindowId) && void 0 !== ne ? ne : null == me ? void 0 : me.windowId) && void 0 !== Re ? Re : this.je;
```

#### 143. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8436` → after: `L8436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8436) · [Before (L8436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8436)

```diff
-           return null !== (PP = null === (JP = this.re) || void 0 === JP ? void 0 : JP.getPendingTriggerConditions(this.sessionId)) && void 0 !== PP ? PP : []
+           return null !== (ee = null === (Qe = this.re) || void 0 === Qe ? void 0 : Qe.getPendingTriggerConditions(this.sessionId)) && void 0 !== ee ? ee : []
```

#### 144. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8447` → after: `L8447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8447) · [Before (L8447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8447)

```diff
-             AP = `${this.sessionId}:${RP}`;
+             le = `${this.sessionId}:${je}`;
```

#### 145. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8450` → after: `L8450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8450) · [Before (L8450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8450)

```diff
-           }), fl.info(`buffering: ${RP}`))
+           }), lY.info(`buffering: ${je}`))
```

#### 146. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8649` → after: `L8649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8649) · [Before (L8649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8649)

```diff
-             const PP = null != gP ? gP : {},
+             const ee = null != Ke ? Ke : {},
```

#### 147. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8671` → after: `L8671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8671) · [Before (L8671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8671)

```diff
-                 return null !== (AP = RP(PP)) && void 0 !== AP ? AP : null
+                 return null !== (le = je(ee)) && void 0 !== le ? le : null
```

#### 148. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8676` → after: `L8676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8676) · [Before (L8676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8676)

```diff
-           }), this.ln && (JP.maskAllInputs = null === (fP = this.ln.maskAllInputs) || void 0 === fP || fP, JP.maskTextSelector = null !== (sP = this.ln.maskTextSelector) && void 0 !== sP ? sP : void 0, JP.blockSelector = null !== (SP = this.ln.blockSelector) && void 0 !== SP ? SP … [truncated]
+           }), this.ln && (Qe.maskAllInputs = null === (Me = this.ln.maskAllInputs) || void 0 === Me || Me, Qe.maskTextSelector = null !== (ae = this.ln.maskTextSelector) && void 0 !== ae ? ae : void 0, Qe.blockSelector = null !== (Re = this.ln.blockSelector) && void 0 !== Re ? Re … [truncated]
```

#### 149. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8679` → after: `L8679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8679) · [Before (L8679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8679)

```diff
-           this.Bn = null !== (PP = this.Bn) && void 0 !== PP ? PP : new yG(lP, {
+           this.Bn = null !== (ee = this.Bn) && void 0 !== ee ? ee : new An(Ye, {
```

#### 150. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8683` → after: `L8683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8683) · [Before (L8683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8683)

```diff
-               const RP = `Too many mutations on node '${PP}'. Rate limiting. This could be due to SVG animations or something similar`;
+               const je = `Too many mutations on node '${ee}'. Rate limiting. This could be due to SVG animations or something similar`;
```

#### 151. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8713` → after: `L8713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8713) · [Before (L8713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8713)

```diff
-                 return JP.maskAllElementAttributes || JP.maskAttributeFn || (null == RP ? void 0 : RP.length) && !RP.includes("id") ? NG : RP => {
+                 return Qe.maskAllElementAttributes || Qe.maskAttributeFn || (null == je ? void 0 : je.length) && !je.includes("id") ? qn : je => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (i61msn.7a9e44af → pj3onf.6e808522)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (164 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af)

#### 1. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L4)

```diff
-   43952: (PP, JP, RP) => {
+   43877: (ee, Qe, je) => {
```

#### 2. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L20-L21` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L20-L21) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L20-L21)

```diff
-     var GP = RP(43958).c,
-       lP = RP(43966).d,
+     var ne = je(43879).d,
+       Ye = je(43885).c,
```

#### 3. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L39` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L39) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L39)

```diff
-   43966: (PP, JP) => {
+   43885: (ee, Qe) => {
```

#### 4. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L125` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L125) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L125)

```diff
-     }, JP.d = IP
+     }, Qe.c = oe
```

#### 5. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L127` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L127) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L127)

```diff
-   43958: (PP, JP) => {
+   43879: (ee, Qe) => {
```

#### 6. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L175` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L175) · [Before (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L175)

```diff
-     }, JP.c = sP
+     }, Qe.d = ae
```

#### 7. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L177) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L177)

```diff
-   43939: (PP, JP, RP) => {
+   43869: (ee, Qe, je) => {
```

#### 8. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L215-L218` → after: `L215-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L215-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L215-L218) · [Before (L215-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L215-L218)

```diff
-     var SP = RP(4920),
-       GP = RP(4952),
-       lP = RP(23),
-       wP = RP(37086);
+     var Re = je(4930),
+       ne = je(4950),
+       Ye = je(28),
+       re = je(37087);
```

#### 9. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L220` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L220) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L220)

```diff
-       gP = SP.i,
+       Ke = Re.d,
```

#### 10. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L238` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L238) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L238)

```diff
-       return PP.type === SP.e.IncrementalSnapshot ? null === (JP = PP.data) || void 0 === JP ? void 0 : JP.source : void 0
+       return ee.type === Re.c.IncrementalSnapshot ? null === (Qe = ee.data) || void 0 === Qe ? void 0 : Qe.source : void 0
```

#### 11. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L252` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L252) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L252)

```diff
-           return vP.includes(pP(PP)) || PP.type === SP.e.Custom && (null === (JP = PP.data) || void 0 === JP ? void 0 : JP.tag) === SP.q.active
+           return Ae.includes(Ne(ee)) || ee.type === Re.c.Custom && (null === (Qe = ee.data) || void 0 === Qe ? void 0 : Qe.tag) === Re.l.active
```

#### 12. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L257` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L257) · [Before (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L257)

```diff
-           if (PP.type === SP.e.Custom && "$json_ld" === (null === RP || void 0 === RP ? void 0 : RP.tag)) return;
+           if (ee.type === Re.c.Custom && "$json_ld" === (null === je || void 0 === je ? void 0 : je.tag)) return;
```

#### 13. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L264` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L264) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L264)

```diff
-         if (PP.type === SP.e.Plugin && "rrweb/console@1" === (null === AP || void 0 === AP ? void 0 : AP.plugin)) {
+         if (ee.type === Re.c.Plugin && "rrweb/console@1" === (null === le || void 0 === le ? void 0 : le.plugin)) {
```

#### 14. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L288-L289` → after: `L288-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L288-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L288-L289) · [Before (L288-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L288-L289)

```diff
-         const JP = PP.slice(0, wP.k);
-         this.firstUrl ??= JP, this.urls.size < wP.i && !this.urls.has(JP) && this.urlsLength + JP.length <= wP.g && (this.urls.add(JP), this.urlsLength += JP.length)
+         const Qe = ee.slice(0, re.o);
+         this.firstUrl ??= Qe, this.urls.size < re.k && !this.urls.has(Qe) && this.urlsLength + Qe.length <= re.g && (this.urls.add(Qe), this.urlsLength += Qe.length)
```

#### 15. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L302` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L302) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L302)

```diff
-           if (fP = JP ? PP : fP, GP) null !== (sP = AP) && void 0 !== sP && sP.isActive && (RP += Math.max(1, AP.end - AP.start)), AP = {
+           if (Me = Qe ? ee : Me, ne) null !== (ae = le) && void 0 !== ae && ae.isActive && (je += Math.max(1, le.end - le.start)), le = {
```

#### 16. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L312` → after: `L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L312) · [Before (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L312)

```diff
-     const LP = wP.e / 3;
+     const me = re.c / 3;
```

#### 17. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L330` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L330) · [Before (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L330)

```diff
-         !this.ig && this.chars + fP > this.chunkChars && AP.push(this.finish());
+         !this.LK && this.chars + Me > this.chunkChars && le.push(this.finish());
```

#### 18. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L334` → after: `L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L334) · [Before (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L334)

```diff
-           !this.ig && this.chars + fP.length > this.chunkChars && (AP.push(this.finish()), sP = !1), sP || (this.counter.addMessage(), sP = !0), this.counter.addEvent(PP), this.lines.push(fP), this.chars += fP.length, this.startMs = Math.min(this.startMs, PP.timestamp), this.endM … [truncated]
+           !this.LK && this.chars + Me.length > this.chunkChars && (le.push(this.finish()), ae = !1), ae || (this.counter.addMessage(), ae = !0), this.counter.addEvent(ee), this.lines.push(Me), this.chars += Me.length, this.startMs = Math.min(this.startMs, ee.timestamp), this.endM … [truncated]
```

#### 19. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L338` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L338) · [Before (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L338)

```diff
-         if (this.ig) return null;
+         if (this.LK) return null;
```

#### 20. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L410` → after: `L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L410) · [Before (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L410)

```diff
-       return SP.byteLength > wP.c || GP > wP.e ? (console.warn(`Session replay: dropped a ${GP}-byte page recording chunk, over the size limits`), null) : {
+       return Re.byteLength > re.b || ne > re.c ? (console.warn(`Session replay: dropped a ${ne}-byte page recording chunk, over the size limits`), null) : {
```

#### 21. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L418` → after: `L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L418) · [Before (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L418)

```diff
-     var TP = RP(43944);
+     var he = je(43873);
```

#### 22. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L426` → after: `L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L426) · [Before (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L426)

```diff
-         null === JP || null !== this.tailTimer || this.writer.ig || (this.tailTimer = setTimeout((() => {
+         null === Qe || null !== this.tailTimer || this.writer.LK || (this.tailTimer = setTimeout((() => {
```

#### 23. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L443` → after: `L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L443) · [Before (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L443)

```diff
-         if (!this.tickedSinceVideoCut || this.writer.ig) return;
+         if (!this.tickedSinceVideoCut || this.writer.LK) return;
```

#### 24. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L462` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L462) · [Before (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L462)

```diff
-               return JP.length <= wP.e || (console.warn(`Session replay: dropped a page recording chunk of ${JP.length} characters, over the size limits`), !1)
+               return Qe.length <= re.c || (console.warn(`Session replay: dropped a page recording chunk of ${Qe.length} characters, over the size limits`), !1)
```

#### 25. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L496` → after: `L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L496) · [Before (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L496)

```diff
-           PP.packed ??= (0, TP.e)(PP.text.text)
+           ee.packed ??= (0, he.d)(ee.text.text)
```

#### 26. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L547-L555` → after: `L547-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L547-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L547-L555) · [Before (L547-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L547-L555)

```diff
-     var aP = RP(43968),
-       YP = RP(43983),
-       iP = RP(5370),
-       WP = RP(43972),
-       mP = RP(8584),
-       OP = RP(43978),
-       rP = RP(43997),
-       XP = RP(44006),
-       oP = RP(44013);
+     var Fe = je(43892),
+       ge = je(43911),
+       te = je(5354),
+       Be = je(43900),
+       ze = je(8538),
+       Le = je(43907),
+       Te = je(43917),
+       Ue = je(43923),
+       qe = je(43927);
```

#### 27. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L573` → after: `L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L573) · [Before (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L573)

```diff
-         const fP = Math.round((0, WP.e)());
+         const Me = Math.round((0, Be.c)());
```

#### 28. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L600` → after: `L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L600) · [Before (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L600)

```diff
-         PP > (null !== (RP = null === (AP = this.manifest.still) || void 0 === AP ? void 0 : AP.atMs) && void 0 !== RP ? RP : -1 / 0) && (this.manifest.still = {
+         ee > (null !== (je = null === (le = this.manifest.still) || void 0 === le ? void 0 : le.atMs) && void 0 !== je ? je : -1 / 0) && (this.manifest.still = {
```

#### 29. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L621` → after: `L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L621) · [Before (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L621)

```diff
-           joinedAtMs: Math.round((0, WP.e)()),
+           joinedAtMs: Math.round((0, Be.c)()),
```

#### 30. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L639-L641` → after: `L639-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L639-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L639-L641) · [Before (L639-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L639-L641)

```diff
-         const sP = (0, mP.l)(fP.furthestStep, PP.furthestStep),
-           SP = Math.max(null !== (JP = fP.unboundKeyPresses) && void 0 !== JP ? JP : 0, null !== (RP = PP.unboundKeyPresses) && void 0 !== RP ? RP : 0);
-         return (sP !== fP.furthestStep || SP !== (null !== (AP = fP.unboundKeyPresses) && void 0 !== AP ? AP : 0)) && (void 0 !== sP && (fP.furthestStep = sP), SP > 0 && (fP.unboundKeyPresses = SP), !0)
+         const ae = (0, ze.m)(Me.furthestStep, ee.furthestStep),
+           Re = Math.max(null !== (Qe = Me.unboundKeyPresses) && void 0 !== Qe ? Qe : 0, null !== (je = ee.unboundKeyPresses) && void 0 !== je ? je : 0);
+         return (ae !== Me.furthestStep || Re !== (null !== (le = Me.unboundKeyPresses) && void 0 !== le ? le : 0)) && (void 0 !== ae && (Me.furthestStep = ae), Re > 0 && (Me.unboundKeyPresses = Re), !0)
```

#### 31. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L645` → after: `L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L645) · [Before (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L645)

```diff
-         PP && null === PP.leftAtMs && (PP.leftAtMs = Math.round((0, WP.e)()))
+         ee && null === ee.leftAtMs && (ee.leftAtMs = Math.round((0, Be.c)()))
```

#### 32. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L657` → after: `L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L657) · [Before (L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L657)

```diff
-         if (this.sending) return void(this.queuedSend = kP(null !== (JP = this.queuedSend) && void 0 !== JP ? JP : [], PP));
+         if (this.sending) return void(this.queuedSend = ye(null !== (Qe = this.queuedSend) && void 0 !== Qe ? Qe : [], ee));
```

#### 33. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L670` → after: `L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L670) · [Before (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L670)

```diff
-           of null !== (JP = this.prepareSend(PP)) && void 0 !== JP ? JP : []) {
+           of null !== (Qe = this.prepareSend(ee)) && void 0 !== Qe ? Qe : []) {
```

#### 34. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L672` → after: `L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L672) · [Before (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L672)

```diff
-           rP.g.sendBeacon(NP(), JSON.stringify(RP)) || (0, XP.b)(NP(), RP)
+           Te.i.sendBeacon(Je(), JSON.stringify(je)) || (0, Ue.e)(Je(), je)
```

#### 35. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L681` → after: `L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L681) · [Before (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L681)

```diff
-           const PP = await (0, XP.b)(NP(), JP);
+           const ee = await (0, Ue.e)(Je(), Qe);
```

#### 36. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L702` → after: `L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L702) · [Before (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L702)

```diff
-         this.manifest.endedAtMs = Math.round((0, WP.e)());
+         this.manifest.endedAtMs = Math.round((0, Be.c)());
```

#### 37. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L707` → after: `L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L707) · [Before (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L707)

```diff
-         }), (0, oP.e)(this.requestBase(this.manifest.endedAtMs), JP)
+         }), (0, qe.d)(this.requestBase(this.manifest.endedAtMs), Qe)
```

#### 38. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L809` → after: `L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L809) · [Before (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L809)

```diff
-         return this.leaving() && PP <= YP.b
+         return this.leaving() && ee <= ge.c
```

#### 39. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L818` → after: `L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L818) · [Before (L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L818)

```diff
-         const sP = this.manifest.requestBase(Math.max(Math.round((0, WP.e)()), fP.endMs)),
+         const ae = this.manifest.requestBase(Math.max(Math.round((0, Be.c)()), Me.endMs)),
```

#### 40. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L830` → after: `L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L830) · [Before (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L830)

```diff
-         (0, XP.b)(NP(), SP).then((JP => {
+         (0, Ue.e)(Je(), Re).then((Qe => {
```

#### 41. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L839-L840` → after: `L839-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L839-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L839-L840) · [Before (L839-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L839-L840)

```diff
-     var eP = RP(5235),
-       dP = RP(115),
+     var He = je(5225),
+       se = je(117),
```

#### 42. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L842-L843` → after: `L842-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L842-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L842-L843) · [Before (L842-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L842-L843)

```diff
-       BP = RP(36),
-       QP = RP(6371);
+       de = je(42),
+       ke = je(6369);
```

#### 43. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L849-L850` → after: `L849-L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L849-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L849-L850) · [Before (L849-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L849-L850)

```diff
-       const JP = BP.h.getItem(PP);
-       return "number" === typeof JP && Number.isFinite(JP) ? JP : null
+       const Qe = de.i.getItem(ee);
+       return "number" === typeof Qe && Number.isFinite(Qe) ? Qe : null
```

#### 44. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L854` → after: `L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L854) · [Before (L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L854)

```diff
-       const fP = BP.h.getItem(PP);
+       const Me = de.i.getItem(ee);
```

#### 45. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L859-L860` → after: `L859-L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L859-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L859-L860) · [Before (L859-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L859-L860)

```diff
-       const JP = BP.h.getItem("replayGrab");
-       return "stream" === JP ? [(0, eP.d)()] : "videoFrame" === JP || "bitmap" === JP ? [] : PP
+       const Qe = de.i.getItem("replayGrab");
+       return "stream" === Qe ? [(0, He.e)()] : "videoFrame" === Qe || "bitmap" === Qe ? [] : ee
```

#### 46. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L863-L865` → after: `L863-L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L863-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L863-L865) · [Before (L863-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L863-L865)

```diff
-       VP = RP(1471),
-       EP = RP(44017),
-       uP = RP(44026);
+       ue = je(1441),
+       Ze = je(43932),
+       De = je(43941);
```

#### 47. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L868` → after: `L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L868) · [Before (L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L868)

```diff
-       return `replayJoiner/${PP}`
+       return `replayJoiner/${ee}`
```

#### 48. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L872` → after: `L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L872) · [Before (L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L872)

```diff
-         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rP.g;
+         let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Te.i;
```

#### 49. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L876-L878` → after: `L876-L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L876-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L876-L878) · [Before (L876-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L876-L878)

```diff
-         const RP = (0, EP.h)(PP, JP),
-           AP = bP.l + (0, bP.r)(RP.size);
-         return this.post(bP.f, RP, RP.size, AP, PP.sequence)
+         const je = (0, Ze.e)(ee, Qe),
+           le = Ve.p + (0, Ve.u)(je.size);
+         return this.post(Ve.h, je, je.size, le, ee.sequence)
```

#### 50. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L882` → after: `L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L882) · [Before (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L882)

```diff
-         return this.post(bP.b, JP, (0, rP.i)(JP), 2 * bP.l, PP.sequence)
+         return this.post(Ve.d, Qe, (0, Te.k)(Qe), 2 * Ve.p, ee.sequence)
```

#### 51. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L885` → after: `L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L885) · [Before (L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L885)

```diff
-         return !this.keepalive.isInFlight(PJ(PP.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${bP.j}`, JSON.stringify(PP))
+         return !this.keepalive.isInFlight(eQ(ee.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${Ve.o}`, JSON.stringify(ee))
```

#### 52. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L888` → after: `L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L888) · [Before (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L888)

```diff
-         const sP = `${this.baseUrl}${PP}`,
+         const ae = `${this.baseUrl}${ee}`,
```

#### 53. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L895` → after: `L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L895) · [Before (L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L895)

```diff
-             signal: (0, VP.y)(AP)
+             signal: (0, ue.A)(le)
```

#### 54. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L897-L898` → after: `L897-L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L897-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L897-L898) · [Before (L897-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L897-L898)

```diff
-           GP = RP <= rP.d ? await this.keepalive.fetch(sP, SP, RP, PJ(fP)) : await fetch(sP, SP);
-         if (!GP.ok) throw new uP.d(`Part joiner ${PP} failed with ${GP.status}`, GP.status);
+           ne = je <= Te.e ? await this.keepalive.fetch(ae, Re, je, eQ(Me)) : await fetch(ae, Re);
+         if (!ne.ok) throw new De.c(`Part joiner ${ee} failed with ${ne.status}`, ne.status);
```

#### 55. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L905` → after: `L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L905) · [Before (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L905)

```diff
-         releaseUrl: `${PP.url}${bP.j}`,
+         releaseUrl: `${ee.url}${Ve.o}`,
```

#### 56. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L908-L909` → after: `L908-L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L908-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L908-L909) · [Before (L908-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L908-L909)

```diff
-           url: `${PP.url}${bP.i}`,
-           maxBytes: bP.c
+           url: `${ee.url}${Ve.k}`,
+           maxBytes: Ve.g
```

#### 57. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L913` → after: `L913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L913) · [Before (L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L913)

```diff
-     var AJ = RP(6382);
+     var lQ = je(6379);
```

#### 58. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L935` → after: `L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L935) · [Before (L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L935)

```diff
-           lateUploadUntilMs: JP.expiresAtMs + YP.d,
+           lateUploadUntilMs: Qe.expiresAtMs + ge.e,
```

#### 59. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L939` → after: `L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L939) · [Before (L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L939)

```diff
-         }, null === (fP = navigator.locks) || void 0 === fP || fP.request((0, AJ.u)(JP.recordingId), (() => new Promise((() => {})))), this.putRecording()
+         }, null === (Me = navigator.locks) || void 0 === Me || Me.request((0, lQ.t)(Qe.recordingId), (() => new Promise((() => {})))), this.putRecording()
```

#### 60. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L993` → after: `L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L993) · [Before (L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L993)

```diff
-         this.record.nextDomSequence = Math.max(null !== (fP = this.record.nextDomSequence) && void 0 !== fP ? fP : 0, PP + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
+         this.record.nextDomSequence = Math.max(null !== (Me = this.record.nextDomSequence) && void 0 !== Me ? Me : 0, ee + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
```

#### 61. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1031` → after: `L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1031) · [Before (L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1031)

```diff
-         BP.h.setItem(AJ.l, !0)
+         de.i.setItem(lQ.n, !0)
```

#### 62. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1095` → after: `L1095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1095) · [Before (L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1095)

```diff
-     var GJ = RP(39393),
+     var nQ = je(39308),
```

#### 63. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1099` → after: `L1099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1099) · [Before (L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1099)

```diff
-       return lJ()('/*! For license information please see sessionReplayVideo.worker.acb182b6.worker.js.LICENSE.txt */\n(()=>{var PP={9:()=>{}},JP={};function RP(AP){var fP=JP[AP];if(void 0!==fP)return fP.exports;var sP=JP[AP]={exports:{}};return PP[AP](sP,sP.exports,RP),sP.export … [truncated]
+       return YQ()('/*! For license information please see sessionReplayVideo.worker.1bc5775b.worker.js.LICENSE.txt */\n(()=>{var ee={15:()=>{}},Qe={};function je(le){var Me=Qe[le];if(void 0!==Me)return Me.exports;var ae=Qe[le]={exports:{}};return ee[le](ae,ae.exports,je),ae.expor … [truncated]
```

#### 64. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1152` → after: `L1152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1152) · [Before (L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1152)

```diff
-         this.requester = "requestFrame" in AP ? AP : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(RP), this.video.requestVideoFrameCallback(this.onVideoFrame)
+         this.requester = "requestFrame" in le ? le : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(je), this.video.requestVideoFrameCallback(this.onVideoFrame)
```

#### 65. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1179` → after: `L1179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1179) · [Before (L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1179)

```diff
-             this.stream === JP && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${PP instanceof Error?PP.message:String(PP)}`))
+             this.stream === Qe && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${ee instanceof Error?ee.message:String(ee)}`))
```

#### 66. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1236` → after: `L1236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1236) · [Before (L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1236)

```diff
-             const AP = JP.width * JP.height < PP.width * PP.height ? JP : PP;
+             const le = Qe.width * Qe.height < ee.width * ee.height ? Qe : ee;
```

#### 67. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1304` → after: `L1304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1304) · [Before (L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1304)

```diff
-         !(PP instanceof DOMException && "InvalidStateError" === PP.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${PP instanceof Error?PP.message:String(PP)}`))
+         !(ee instanceof DOMException && "InvalidStateError" === ee.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${ee instanceof Error?ee.message:String(ee)}`))
```

#### 68. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1317` → after: `L1317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1317) · [Before (L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1317)

```diff
-     var pJ = RP(1554);
+     var NQ = je(1532);
```

#### 69. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1330` → after: `L1330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1330) · [Before (L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1330)

```diff
-         const JP = (0, pJ.U)().gameRender();
+         const Qe = (0, NQ.ab)().gameRender();
```

#### 70. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1333` → after: `L1333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1333) · [Before (L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1333)

```diff
-         return this.canvas = JP.canvas, this.observe(JP.canvas, null !== (PP = JP.contextEvents) && void 0 !== PP ? PP : JP.canvas), RP ? this.events.onCanvasSwapped(JP) : this.events.onFirstCanvas(JP), JP
+         return this.canvas = Qe.canvas, this.observe(Qe.canvas, null !== (ee = Qe.contextEvents) && void 0 !== ee ? ee : Qe.canvas), je ? this.events.onCanvasSwapped(Qe) : this.events.onFirstCanvas(Qe), Qe
```

#### 71. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1446` → after: `L1446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1446) · [Before (L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1446)

```diff
-             console.warn(`Session replay part joiner failed on video segment ${JP.sequence}; uploading ${AP?"every held segment":"it"} straight to storage.`, PP), "unreachable" === RP && (this.downUntilMs = this.options.nowMs() + HJ);
+             console.warn(`Session replay part joiner failed on video segment ${Qe.sequence}; uploading ${le?"every held segment":"it"} straight to storage.`, ee), "unreachable" === je && (this.downUntilMs = this.options.nowMs() + pQ);
```

#### 72. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1472` → after: `L1472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1472) · [Before (L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1472)

```diff
-             if (void 0 === RP) throw new ZJ("missing", `the joiner asked for part ${JP} of ${PP.parts.length}`);
+             if (void 0 === je) throw new cQ("missing", `the joiner asked for part ${Qe} of ${ee.parts.length}`);
```

#### 73. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1495` → after: `L1495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1495) · [Before (L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1495)

```diff
-         if ("refused" === PP.outcome) return this.refused = !0, new ZJ("refused", `refused: ${PP.reason}`);
+         if ("refused" === ee.outcome) return this.refused = !0, new cQ("refused", `refused: ${ee.reason}`);
```

#### 74. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1497` → after: `L1497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1497) · [Before (L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1497)

```diff
-         return new ZJ(JP, `answered ${PP.outcome}`)
+         return new cQ(Qe, `answered ${ee.outcome}`)
```

#### 75. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1513` → after: `L1513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1513) · [Before (L1513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1513)

```diff
-     const DJ = rP.d;
+     const SQ = Te.e;
```

#### 76. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1654` → after: `L1654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1654) · [Before (L1654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1654)

```diff
-             return null !== fP && fP >= this.nextTelemetrySequence() && (null !== (sP = null === (SP = this.telemetry) || void 0 === SP ? void 0 : SP.sequence) && void 0 !== sP ? sP : -1) <= fP && void 0 !== RP.telemetryTarget && (this.telemetry = {
+             return null !== Me && Me >= this.nextTelemetrySequence() && (null !== (ae = null === (Re = this.telemetry) || void 0 === Re ? void 0 : Re.sequence) && void 0 !== ae ? ae : -1) <= Me && void 0 !== je.telemetryTarget && (this.telemetry = {
```

#### 77. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1680` → after: `L1680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1680) · [Before (L1680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1680)

```diff
-       return `${PP}:${JP}`
+       return `${ee}:${Qe}`
```

#### 78. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1711` → after: `L1711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1711) · [Before (L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1711)

```diff
-           return null !== (PP = this.nextSequence.get("telemetry")) && void 0 !== PP ? PP : 0
+           return null !== (ee = this.nextSequence.get("telemetry")) && void 0 !== ee ? ee : 0
```

#### 79. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1755` → after: `L1755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1755) · [Before (L1755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1755)

```diff
-         const fP = null !== (JP = null !== (RP = null === (AP = PP.part) || void 0 === AP ? void 0 : AP.sequence) && void 0 !== RP ? RP : PP.sequence) && void 0 !== JP ? JP : null;
+         const Me = null !== (Qe = null !== (je = null === (le = ee.part) || void 0 === le ? void 0 : le.sequence) && void 0 !== je ? je : ee.sequence) && void 0 !== Qe ? Qe : null;
```

#### 80. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1761` → after: `L1761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1761) · [Before (L1761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1761)

```diff
-             sequence: null !== fP && void 0 !== fP ? fP : this.takeSequence(PP.kind)
+             sequence: null !== Me && void 0 !== Me ? Me : this.takeSequence(ee.kind)
```

#### 81. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1772` → after: `L1772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1772) · [Before (L1772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1772)

```diff
-         const RP = null !== (JP = this.nextSequence.get(PP)) && void 0 !== JP ? JP : 0;
+         const je = null !== (Qe = this.nextSequence.get(ee)) && void 0 !== Qe ? Qe : 0;
```

#### 82. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1810` → after: `L1810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1810) · [Before (L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1810)

```diff
-             this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= PP.bytes.byteLength, "uploaded" !== JP.type ? (this.callbacks.onDropped(PP, JP.reason, PP.sequence), this.segmentBroken(PP), "refused" !== JP.type || this.stopped || "telemetry" !== PP.kind || (console. … [truncated]
+             this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= ee.bytes.byteLength, "uploaded" !== Qe.type ? (this.callbacks.onDropped(ee, Qe.reason, ee.sequence), this.segmentBroken(ee), "refused" !== Qe.type || this.stopped || "telemetry" !== ee.kind || (console. … [truncated]
```

#### 83. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1827` → after: `L1827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1827) · [Before (L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1827)

```diff
-                 throw new Error(`rejected for now: ${RP.reason}`)
+                 throw new Error(`rejected for now: ${je.reason}`)
```

#### 84. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1834` → after: `L1834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1834) · [Before (L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1834)

```diff
-               if (AP instanceof uP.d && null !== AP.status && AP.status < 500 && !XJ.has(AP.status) && (null === AP.storageCode || !oJ.has(AP.storageCode))) return console.warn(`Session replay ${PP.kind} segment ${PP.sequence} refused by storage:`, AP), {
+               if (le instanceof De.c && null !== le.status && le.status < 500 && !UQ.has(le.status) && (null === le.storageCode || !qQ.has(le.storageCode))) return console.warn(`Session replay ${ee.kind} segment ${ee.sequence} refused by storage:`, le), {
```

#### 85. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1845-L1846` → after: `L1845-L1846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1845-L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1845-L1846) · [Before (L1845-L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1845-L1846)

```diff
-               sP = void 0 === PP.part ? "" : ` part ${PP.part.index}`;
-             if (console.warn(`Session replay ${PP.kind} segment ${PP.sequence}${sP} upload failed:`, AP), AP instanceof uP.d && (403 === AP.status && (JP = null, void 0 !== PP.part && this.targets.expire(PP.kind, PP.sequence, PP.part.index)), ++RP >= this.options.maxAttempts)) re … [truncated]
+               ae = void 0 === ee.part ? "" : ` part ${ee.part.index}`;
+             if (console.warn(`Session replay ${ee.kind} segment ${ee.sequence}${ae} upload failed:`, le), le instanceof De.c && (403 === le.status && (Qe = null, void 0 !== ee.part && this.targets.expire(ee.kind, ee.sequence, ee.part.index)), ++je >= this.options.maxAttempts)) re … [truncated]
```

#### 86. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1864` → after: `L1864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1864) · [Before (L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1864)

```diff
-           return "rejected" in RP ? RP : {
+           return "rejected" in je ? je : {
```

#### 87. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1887` → after: `L1887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1887) · [Before (L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1887)

```diff
-         return "rejected" in fP ? fP : {
+         return "rejected" in Me ? Me : {
```

#### 88. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2001` → after: `L2001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2001) · [Before (L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2001)

```diff
-           }, null !== (AP = PP.completeUntilIndex) && void 0 !== AP ? AP : 0)
+           }, null !== (le = ee.completeUntilIndex) && void 0 !== le ? le : 0)
```

#### 89. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2029-L2031` → after: `L2029-L2031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2029-L2031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2029-L2031) · [Before (L2029-L2031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2029-L2031)

```diff
-     var FJ = RP(5226),
-       kJ = RP(6389),
-       qJ = RP(6366);
+     var CQ = je(5222),
+       yQ = je(6383),
+       IQ = je(6367);
```

#### 90. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2036` → after: `L2036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2036) · [Before (L2036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2036)

```diff
-             void 0 === PP.noVideo ? this.attachToCanvas(PP) : (0, kJ.o)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = PP.noVideo, this.setVideoStatus("unsupported", null))
+             void 0 === ee.noVideo ? this.attachToCanvas(ee) : (0, yQ.m)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = ee.noVideo, this.setVideoStatus("unsupported", null))
```

#### 91. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2061` → after: `L2061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2061) · [Before (L2061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2061)

```diff
-           console.warn("Session replay couldn't start its video; recording DOM and events without it.", JP), this.videoUnavailable(`video couldn't start: ${JP instanceof Error?JP.message:String(JP)}`)
+           console.warn("Session replay couldn't start its video; recording DOM and events without it.", Qe), this.videoUnavailable(`video couldn't start: ${Qe instanceof Error?Qe.message:String(Qe)}`)
```

#### 92. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2067` → after: `L2067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2067) · [Before (L2067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2067)

```diff
-           SP = (0, YP.r)(JP),
+           Re = (0, ge.p)(Qe),
```

#### 93. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2078-L2079` → after: `L2078-L2079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2078-L2079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2078-L2079) · [Before (L2078-L2079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2078-L2079)

```diff
-           console.error("Session replay video worker error.", PP.message), this.worker === sP && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${PP.message||"it didn't load"}`))
-         }, this.worker = sP, this.uploads = wP, this.joiner = lP, this.deps.debug.joiner = null !== (RP = null === lP || void 0 === lP ? void 0 : lP.stats) && void 0 !== RP ? RP : null, this.videoStarted = !0, this.deps.stills.start();
+           console.error("Session replay video worker error.", ee.message), this.worker === ae && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${ee.message||"it didn't load"}`))
+         }, this.worker = ae, this.uploads = re, this.joiner = Ye, this.deps.debug.joiner = null !== (je = null === Ye || void 0 === Ye ? void 0 : Ye.stats) && void 0 !== je ? je : null, this.videoStarted = !0, this.deps.stills.start();
```

#### 94. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2081` → after: `L2081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2081) · [Before (L2081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2081)

```diff
-           gP = (0, eP.d)();
+           Ke = (0, He.e)();
```

#### 95. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2095` → after: `L2095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2095) · [Before (L2095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2095)

```diff
-           journalRecordingId: null !== (AP = null === (fP = this.deps.journal) || void 0 === fP ? void 0 : fP.recordingId) && void 0 !== AP ? AP : null
+           journalRecordingId: null !== (le = null === (Me = this.deps.journal) || void 0 === Me ? void 0 : Me.recordingId) && void 0 !== le ? le : null
```

#### 96. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2115` → after: `L2115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2115) · [Before (L2115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2115)

```diff
-           pausedChanged: qJ.j
+           pausedChanged: IQ.i
```

#### 97. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2149` → after: `L2149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2149) · [Before (L2149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2149)

```diff
-               atMs: (0, WP.e)(),
+               atMs: (0, Be.c)(),
```

#### 98. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2153` → after: `L2153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2153) · [Before (L2153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2153)

```diff
-             }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${PP.level} (${PP.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
+             }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${ee.level} (${ee.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
```

#### 99. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2164` → after: `L2164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2164) · [Before (L2164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2164)

```diff
-         (0, kJ.o)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = JP, "stopped_error" === PP && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(PP, JP))
+         (0, yQ.m)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = Qe, "stopped_error" === ee && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(ee, Qe))
```

#### 100. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2167` → after: `L2167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2167) · [Before (L2167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2167)

```diff
-         this.videoStatus = PP, (0, kJ.o)(PP) || (0, FJ.k)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, qJ.m)(PP, JP)
+         this.videoStatus = ee, (0, yQ.m)(ee) || (0, CQ.k)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, IQ.j)(ee, Qe)
```

#### 101. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2172` → after: `L2172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2172) · [Before (L2172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2172)

```diff
-         console.warn(`Session replay stats: ${JP} fps encoded, ${PP.encodeWidth}x${PP.encodeHeight} ${PP.hardwareAcceleration}`)
+         console.warn(`Session replay stats: ${Qe} fps encoded, ${ee.encodeWidth}x${ee.encodeHeight} ${ee.hardwareAcceleration}`)
```

#### 102. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2175` → after: `L2175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2175) · [Before (L2175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2175)

```diff
-         (0, kJ.o)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
+         (0, yQ.m)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
```

#### 103. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2192` → after: `L2192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2192) · [Before (L2192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2192)

```diff
-     const dJ = 3 * rP.d / 4,
+     const sQ = 3 * Te.e / 4,
```

#### 104. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2198` → after: `L2198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2198) · [Before (L2198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2198)

```diff
-     var BJ = RP(44028);
+     var dQ = je(43948);
```

#### 105. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2201` → after: `L2201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2201) · [Before (L2201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2201)

```diff
-         maxBytes: YP.l
+         maxBytes: ge.k
```

#### 106. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2206` → after: `L2206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2206) · [Before (L2206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2206)

```diff
-         let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rP.g;
+         let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Te.i;
```

#### 107. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2220` → after: `L2220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2220) · [Before (L2220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2220)

```diff
-         const sP = RP.byteLength <= QJ.maxBytes ? RP : AP;
+         const ae = je.byteLength <= kQ.maxBytes ? je : le;
```

#### 108. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2230` → after: `L2230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2230) · [Before (L2230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2230)

```diff
-         if (this.stopped || null === RP || RP.atMs <= (null !== (PP = null === (JP = this.queued) || void 0 === JP ? void 0 : JP.atMs) && void 0 !== PP ? PP : -1 / 0)) return;
+         if (this.stopped || null === je || je.atMs <= (null !== (ee = null === (Qe = this.queued) || void 0 === Qe ? void 0 : Qe.atMs) && void 0 !== ee ? ee : -1 / 0)) return;
```

#### 109. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2260` → after: `L2260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2260) · [Before (L2260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2260)

```diff
-         if (this.stopped || null === fP || fP.atMs <= (null !== (PP = null === (JP = this.manifest.contents.still) || void 0 === JP ? void 0 : JP.atMs) && void 0 !== PP ? PP : -1 / 0)) return;
+         if (this.stopped || null === Me || Me.atMs <= (null !== (ee = null === (Qe = this.manifest.contents.still) || void 0 === Qe ? void 0 : Qe.atMs) && void 0 !== ee ? ee : -1 / 0)) return;
```

#### 110. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2263` → after: `L2263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2263) · [Before (L2263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2263)

```diff
-         const SP = null !== (AP = null === sP || void 0 === sP ? void 0 : sP.sequence) && void 0 !== AP ? AP : this.nextSequence,
+         const Re = null !== (le = null === ae || void 0 === ae ? void 0 : ae.sequence) && void 0 !== le ? le : this.nextSequence,
```

#### 111. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2275` → after: `L2275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2275) · [Before (L2275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2275)

```diff
-         }, JP, CJ, this.keepalive)) && void 0 !== RP ? RP : null;
+         }, Qe, OQ, this.keepalive)) && void 0 !== je ? je : null;
```

#### 112. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2280` → after: `L2280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2280) · [Before (L2280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2280)

```diff
-         } = (0, BJ.k)(PP, JP, CJ);
+         } = (0, dQ.j)(ee, Qe, OQ);
```

#### 113. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2294-L2299` → after: `L2294-L2299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2294-L2299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2294-L2299) · [Before (L2294-L2299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2294-L2299)

```diff
-     var UJ = RP(6374),
-       tJ = RP(44033),
-       bJ = RP(44039),
-       VJ = RP(44046),
-       EJ = RP(8592),
-       uJ = RP(8600);
+     var xQ = je(6372),
+       EQ = je(43955),
+       VQ = je(43958),
+       uQ = je(43976),
+       ZQ = je(8540),
+       DQ = je(8543);
```

#### 114. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2306` → after: `L2306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2306) · [Before (L2306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2306)

```diff
-         this.writer = new EJ.c((0, WP.e)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
+         this.writer = new ZQ.d((0, Be.c)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
```

#### 115. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2309-L2311` → after: `L2309-L2311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2309-L2311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2309-L2311) · [Before (L2309-L2311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2309-L2311)

```diff
-         null !== PP && (this.setActionBits(PP.getActionBits(), (0, WP.e)()), this.setPointerLocked(PP.isPointerLocked(), (0, WP.e)()), this.unsubscribers.push(PP.onKey(((PP, JP, AP, fP, sP, SP) => {
-           const GP = (0, uJ.e)(PP);
-           sP || !RP ? this.writer.writeKey(PR(SP), GP, JP, AP, fP) : 0 !== GP && null === (0, uJ.g)(PP) && this.writer.writeKey(PR(SP), 0, JP, AP, fP)
+         null !== ee && (this.setActionBits(ee.getActionBits(), (0, Be.c)()), this.setPointerLocked(ee.isPointerLocked(), (0, Be.c)()), this.unsubscribers.push(ee.onKey(((ee, Qe, le, Me, ae, Re) => {
+           const ne = (0, DQ.d)(ee);
+           ae || !je ? this.writer.writeKey(ej(Re), ne, Qe, le, Me) : 0 !== ne && null === (0, DQ.h)(ee) && this.writer.writeKey(ej(Re), 0, Qe, le, Me)
```

#### 116. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2316` → after: `L2316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2316) · [Before (L2316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2316)

```diff
-         })))), this.unsubscribers.push((0, pJ.K)((() => {
+         })))), this.unsubscribers.push((0, NQ.S)((() => {
```

#### 117. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2318` → after: `L2318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2318) · [Before (L2318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2318)

```diff
-           this.writer.writeFrame((0, WP.e)() - PP, PP), this.framesSinceFpsSample++, JP()
+           this.writer.writeFrame((0, Be.c)() - ee, ee), this.framesSinceFpsSample++, Qe()
```

#### 118. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2322` → after: `L2322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2322) · [Before (L2322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2322)

```diff
-         this.writer.writeState((0, WP.e)(), {
+         this.writer.writeState((0, Be.c)(), {
```

#### 119. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2335` → after: `L2335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2335) · [Before (L2335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2335)

```diff
-         this.writer.writeEvent((0, WP.e)(), PP)
+         this.writer.writeEvent((0, Be.c)(), ee)
```

#### 120. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2351` → after: `L2351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2351) · [Before (L2351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2351)

```diff
-           JP = (0, WP.e)(),
+           Qe = (0, Be.c)(),
```

#### 121. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2370` → after: `L2370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2370) · [Before (L2370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2370)

```diff
-     var RR = RP(44052);
+     var jj = je(43984);
```

#### 122. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2375-L2377` → after: `L2375-L2377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2375-L2377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2375-L2377) · [Before (L2375-L2377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2375-L2377)

```diff
-         const AP = JP.dryRun ? null : null !== (RP = PP.partJoiner) && void 0 !== RP ? RP : null,
-           fP = null === AP ? null : (0, EP.k)(RJ(AP)),
-           SP = JP.dryRun ? new BJ.c : new BJ.g((0, OP.b)().segmentUploadUrl, {
+         const le = Qe.dryRun ? null : null !== (je = ee.partJoiner) && void 0 !== je ? je : null,
+           Me = null === le ? null : (0, Ze.g)(jQ(le)),
+           Re = Qe.dryRun ? new dQ.c : new dQ.f((0, Le.b)().segmentUploadUrl, {
```

#### 123. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2386-L2389` → after: `L2386-L2389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2386-L2389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2386-L2389) · [Before (L2386-L2389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2386-L2389)

```diff
-               maxFps: null !== (JP = MP("replayMaxFps")) && void 0 !== JP ? JP : SP.maxFps,
-               maxMacroblocks: null !== (RP = MP("replayMaxMacroblocks")) && void 0 !== RP ? RP : SP.maxMacroblocks,
-               captureBudgetMsPerSecond: null !== (AP = MP("replayCaptureBudgetMs")) && void 0 !== AP ? AP : SP.captureBudgetMsPerSecond,
-               captureFrameCostFloorMs: null !== (fP = MP("replayCaptureCostFloorMs")) && void 0 !== fP ? fP : SP.captureFrameCostFloorMs,
+               maxFps: null !== (Qe = Xe("replayMaxFps")) && void 0 !== Qe ? Qe : Re.maxFps,
+               maxMacroblocks: null !== (je = Xe("replayMaxMacroblocks")) && void 0 !== je ? je : Re.maxMacroblocks,
+               captureBudgetMsPerSecond: null !== (le = Xe("replayCaptureBudgetMs")) && void 0 !== le ? le : Re.captureBudgetMsPerSecond,
+               captureFrameCostFloorMs: null !== (Me = Xe("replayCaptureCostFloorMs")) && void 0 !== Me ? Me : Re.captureFrameCostFloorMs,
```

#### 124. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2403-L2404` → after: `L2403-L2404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2403-L2404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2403-L2404) · [Before (L2403-L2404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2403-L2404)

```diff
-         const gP = (0, kJ.e)(GP);
-         this.videoConfig = GP && (0, kJ.i)(GP), (0, FJ.k)((0, kJ.o)(gP) ? "video" : "dom_only", PP), this.manifest = new FP(PP.recordingId, PP.uploadToken, !JP.dryRun, {
+         const Ke = (0, yQ.c)(ne);
+         this.videoConfig = ne && (0, yQ.g)(ne), (0, CQ.k)((0, yQ.m)(Ke) ? "video" : "dom_only", ee), this.manifest = new Ce(ee.recordingId, ee.uploadToken, !Qe.dryRun, {
```

#### 125. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2417` → after: `L2417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2417) · [Before (L2417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2417)

```diff
-             if ("videoSegments" === JP) null === (AP = this.video.uploads) || void 0 === AP || AP.listed(RP.sequence, null !== (fP = RP.parts) && void 0 !== fP ? fP : null);
+             if ("videoSegments" === Qe) null === (le = this.video.uploads) || void 0 === le || le.listed(je.sequence, null !== (Me = je.parts) && void 0 !== Me ? Me : null);
```

#### 126. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2446` → after: `L2446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2446) · [Before (L2446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2446)

```diff
-             this.debug.uploadedBytesByKind[PP.kind] = (null !== (RP = this.debug.uploadedBytesByKind[PP.kind]) && void 0 !== RP ? RP : 0) + PP.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(PP.meta, JP, PP.bytes), this.pageExi … [truncated]
+             this.debug.uploadedBytesByKind[ee.kind] = (null !== (je = this.debug.uploadedBytesByKind[ee.kind]) && void 0 !== je ? je : 0) + ee.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(ee.meta, Qe, ee.bytes), this.pageExi … [truncated]
```

#### 127. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2450` → after: `L2450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2450) · [Before (L2450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2450)

```diff
-             if (console.warn(`Session replay dropped a ${PP.kind} segment: ${JP}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === PP.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (AP = this.video.uplo … [truncated]
+             if (console.warn(`Session replay dropped a ${ee.kind} segment: ${Qe}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === ee.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (le = this.video.uplo … [truncated]
```

#### 128. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2461` → after: `L2461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2461) · [Before (L2461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2461)

```diff
-             this.stop(`uploads refused: ${PP}`)
+             this.stop(`uploads refused: ${ee}`)
```

#### 129. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2497` → after: `L2497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2497) · [Before (L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2497)

```diff
-             logStats: !0 === BP.h.getItem("replayLogStats")
+             logStats: !0 === de.i.getItem("replayLogStats")
```
