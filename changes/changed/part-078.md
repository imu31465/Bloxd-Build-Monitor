# Changed — Bundle Modifications Report (Part 078 / 085)

- **Updated at**: `2026-12-31T00:30 JST`
- **Part**: `78 / 85` (**311** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 077](part-077.md) · [Part 079 →](part-079.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (sc9uua.5741bbec → f61kqq.249dffbe · continued)

- **File**: `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (117 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d)

#### 58. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L643` → after: `L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L648) · [Before (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L643)

```diff
-           this.pendingSave = dm, this.editsAtSave = this.edits, this.deps.client.save((0, Lm.f)()).then((mm => {
+           this.pendingSave = am, this.editsAtSave = this.edits, this.deps.client.save((0, cm.g)()).then((mm => {
```

#### 59. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L664` → after: `L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L669) · [Before (L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L664)

```diff
-         this.fileHandle = mm, this.fileName = null !== (Um = null !== (dm = null === mm || void 0 === mm ? void 0 : mm.name) && void 0 !== dm ? dm : Hm) && void 0 !== Um ? Um : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this … [truncated]
+         this.fileHandle = mm, this.fileName = null !== (Qm = null !== (am = null === mm || void 0 === mm ? void 0 : mm.name) && void 0 !== am ? am : xm) && void 0 !== Qm ? Qm : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this … [truncated]
```

#### 60. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L667` → after: `L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L672) · [Before (L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L667)

```diff
-         this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(dm.c.coreStopped.text)), this.rejectSave(new Error(dm.c.saveClosed.text)), this.lastView = null, this.deps.onChange()
+         this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(am.d.coreStopped.text)), this.rejectSave(new Error(am.d.saveClosed.text)), this.lastView = null, this.deps.onChange()
```

#### 61. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L673` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L678) · [Before (L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L673)

```diff
-         this.lastView = dm, this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.opening && null !== dm && dm.state !== Pm.yd.None && dm.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.followOpened(dm), this.settleOpen(null), (0, Bm.i)()), this.c … [truncated]
+         this.lastView = am, this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.opening && null !== am && am.state !== Ym.sd.None && am.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.followOpened(am), this.settleOpen(null), (0, gm.e)()), this.c … [truncated]
```

#### 62. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L683` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L688) · [Before (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L683)

```diff
-           Rb: Um
+           Py: Qm
```

#### 63. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L692` → after: `L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L697) · [Before (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L692)

```diff
-         (0, Bm.i)(), this.following.cropped(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
+         (0, gm.e)(), this.following.cropped(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
```

#### 64. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L696` → after: `L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L701) · [Before (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L696)

```diff
-           case Pm.od.TooLarge:
+           case Ym.gd.TooLarge:
```

#### 65. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L698-L699` → after: `L703-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L703-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L703-L704) · [Before (L698-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L698-L699)

```diff
-           case Pm.od.Open:
-           case Pm.od.NothingStaged: {
+           case Ym.gd.Open:
+           case Ym.gd.NothingStaged: {
```

#### 66. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L701` → after: `L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L706) · [Before (L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L701)

```diff
-             const Hm = (0, Dm.i)(mm.version) ? dm.c.replayTooOld : dm.c.cantOpen;
+             const xm = (0, nm.c)(mm.version) ? am.d.replayTooOld : am.d.cantOpen;
```

#### 67. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L705-L706` → after: `L710-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L710-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L710-L711) · [Before (L705-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L705-L706)

```diff
-           case Pm.od.Crop:
-             if (mm.code === Pm.md.Busy) {
+           case Ym.gd.Crop:
+             if (mm.code === Ym.ed.Busy) {
```

#### 68. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L714` → after: `L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L719) · [Before (L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L714)

```diff
-             this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(dm.c.cropFailed);
+             this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(am.d.cropFailed);
```

#### 69. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L716-L719` → after: `L721-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L721-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L721-L724) · [Before (L716-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L716-L719)

```diff
-           case Pm.od.ModuleTrap:
-           case Pm.od.ModuleLoad:
-           case Pm.od.Port:
-             this.moduleEnded(mm.reason === Pm.od.ModuleTrap ? dm.c.coreStopped : dm.c.cantOpen);
+           case Ym.gd.ModuleTrap:
+           case Ym.gd.ModuleLoad:
+           case Ym.gd.Port:
+             this.moduleEnded(mm.reason === Ym.gd.ModuleTrap ? am.d.coreStopped : am.d.cantOpen);
```

#### 70. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L721` → after: `L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L726) · [Before (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L721)

```diff
-           case Pm.od.NotLive:
+           case Ym.gd.NotLive:
```

#### 71. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L737` → after: `L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L742) · [Before (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L737)

```diff
-         this.rejectSave(new Error(mm ? dm.c.saveBusy.text : "The replay couldn't be saved"))
+         this.rejectSave(new Error(mm ? am.d.saveBusy.text : "The replay couldn't be saved"))
```

#### 72. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L743` → after: `L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L748) · [Before (L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L743)

```diff
-         null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(dm.c.cropBusy.text)) : this.deps.notify(dm.c.cropBusy)
+         null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(am.d.cropBusy.text)) : this.deps.notify(am.d.cropBusy)
```

#### 73. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L768` → after: `L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L773) · [Before (L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L768)

```diff
-   66001: (mm, Hm, Um) => {
+   65704: (mm, xm, Qm) => {
```

#### 74. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L774-L777` → after: `L779-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L779-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L779-L782) · [Before (L774-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L774-L777)

```diff
-     var dm = Um(2446),
-       xm = Um(1814),
-       Am = Um(50),
-       Dm = Um(1319),
+     var am = Qm(2411),
+       Xm = Qm(1805),
+       Om = Qm(54),
+       nm = Qm(1349),
```

#### 75. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L779-L781` → after: `L784-L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L784-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L784-L786) · [Before (L779-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L779-L781)

```diff
-       Pm = Um(1946),
-       Lm = Um(1585),
-       Fm = Um(92);
+       Ym = Qm(1934),
+       cm = Qm(1577),
+       Km = Qm(89);
```

#### 76. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L786` → after: `L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L791) · [Before (L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L786)

```diff
-       return "webm" === mm ? hm : bm
+       return "webm" === mm ? ym : em
```

#### 77. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L798-L799` → after: `L803-L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L803-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L803-L804) · [Before (L798-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L798-L799)

```diff
-     var lm = Um(1544),
-       Im = Um(1361);
+     var Dm = Qm(1523),
+       um = Qm(1375);
```

#### 78. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L822` → after: `L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L827) · [Before (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L822)

```diff
-           children: [(0, Im.jsx)(lm.d, {
+           children: [(0, um.jsx)(Dm.e, {
```

#### 79. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L842` → after: `L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L847) · [Before (L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L842)

```diff
-           }), mm.disabled && mm.disabledReason && (0, Im.jsx)(lm.d, {
+           }), mm.disabled && mm.disabledReason && (0, um.jsx)(Dm.e, {
```

#### 80. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L866` → after: `L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L871) · [Before (L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L866)

```diff
-           children: [(0, Im.jsx)(Lm.b, {
+           children: [(0, um.jsx)(cm.c, {
```

#### 81. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L873` → after: `L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L878) · [Before (L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L873)

```diff
-             children: (0, Im.jsx)(Pm.N, {
+             children: (0, um.jsx)(Ym.T, {
```

#### 82. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L921` → after: `L926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L926) · [Before (L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L921)

```diff
-         children: [(0, Im.jsx)(Lm.b, {
+         children: [(0, um.jsx)(cm.c, {
```

#### 83. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L944` → after: `L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L949) · [Before (L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L944)

```diff
-           children: [(0, Im.jsx)(Pm.h, {
+           children: [(0, um.jsx)(Ym.l, {
```

#### 84. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L954` → after: `L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L959) · [Before (L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L954)

```diff
-           }), (0, Im.jsx)(Pm.N, {
+           }), (0, um.jsx)(Ym.T, {
```

#### 85. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L964-L968` → after: `L969-L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L969-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L969-L973) · [Before (L964-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L964-L968)

```diff
-     var Km = Um(39986),
-       Qm = Um(10885),
-       qm = Um(8652),
-       cm = Um(7226),
-       Xm = Um(7218);
+     var Zm = Qm(39705),
+       km = Qm(10867),
+       om = Qm(8598),
+       Sm = Qm(7265),
+       Tm = Qm(7256);
```

#### 86. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L973` → after: `L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L978) · [Before (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L973)

```diff
-         const mm = (0, Xm.e)();
+         const mm = (0, Tm.d)();
```

#### 87. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L978` → after: `L983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L983) · [Before (L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L978)

```diff
-           of cm.g)
+           of Sm.d)
```

#### 88. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1007` → after: `L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1012) · [Before (L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1007)

```diff
-     var Cm = Um(44879);
+     var Gm = Qm(44517);
```

#### 89. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1011` → after: `L1016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1016) · [Before (L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1011)

```diff
-       mm.holdInput(!1), (0, Cm.g)(!1)
+       mm.holdInput(!1), (0, Gm.d)(!1)
```

#### 90. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1015` → after: `L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1020) · [Before (L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1015)

```diff
-       if ((0, Cm.d)() || nm) return;
+       if ((0, Gm.c)() || fm) return;
```

#### 91. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1018` → after: `L1023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1023) · [Before (L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1018)

```diff
-       if (!(0, Km.i)()) return void xm.NotificationProvider.showAlertPopup({
+       if (!(0, Zm.j)()) return void Xm.NotificationProvider.showAlertPopup({
```

#### 92. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1020` → after: `L1025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1025) · [Before (L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1020)

```diff
-         subtitle: Qm.c.appCantSave.text,
+         subtitle: km.d.appCantSave.text,
```

#### 93. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1062` → after: `L1067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1067) · [Before (L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1062)

```diff
-       const Fm = null !== (Hm = null === (Um = Am.startFailure) || void 0 === Um ? void 0 : Um.call(Am)) && void 0 !== Hm ? Hm : null;
+       const Km = null !== (xm = null === (Qm = Om.startFailure) || void 0 === Qm ? void 0 : Qm.call(Om)) && void 0 !== xm ? xm : null;
```

#### 94. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1068` → after: `L1073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1073) · [Before (L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1068)

```diff
-           return !(0, Cm.d)() && ((0, Cm.g)(!0), mm.holdInput(!0), !0)
+           return !(0, Gm.c)() && ((0, Gm.d)(!0), mm.holdInput(!0), !0)
```

#### 95. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1072` → after: `L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1077) · [Before (L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1072)

```diff
-         hm = await Zm(Dm.includeUi, (() => Am.canvas()), Am.gb)
+         ym = await sm(nm.includeUi, (() => Om.canvas()), Om.Ly)
```

#### 96. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1085` → after: `L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1090) · [Before (L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1085)

```diff
-         bm = Am.playbackSpeed(), Am.closeViewer(), Am.setPlaybackSpeed(1), Am.pause(), Am.seekToTick(null !== Bm && void 0 !== Bm ? Bm : 0);
+         em = Om.playbackSpeed(), Om.closeViewer(), Om.setPlaybackSpeed(1), Om.pause(), Om.seekToTick(null !== gm && void 0 !== gm ? gm : 0);
```

#### 97. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1093` → after: `L1098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1098) · [Before (L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1093)

```diff
-           return null !== Um && void 0 !== Um ? Um : null
+           return null !== Qm && void 0 !== Qm ? Qm : null
```

#### 98. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1143` → after: `L1148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1148) · [Before (L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1143)

```diff
-         const Fm = null !== (pm = null === (cm = Am.playbackFailure) || void 0 === cm ? void 0 : cm.call(Am)) && void 0 !== pm ? pm : null;
+         const Km = null !== (Jm = null === (Sm = Om.playbackFailure) || void 0 === Sm ? void 0 : Sm.call(Om)) && void 0 !== Jm ? Jm : null;
```

#### 99. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1146` → after: `L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1151) · [Before (L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1146)

```diff
-           subtitle: `${Fm} Nothing was saved.`
+           subtitle: `${Km} Nothing was saved.`
```

#### 100. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1151` → after: `L1156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1156) · [Before (L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1151)

```diff
-         Im.size > 0 ? (0, dm.b)(Im, function(mm, Hm) {
+         um.size > 0 ? (0, am.e)(um, function(mm, xm) {
```

#### 101. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1155-L1156` → after: `L1160-L1161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1160-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1160-L1161) · [Before (L1155-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1155-L1156)

```diff
-           if (mm) return `${mm.replace(/\.bloxdreplay$/i,"")}.${Um}`;
-           return `bloxd-replay-${Date.now()}.${Um}`
+           if (mm) return `${mm.replace(/\.bloxdreplay$/i,"")}.${Qm}`;
+           return `bloxd-replay-${Date.now()}.${Qm}`
```

#### 102. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1188-L1190` → after: `L1193-L1195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1193-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1193-L1195) · [Before (L1188-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1188-L1190)

```diff
-     var Jm = Um(66005),
-       um = Um(8570),
-       Tm = Um(4947);
+     var Nm = Qm(65713),
+       wm = Qm(8528),
+       Im = Qm(5040);
```

#### 103. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1197` → after: `L1202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1202) · [Before (L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1197)

```diff
-       return (null === (Hm = mm.view) || void 0 === Hm ? void 0 : Hm.state) === um.yd.Cropping || mm.held.includes("crop")
+       return (null === (xm = mm.view) || void 0 === xm ? void 0 : xm.state) === wm.sd.Cropping || mm.held.includes("crop")
```

#### 104. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1204` → after: `L1209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1209) · [Before (L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1204)

```diff
-           Pm = null !== (Hm = null === Bm || void 0 === Bm ? void 0 : Bm.view) && void 0 !== Hm ? Hm : null,
+           Ym = null !== (xm = null === gm || void 0 === gm ? void 0 : gm.view) && void 0 !== xm ? xm : null,
```

#### 105. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1206-L1207` → after: `L1211-L1212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1211-L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1211-L1212) · [Before (L1206-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1206-L1207)

```diff
-         if (!Bm || !Pm || Pm.state === um.yd.None || 0 === Pm.totalTicks || !Lm || gm(Bm)) return null;
-         const Fm = null !== (Um = mm.now) && void 0 !== Um ? Um : () => performance.now(),
+         if (!gm || !Ym || Ym.state === wm.sd.None || 0 === Ym.totalTicks || !cm || lm(gm)) return null;
+         const Km = null !== (Qm = mm.now) && void 0 !== Qm ? Qm : () => performance.now(),
```

#### 106. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1211` → after: `L1216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1216) · [Before (L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1211)

```diff
-             return Hm === Bm && Hm.id === hm && Hm.isOpen ? Hm : null
+             return xm === gm && xm.id === ym && xm.isOpen ? xm : null
```

#### 107. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1213` → after: `L1218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1218) · [Before (L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1213)

```diff
-           am = Math.min(null !== (dm = null === (xm = Pm.mark) || void 0 === xm ? void 0 : xm.outTick) && void 0 !== dm ? dm : 1 / 0, Pm.totalTicks - 1);
+           Fm = Math.min(null !== (am = null === (Xm = Ym.mark) || void 0 === Xm ? void 0 : Xm.outTick) && void 0 !== am ? am : 1 / 0, Ym.totalTicks - 1);
```

#### 108. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1218` → after: `L1223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1223) · [Before (L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1218)

```diff
-           return (null === (mm = bm()) || void 0 === mm || null === (Hm = mm.view) || void 0 === Hm ? void 0 : Hm.state) === um.yd.Playing
+           return (null === (mm = em()) || void 0 === mm || null === (xm = mm.view) || void 0 === xm ? void 0 : xm.state) === wm.sd.Playing
```

#### 109. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1221-L1222` → after: `L1226-L1227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1226-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1226-L1227) · [Before (L1221-L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1221-L1222)

```diff
-           gb: um.Rd,
-           playbackMarkInTick: null !== (Am = null === (Dm = Pm.mark) || void 0 === Dm ? void 0 : Dm.inTick) && void 0 !== Am ? Am : null,
+           Ly: wm.Od,
+           playbackMarkInTick: null !== (Om = null === (nm = Ym.mark) || void 0 === nm ? void 0 : nm.inTick) && void 0 !== Om ? Om : null,
```

#### 110. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1259` → after: `L1264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1264) · [Before (L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1259)

```diff
-             return null !== km && null !== bm() && (!!lm() || !Rm && (null !== (mm = null === (Hm = bm()) || void 0 === Hm || null === (Um = Hm.view) || void 0 === Um ? void 0 : Um.Rb) && void 0 !== mm ? mm : 0) < am && Fm() - km < em)
+             return null !== bm && null !== em() && (!!Dm() || !Vm && (null !== (mm = null === (xm = em()) || void 0 === xm || null === (Qm = xm.view) || void 0 === Qm ? void 0 : Qm.Py) && void 0 !== mm ? mm : 0) < Fm && Km() - bm < Em)
```

#### 111. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1273` → after: `L1278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1278) · [Before (L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1273)

```diff
-             return null === Um ? "The replay closed before the video finished." : (null !== (mm = null === (Hm = Um.view) || void 0 === Hm ? void 0 : Hm.Rb) && void 0 !== mm ? mm : 0) >= am ? null : Rm ? "The replay stopped before the video finished." : "The replay didn't start p … [truncated]
+             return null === Qm ? "The replay closed before the video finished." : (null !== (mm = null === (xm = Qm.view) || void 0 === xm ? void 0 : xm.Py) && void 0 !== mm ? mm : 0) >= Fm ? null : Vm ? "The replay stopped before the video finished." : "The replay didn't start p … [truncated]
```

#### 112. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1282` → after: `L1287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1287) · [Before (L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1282)

```diff
-           holdInput: Tm.g
+           holdInput: Im.d
```

#### 113. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1287` → after: `L1292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1292) · [Before (L1287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1287)

```diff
-   10888: (mm, Hm, Um) => {
+   10870: (mm, xm, Qm) => {
```

#### 114. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1289` → after: `L1294-L1295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1294-L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1294-L1295) · [Before (L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1289)

```diff
-       d: () => Fm,
+       e: () => Km,
+       g: () => nm,
```

#### 115. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1291-L1292` → after: `L1297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1297) · [Before (L1291-L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1291-L1292)

```diff
-       i: () => xm,
-       m: () => bm
+       j: () => em
```

#### 116. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1304` → after: `L1309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1309) · [Before (L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1304)

```diff
-       Pm = new RegExp(`^${Am.replace(/\//g,"\\/")}\\d{8}\\/[${Bm}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
+       Ym = new RegExp(`^${Om.replace(/\//g,"\\/")}\\d{8}\\/[${gm}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
```

#### 117. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1311` → after: `L1316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1316) · [Before (L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1311)

```diff
-     new RegExp(`(${Pm.source})|(${hm.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");
+     new RegExp(`(${Ym.source})|(${ym.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmZstdDecoder.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/wasmZstdDecoder.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-773a3ff3aadc81dec87bb0126126a4fb7fb793eb8e6b168c322a5188fc1ec445)

#### 1. `bundles/bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-773a3ff3aadc81dec87bb0126126a4fb7fb793eb8e6b168c322a5188fc1ec445R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-773a3ff3aadc81dec87bb0126126a4fb7fb793eb8e6b168c322a5188fc1ec445) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmZstdDecoder.js#L83) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmZstdDecoder.js#L83)

```diff
-         const km = Pm ? 1 << Pm : xm,
+         const bm = Ym ? 1 << Ym : Xm,
```

#### 2. `bundles/bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-773a3ff3aadc81dec87bb0126126a4fb7fb793eb8e6b168c322a5188fc1ec445R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-773a3ff3aadc81dec87bb0126126a4fb7fb793eb8e6b168c322a5188fc1ec445) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmZstdDecoder.js#L91) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmZstdDecoder.js#L91)

```diff
-         const Im = new Um((1 == Hm ? Rm || lm : Hm ? 0 : lm) + 12);
+         const um = new Qm((1 == xm ? Vm || Dm : xm ? 0 : Dm) + 12);
```

#### 3. `bundles/bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L97` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-773a3ff3aadc81dec87bb0126126a4fb7fb793eb8e6b168c322a5188fc1ec445R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-773a3ff3aadc81dec87bb0126126a4fb7fb793eb8e6b168c322a5188fc1ec445) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmZstdDecoder.js#L97) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmZstdDecoder.js#L97)

```diff
-           w: Hm && 1 != Hm ? Hm : Im.subarray(12),
+           w: xm && 1 != xm ? xm : um.subarray(12),
```

#### 4. `bundles/bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L297` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-773a3ff3aadc81dec87bb0126126a4fb7fb793eb8e6b168c322a5188fc1ec445R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-773a3ff3aadc81dec87bb0126126a4fb7fb793eb8e6b168c322a5188fc1ec445) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmZstdDecoder.js#L297) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmZstdDecoder.js#L297)

```diff
-             (Xm ? Qm : Km)(mm.subarray(Am, Am += cm), tm.subarray(jm), xm)
+             (Tm ? km : Zm)(mm.subarray(Om, Om += Sm), rm.subarray(dm), Xm)
```

#### 5. `bundles/bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L362` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-773a3ff3aadc81dec87bb0126126a4fb7fb793eb8e6b168c322a5188fc1ec445R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-773a3ff3aadc81dec87bb0126126a4fb7fb793eb8e6b168c322a5188fc1ec445) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmZstdDecoder.js#L362) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmZstdDecoder.js#L362)

```diff
-             xm ? Hm.y += Xm : tm = Dm(tm, 0, Xm)
+             Xm ? xm.y += Tm : rm = nm(rm, 0, Tm)
```

#### 6. `bundles/bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L440` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-773a3ff3aadc81dec87bb0126126a4fb7fb793eb8e6b168c322a5188fc1ec445R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-773a3ff3aadc81dec87bb0126126a4fb7fb793eb8e6b168c322a5188fc1ec445) · [After (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmZstdDecoder.js#L440) · [Before (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmZstdDecoder.js#L440)

```diff
-         this.stop(Um instanceof RangeError ? `out of memory decoding ${this.href}: ${mm(Um)}` : `${this.href} did not decode: ${mm(Um)}`)
+         this.stop(Qm instanceof RangeError ? `out of memory decoding ${this.href}: ${mm(Qm)}` : `${this.href} did not decode: ${mm(Qm)}`)
```

#### 7. `bundles/bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L444` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-773a3ff3aadc81dec87bb0126126a4fb7fb793eb8e6b168c322a5188fc1ec445R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-773a3ff3aadc81dec87bb0126126a4fb7fb793eb8e6b168c322a5188fc1ec445) · [After (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmZstdDecoder.js#L444) · [Before (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmZstdDecoder.js#L444)

```diff
-       if (null === this.mb) {
+       if (null === this.Qy) {
```

#### 8. `bundles/bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L446` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-773a3ff3aadc81dec87bb0126126a4fb7fb793eb8e6b168c322a5188fc1ec445R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-773a3ff3aadc81dec87bb0126126a4fb7fb793eb8e6b168c322a5188fc1ec445) · [After (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmZstdDecoder.js#L446) · [Before (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmZstdDecoder.js#L446)

```diff
-         return this.href = Hm, void(this.mb = new cm(Um))
+         return this.href = xm, void(this.Qy = new Sm(Qm))
```

#### 9. `bundles/bloxd.io/chunks/js/wasmZstdDecoder.js` (Changed code · before: `L449` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-773a3ff3aadc81dec87bb0126126a4fb7fb793eb8e6b168c322a5188fc1ec445R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-773a3ff3aadc81dec87bb0126126a4fb7fb793eb8e6b168c322a5188fc1ec445) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmZstdDecoder.js#L449) · [Before (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/wasmZstdDecoder.js#L449)

```diff
-       const Hm = this.mb;
+       const xm = this.Qy;
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89)

#### 1. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L4)

```diff
-   42941: (mm, Hm, Um) => {
+   42522: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L11-L26` → after: `L11-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L11-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L11-L26) · [Before (L11-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L11-L26)

```diff
-     var dm = Um(483),
-       xm = Um(14),
-       Am = Um(6409),
-       Dm = Um(92),
-       Bm = Um(106),
-       Pm = Um(996),
-       Lm = Um(25),
-       Fm = Um(807),
-       hm = Um(825),
-       bm = Um(816),
-       am = Um(966),
-       km = Um(977),
-       Rm = Um(1011),
-       lm = Um(2342),
-       Im = Um(151),
-       Nm = Um(998);
+     var am = Qm(454),
+       Xm = Qm(16),
+       Om = Qm(6476),
+       nm = Qm(89),
+       gm = Qm(102),
+       Ym = Qm(1004),
+       cm = Qm(32),
+       Km = Qm(774),
+       ym = Qm(798),
+       em = Qm(790),
+       Fm = Qm(978),
+       bm = Qm(989),
+       Vm = Qm(1015),
+       Dm = Qm(2338),
+       um = Qm(135),
+       Pm = Qm(1010);
```

#### 3. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L31) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L31)

```diff
-       return `"${(mm.length>Hm?`${mm.slice(0,Hm)}...`:mm).replace(/[^ -~]|["\\]/g,"?")}"`
+       return `"${(mm.length>xm?`${mm.slice(0,xm)}...`:mm).replace(/[^ -~]|["\\]/g,"?")}"`
```

#### 4. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L41) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L41)

```diff
-       return [`loss holds ${Km(mm.lossHolds)}`, `stops packs ${Km(mm.lossStopsPack)}`, `any loss ${Km(mm.anyLoss)}`, `old intel ${Km(mm.oldIntelDriver)}`, `few wasm memories ${Km(mm.fewWasmMemories)}`, `default off for packs ${Km(mm.defaultOffForPacks)}`, `default off reason ${nu … [truncated]
+       return [`loss holds ${Zm(mm.lossHolds)}`, `stops packs ${Zm(mm.lossStopsPack)}`, `any loss ${Zm(mm.anyLoss)}`, `old intel ${Zm(mm.oldIntelDriver)}`, `few wasm memories ${Zm(mm.fewWasmMemories)}`, `default off for packs ${Zm(mm.defaultOffForPacks)}`, `default off reason ${nu … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L46` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L46) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L46)

```diff
-       return `pick (wasm): backend ${null!==(Hm=mm.backend)&&void 0!==Hm?Hm:"none"}, webgpu fallback ${null!==(Um=mm.reason)&&void 0!==Um?Um:"none"}, from ${null!==(dm=mm.source)&&void 0!==dm?dm:"none"}, storage pull breaks ${Km(mm.storagePullBreaks)}; packs run ${Km("webgpu"===m … [truncated]
+       return `pick (wasm): backend ${null!==(xm=mm.backend)&&void 0!==xm?xm:"none"}, webgpu fallback ${null!==(Qm=mm.reason)&&void 0!==Qm?Qm:"none"}, from ${null!==(am=mm.source)&&void 0!==am?am:"none"}, storage pull breaks ${Zm(mm.storagePullBreaks)}; packs run ${Zm("webgpu"===m … [truncated]
```

#### 6. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L50)

```diff
-       return `pack ${null===mm?"(name not read)":Mm(mm,sm)} ${Hm}${null===Um?"":`, ${Um} variants`}`
+       return `pack ${null===mm?"(name not read)":Am(mm,tm)} ${xm}${null===Qm?"":`, ${Qm} variants`}`
```

#### 7. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L77-L80` → after: `L77-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L77-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L77-L80) · [Before (L77-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L77-L80)

```diff
-         lossHolds: (0, km.B)(),
-         lossStopsPack: (0, km.K)(),
-         anyLoss: (0, km.f)(),
-         oldIntelDriver: !0 === Lm.f.getItem(Fm.H),
+         lossHolds: (0, bm.A)(),
+         lossStopsPack: (0, bm.I)(),
+         anyLoss: (0, bm.k)(),
+         oldIntelDriver: !0 === cm.f.getItem(Km.W),
```

#### 8. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L82-L84` → after: `L82-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L82-L84) · [Before (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L82-L84)

```diff
-           seen: (0, bm.u)(),
-           arm: hm.d.old_intel_webgpu_v1,
-           check: (0, bm.p)()
+           seen: (0, em.r)(),
+           arm: ym.e.old_intel_webgpu_v1,
+           check: (0, em.n)()
```

#### 9. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L86-L88` → after: `L86-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L86-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L86-L88) · [Before (L86-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L86-L88)

```diff
-         fewWasmMemories: (0, am.c)(),
-         defaultOffForPacks: xm.d.isWebGpuDefaultOff(),
-         defaultOffReason: xm.d.webGpuDefaultOffReason(),
+         fewWasmMemories: (0, Fm.b)(),
+         defaultOffForPacks: Xm.e.isWebGpuDefaultOff(),
+         defaultOffReason: Xm.e.webGpuDefaultOffReason(),
```

#### 10. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L90` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L90) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L90)

```diff
-         setting: xm.d.get("clientEscMenuOptions").useWebGpu,
+         setting: Xm.e.get("clientEscMenuOptions").useWebGpu,
```

#### 11. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L103` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L103) · [Before (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L103)

```diff
-           Dm = ["browser " + (Hm ? "this one" : "another"), null === Am ? "no time" : `set ${((Um-Am)/Im.j).toFixed(1)} h ago`, `losses ${"number"===typeof xm.losses?xm.losses:"unset (1)"}${null!==Am&&Um-Am<Im.g?", the last within a day":""}`, `first page ${"hidden"===xm.firstPag … [truncated]
+           nm = ["browser " + (xm ? "this one" : "another"), null === Om ? "no time" : `set ${((Qm-Om)/um.f).toFixed(1)} h ago`, `losses ${"number"===typeof Xm.losses?Xm.losses:"unset (1)"}${null!==Om&&Qm-Om<um.e?", the last within a day":""}`, `first page ${"hidden"===Xm.firstPag … [truncated]
```

#### 12. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L106` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L106) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L106)

```diff
-           Dm.push(`cause ${mm} ${!0===xm.causeSent?"reported":"unreported"}`)
+           nm.push(`cause ${mm} ${!0===Xm.causeSent?"reported":"unreported"}`)
```

#### 13. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L111` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L111) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L111)

```diff
-           return "object" === typeof mm && null !== mm && mm.browser === (0, km.d)()
+           return "object" === typeof mm && null !== mm && mm.browser === (0, bm.i)()
```

#### 14. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L123-L124` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L123-L124) · [Before (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L123-L124)

```diff
-       } = (0, km.q)(), dm = JSON.stringify(mm) === JSON.stringify(Hm) ? "Gh" : `now ${om(Hm)}`;
-       Cm(`load (wasm, os ${(0,Dm.getOperatingSystem)()}): stored loss ${om(mm)}; ${dm}; cause kept apart ${function(mm,Hm){if(null===mm||void 0===mm)return"none";const{reason:Um,at:dm}="object"===typeof mm?mm:{},xm="number"===typeof dm?`
+       } = (0, bm.o)(), am = JSON.stringify(mm) === JSON.stringify(xm) ? "RK" : `now ${hm(xm)}`;
+       Gm(`load (wasm, os ${(0,nm.getOperatingSystem)()}): stored loss ${hm(mm)}; ${am}; cause kept apart ${function(mm,xm){if(null===mm||void 0===mm)return"none";const{reason:Qm,at:am}="object"===typeof mm?mm:{},Xm="number"===typeof am?`
```

#### 15. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L126` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L126) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L126)

```diff
-           ((Hm - dm) / Im.j).toFixed(1)
+           ((xm - am) / um.f).toFixed(1)
```

#### 16. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L134` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L134) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L134)

```diff
-         `}((0,Rm.g)(),Date.now())}; unreported ${function(mm,Hm){if(null===mm||void 0===mm||"object"!==typeof mm)return"none";const Um=mm;return Hm.map((mm=>`${mm} ${"number"===typeof Um[mm]?Um[mm]:0}`)).join(", ")}(Um,km.c)}; webgpu_loss_page ${km.C}`), Cm(`load: ${Qm(nm())}; pa … [truncated]
+         `}((0,Vm.f)(),Date.now())}; unreported ${function(mm,xm){if(null===mm||void 0===mm||"object"!==typeof mm)return"none";const Qm=mm;return xm.map((mm=>`${mm} ${"number"===typeof Qm[mm]?Qm[mm]:0}`)).join(", ")}(Qm,bm.f)}; webgpu_loss_page ${bm.B}`), Gm(`load: ${km(fm())}; pa … [truncated]
```

#### 17. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L152` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L152) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L152)

```diff
-           }] = await Promise.all([Um.e(166).then((() => Um(43023))), Um.e(329).then((() => Um(54940))), Um.e(208).then((() => Um(55276)))]), bm = await Bm.load();
+           }] = await Promise.all([Qm.e(167).then((() => Qm(42585))), Qm.e(331).then((() => Qm(54674))), Qm.e(209).then((() => Qm(54987)))]), em = await gm.load();
```

#### 18. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L154` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L154) · [Before (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L154)

```diff
-           const am = null !== (Hm = Pm()) && void 0 !== Hm ? Hm : Lm(mm),
+           const Fm = null !== (xm = Ym()) && void 0 !== xm ? xm : cm(mm),
```

#### 19. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L157` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L157) · [Before (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L157)

```diff
-             text: `${"active"===bm.status?cm(bm.pack.name,void 0===bm.pack.builtIn?"active":`active (built in: ${bm.pack.builtIn})`,null!==(dm=null===(xm=bm.pack.variants)||void 0===xm?void 0:xm.length)&&void 0!==dm?dm:null):cm(null,`blocked (${bm.messageKey})`,null!==(Am=null=== … [truncated]
+             text: `${"active"===em.status?Sm(em.pack.name,void 0===em.pack.builtIn?"active":`active (built in: ${em.pack.builtIn})`,null!==(am=null===(Xm=em.pack.variants)||void 0===Xm?void 0:Xm.length)&&void 0!==am?am:null):Sm(null,`blocked (${em.messageKey})`,null!==(Om=null=== … [truncated]
```

#### 20. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L161` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L161) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L161)

```diff
-       if (null === Am) return void(tm.noPack() && Cm(`join ${xm}: no shader pack on this page (further joins without one not logged)`));
+       if (null === Om) return void(rm.noPack() && Gm(`join ${Xm}: no shader pack on this page (further joins without one not logged)`));
```

#### 21. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L164` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L164) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L164)

```diff
-       if ("cap" === Bm) return void Cm(`join ${xm}: further joins not logged`);
+       if ("cap" === gm) return void Gm(`join ${Xm}: further joins not logged`);
```

#### 22. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L166` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L166) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L166)

```diff
-           return null !== mm ? `failed: ${mm}` : null === Hm ? "joined" : `joined without the pack: ${Hm}`
+           return null !== mm ? `failed: ${mm}` : null === xm ? "joined" : `joined without the pack: ${xm}`
```

#### 23. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L168` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L168) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L168)

```diff
-         Lm = (null !== Hm && void 0 !== Hm ? Hm : dm) === Xm ? `; cause: ${function(mm,Hm,Um,dm){var xm,Am,Dm,Bm;return null===mm?"pick not seen":"off_after_loss"===mm.reason?`off after a loss, ${"pack"===mm.source?function(mm,Hm){return mm?`stopping packs: iOS, ${null!==Hm&&void … [truncated]
+         cm = (null !== xm && void 0 !== xm ? xm : am) === Tm ? `; cause: ${function(mm,xm,Qm,am){var Xm,Om,nm,gm;return null===mm?"pick not seen":"off_after_loss"===mm.reason?`off after a loss, ${"pack"===mm.source?function(mm,xm){return mm?`stopping packs: iOS, ${null!==xm&&void … [truncated]
```

#### 24. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L172` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L172) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L172)

```diff
-       null !== (Dm = mm.source) && void 0 !== Dm ? Dm : "none"
+       null !== (nm = mm.source) && void 0 !== nm ? nm : "none"
```

#### 25. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L177) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L177)

```diff
-       null !== (xm = mm.reason) && void 0 !== xm ? xm : "none"
+       null !== (Xm = mm.reason) && void 0 !== Xm ? Xm : "none"
```

#### 26. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L179` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L179) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L179)

```diff
-       null !== (Am = mm.source) && void 0 !== Am ? Am : "none"
+       null !== (Om = mm.source) && void 0 !== Om ? Om : "none"
```

#### 27. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L181-L182` → after: `L181-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L181-L182) · [Before (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L181-L182)

```diff
-     `}(jm,nm(),"ios"===(0,Dm.getOperatingSystem)(),function(){const mm=(0,km.q)().now;return"number"===typeof(null===mm||void 0===mm?void 0:mm.losses)?mm.losses:null}())}`: "";
-     "outcome" !== Bm ? (Cm(`join ${xm}: ${Am.text}`), Am.runs && (Cm(`join ${xm}: needs WebGPU; ${null===jm?"pick not seen":qm(jm)}`), Cm(`join ${xm}: ${Qm(nm())}`)), Cm(`join ${xm}: ${Pm}${Lm}`)) : Cm(`join ${xm}: ${Pm}${Lm}`)
+     `}(dm,fm(),"ios"===(0,nm.getOperatingSystem)(),function(){const mm=(0,bm.o)().now;return"number"===typeof(null===mm||void 0===mm?void 0:mm.losses)?mm.losses:null}())}`: "";
+     "outcome" !== gm ? (Gm(`join ${Xm}: ${Om.text}`), Om.runs && (Gm(`join ${Xm}: needs WebGPU; ${null===dm?"pick not seen":om(dm)}`), Gm(`join ${Xm}: ${km(fm())}`)), Gm(`join ${Xm}: ${Ym}${cm}`)) : Gm(`join ${Xm}: ${Ym}${cm}`)
```

#### 28. `bundles/bloxd.io/chunks/js/webGpuLossDebug.js` (Changed code · before: `L191-L192` → after: `L191-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2b85bf6b0909c8dca69633fd66eb879daeec082d7f773ac6ed6ef03d099c1f89) · [After (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L191-L192) · [Before (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/webGpuLossDebug.js#L191-L192)

```diff
-       return `loss (wasm): ${mm}${null===Hm?"":` ${Mm(Hm,pm)}`}; ${Um}`
-     }(mm, Hm, `stored ${om((0,km.q)().now)}; holds ${dm.lossHolds?"yes":"no"}, stops packs ${dm.lossStopsPack?"yes":"no"}`))
+       return `loss (wasm): ${mm}${null===xm?"":` ${Am(xm,Jm)}`}; ${Qm}`
+     }(mm, xm, `stored ${hm((0,bm.o)().now)}; holds ${am.lossHolds?"yes":"no"}, stops packs ${am.lossStopsPack?"yes":"no"}`))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/worldgenWorker.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/worldgenWorker.js` (748 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032)

#### 1. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1)

```diff
- /*! For license information please see sc9uua.worldgenWorker.1d58e70e.chunk.js.LICENSE.txt */
+ /*! For license information please see f61kqq.worldgenWorker.c51e7fc8.chunk.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L4-L14` → after: `L4-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L4-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L4-L153) · [Before (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L4-L14)

```diff
-       66809: (mm, Hm, Um) => {
-         Um.d(Hm, {
-           c: () => PH
-         });
-         var dm = Um(66905),
-           xm = Um(66842),
-           Am = Um(66944);
- 
-         function Dm(mm) {
-           let Hm = 2166136261;
-           for (let Um = 0; Um < mm.length; Um++) Hm = Math.imul(Hm ^ mm.charCodeAt(Um), 16777619);
+       2229: mm => {
+         const xm = "object" === typeof performance && performance && "function" === typeof performance.now ? performance : Date,
+           Qm = () => xm.now(),
+           am = mm => mm === 1 / 0 || (mm => mm && mm === Math.floor(mm) && mm > 0 && isFinite(mm))(mm);
+         class Xm {
+           constructor() {
+             let {
+               max: mm = 1 / 0,
+               ttl: xm,
+               updateAgeOnGet: Qm = !1,
+               checkAgeOnGet: Xm = !1,
+               noUpdateTTL: Om = !1,
+               dispose: nm,
+               noDisposeOnSet: gm = !1
+             } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+             if (this.expirations = Object.create(null), this.data = new Map, this.expirationMap = new Map, void 0 !== xm && !am(xm)) throw new TypeError("ttl must be positive integer or Infinity if set");
+ ... (134 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L17-L20` → after: `L156-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L156-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L156-L159) · [Before (L17-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L17-L20)

```diff
- 
-         function Bm(mm, Hm, Um) {
-           let dm = Math.imul(mm, 668265261) ^ Math.imul(Hm, 374761393) ^ Um;
-           return dm = Math.imul(dm ^ dm >>> 15, 2246822507), dm = Math.imul(dm ^ dm >>> 13, 3266489909), dm ^= dm >>> 16, (dm >>> 0) / 4294967296
+       },
+       66564: mm => {
+         function xm(mm) {
+           return !!mm.constructor && "function" === typeof mm.constructor.isBuffer && mm.constructor.isBuffer(mm)
```

#### 4. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L22-L24` → after: `L161-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L161-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L161-L164) · [Before (L22-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L22-L24)

```diff
- 
-         function Pm(mm, Hm, Um, dm) {
-           return Bm(mm, Um, dm ^ Math.imul(Hm, 1540483477))
+         mm.exports = function(mm) {
+           return null != mm && (xm(mm) || function(mm) {
+             return "function" === typeof mm.readFloatLE && "function" === typeof mm.slice && xm(mm.slice(0, 0))
+           }(mm) || !!mm._isBuffer)
```

#### 5. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L26-L46` → after: `L166-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L166-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L166-L175) · [Before (L26-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L26-L46)

```diff
-         const Lm = {
-           dustFlats: 30,
-           scorchedMesa: 18,
-           shatteredHighlands: 14,
-           ruinFields: 12,
-           saltFlats: 7,
-           survivorGrove: 5
-         };
-         const Fm = .3,
-           hm = 528734635,
-           bm = {
-             dustFlats: .75,
-             scorchedMesa: Fm,
-             shatteredHighlands: Fm,
-             ruinFields: Fm,
-             saltFlats: Fm,
- ... (5 more removed lines; see GitHub link above)
+       },
+       66631: mm => {
+         mm.exports = function(mm, xm) {
+           xm = xm || 2;
+           for (var Qm = 2 * (mm = mm || 1) + 1, am = Math.pow(Qm, xm) - 1, Xm = new Array(am), Om = 0; Om < am; Om++)
+             for (var nm = Xm[Om] = new Array(xm), gm = Om < am / 2 ? Om : Om + 1, Ym = 1; Ym <= xm; Ym++) {
+               var cm = gm % Math.pow(Qm, Ym);
+               nm[Ym - 1] = cm / Math.pow(Qm, Ym - 1) - mm, gm -= cm
+             }
+           return Xm
```

#### 6. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L49-L50` → after: `L183-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L183-L184) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L49-L50)

```diff
-         function km(mm, Hm, Um, dm) {
-           return 36 * (1 === dm ? mm : Hm) + 2 + Math.floor(32 * Bm(mm, Hm, Um ^ hm ^ dm))
+         function nm(mm, xm) {
+           return mm[0] - xm[0]
```

#### 7. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L74-L96` → after: `L187-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L187-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L187-L194) · [Before (L74-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L74-L96)

```diff
-         function Qm(mm, Hm, Um) {
-           let {
-             salt: dm,
-             globalHeight: xm
-           } = mm;
-           const Am = 625341585 ^ dm,
-             Dm = lm - 2 * Nm,
-             Pm = Hm * lm + Nm + Math.floor(Bm(Hm, Um, 1 ^ Am) * Dm),
-             Lm = Um * lm + Nm + Math.floor(Bm(Hm, Um, 2 ^ Am) * Dm),
-             Fm = Math.round(-8 + xm.getOctaves(Pm, Lm)),
-             hm = -46 + Math.floor(7 * Bm(Hm, Um, 3 ^ Am)),
-             bm = Fm - hm;
-           if (bm < 20 || bm > 50) return null;
-           const am = Math.ceil(bm / 6);
-           return {
-             x: Pm,
- ... (7 more removed lines; see GitHub link above)
+         function gm() {
+           var mm, xm = this.stride,
+             Qm = new Array(xm.length);
+           for (mm = 0; mm < Qm.length; ++mm) Qm[mm] = [Math.abs(xm[mm]), mm];
+           Qm.sort(nm);
+           var am = new Array(Qm.length);
+           for (mm = 0; mm < am.length; ++mm) am[mm] = Qm[mm][1];
+           return am
```

#### 8. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L99-L106` → after: `L197-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L197-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L197-L264) · [Before (L99-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L99-L106)

```diff
-         function qm(mm, Hm, Um, dm) {
-           const xm = Qm(mm, Hm, Um);
-           if (!xm || "saltFlats" !== dm(xm.x, xm.z)) return null;
-           const Am = xm.radius + Im + 2;
-           for (const [Dm, Bm] of Km)
-             for (const mm of [Am, Am / 2])
-               if ("saltFlats" !== dm(Math.round(xm.x + Dm * mm), Math.round(xm.z + Bm * mm))) return null;
-           return xm
+         function Ym(mm, xm) {
+           var Qm = ["View", xm, "d", mm].join("");
+           xm < 0 && (Qm = "View_Nil" + mm);
+           var Xm = "generic" === mm;
+           if (-1 === xm) {
+             var Om = "function " + Qm + "(a){this.data=a;};var proto=" + Qm + ".prototype;proto.dtype='" + mm + "';proto.index=function(){return -1};proto.size=0;proto.dimension=-1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function(){ret … [truncated]
+             return new Function(Om)()
+           }
+           if (0 === xm) {
+             Om = "function " + Qm + "(a,d) {this.data = a;this.offset = d};var proto=" + Qm + ".prototype;proto.dtype='" + mm + "';proto.index=function(){return this.offset};proto.dimension=0;proto.size=1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=p … [truncated]
+             return new Function("TrivialArray", Om)(cm[mm][0])
+           }
+           Om = ["'use strict'"];
+           var nm = am(xm),
+             Ym = nm.map((function(mm) {
+               return "i" + mm
+ ... (52 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L108-L118` → after: `L266-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L266-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L266-L288) · [Before (L108-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L108-L118)

```diff
- 
-         function cm(mm, Hm, Um, dm) {
-           const xm = Hm - mm.x,
-             Am = Um - mm.z,
-             Dm = Math.sqrt(xm * xm + Am * Am);
-           if (Dm >= mm.radius + Im) return null;
-           if (Dm >= mm.radius) {
-             const Hm = Dm - mm.radius,
-               Um = Math.floor(Hm),
-               xm = Math.min(Math.max(dm, mm.topY - Um), mm.topY + Um);
-             return xm + Math.round((dm - xm) * Hm / Im)
+         var cm = {
+           float32: [],
+           float64: [],
+           int8: [],
+           int16: [],
+           int32: [],
+           uint8: [],
+           uint16: [],
+           uint32: [],
+           array: [],
+           uint8_clamped: [],
+           bigint64: [],
+           biguint64: [],
+           buffer: [],
+           generic: []
+         };
+ ... (7 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L120-L133` → after: `L290-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L290-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L290-L322) · [Before (L120-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L120-L133)

```diff
-           const Bm = function(mm, Hm) {
-               const Um = Math.abs(mm),
-                 dm = Math.abs(Hm);
-               if (0 === Um && 0 === dm) return 0;
-               const xm = Math.min(Um, dm) / Math.max(Um, dm);
-               let Am = xm * (Math.PI / 4 + .273 * (1 - xm)) / (2 * Math.PI);
-               return dm > Um && (Am = .25 - Am), mm < 0 && (Am = .5 - Am), Hm < 0 ? 1 - Am : Am
-             }(xm, Am),
-             Pm = (mm.radius - Dm) / 3 - Bm,
-             Lm = Math.floor(Pm);
-           if (Lm < 0) return mm.topY;
-           if (Lm >= mm.turns) return mm.floorY;
-           const Fm = 3 * (Pm - Lm) >= 2 ? 1 : 0;
-           return Math.round(mm.topY - mm.pitch * (Lm + Bm)) + Fm
+           if (void 0 === am) {
+             am = 0;
+             for (gm = 0; gm < nm; ++gm) Qm[gm] < 0 && (am -= (xm[gm] - 1) * Qm[gm])
+           }
+           for (var ym = function(mm) {
+               if (Xm(mm)) return "buffer";
+               if (Om) switch (Object.prototype.toString.call(mm)) {
+                 case "[object Float64Array]":
+                   return "float64";
+                 case "[object Float32Array]":
+                   return "float32";
+                 case "[object Int8Array]":
+                   return "int8";
+                 case "[object Int16Array]":
+                   return "int16";
+                 case "[object Int32Array]":
+ ... (17 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L136-L140` → after: `L330-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L330-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L330-L332) · [Before (L136-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L136-L140)

```diff
-         function Xm(mm, Hm, Um) {
-           const dm = mm.radius + Im,
-             xm = Hm - mm.x,
-             Am = Um - mm.z;
-           return xm * xm + Am * Am < dm * dm
+         function nm(mm, xm) {
+           for (var Qm = 0, am = 0; am < mm.length; am++) Qm += Math.pow(mm[am] - xm[am], 2);
+           return Qm
```

#### 12. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L142-L169` → after: `L334-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L334-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L334-L362) · [Before (L142-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L142-L169)

```diff
-         const tm = ["White Baked Clay", "Clay", "Sand", "Light Gray Baked Clay", "Clay", "White Baked Clay", "Andesite", "Light Gray Baked Clay", "Stone", "Andesite", "Stone"],
-           jm = ["Chalk", "Sand", "Clay"],
-           Zm = -40,
-           Cm = -20,
-           nm = .05;
-         class om {
-           constructor(mm, Hm, Um, dm) {
-             this.source = mm, this.fine = Um, this.lookAt = dm, this.cells = new Map, this.lastCellX = NaN, this.lastCellZ = NaN, this.lastHole = null, this.upperBandIds = void 0, this.bandIds = void 0, this.copperId = void 0, this.clayId = void 0, this.gravelId = void 0;
-             const xm = mm => Hm[mm].id;
-             this.upperBandIds = jm.map(xm), this.bandIds = tm.map(xm), this.copperId = xm("Copper Ore"), this.clayId = xm("Clay"), this.gravelId = xm("Gravel")
-           }
-           carveGround(mm, Hm, Um) {
-             const dm = this.cellHole(mm, Hm);
-             return dm ? cm(dm, mm, Hm, Um) : null
-           }
-           taking(mm, Hm) {
- ... (12 more removed lines; see GitHub link above)
+ 
+         function gm(mm, xm) {
+           if ("function" === typeof mm.distanceFunction) throw new Error("PoissonDiskSampling: Tried to instantiate the fixed density implementation with a distanceFunction");
+           this.shape = mm.shape, this.minDistance = mm.minDistance, this.maxDistance = mm.maxDistance || 2 * mm.minDistance, this.maxTries = Math.ceil(Math.max(1, mm.tries || 30)), this.rng = xm || Math.random, this.dimension = this.shape.length, this.squaredMinDistance = this.mi … [truncated]
+           for (var Qm = 0; Qm < this.dimension; Qm++) this.gridShape.push(Math.ceil(this.shape[Qm] / this.cellSize));
+           this.grid = am(this.gridShape)
+         }
+         gm.prototype.shape = null, gm.prototype.dimension = null, gm.prototype.minDistance = null, gm.prototype.maxDistance = null, gm.prototype.minDistancePlusEpsilon = null, gm.prototype.squaredMinDistance = null, gm.prototype.deltaDistance = null, gm.prototype.cellSize = null, … [truncated]
+           for (var mm = new Array(this.dimension), xm = 0; xm < this.dimension; xm++) mm[xm] = this.rng() * this.shape[xm];
+           return this.directAddPoint(mm)
+         }, gm.prototype.addPoint = function(mm) {
+           var xm, Qm = !0;
+           if (mm.length === this.dimension)
+             for (xm = 0; xm < this.dimension && Qm; xm++) Qm = mm[xm] >= 0 && mm[xm] <= this.shape[xm];
+           else Qm = !1;
+           return Qm ? this.directAddPoint(mm) : null
+ ... (13 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L171-L182` → after: `L364-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L364-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L364-L366) · [Before (L171-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L171-L182)

```diff
-             return !0
-           }
-           wallBlock(mm, Hm, Um, dm) {
-             const xm = this.taking(mm, Um);
-             if (!xm || dm >= xm.topY) return 0;
-             if (Hm === dm && Hm <= xm.floorY) return this.fine(mm, Um) > .2 ? this.clayId : this.gravelId;
-             if (Hm >= Zm && Hm <= Cm && Pm(mm, Hm, Um, 1779033703 ^ this.source.salt) < nm) return this.copperId;
-             const Am = Math.floor((-10 - Hm - Math.round(this.fine(mm, Um))) / 3);
-             return Am < 0 ? this.upperBandIds[-Am % this.upperBandIds.length] : this.bandIds[Math.min(Am, this.bandIds.length - 1)]
-           }
-           cellHole(mm, Hm) {
-             return this.holeIn(Math.floor(mm / lm), Math.floor(Hm / lm))
+               Qm += Xm * gm[am]
+             }
+             if (-1 !== Qm && 0 !== this.grid.data[Qm] && nm(mm, this.samplePoints[this.grid.data[Qm] - 1]) < this.squaredMinDistance) return !0
```

#### 14. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L184-L188` → after: `L368-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L368-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L368-L375) · [Before (L184-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L184-L188)

```diff
-           holeIn(mm, Hm) {
-             if (mm === this.lastCellX && Hm === this.lastCellZ) return this.lastHole;
-             const Um = 65536 * mm + Hm;
-             let dm = this.cells.get(Um);
-             return void 0 === dm && (this.cells.size >= 4096 && this.cells.clear(), dm = qm(this.source, mm, Hm, this.lookAt), this.cells.set(Um, dm)), this.lastCellX = mm, this.lastCellZ = Hm, this.lastHole = dm, dm
+           return !1
+         }, gm.prototype.next = function() {
+           for (var mm, xm, Qm, am, Om, nm, gm; this.processList.length > 0;) {
+             for (null === this.currentPoint && (this.currentPoint = this.processList.shift()), am = this.currentPoint, mm = 0; mm < this.maxTries; mm++) {
+               for (nm = !0, Qm = this.minDistancePlusEpsilon + this.deltaDistance * this.rng(), 2 === this.dimension ? (xm = this.rng() * Math.PI * 2, Om = [Math.cos(xm), Math.sin(xm)]) : Om = Xm(this.dimension, this.rng), gm = 0; nm && gm < this.dimension; gm++) Om[gm] = am[gm]  … [truncated]
+               if (nm && !this.inNeighbourhood(Om)) return this.directAddPoint(Om)
+             }
+             mm === this.maxTries && (this.currentPoint = null)
```

#### 15. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L190-L210` → after: `L377-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L377-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L377-L433) · [Before (L190-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L190-L210)

```diff
-         }
-         var zm = Um(66892),
-           Jm = Um(66824);
-         const um = new Set(["rock", "rubble", "dryCactus", "bone"]);
-         class Tm {
-           constructor(mm, Hm, Um, dm, xm, Am) {
-             this.Bb = Hm, this.chances = xm, this.mound = Am, this.ids = void 0, this.salt = void 0, this.sinkholes = void 0, this.salt = Um.salt ^ Dm(dm), this.sinkholes = Um.sinkholes;
-             const Bm = Hm => mm[Hm].id;
-             this.ids = {
-               deadBush: Bm("Dead Bush"),
-               rock1: Bm("Andesite"),
-               rock2: Bm("Stone"),
-               rock3: Bm("Messy Stone"),
-               rubble1: Bm("Mossy Messy Stone"),
-               rubble2: Bm("Cracked Stone Bricks"),
-               rubble3: Bm("Messy Stone"),
- ... (5 more removed lines; see GitHub link above)
+           return null
+         }, gm.prototype.fill = function() {
+           for (0 === this.samplePoints.length && this.addRandomPoint(); this.next(););
+           return this.samplePoints
+         }, gm.prototype.getAllPoints = function() {
+           return this.samplePoints
+         }, gm.prototype.getAllPointsWithDistance = function() {
+           throw new Error("PoissonDiskSampling: getAllPointsWithDistance() is not available in fixed-density implementation")
+         }, gm.prototype.reset = function() {
+           var mm = this.grid.data,
+             xm = 0;
+           for (xm = 0; xm < mm.length; xm++) mm[xm] = 0;
+           this.samplePoints = [], this.currentPoint = null, this.processList.length = 0
+         }, mm.exports = gm
+       },
+       66640: (mm, xm, Qm) => {
+ ... (41 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L213-L218` → after: `L443-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L443-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L443-L448) · [Before (L213-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L213-L218)

```diff
-           addBiomeFloraToColumn(mm, Hm, Um, dm, xm, Am, Dm) {
-             const Pm = this.mound(dm, Am);
-             if (Pm) {
-               const Bm = Dm + 1 - xm;
-               for (let xm = 0; xm < Pm.height && Bm + xm < this.Bb; xm++) Bm + xm >= 0 && mm.set(dm - Hm, Bm + xm, Am - Um, Pm.block);
-               return
+           return !1
+         }, gm.prototype.next = function() {
+           for (var mm, xm, Qm, am, Om, nm, gm, Ym; this.processList.length > 0;) {
+             if (null === this.currentPoint) {
+               var cm = this.processList.shift();
+               this.currentPoint = this.samplePoints[cm], this.currentDistance = this.sampleDistance[cm]
```

#### 17. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L220-L224` → after: `L450-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L450-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L450-L452) · [Before (L220-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L220-L224)

```diff
-             const Lm = Bm(dm, Am, this.salt);
-             let Fm = 0;
-             for (const bm of Jm.c) {
-               var hm;
-               if (Fm += null !== (hm = this.chances[bm]) && void 0 !== hm ? hm : 0, Lm < Fm) return void(um.has(bm) && this.sinkholes.taking(dm, Am) || this.place(mm, dm - Hm, Dm + 1 - xm, Am - Um, bm, Bm(dm, Am, 1540483477 ^ this.salt)))
+             for (am = this.currentPoint, Om = this.currentDistance, mm = 0; mm < this.maxTries; mm++) {
+               for (gm = !0, Qm = this.minDistancePlusEpsilon + this.deltaDistance * (Om + (1 - Om) * this.bias), 2 === this.dimension ? (xm = this.rng() * Math.PI * 2, nm = [Math.cos(xm), Math.sin(xm)]) : nm = Xm(this.dimension, this.rng), Ym = 0; gm && Ym < this.dimension; Ym++) … [truncated]
+               if (gm && !this.inNeighbourhood(nm)) return this.directAddPoint(nm)
```

#### 18. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L227-L235` → after: `L456-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L456-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L456-L468) · [Before (L227-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L227-L235)

```diff
-           place(mm, Hm, Um, dm, xm, Am) {
-             const Dm = (xm, Am) => {
-                 Um + xm >= 0 && Um + xm < this.Bb && mm.set(Hm, Um + xm, dm, Am)
-               },
-               Bm = this.ids;
-             if ("rock" === xm) {
-               const mm = Am < .5 ? Bm.rock1 : Am < .8 ? Bm.rock2 : Bm.rock3;
-               Dm(0, mm), Am < .3 && Dm(1, mm)
-             } else "rubble" === xm ? Dm(0, Am < .55 ? Bm.rubble1 : Am < .75 ? Bm.rubble2 : Bm.rubble3) : "dryCactus" === xm ? (Dm(0, Bm.dryCactus), Am < .5 && Dm(1, Bm.dryCactus)) : "tallGrass" === xm ? (Dm(0, Bm.tallGrass), Dm(1, Bm.tallGrassTop)) : Dm(0, Bm[xm])
+           return null
+         }, gm.prototype.fill = function() {
+           for (0 === this.samplePoints.length && this.addRandomPoint(); this.next(););
+           return this.samplePoints
+         }, gm.prototype.getAllPoints = function() {
+           return this.samplePoints
+         }, gm.prototype.getAllPointsWithDistance = function() {
+           var mm, xm = new Array(this.samplePoints.length),
+             Qm = 0,
+             am = 0;
+           for (Qm = 0; Qm < this.samplePoints.length; Qm++) {
+             for (mm = new Array(this.dimension + 1), am = 0; am < this.dimension; am++) mm[am] = this.samplePoints[Qm][am];
+             mm[this.dimension] = this.sampleDistance[Qm], xm[Qm] = mm
```

#### 19. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L238-L248` → after: `L497-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L497-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L497-L529) · [Before (L238-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L238-L248)

```diff
-         class em extends zm.j {
-           constructor(mm, Hm, Um, dm, xm, Am) {
-             super(mm, Hm, Um, dm, xm, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null), this.noise = Am, this.key = void 0, this.grassChance = 0, this.tallGrassChance = 0, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.mapleTreeCh … [truncated]
-             const Dm = {};
-             for (const Bm of ["Dry Grass Block", "Overgrown Dry Grass Block", "Grass Block", "Dirt", "Messy Dirt", "Rocky Dirt", "Gravel", "Sand", "Red Sand", "Clay", "Chalk", "Stone", "Andesite", "Messy Stone", "Mossy Messy Stone", "Cracked Stone Bricks", "Baked Clay", "Orange B … [truncated]
-             this.ids = Dm, this.lowsoilBlockType = Dm.Dirt
-           }
-           init() {
-             super.init();
-             const mm = new Tm(this.blockMetadata, this.Bb, this.noise, this.seed, this.floraChances, ((mm, Hm) => this.mound(mm, Hm)));
-             this.floraGenerator = mm, this.floraSalt = mm.salt
+       },
+       66613: (mm, xm, Qm) => {
+         var am = Qm(66619),
+           Xm = Qm(66640);
+ 
+         function Om(mm, xm) {
+           this.shape = mm.shape, "function" === typeof mm.distanceFunction ? this.implementation = new Xm(mm, xm) : this.implementation = new am(mm, xm)
+         }
+         Om.prototype.implementation = null, Om.prototype.addRandomPoint = function() {
+           return this.implementation.addRandomPoint()
+         }, Om.prototype.addPoint = function(mm) {
+           return this.implementation.addPoint(mm)
+         }, Om.prototype.next = function() {
+           return this.implementation.next()
+         }, Om.prototype.fill = function() {
+           return this.implementation.fill()
+ ... (17 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L250` → after: `L531-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L531-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L531-L541) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L250)

```diff
-           wastelandTables() {
+           for (Om = 1 / Math.sqrt(cm), nm = 0; nm < mm; ++nm) gm[nm] *= Om;
+           return gm
+         }
+       },
+       66624: mm => {
+         mm.exports = {
+           integer: function(mm) {
+             var xm, Qm = mm.length,
+               am = 1,
+               Xm = new Array(Qm);
+             for (xm = Qm; xm > 0; xm--) Xm[xm - 1] = am, am *= mm[xm - 1];
```

#### 21. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L252-L258` → after: `L543-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L543-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L543-L556) · [Before (L252-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L252-L258)

```diff
-               shared: this.noise.shared,
-               look: this.key,
-               heights: this.heightNoises(),
-               canyonCut: this.canyonStrength * this.canyonDepth,
-               outcropChance: this.outcropChance,
-               floraSalt: this.floraSalt,
-               floraChances: this.floraChances
+               stride: Xm,
+               data: new Uint32Array(am)
+             }
+           },
+           array: function(mm) {
+             var xm, Qm, am = mm.length,
+               Xm = 1,
+               Om = new Array(am),
+               nm = [];
+             for (xm = am; xm > 0; xm--) Om[xm - 1] = Xm, Xm *= mm[xm - 1];
+             for (Qm = 0; Qm < Xm; Qm++) nm.push([]);
+             return {
+               stride: Om,
+               data: nm
```

#### 22. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L317` → after: `L560-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L560-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L560-L562) · [Before (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L317)

```diff
-         var Sm = Um(66929);
+       },
+       43708: (mm, xm, Qm) => {
+         var am = Qm(43712);
```

#### 23. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L320-L363` → after: `L565-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L565-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L565-L567) · [Before (L320-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L320-L363)

```diff
-           return mm < 0 ? 0 : mm > 1 ? 1 : mm
-         }
-         class gm {
-           constructor(mm, Hm, Um) {
-             this.salt = void 0, this.sinkholes = void 0, this.canyon = void 0, this.canyonWarp = void 0, this.canyonMask = void 0, this.patchNoise = void 0, this.fineNoise = void 0, this.shared = void 0, this.canyonAtX = NaN, this.canyonAtZ = NaN, this.canyonAt = 0, this.salt = f … [truncated]
-               return Dm(`${mm}Wasteland`)
-             }(mm);
-             const dm = (0, Sm.k)(mm);
-             this.sinkholes = new om({
-               salt: this.salt,
-               globalHeight: dm
-             }, Hm, ((mm, Hm) => this.fine(mm, Hm)), ((mm, Hm) => {
-               return dm = Um(mm, Hm), Object.hasOwn(Lm, dm.key) ? dm.key : null;
-               var dm
-             })), this.canyon = new xm.i([{
-               amplitude: 1,
- ... (28 more removed lines; see GitHub link above)
+           for (var xm, Qm, Xm = 0, Om = mm.length, nm = 0; nm < mm.length;) {
+             for (xm = mm[nm], Qm = 0; nm < Om && mm[nm] === xm;) ++nm, ++Qm;
+             Xm += am.log2(Qm) / 7 | 0, Xm += am.log2(xm >>> 0) / 7 | 0, Xm += 2
```

#### 24. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L365-L377` → after: `L569-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L569-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L569-L579) · [Before (L365-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L365-L377)

```diff
-           canyonDepth(mm, Hm) {
-             if (mm === this.canyonAtX && Hm === this.canyonAtZ) return this.canyonAt;
-             let Um = 0;
-             const dm = rm(2.5 * (this.canyonMask.getOctaves(mm, Hm) + .15));
-             if (dm > 0) {
-               const xm = Math.abs(this.canyon.getOctaves(mm + this.canyonWarp.getOctaves(mm, Hm), Hm + this.canyonWarp.getOctaves(mm + 311, Hm - 173))),
-                 Am = .09 * dm;
-               if (xm < Am) {
-                 const mm = rm((Am - xm) / (.45 * Am));
-                 Um = mm * mm * (3 - 2 * mm)
-               }
-             }
-             return this.canyonAtX = mm, this.canyonAtZ = Hm, this.canyonAt = Um, Um
+           return Xm
+         }
+         xm.size = Xm, xm.encode = function(mm, xm) {
+           xm || (xm = new Uint8Array(Xm(mm)));
+           for (var Qm, am, Om = 0, nm = xm.length, gm = 0; gm < mm.length;) {
+             for (Qm = mm[gm], am = 0; gm < mm.length && mm[gm] === Qm;) ++gm, ++am;
+             for (; Om < nm && am >= 128;) xm[Om++] = 128 + (127 & am), am >>>= 7;
+             if (Om >= nm) throw new Error("RLE buffer overflow");
+             for (xm[Om++] = am, Qm >>>= 0; Om < nm && Qm >= 128;) xm[Om++] = 128 + (127 & Qm), Qm >>>= 7;
+             if (Om >= nm) throw new Error("RLE buffer overflow");
+             xm[Om++] = Qm
```

#### 25. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L379-L380` → after: `L581-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L581-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L581-L589) · [Before (L379-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L379-L380)

```diff
-           patch(mm, Hm) {
-             return this.patchNoise.getOctaves(mm, Hm)
+           return xm
+         }, xm.decode = function(mm, xm) {
+           for (var Qm, am, Xm, Om, nm = xm.length, gm = mm.length, Ym = 0, cm = 0; cm < gm;) {
+             for (Qm = 0, am = 0; cm < gm && mm[cm] >= 128;) Qm += (127 & mm[cm++]) << am, am += 7;
+             if (Qm += mm[cm++] << am, cm >= gm) throw new Error("RLE buffer underrun");
+             if (Ym + Qm > nm) throw new Error("Chunk buffer overflow");
+             for (Xm = 0, am = 0; cm < gm && mm[cm] >= 128;) Xm += (127 & mm[cm++]) << am, am += 7;
+             if (cm >= gm) throw new Error("RLE buffer underrun");
+             for (Xm += mm[cm++] << am, Om = 0; Om < Qm; ++Om) xm[Ym++] = Xm
```

#### 26. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L382-L383` → after: `L591-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L591-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L591-L631) · [Before (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L382-L383)

```diff
-           fine(mm, Hm) {
-             return this.fineNoise.getOctaves(mm, Hm)
+           return xm
+         }
+       },
+       43712: (mm, xm) => {
+         function Qm(mm) {
+           var xm = 32;
+           return (mm &= -mm) && xm--, 65535 & mm && (xm -= 16), 16711935 & mm && (xm -= 8), 252645135 & mm && (xm -= 4), 858993459 & mm && (xm -= 2), 1431655765 & mm && (xm -= 1), xm
+         }
+         xm.INT_BITS = 32, xm.INT_MAX = 2147483647, xm.INT_MIN = -1 << 31, xm.sign = function(mm) {
+           return (mm > 0) - (mm < 0)
+         }, xm.abs = function(mm) {
+           var xm = mm >> 31;
+           return (mm ^ xm) - xm
+         }, xm.min = function(mm, xm) {
+           return xm ^ (mm ^ xm) & -(mm < xm)
+         }, xm.max = function(mm, xm) {
+ ... (25 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L386-L390` → after: `L647-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L647-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L647-L654) · [Before (L386-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L386-L390)

```diff
-         var ym = Um(4732),
-           Em = Um(469),
-           Vm = Um(66914),
-           Wm = Um(66912);
-         const Om = "oldWorks";
+       },
+       66568: (mm, xm, Qm) => {
+         Qm.d(xm, {
+           e: () => Yx
+         });
+         var am = Qm(66663),
+           Xm = Qm(66600),
+           Om = Qm(66708);
```

#### 28. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L393` → after: `L657-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L657-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L657-L659) · [Before (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L393)

```diff
-           return Uint8Array.from(atob(mm), (mm => mm.charCodeAt(0)))
+           let xm = 2166136261;
+           for (let Qm = 0; Qm < mm.length; Qm++) xm = Math.imul(xm ^ mm.charCodeAt(Qm), 16777619);
+           return xm
```

#### 29. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L397-L409` → after: `L662-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L662-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L662-L664) · [Before (L397-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L397-L409)

```diff
-         function wm() {
-           return Gm ??= function() {
-             const mm = new Vm.d;
-             return mm.set(0, 0, 0, fm("5BMAAh0CiAEBHQGIAQEdA4gBBB0BiAECHQ8AAoEBAYgBAYEBBIgBAYEBBYgBA4EBDwAFgQEBiAEFfwOBAQOIAQ8AAYIBBYABBX8BgAEBggEBgAEBggEBgAEBggEPAAGCAQWAAQV/AYIBBIABAYIBDwABggEFgAEFfwGAAQEAA4ABAYIBDwABggEFgAEFfwWAAQGCAQ8AAYIBAYABAQAMgAECggEPAAGCAQWAAQKCAQiAAQGCA … [truncated]
-               x: 0,
-               y: 0,
-               z: 0
-             }, {
-               x: 29,
-               y: 40,
-               z: 29
-             }, mm)
-           }(), Gm
+         function gm(mm, xm, Qm) {
+           let am = Math.imul(mm, 668265261) ^ Math.imul(xm, 374761393) ^ Qm;
+           return am = Math.imul(am ^ am >>> 15, 2246822507), am = Math.imul(am ^ am >>> 13, 3266489909), am ^= am >>> 16, (am >>> 0) / 4294967296
```

#### 30. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L411-L412` → after: `L666-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L666-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L666-L679) · [Before (L411-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L411-L412)

```diff
-         const Ym = 3,
-           im = 6,
+ 
+         function Ym(mm, xm, Qm, am) {
+           return gm(mm, Qm, am ^ Math.imul(xm, 1540483477))
+         }
+         const cm = {
+           dustFlats: 30,
+           scorchedMesa: 18,
+           shatteredHighlands: 14,
+           ruinFields: 12,
+           saltFlats: 7,
+           survivorGrove: 5
+         };
+         const Km = .3,
+           ym = 528734635,
```

#### 31. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L414-L459` → after: `L681-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L681-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L681-L686) · [Before (L414-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L414-L459)

```diff
-             name: Om,
-             get schematic() {
-               return wm()
-             },
-             groundingPoints: [{
-               localX: 5,
-               localZ: 5
-             }, {
-               localX: 5,
-               localZ: 23
-             }, {
-               localX: 23,
-               localZ: 5
-             }, {
-               localX: 23,
-               localZ: 23
- ... (30 more removed lines; see GitHub link above)
+             dustFlats: .75,
+             scorchedMesa: Km,
+             shatteredHighlands: Km,
+             ruinFields: Km,
+             saltFlats: Km,
+             survivorGrove: 0
```

#### 32. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L463-L469` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L690) · [Before (L463-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L463-L469)

```diff
-           return (0, zm.gb)(mm, [{
-             prefab: mH,
-             frequency: Um
-           }, ...zm.f.map((mm => ({
-             prefab: mm,
-             frequency: Hm
-           })))])
+           return gm(mm, xm, Qm ^ ym)
```

#### 33. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L471-L497` → after: `L692-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L692-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L692-L694) · [Before (L471-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L471-L497)

```diff
-         class UH extends em {
-           constructor(mm, Hm, Um, Am, Dm, Bm) {
-             super(mm, Hm, Um, `${Am}DustFlats`, Dm, Bm, HH(dm.i.MEDIUM, 1.25, Ym)), this.key = "dustFlats", this.floraChances = {
-               deadBush: .012,
-               rock: .0015,
-               bone: 2e-4
-             }, this.deadTreeChance = 3, this.fallenLogChance = 1, this.outcropChance = bm.dustFlats, this.height = void 0, this.treeMinDist = 20, this.topsoilBlockType = this.ids["Dry Grass Block"], this.height = new xm.i([{
-               amplitude: 5,
-               frequency: 1 / 90
-             }, {
-               amplitude: 2,
-               frequency: 1 / 30
-             }], `${Am}DustFlatsHeight`)
-           }
-           heightNoises() {
-             return [this.height]
- ... (11 more removed lines; see GitHub link above)
+ 
+         function bm(mm, xm, Qm, am) {
+           return 36 * (1 === am ? mm : xm) + 2 + Math.floor(32 * gm(mm, xm, Qm ^ ym ^ am))
```

#### 34. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L499-L538` → after: `L696-L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L696-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L696-L739) · [Before (L499-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L499-L538)

```diff
-         class dH extends em {
-           constructor(mm, Hm, Um, dm, Am, Dm) {
-             super(mm, Hm, Um, `${dm}ScorchedMesa`, Am, Dm), this.key = "scorchedMesa", this.floraChances = {
-               deadBush: .015,
-               dryCactus: .0012,
-               rock: 8e-4
-             }, this.outcropChance = bm.scorchedMesa, this.deadTreeChance = 1, this.strataDepth = 90, this.canyonStrength = 1.3, this.height = void 0, this.bandPalette = void 0, this.treeMinDist = 45, this.topsoilBlockType = this.ids["Red Sand"], this.lowsoilBlockType = this.ids[" … [truncated]
-               amplitude: 40,
-               frequency: 1 / 300
-             }, {
-               amplitude: 12,
-               frequency: 1 / 80
-             }], `${dm}ScorchedMesaHeight`);
-             const Bm = this.ids;
-             this.bandPalette = [Bm["Orange Baked Clay"], Bm["Baked Clay"], Bm["Orange Baked Clay"], Bm["Brown Baked Clay"], Bm["Red Baked Clay"], Bm["Orange Baked Clay"], Bm["Yellow Baked Clay"], Bm["Baked Clay"], Bm["Light Gray Baked Clay"], Bm["Red Baked Clay"], Bm["White Baked … [truncated]
-           }
- ... (24 more removed lines; see GitHub link above)
+         var Vm = Qm(66576);
+         const Dm = 160,
+           um = 10,
+           Pm = 3 * (Math.ceil(50 / 6) + 1) + 2 + um,
+           tm = .9238795325112867,
+           Jm = .7071067811865476,
+           Am = .3826834323650898,
+           Zm = [
+             [1, 0],
+             [tm, Am],
+             [Jm, Jm],
+             [Am, tm]
+           ].flatMap((mm => {
+             let [xm, Qm] = mm;
+             return [
+               [xm, Qm],
+ ... (28 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L540-L541` → after: `L741-L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L741-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L741-L762) · [Before (L540-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L540-L541)

```diff
-           getDryBedBlock(mm, Hm, Um) {
-             return this.ids["Red Sand"]
+         }
+ 
+         function om(mm, xm, Qm, am) {
+           const Xm = km(mm, xm, Qm);
+           if (!Xm || "saltFlats" !== am(Xm.x, Xm.z)) return null;
+           const Om = Xm.radius + um + 2;
+           for (const [nm, gm] of Zm)
+             for (const mm of [Om, Om / 2])
+               if ("saltFlats" !== am(Math.round(Xm.x + nm * mm), Math.round(Xm.z + gm * mm))) return null;
+           return Xm
+         }
+ 
+         function Sm(mm, xm, Qm, am) {
+           const Xm = xm - mm.x,
+             Om = Qm - mm.z,
+             nm = Math.sqrt(Xm * Xm + Om * Om);
+ ... (6 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L544-L558` → after: `L779-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L779-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L779-L795) · [Before (L544-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L544-L558)

```diff
-         class xH extends em {
-           constructor(mm, Hm, Um, dm, Am, Dm) {
-             super(mm, Hm, Um, `${dm}ShatteredHighlands`, Am, Dm), this.key = "shatteredHighlands", this.floraChances = {
-               deadBush: .006,
-               rock: .004
-             }, this.outcropChance = bm.shatteredHighlands, this.deadTreeChance = 2, this.fallenLogChance = 1, this.strataDepth = 24, this.canyonStrength = .3, this.ridge1 = void 0, this.ridge2 = void 0, this.bumps = void 0, this.treeMinDist = 30, this.topsoilBlockType = this.ids[ … [truncated]
-               amplitude: 60,
-               frequency: 1 / 240
-             }], `${dm}HighlandsRidge1`), this.ridge2 = new xm.i([{
-               amplitude: 25,
-               frequency: 1 / 110
-             }], `${dm}HighlandsRidge2`), this.bumps = new xm.i([{
-               amplitude: 6,
-               frequency: .02
-             }], `${dm}HighlandsBumps`)
+ 
+         function Tm(mm, xm, Qm) {
+           const am = mm.radius + um,
+             Xm = xm - mm.x,
+             Om = Qm - mm.z;
+           return Xm * Xm + Om * Om < am * am
+         }
+         const rm = ["White Baked Clay", "Clay", "Sand", "Light Gray Baked Clay", "Clay", "White Baked Clay", "Andesite", "Light Gray Baked Clay", "Stone", "Andesite", "Stone"],
+           dm = ["Chalk", "Sand", "Clay"],
+           sm = -40,
+           Gm = -20,
+           fm = .05;
+         class hm {
+           constructor(mm, xm, Qm, am) {
+             this.source = mm, this.fine = Qm, this.lookAt = am, this.cells = new Map, this.lastCellX = NaN, this.lastCellZ = NaN, this.lastHole = null, this.upperBandIds = void 0, this.bandIds = void 0, this.copperId = void 0, this.clayId = void 0, this.gravelId = void 0;
+             const Xm = mm => xm[mm].id;
+ ... (1 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L560-L561` → after: `L797-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L797-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L797-L799) · [Before (L560-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L560-L561)

```diff
-           heightNoises() {
-             return [this.ridge1, this.ridge2, this.bumps]
+           carveGround(mm, xm, Qm) {
+             const am = this.cellHole(mm, xm);
+             return am ? Sm(am, mm, xm, Qm) : null
```

#### 38. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L563-L564` → after: `L801-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L801-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L801-L803) · [Before (L563-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L563-L564)

```diff
-           getGroundHeight(mm, Hm) {
-             return 1.2 * (85 - Math.abs(this.ridge1.getOctaves(mm, Hm)) - Math.abs(this.ridge2.getOctaves(mm, Hm))) - 25 + this.bumps.getOctaves(mm, Hm)
+           taking(mm, xm) {
+             const Qm = this.cellHole(mm, xm);
+             return Qm && Tm(Qm, mm, xm) ? Qm : null
```

#### 39. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L566-L568` → after: `L805-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L805-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L805-L815) · [Before (L566-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L566-L568)

```diff
-           soilTop(mm, Hm, Um) {
-             const dm = this.noise.fine(mm, Um);
-             return Hm > 58 ? dm > .35 ? this.ids.Gravel : dm < -.4 ? this.ids.Andesite : this.ids.Stone : Hm > 36 ? dm > .25 ? this.ids.Gravel : dm < -.45 ? this.ids.Stone : this.ids["Rocky Dirt"] : dm > .3 ? this.ids["Messy Dirt"] : dm < -.5 ? this.ids["Rocky Dirt"] : this.ids[" … [truncated]
+           clearsPrefab(mm, xm, Qm, am, Xm) {
+             const Om = Qm + Pm;
+             for (let nm = Math.floor((mm - Om) / Dm); nm <= Math.floor((mm + Om) / Dm); nm++)
+               for (let gm = Math.floor((xm - Om) / Dm); gm <= Math.floor((xm + Om) / Dm); gm++) {
+                 const Om = this.holeIn(nm, gm);
+                 if (Om && Xm >= Om.floorY - Vm.f && am <= Om.topY + um) {
+                   const am = Om.radius + um + Qm;
+                   if ((Om.x - mm) ** 2 + (Om.z - xm) ** 2 < am * am) return !1
+                 }
+               }
+             return !0
```

#### 40. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L570-L572` → after: `L817-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L817-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L817-L823) · [Before (L570-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L570-L572)

```diff
-           soilBelow(mm, Hm, Um, dm) {
-             const xm = this.peakSeam(mm, Hm, Um);
-             return 0 !== xm ? xm : Hm > 50 ? this.ids.Stone : Hm > 34 ? this.ids["Rocky Dirt"] : this.ids.Dirt
+           wallBlock(mm, xm, Qm, am) {
+             const Xm = this.taking(mm, Qm);
+             if (!Xm || am >= Xm.topY) return 0;
+             if (xm === am && xm <= Xm.floorY) return this.fine(mm, Qm) > .2 ? this.clayId : this.gravelId;
+             if (xm >= sm && xm <= Gm && Ym(mm, xm, Qm, 1779033703 ^ this.source.salt) < fm) return this.copperId;
+             const Om = Math.floor((-10 - xm - Math.round(this.fine(mm, Qm))) / 3);
+             return Om < 0 ? this.upperBandIds[-Om % this.upperBandIds.length] : this.bandIds[Math.min(Om, this.bandIds.length - 1)]
```

#### 41. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L574-L575` → after: `L825-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L825-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L825-L826) · [Before (L574-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L574-L575)

```diff
-           getStrataBlock(mm, Hm, Um, dm) {
-             return this.peakSeam(mm, Hm, Um)
+           cellHole(mm, xm) {
+             return this.holeIn(Math.floor(mm / Dm), Math.floor(xm / Dm))
```

#### 42. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L577-L585` → after: `L828-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L828-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L828-L832) · [Before (L577-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L577-L585)

```diff
-           peakSeam(mm, Hm, Um) {
-             const dm = function(mm, Hm, Um, dm) {
-               if (Hm <= 40 || Hm % 3 !== 0) return null;
-               const xm = 2600822924 ^ dm,
-                 Am = Bm(Hm, 0, xm),
-                 Dm = Am < .4 ? "Coal Ore" : Am < .7 ? "Iron Ore" : null;
-               return null === Dm || Pm(mm >> 2, Hm, Um >> 2, xm) >= .25 ? null : Pm(mm, Hm, Um, xm) < .65 ? Dm : null
-             }(mm, Hm, Um, this.noise.salt);
-             return dm ? this.ids[dm] : 0
+           holeIn(mm, xm) {
+             if (mm === this.lastCellX && xm === this.lastCellZ) return this.lastHole;
+             const Qm = 65536 * mm + xm;
+             let am = this.cells.get(Qm);
+             return void 0 === am && (this.cells.size >= 4096 && this.cells.clear(), am = om(this.source, mm, xm, this.lookAt), this.cells.set(Qm, am)), this.lastCellX = mm, this.lastCellZ = xm, this.lastHole = am, am
```

#### 43. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L588` → after: `L835-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L835-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L835-L838) · [Before (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L588)

```diff
-         class AH extends em {
+         var Um = Qm(66655),
+           Nm = Qm(66585);
+         const wm = new Set(["rock", "rubble", "dryCactus", "bone"]);
+         class Im {
```

#### 44. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L590-L604` → after: `L840-L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L840-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L840-L855) · [Before (L590-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L590-L604)

```diff
-             super(mm, Hm, Um, `${Am}RuinFields`, Dm, Bm, HH(dm.i.HIGH, 2.25, im)), this.key = "ruinFields", this.floraChances = {
-               deadBush: .02,
-               rubble: .008,
-               rock: .001,
-               bone: 3e-4
-             }, this.outcropChance = bm.ruinFields, this.deadTreeChance = 3, this.fallenLogChance = 2, this.canyonStrength = .45, this.height = void 0, this.treeMinDist = 12, this.topsoilBlockType = this.ids["Overgrown Dry Grass Block"], this.height = new xm.i([{
-               amplitude: 3,
-               frequency: 1 / 80
-             }, {
-               amplitude: 1.5,
-               frequency: .04
-             }], `${Am}RuinFieldsHeight`)
-           }
-           heightNoises() {
-             return [this.height]
+             this.vy = xm, this.chances = Xm, this.mound = Om, this.ids = void 0, this.salt = void 0, this.sinkholes = void 0, this.salt = Qm.salt ^ nm(am), this.sinkholes = Qm.sinkholes;
+             const gm = xm => mm[xm].id;
+             this.ids = {
+               deadBush: gm("Dead Bush"),
+               rock1: gm("Andesite"),
+               rock2: gm("Stone"),
+               rock3: gm("Messy Stone"),
+               rubble1: gm("Mossy Messy Stone"),
+               rubble2: gm("Cracked Stone Bricks"),
+               rubble3: gm("Messy Stone"),
+               dryCactus: gm("Dry Fat Cactus"),
+               bone: gm("Bone Block"),
+               grass: gm("Grass"),
+               tallGrass: gm("Tall Grass"),
+               tallGrassTop: gm("Tall Grass|Top")
+             }
```

#### 45. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L606-L607` → after: `L857-L869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L857-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L857-L869) · [Before (L606-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L606-L607)

```diff
-           getGroundHeight(mm, Hm) {
-             return -3 + this.height.getOctaves(mm, Hm)
+           addBiomeFloraToColumn(mm, xm, Qm, am, Xm, Om, nm) {
+             const Ym = this.mound(am, Om);
+             if (Ym) {
+               const gm = nm + 1 - Xm;
+               for (let Xm = 0; Xm < Ym.height && gm + Xm < this.vy; Xm++) gm + Xm >= 0 && mm.set(am - xm, gm + Xm, Om - Qm, Ym.block);
+               return
+             }
+             const cm = gm(am, Om, this.salt);
+             let Km = 0;
+             for (const em of Nm.d) {
+               var ym;
+               if (Km += null !== (ym = this.chances[em]) && void 0 !== ym ? ym : 0, cm < Km) return void(wm.has(em) && this.sinkholes.taking(am, Om) || this.place(mm, am - xm, nm + 1 - Xm, Om - Qm, em, gm(am, Om, 1540483477 ^ this.salt)))
+             }
```

#### 46. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L609-L611` → after: `L871-L879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L871-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L871-L879) · [Before (L609-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L609-L611)

```diff
-           soilTop(mm, Hm, Um) {
-             const dm = Bm(mm, Um, 461845907 ^ this.noise.salt);
-             return dm < .05 ? this.ids["Mossy Messy Stone"] : dm < .08 ? this.ids["Messy Stone"] : dm < .09 ? this.ids["Cracked Stone Bricks"] : this.noise.fine(mm, Um) > -.1 ? this.ids["Overgrown Dry Grass Block"] : this.ids["Dry Grass Block"]
+           place(mm, xm, Qm, am, Xm, Om) {
+             const nm = (Xm, Om) => {
+                 Qm + Xm >= 0 && Qm + Xm < this.vy && mm.set(xm, Qm + Xm, am, Om)
+               },
+               gm = this.ids;
+             if ("rock" === Xm) {
+               const mm = Om < .5 ? gm.rock1 : Om < .8 ? gm.rock2 : gm.rock3;
+               nm(0, mm), Om < .3 && nm(1, mm)
+             } else "rubble" === Xm ? nm(0, Om < .55 ? gm.rubble1 : Om < .75 ? gm.rubble2 : gm.rubble3) : "dryCactus" === Xm ? (nm(0, gm.dryCactus), Om < .5 && nm(1, gm.dryCactus)) : "tallGrass" === Xm ? (nm(0, gm.tallGrass), nm(1, gm.tallGrassTop)) : nm(0, gm[Xm])
```

#### 47. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L614` → after: `L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L882) · [Before (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L614)

```diff
-         class DH extends em {
+         class Em extends Um.h {
```

#### 48. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L616-L625` → after: `L884-L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L884-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L884-L887) · [Before (L616-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L616-L625)

```diff
-             super(mm, Hm, Um, `${dm}SaltFlats`, Am, Dm), this.key = "saltFlats", this.floraChances = {
-               deadBush: .002,
-               bone: 6e-4
-             }, this.outcropChance = bm.saltFlats, this.canyonStrength = 0, this.strataDepth = 6, this.height = void 0, this.treeMinDist = null, this.topsoilBlockType = this.ids.Chalk, this.lowsoilBlockType = this.ids.Sand, this.height = new xm.i([{
-               amplitude: 1.5,
-               frequency: 1 / 120
-             }, {
-               amplitude: .6,
-               frequency: .05
-             }], `${dm}SaltFlatsHeight`)
+             super(mm, xm, Qm, am, Xm, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null), this.noise = Om, this.key = void 0, this.grassChance = 0, this.tallGrassChance = 0, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.mapleTreeCh … [truncated]
+             const nm = {};
+             for (const gm of ["Dry Grass Block", "Overgrown Dry Grass Block", "Grass Block", "Dirt", "Messy Dirt", "Rocky Dirt", "Gravel", "Sand", "Red Sand", "Clay", "Chalk", "Stone", "Andesite", "Messy Stone", "Mossy Messy Stone", "Cracked Stone Bricks", "Baked Clay", "Orange B … [truncated]
+             this.ids = nm, this.lowsoilBlockType = nm.Dirt
```

#### 49. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L627-L635` → after: `L889-L892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L889-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L889-L892) · [Before (L627-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L627-L635)

```diff
-           heightNoises() {
-             return [this.height]
-           }
-           getGroundHeight(mm, Hm) {
-             return -8 + this.height.getOctaves(mm, Hm)
-           }
-           soilTop(mm, Hm, Um) {
-             const dm = this.noise.patch(mm, Um);
-             return dm > .5 ? this.ids.Sand : dm < -.55 ? this.ids.Clay : this.ids.Chalk
+           init() {
+             super.init();
+             const mm = new Im(this.blockMetadata, this.vy, this.noise, this.seed, this.floraChances, ((mm, xm) => this.mound(mm, xm)));
+             this.floraGenerator = mm, this.floraSalt = mm.salt
```

#### 50. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L637-L638` → after: `L894-L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L894-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L894-L903) · [Before (L637-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L637-L638)

```diff
-           soilBelow(mm, Hm, Um, dm) {
-             return Hm >= dm - 2 ? this.ids.Sand : this.ids.Clay
+           wastelandTables() {
+             return {
+               shared: this.noise.shared,
+               look: this.key,
+               heights: this.heightNoises(),
+               canyonCut: this.canyonStrength * this.canyonDepth,
+               outcropChance: this.outcropChance,
+               floraSalt: this.floraSalt,
+               floraChances: this.floraChances
+             }
```

#### 51. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L640-L641` → after: `L905-L907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L905-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L905-L907) · [Before (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L640-L641)

```diff
-           getStrataBlock(mm, Hm, Um, dm) {
-             return this.noise.sinkholes.wallBlock(mm, Hm, Um, dm)
+           getHeightmapVal(mm, xm) {
+             const Qm = this.getGroundHeight(mm, xm);
+             return this.canyonStrength > 0 ? Qm - this.canyonStrength * this.canyonDepth * this.noise.canyonDepth(mm, xm) : Qm
```

#### 52. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L643-L656` → after: `L909-L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L909-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L909-L910) · [Before (L643-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L643-L656)

```diff
-         }
-         class BH extends em {
-           constructor(mm, Hm, Um, dm, Am, Dm) {
-             super(mm, Hm, Um, `${dm}SurvivorGrove`, Am, Dm), this.key = "survivorGrove", this.floraChances = {
-               grass: .12,
-               tallGrass: .015,
-               deadBush: .004
-             }, this.mapleTreeChance = 6, this.deadTreeChance = 1, this.canyonStrength = .3, this.outcropChance = bm.survivorGrove, this.height = void 0, this.treeMinDist = 9, this.topsoilBlockType = this.ids["Grass Block"], this.height = new xm.i([{
-               amplitude: 4,
-               frequency: 1 / 70
-             }, {
-               amplitude: 2,
-               frequency: 1 / 30
-             }], `${dm}SurvivorGroveHeight`)
+           carveGround(mm, xm, Qm) {
+             return this.noise.sinkholes.carveGround(mm, xm, Qm)
```

#### 53. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L658-L659` → after: `L912-L913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L912-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L912-L913) · [Before (L658-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L658-L659)

```diff
-           heightNoises() {
-             return [this.height]
+           allowsPrefab(mm, xm, Qm, am, Xm) {
+             return this.noise.sinkholes.clearsPrefab(mm, xm, Qm, am, Xm)
```

#### 54. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L661-L662` → after: `L915-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L915-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L915-L919) · [Before (L661-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L661-L662)

```diff
-           getGroundHeight(mm, Hm) {
-             return -3 + this.height.getOctaves(mm, Hm)
+           getTopsoilBlock(mm, xm, Qm) {
+             const am = this.noise.sinkholes.wallBlock(mm, xm, Qm, xm);
+             return am || (this.outcropDistance(mm, Qm) <= 2 ? function(mm, xm, Qm, am) {
+               return Ym(mm, xm, Qm, am ^ ym) < .85
+             }(mm, xm, Qm, this.noise.salt) ? this.ids["Copper Ore"] : this.ids.Andesite : this.soilTop(mm, xm, Qm))
```

#### 55. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L665` → after: `L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L922) · [Before (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L665)

```diff
-             return this.noise.fine(mm, Um) < -.6 ? this.ids["Dry Grass Block"] : this.ids["Grass Block"]
+             return this.topsoilBlockType
```

#### 56. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L667-L668` → after: `L924-L926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L924-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L924-L926) · [Before (L667-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L667-L668)

```diff
-           getDryBedBlock(mm, Hm, Um) {
-             return this.ids.Dirt
+           getLowsoilBlockType(mm, xm, Qm, am) {
+             const Xm = this.noise.sinkholes.wallBlock(mm, xm, Qm, am);
+             return Xm || (xm >= am - 2 && this.outcropDistance(mm, Qm) <= 1 ? this.ids["Copper Ore"] : this.soilBelow(mm, xm, Qm, am))
```

#### 57. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L670-L696` → after: `L928-L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L928-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L928-L929) · [Before (L670-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L670-L696)

```diff
-         }
-         const PH = {
-           buildBiomes: function(mm) {
-             let {
-               Bb: Hm,
-               blockMetadata: Um,
-               worldGenerator: dm,
-               seed: xm,
-               biomeOpts: Dm,
-               biomeAt: Bm
-             } = mm;
-             const Pm = [Hm, Um, dm, xm, Dm, new gm(xm, Um, Bm)],
-               Fm = {
-                 dustFlats: new UH(...Pm),
-                 scorchedMesa: new dH(...Pm),
-                 shatteredHighlands: new xH(...Pm),
- ... (11 more removed lines; see GitHub link above)
+           soilBelow(mm, xm, Qm, am) {
+             return this.copperSeam(mm, xm, Qm) || this.lowsoilBlockType
```

#### 58. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L698-L713` → after: `L931-L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L931-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L931-L937) · [Before (L698-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L698-L713)

```diff
-         }
-       },
-       445: (mm, Hm, Um) => {
-         Um.d(Hm, {
-           e: () => dm
-         });
-         class dm {
-           constructor(mm, Hm) {
-             this.keyToValueTable = mm, this.valueToKeyTable = void 0;
-             const Um = {};
-             for (const dm in this.keyToValueTable) {
-               const mm = this.keyToValueTable[dm];
-               if (void 0 !== Um[mm]) throw new Error(`Duplicate value found in bi-directional table: ${String(mm)}`);
-               Um[mm] = "string" === Hm ? dm : Number(dm)
-             }
-             this.valueToKeyTable = Um
+           outcropDistance(mm, xm) {
+             const Qm = function(mm, xm, Qm, am) {
+               const Xm = Math.floor(mm / 36),
+                 Om = Math.floor(xm / 36);
+               return Fm(Xm, Om, Qm) >= am ? 1 / 0 : Math.abs(mm - bm(Xm, Om, Qm, 1)) + Math.abs(xm - bm(Xm, Om, Qm, 2))
+             }(mm, xm, this.noise.salt, this.outcropChance);
+             return Qm <= 2 && this.noise.sinkholes.taking(mm, xm) ? 1 / 0 : Qm
```

#### 59. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L715-L716` → after: `L939-L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L939-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L939-L946) · [Before (L715-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L715-L716)

```diff
-           get(mm) {
-             return this.keyToValueTable[mm]
+           mound(mm, xm) {
+             const Qm = function(mm, xm, Qm, am) {
+               return 0 === am || 1 === am && gm(mm, xm, Qm ^ ym ^ 3) < .5 ? 2 - am : 0
+             }(mm, xm, this.noise.salt, this.outcropDistance(mm, xm));
+             return Qm > 0 ? {
+               block: this.ids["Copper Ore"],
+               height: Qm
+             } : null
```

#### 60. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L718-L722` → after: `L948-L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L948-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L948-L954) · [Before (L718-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L718-L722)

```diff
-           entries() {
-             return Object.keys(this.keyToValueTable).map((mm => {
-               const Hm = this.keyToValueTable[mm];
-               return [this.valueToKeyTable[Hm], Hm]
-             }))
+           copperSeam(mm, xm, Qm) {
+             return function(mm, xm, Qm, am, Xm) {
+               const Om = 1013904242 ^ am;
+               if ((7 & xm) !== (7 & Om) || Ym(mm >> 3, xm, Qm >> 3, Om) >= .5) return !1;
+               const nm = Xm(mm, Qm);
+               return nm > .05 && nm < .95 && Ym(mm, xm, Qm, Om) < .75
+             }(mm, xm, Qm, this.noise.salt, ((mm, xm) => this.noise.canyonDepth(mm, xm))) ? this.ids["Copper Ore"] : 0
```

#### 61. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L724-L725` → after: `L956-L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L956-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L956-L958) · [Before (L724-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L724-L725)

```diff
-           reverseGet(mm) {
-             return this.valueToKeyTable[mm]
+           getDryBedBlock(mm, xm, Qm) {
+             const am = this.noise.patch(mm + 900, Qm);
+             return am > .45 ? this.ids.Sand : am < -.6 ? this.ids.Clay : this.ids.Gravel
```

#### 62. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L728-L759` → after: `L961-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L961-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L961-L964) · [Before (L728-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L728-L759)

```diff
-       },
-       66912: (mm, Hm, Um) => {
-         Um.d(Hm, {
-           b: () => xm
-         });
-         var dm = Um(66914);
-         class xm {
-           constructor(mm, Hm, Um, xm) {
-             let Am = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new dm.d,
-               Dm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {
-                 x: 0,
-                 y: 0,
-                 z: 0
-               },
-               Bm = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
-               Pm = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
- ... (16 more removed lines; see GitHub link above)
+         var Bm = Qm(66686);
+ 
+         function pm(mm) {
+           return mm < 0 ? 0 : mm > 1 ? 1 : mm
```

#### 63. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L767-L776` → after: `L967-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L967-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L967-L1006) · [Before (L767-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L767-L776)

```diff
-           constructor() {
-             this.storage = new Map, this.zeroStorage = new Map, this.mutationCountMask = 2147483647, this.mutationCount = 0, this.itemCount = 0, this.hasBoxes = !1
-           }
-           set(mm, Hm, Um, dm) {
-             this.mutationCount = this.mutationCount + 1 & this.mutationCountMask;
-             const xm = 1023 & mm | (1023 & Hm) << 10 | (1023 & Um) << 20;
-             let Am = dm;
-             if (Pm(mm) && Pm(Hm) && Pm(Um) || (Am = new Lm(mm, Hm, Um, dm), this.hasBoxes = !0), Math.abs(mm) < 512 && Math.abs(Hm) < 512 && Math.abs(Um) < 512) {
-               const mm = this.unbox(this.zeroStorage.get(xm));
-               return this.zeroStorage.has(xm) || this.itemCount++, this.zeroStorage.set(xm, Am), mm
+           constructor(mm, xm, Qm) {
+             this.salt = void 0, this.sinkholes = void 0, this.canyon = void 0, this.canyonWarp = void 0, this.canyonMask = void 0, this.patchNoise = void 0, this.fineNoise = void 0, this.shared = void 0, this.canyonAtX = NaN, this.canyonAtZ = NaN, this.canyonAt = 0, this.salt = f … [truncated]
+               return nm(`${mm}Wasteland`)
+             }(mm);
+             const am = (0, Bm.g)(mm);
+             this.sinkholes = new hm({
+               salt: this.salt,
+               globalHeight: am
+             }, xm, ((mm, xm) => this.fine(mm, xm)), ((mm, xm) => {
+               return am = Qm(mm, xm), Object.hasOwn(cm, am.key) ? am.key : null;
+               var am
+             })), this.canyon = new Xm.g([{
+               amplitude: 1,
+               frequency: 1 / 260
+             }], `${mm}WastelandCanyon`), this.canyonWarp = new Xm.g([{
+               amplitude: 28,
+ ... (24 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L791-L804` → after: `L1009-L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1009-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1009-L1018) · [Before (L791-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L791-L804)

```diff
-           remove(mm, Hm, Um) {
-             this.mutationCount = this.mutationCount + 1 & this.mutationCountMask;
-             const dm = 1023 & mm | (1023 & Hm) << 10 | (1023 & Um) << 20;
-             if (Math.abs(mm) < 512 && Math.abs(Hm) < 512 && Math.abs(Um) < 512) return void(this.zeroStorage.delete(dm) && this.itemCount--);
-             const xm = mm >> 10 & 1023 | (Hm >> 10 & 1023) << 10 | (Um >> 10 & 1023) << 20,
-               Am = this.storage.get(xm);
-             Am && Am.delete(dm) && this.itemCount--
-           }
-           removeBy(mm) {
-             for (const {
-                 x: Hm,
-                 y: Um,
-                 z: dm,
-                 val: xm
+           canyonDepth(mm, xm) {
+             if (mm === this.canyonAtX && xm === this.canyonAtZ) return this.canyonAt;
+             let Qm = 0;
+             const am = pm(2.5 * (this.canyonMask.getOctaves(mm, xm) + .15));
+             if (am > 0) {
+               const Xm = Math.abs(this.canyon.getOctaves(mm + this.canyonWarp.getOctaves(mm, xm), xm + this.canyonWarp.getOctaves(mm + 311, xm - 173))),
+                 Om = .09 * am;
+               if (Xm < Om) {
+                 const mm = pm((Om - Xm) / (.45 * Om));
+                 Qm = mm * mm * (3 - 2 * mm)
```

#### 65. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L810-L874` → after: `L1023-L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1023-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1023-L1024) · [Before (L810-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L810-L874)

```diff
-           unbox(mm) {
-             return this.hasBoxes && hm(mm) ? mm.val : mm
-           }* iterate(mm) {
-             let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : am;
-             const Um = this.mutationCount;
-             for (const dm of Hm(this.zeroStorage)) {
-               if (!this.zeroStorage.has(dm)) continue;
-               const Hm = this.zeroStorage.get(dm);
-               if (this.hasBoxes && hm(Hm) ? yield {
-                   x: Hm.x,
-                   y: Hm.y,
-                   z: Hm.z,
-                   val: Hm.val
-                 } : yield {
-                   x: xm(dm),
-                   y: Am(dm),
- ... (49 more removed lines; see GitHub link above)
+           patch(mm, xm) {
+             return this.patchNoise.getOctaves(mm, xm)
```

#### 66. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L876-L879` → after: `L1026-L1027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1026-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1026-L1027) · [Before (L876-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L876-L879)

```diff
-           getNumItemsVerySlowly() {
-             let mm = 0;
-             for (const Hm of this.storage.values()) mm += Hm.size;
-             return mm += this.zeroStorage.size, mm
+           fine(mm, xm) {
+             return this.fineNoise.getOctaves(mm, xm)
```

#### 67. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L884-L888` → after: `L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1037) · [Before (L884-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L884-L888)

```diff
-           return mm << 22 >> 22
-         }
- 
-         function Am(mm) {
-           return mm << 12 >> 22
+           return Uint8Array.from(atob(mm), (mm => mm.charCodeAt(0)))
```

#### 68. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L891-L892` → after: `L1041-L1053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1041-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1041-L1053) · [Before (L891-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L891-L892)

```diff
-         function Dm(mm) {
-           return mm << 2 >> 22
+         function Cm() {
+           return Lm ??= function() {
+             const mm = new Wm.b;
+             return mm.set(0, 0, 0, zm("5BMAAh0CiAEBHQGIAQEdA4gBBB0BiAECHQ8AAoEBAYgBAYEBBIgBAYEBBYgBA4EBDwAFgQEBiAEFfwOBAQOIAQ8AAYIBBYABBX8BgAEBggEBgAEBggEBgAEBggEPAAGCAQWAAQV/AYIBBIABAYIBDwABggEFgAEFfwGAAQEAA4ABAYIBDwABggEFgAEFfwWAAQGCAQ8AAYIBAYABAQAMgAECggEPAAGCAQWAAQKCAQiAAQGCA … [truncated]
+               x: 0,
+               y: 0,
+               z: 0
+             }, {
+               x: 29,
+               y: 40,
+               z: 29
+             }, mm)
+           }(), Lm
```

#### 69. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L896-L900` → after: `L1107-L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1107-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1107-L1113) · [Before (L896-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L896-L900)

```diff
-           return ((mm >> Um & 1023) << 10 | Hm >> Um & 1023) << 12 >> 12
-         }
- 
-         function Pm(mm) {
-           return mm << 12 >> 12 === mm && (0 !== mm || 1 / mm > 0)
+           return (0, Um.$)(mm, [{
+             prefab: mx,
+             frequency: Qm
+           }, ...Um.e.map((mm => ({
+             prefab: mm,
+             frequency: xm
+           })))])
```

#### 70. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L902-L904` → after: `L1115-L1127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1115-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1115-L1127) · [Before (L902-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L902-L904)

```diff
-         class Lm {
-           constructor(mm, Hm, Um, dm) {
-             this.x = mm, this.y = Hm, this.z = Um, this.val = dm, Fm.add(this)
+         class Qx extends Em {
+           constructor(mm, xm, Qm, Om, nm, gm) {
+             super(mm, xm, Qm, `${Om}DustFlats`, nm, gm, xx(am.i.MEDIUM, 1.25, Rm)), this.key = "dustFlats", this.floraChances = {
+               deadBush: .012,
+               rock: .0015,
+               bone: 2e-4
+             }, this.deadTreeChance = 3, this.fallenLogChance = 1, this.outcropChance = em.dustFlats, this.height = void 0, this.treeMinDist = 20, this.topsoilBlockType = this.ids["Dry Grass Block"], this.height = new Xm.g([{
+               amplitude: 5,
+               frequency: 1 / 90
+             }, {
+               amplitude: 2,
+               frequency: 1 / 30
+             }], `${Om}DustFlatsHeight`)
```

#### 71. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L906-L922` → after: `L1129-L1130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1129-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1129-L1130) · [Before (L906-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L906-L922)

```diff
-         }
-         const Fm = new WeakSet;
- 
-         function hm(mm) {
-           return "object" === typeof mm && null !== mm && Fm.has(mm)
-         }
- 
-         function bm(mm) {
-           return mm.keys()
-         }
- 
-         function am(mm) {
-           return Array.from(mm.keys()).sort(((mm, Hm) => mm - Hm))
-         }
-         class km extends Error {
-           constructor() {
- ... (1 more removed lines; see GitHub link above)
+           heightNoises() {
+             return [this.height]
```

#### 72. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L924-L938` → after: `L1132-L1133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1132-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1132-L1133) · [Before (L924-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L924-L938)

```diff
-         }
-       },
-       66883: (mm, Hm, Um) => {
-         Um.d(Hm, {
-           e: () => dm,
-           h: () => Dm
-         });
-         class dm {
-           constructor(mm, Hm, Um) {
-             var dm;
-             this.name = mm, this.max = Hm, this.vy = Um, this.head = new Bm(0, null, null), this.size = 0, this.epoch = 0, this.epochStartMs = Date.now(), this.hits = 0, this.misses = 0;
-             const xm = setInterval((() => {
-               this.dropIdleEntriesIfDue(Date.now())
-             }), Um);
-             null === (dm = xm.unref) || void 0 === dm || dm.call(xm)
+           getGroundHeight(mm, xm) {
+             return -2 + this.height.getOctaves(mm, xm)
```

#### 73. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L940-L941` → after: `L1135-L1140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1135-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1135-L1140) · [Before (L940-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L940-L941)

```diff
-           setMax(mm) {
-             for (this.max = mm; this.size > mm;) this.drop(this.head.prev)
+           soilTop(mm, xm, Qm) {
+             const am = this.noise.patch(mm, Qm);
+             if (am > .45) return this.ids.Gravel;
+             if (am < -.55) return this.ids.Sand;
+             const Xm = this.noise.fine(mm, Qm);
+             return Xm > .3 ? this.ids["Messy Dirt"] : Xm < -.5 ? this.ids["Rocky Dirt"] : this.ids["Dry Grass Block"]
```

#### 74. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L943-L944` → after: `L1142-L1157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1142-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1142-L1157) · [Before (L943-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L943-L944)

```diff
-           partition() {
-             return new xm(this)
+         }
+         class ax extends Em {
+           constructor(mm, xm, Qm, am, Om, nm) {
+             super(mm, xm, Qm, `${am}ScorchedMesa`, Om, nm), this.key = "scorchedMesa", this.floraChances = {
+               deadBush: .015,
+               dryCactus: .0012,
+               rock: 8e-4
+             }, this.outcropChance = em.scorchedMesa, this.deadTreeChance = 1, this.strataDepth = 90, this.canyonStrength = 1.3, this.height = void 0, this.bandPalette = void 0, this.treeMinDist = 45, this.topsoilBlockType = this.ids["Red Sand"], this.lowsoilBlockType = this.ids[" … [truncated]
+               amplitude: 40,
+               frequency: 1 / 300
+             }, {
+               amplitude: 12,
+               frequency: 1 / 80
+             }], `${am}ScorchedMesaHeight`);
+             const gm = this.ids;
+             this.bandPalette = [gm["Orange Baked Clay"], gm["Baked Clay"], gm["Orange Baked Clay"], gm["Brown Baked Clay"], gm["Red Baked Clay"], gm["Orange Baked Clay"], gm["Yellow Baked Clay"], gm["Baked Clay"], gm["Light Gray Baked Clay"], gm["Red Baked Clay"], gm["White Baked … [truncated]
```

#### 75. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L946-L953` → after: `L1159-L1160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1159-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1159-L1160) · [Before (L946-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L946-L953)

```diff
-           stats() {
-             return {
-               name: this.name,
-               size: this.size,
-               max: this.max,
-               hits: this.hits,
-               misses: this.misses
-             }
+           heightNoises() {
+             return [this.height]
```

#### 76. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L955-L957` → after: `L1162-L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1162-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1162-L1167) · [Before (L955-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L955-L957)

```diff
-           recordLookup(mm) {
-             if (void 0 !== mm) return this.hits++, mm.epoch = this.epoch, this.head.next !== mm && (Pm(mm), this.linkFirst(mm)), mm.value;
-             this.misses++
+           getGroundHeight(mm, xm) {
+             const Qm = this.height.getOctaves(mm, xm) + 8;
+             if (Qm <= 6) return .6 * Qm;
+             const am = (Qm - 6) / 9,
+               Xm = Math.floor(am);
+             return 3.6 + 9 * (Xm + pm((am - Xm - .7) / .3)) * 1.5
```

#### 77. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L959-L960` → after: `L1169-L1170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1169-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1169-L1170) · [Before (L959-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L959-L960)

```diff
-           add(mm) {
-             this.dropIdleEntriesIfDue(Date.now()), mm.epoch = this.epoch, this.linkFirst(mm), this.size++, this.size > this.max && this.drop(this.head.prev)
+           soilTop(mm, xm, Qm) {
+             return xm >= 12 ? this.ids["Red Sand"] : this.noise.fine(mm, Qm) > .45 ? this.ids["Messy Dirt"] : this.ids["Red Sand"]
```

#### 78. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L962-L963` → after: `L1172-L1173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1172-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1172-L1173) · [Before (L962-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L962-L963)

```diff
-           replace(mm, Hm) {
-             Pm(mm), this.size--, this.add(Hm)
+           soilBelow(mm, xm, Qm, am) {
+             return xm >= am - 1 ? this.ids["Red Sand"] : this.getStrataBlock(mm, xm, Qm, am) || this.lowsoilBlockType
```

#### 79. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L965-L966` → after: `L1175-L1182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1175-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1175-L1182) · [Before (L965-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L965-L966)

```diff
-           dropIdleEntriesIfDue(mm) {
-             mm - this.epochStartMs >= this.vy && (this.dropEntriesIdleSince(this.epoch - 1), this.epoch++, this.epochStartMs = mm)
+           getStrataBlock(mm, xm, Qm, am) {
+             if (xm < -8) return 0;
+             const Xm = this.noise.patch(.25 * mm, .25 * Qm),
+               Om = Math.floor((xm + 4 * Xm) / 3);
+             return function(mm, xm, Qm, am, Xm, Om, nm) {
+               const cm = 1541459225 ^ am;
+               return Xm > .15 && xm >= nm - 16 && gm(Om, 1, cm) < .25 && Ym(mm, xm, Qm, cm) < .06
+             }(mm, xm, Qm, this.noise.salt, Xm, Om, am) ? this.ids["Gold Ore"] : this.bandPalette[Math.floor(gm(Om, 0, this.noise.salt) * this.bandPalette.length)]
```

#### 80. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L968-L969` → after: `L1184-L1185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1184-L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1184-L1185) · [Before (L968-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L968-L969)

```diff
-           dropEntriesIdleSince(mm) {
-             for (; this.size > 0 && this.head.prev.epoch < mm;) this.drop(this.head.prev)
+           getDryBedBlock(mm, xm, Qm) {
+             return this.ids["Red Sand"]
```

#### 81. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L971-L972` → after: `L1187-L1202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1187-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1187-L1202) · [Before (L971-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L971-L972)

```diff
-           drop(mm) {
-             Pm(mm), mm.entries.delete(mm.key), this.size--
+         }
+         class Xx extends Em {
+           constructor(mm, xm, Qm, am, Om, nm) {
+             super(mm, xm, Qm, `${am}ShatteredHighlands`, Om, nm), this.key = "shatteredHighlands", this.floraChances = {
+               deadBush: .006,
+               rock: .004
+             }, this.outcropChance = em.shatteredHighlands, this.deadTreeChance = 2, this.fallenLogChance = 1, this.strataDepth = 24, this.canyonStrength = .3, this.ridge1 = void 0, this.ridge2 = void 0, this.bumps = void 0, this.treeMinDist = 30, this.topsoilBlockType = this.ids[ … [truncated]
+               amplitude: 60,
+               frequency: 1 / 240
+             }], `${am}HighlandsRidge1`), this.ridge2 = new Xm.g([{
+               amplitude: 25,
+               frequency: 1 / 110
+             }], `${am}HighlandsRidge2`), this.bumps = new Xm.g([{
+               amplitude: 6,
+               frequency: .02
+             }], `${am}HighlandsBumps`)
```

#### 82. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L974-L976` → after: `L1204-L1229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1204-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1204-L1229) · [Before (L974-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L974-L976)

```diff
-           linkFirst(mm) {
-             const Hm = this.head.next;
-             mm.prev = this.head, mm.next = Hm, Hm.prev = mm, this.head.next = mm
+           heightNoises() {
+             return [this.ridge1, this.ridge2, this.bumps]
+           }
+           getGroundHeight(mm, xm) {
+             return 1.2 * (85 - Math.abs(this.ridge1.getOctaves(mm, xm)) - Math.abs(this.ridge2.getOctaves(mm, xm))) - 25 + this.bumps.getOctaves(mm, xm)
+           }
+           soilTop(mm, xm, Qm) {
+             const am = this.noise.fine(mm, Qm);
+             return xm > 58 ? am > .35 ? this.ids.Gravel : am < -.4 ? this.ids.Andesite : this.ids.Stone : xm > 36 ? am > .25 ? this.ids.Gravel : am < -.45 ? this.ids.Stone : this.ids["Rocky Dirt"] : am > .3 ? this.ids["Messy Dirt"] : am < -.5 ? this.ids["Rocky Dirt"] : this.ids[" … [truncated]
+           }
+           soilBelow(mm, xm, Qm, am) {
+             const Xm = this.peakSeam(mm, xm, Qm);
+             return 0 !== Xm ? Xm : xm > 50 ? this.ids.Stone : xm > 34 ? this.ids["Rocky Dirt"] : this.ids.Dirt
+           }
+           getStrataBlock(mm, xm, Qm, am) {
+             return this.peakSeam(mm, xm, Qm)
+ ... (10 more added lines; see GitHub link above)
```

#### 83. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L979-L981` → after: `L1232-L1245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1232-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1232-L1245) · [Before (L979-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L979-L981)

```diff
-         class xm {
-           constructor(mm) {
-             this.partitioner = mm, this.entries = new Map
+         class Ox extends Em {
+           constructor(mm, xm, Qm, Om, nm, gm) {
+             super(mm, xm, Qm, `${Om}RuinFields`, nm, gm, xx(am.i.HIGH, 2.25, Hm)), this.key = "ruinFields", this.floraChances = {
+               deadBush: .02,
+               rubble: .008,
+               rock: .001,
+               bone: 3e-4
+             }, this.outcropChance = em.ruinFields, this.deadTreeChance = 3, this.fallenLogChance = 2, this.canyonStrength = .45, this.height = void 0, this.treeMinDist = 12, this.topsoilBlockType = this.ids["Overgrown Dry Grass Block"], this.height = new Xm.g([{
+               amplitude: 3,
+               frequency: 1 / 80
+             }, {
+               amplitude: 1.5,
+               frequency: .04
+             }], `${Om}RuinFieldsHeight`)
```

#### 84. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L983-L984` → after: `L1247-L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1247-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1247-L1248) · [Before (L983-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L983-L984)

```diff
-           get(mm, Hm) {
-             return this.partitioner.recordLookup(this.entries.get(Dm(mm, Hm)))
+           heightNoises() {
+             return [this.height]
```

#### 85. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L986-L990` → after: `L1250-L1255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1250-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1250-L1255) · [Before (L986-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L986-L990)

```diff
-           set(mm, Hm, Um) {
-             const dm = Dm(mm, Hm),
-               xm = new Bm(dm, Um, this.entries),
-               Am = this.entries.get(dm);
-             this.entries.set(dm, xm), void 0 === Am ? this.partitioner.add(xm) : this.partitioner.replace(Am, xm)
+           getGroundHeight(mm, xm) {
+             return -3 + this.height.getOctaves(mm, xm)
+           }
+           soilTop(mm, xm, Qm) {
+             const am = gm(mm, Qm, 461845907 ^ this.noise.salt);
+             return am < .05 ? this.ids["Mossy Messy Stone"] : am < .08 ? this.ids["Messy Stone"] : am < .09 ? this.ids["Cracked Stone Bricks"] : this.noise.fine(mm, Qm) > -.1 ? this.ids["Overgrown Dry Grass Block"] : this.ids["Dry Grass Block"]
```

#### 86. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L993-L996` → after: `L1258-L1286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1258-L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1258-L1286) · [Before (L993-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L993-L996)

```diff
-         const Am = 2 ** 25;
- 
-         function Dm(mm, Hm) {
-           return mm > -Am && mm < Am && Hm > -Am && Hm < Am ? mm * (2 * Am) + Hm : `${mm}|${Hm}`
+         class nx extends Em {
+           constructor(mm, xm, Qm, am, Om, nm) {
+             super(mm, xm, Qm, `${am}SaltFlats`, Om, nm), this.key = "saltFlats", this.floraChances = {
+               deadBush: .002,
+               bone: 6e-4
+             }, this.outcropChance = em.saltFlats, this.canyonStrength = 0, this.strataDepth = 6, this.height = void 0, this.treeMinDist = null, this.topsoilBlockType = this.ids.Chalk, this.lowsoilBlockType = this.ids.Sand, this.height = new Xm.g([{
+               amplitude: 1.5,
+               frequency: 1 / 120
+             }, {
+               amplitude: .6,
+               frequency: .05
+             }], `${am}SaltFlatsHeight`)
+           }
+           heightNoises() {
+             return [this.height]
+           }
+ ... (13 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L998-L1000` → after: `L1288-L1312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1288-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1288-L1312) · [Before (L998-L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L998-L1000)

```diff
-         class Bm {
-           constructor(mm, Hm, Um) {
-             this.key = mm, this.value = Hm, this.entries = Um, this.prev = this, this.next = this, this.epoch = 0
+         class gx extends Em {
+           constructor(mm, xm, Qm, am, Om, nm) {
+             super(mm, xm, Qm, `${am}SurvivorGrove`, Om, nm), this.key = "survivorGrove", this.floraChances = {
+               grass: .12,
+               tallGrass: .015,
+               deadBush: .004
+             }, this.mapleTreeChance = 6, this.deadTreeChance = 1, this.canyonStrength = .3, this.outcropChance = em.survivorGrove, this.height = void 0, this.treeMinDist = 9, this.topsoilBlockType = this.ids["Grass Block"], this.height = new Xm.g([{
+               amplitude: 4,
+               frequency: 1 / 70
+             }, {
+               amplitude: 2,
+               frequency: 1 / 30
+             }], `${am}SurvivorGroveHeight`)
+           }
+           heightNoises() {
+             return [this.height]
+ ... (9 more added lines; see GitHub link above)
```

#### 88. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1003-L1005` → after: `L1315-L1341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1315-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1315-L1341) · [Before (L1003-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1003-L1005)

```diff
- 
-         function Pm(mm) {
-           mm.prev.next = mm.next, mm.next.prev = mm.prev
+         const Yx = {
+           buildBiomes: function(mm) {
+             let {
+               vy: xm,
+               blockMetadata: Qm,
+               worldGenerator: am,
+               seed: Xm,
+               biomeOpts: nm,
+               biomeAt: gm
+             } = mm;
+             const Ym = [xm, Qm, am, Xm, nm, new lm(Xm, Qm, gm)],
+               Km = {
+                 dustFlats: new Qx(...Ym),
+                 scorchedMesa: new ax(...Ym),
+                 shatteredHighlands: new Xx(...Ym),
+                 ruinFields: new Ox(...Ym),
+ ... (11 more added lines; see GitHub link above)
```

#### 89. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1008-L1014` → after: `L1344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1344) · [Before (L1008-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1008-L1014)

```diff
-       66923: (mm, Hm, Um) => {
-         function dm(mm) {
-           const Hm = atob(mm),
-             Um = new Uint8Array(Hm.length);
-           for (let dm = 0; dm < Hm.length; dm++) Um[dm] = Hm.charCodeAt(dm);
-           return Um
-         }
+       422: (mm, xm, Qm) => {
```

#### 90. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1016-L1017` → after: `L1346-L1371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1346-L1371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1346-L1371) · [Before (L1016-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1016-L1017)

```diff
-           d: () => dm
-         })
+           e: () => am
+         });
+         class am {
+           constructor(mm, xm) {
+             this.keyToValueTable = mm, this.valueToKeyTable = void 0;
+             const Qm = {};
+             for (const am in this.keyToValueTable) {
+               const mm = this.keyToValueTable[am];
+               if (void 0 !== Qm[mm]) throw new Error(`Duplicate value found in bi-directional table: ${String(mm)}`);
+               Qm[mm] = "string" === xm ? am : Number(am)
+             }
+             this.valueToKeyTable = Qm
+           }
+           get(mm) {
+             return this.keyToValueTable[mm]
+           }
+ ... (10 more added lines; see GitHub link above)
```

#### 91. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1019` → after: `L1373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1373) · [Before (L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1019)

```diff
-       66892: (mm, Hm, Um) => {
+       66666: (mm, xm, Qm) => {
```

#### 92. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1021-L1045` → after: `L1375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1375) · [Before (L1021-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1021-L1045)

```diff
-           b: () => gm,
-           f: () => cm,
-           j: () => jm,
-           k: () => Wm,
-           n: () => Om,
-           q: () => im,
-           s: () => Zm,
-           v: () => em,
-           x: () => Ym,
-           z: () => wm,
-           C: () => ym,
-           E: () => Cm,
-           G: () => um,
-           H: () => nm,
-           I: () => rm,
-           J: () => Em,
- ... (9 more removed lines; see GitHub link above)
+           e: () => Xm
```

#### 93. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1047-L1060` → after: `L1377-L1402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1377-L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1377-L1402) · [Before (L1047-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1047-L1060)

```diff
-         var dm = Um(66842),
-           xm = Um(469),
-           Am = Um(66901),
-           Dm = Um(66905),
-           Bm = Um(66912),
-           Pm = Um(66914),
-           Lm = Um(66923);
- 
-         function Fm(mm, Hm, Um) {
-           const dm = new Pm.d;
-           for (const Am of Um) {
-             const mm = dm.get(Am.chunkX, Am.chunkY, Am.chunkZ);
-             if (!(0, xm.L)(mm)) throw new Error(`Duplicate chunk at ${Am.chunkX}, ${Am.chunkY}, ${Am.chunkZ}`);
-             dm.set(Am.chunkX, Am.chunkY, Am.chunkZ, Am.rle)
+         var am = Qm(66670);
+         class Xm {
+           constructor(mm, xm, Qm, Xm) {
+             let Om = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new am.b,
+               nm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {
+                 x: 0,
+                 y: 0,
+                 z: 0
+               },
+               gm = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
+               Ym = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
+             this.name = mm, this.startOffset = xm, this.dimensions = Qm, this.rleChunkStorage = Xm, this.blockData = Om, this.pasteOffset = nm, this.lobbyCode = gm, this.disjoint = Ym
+           }
+           getRLEChunk(mm, xm, Qm) {
+             return this.rleChunkStorage.get(mm, xm, Qm)
+           }
+ ... (10 more added lines; see GitHub link above)
```

#### 94. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1068-L1271` → after: `L1405-L1412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1405-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1405-L1412) · [Before (L1068-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1068-L1271)

```diff
-         const hm = {
-           treeJungleLarge1: Fm("treeJungleLarge1", {
-             x: 31,
-             y: 33,
-             z: 31
-           }, [{
-             chunkX: 0,
-             chunkY: 0,
-             chunkZ: 0,
-             rle: (0, Lm.d)("8BsAAtMBHgAB0wG/BwAB0wEeAAXTARsABdMBoAYAAeAPHwAB4A8fAAHgDx8AAeAPGwAB0wEDAAHgDxsABtMBGQAH0wEZAAbTAdsCAAPTAR0ABNMBGwAF0wGcBAAH0wEYAArTARcAAdMBAwAE0wH4AQAB4A8fAAHgDx8AAeAPAtMBHAAF0wEaAAjTARkAB9MBHQAC0wE6AAEYoQMABNMBAgAB0wEYAAnTARYACtMBFwAC0wEEAALTAbYBAAHg … [truncated]
-           }, {
-             chunkX: 0,
-             chunkY: 1,
-             chunkZ: 0,
-             rle: (0, Lm.d)("gIACAA==")
-           }]),
- ... (188 more removed lines; see GitHub link above)
+       },
+       66670: (mm, xm, Qm) => {
+         Qm.d(xm, {
+           b: () => am
+         });
+         class am {
+           constructor() {
+             this.storage = new Map, this.zeroStorage = new Map, this.mutationCountMask = 2147483647, this.mutationCount = 0, this.itemCount = 0, this.hasBoxes = !1
```

#### 95. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1273-L1480` → after: `L1414-L1537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1414-L1537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1414-L1537) · [Before (L1273-L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1273-L1480)

```diff
-           return new Bm.b(mm, {
-             x: 0,
-             y: 0,
-             z: 0
-           }, Hm, dm)
-         }
-         const am = {
-           rockJungleLarge1: bm("rockJungleLarge1", {
-             x: 30,
-             y: 19,
-             z: 30
-           }, [{
-             chunkX: 0,
-             chunkY: 0,
-             chunkZ: 0,
-             rle: (0, Lm.d)("xgEAAWcDAAFnGwAFZwwAAWcDAAFnCwADZwMAAWcDAAFnBQAFZwcAAWcDAAFnBQAFZwYAA2cIAAVnBgADZxMAA2fhBgABZxcAAWcDAAFnAQAFZw4AAWcGAAVnAQAFZwQAAWcHAAVnBQADZwEAAWcBAANnAQABZwEABWcFAAVnBwAJZwEABWcGAANnCAAIZwMAA2cTAANnLAAD7QPNBAAXHAkABRwBAhEcCQABAgQcAQIPHAICCQACAgEcAgIB … [truncated]
- ... (192 more removed lines; see GitHub link above)
+           set(mm, xm, Qm, am) {
+             this.mutationCount = this.mutationCount + 1 & this.mutationCountMask;
+             const Xm = 1023 & mm | (1023 & xm) << 10 | (1023 & Qm) << 20;
+             let Om = am;
+             if (Ym(mm) && Ym(xm) && Ym(Qm) || (Om = new cm(mm, xm, Qm, am), this.hasBoxes = !0), Math.abs(mm) < 512 && Math.abs(xm) < 512 && Math.abs(Qm) < 512) {
+               const mm = this.unbox(this.zeroStorage.get(Xm));
+               return this.zeroStorage.has(Xm) || this.itemCount++, this.zeroStorage.set(Xm, Om), mm
+             }
+             const nm = mm >> 10 & 1023 | (xm >> 10 & 1023) << 10 | (Qm >> 10 & 1023) << 20;
+             let gm = this.storage.get(nm);
+             gm || (gm = new Map, this.storage.set(nm, gm));
+             const Km = this.unbox(gm.get(Xm));
+             return gm.has(Xm) || this.itemCount++, gm.set(Xm, Om), Km
+           }
+           get(mm, xm, Qm) {
+             var am;
+ ... (108 more added lines; see GitHub link above)
```

#### 96. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1483-L1487` → after: `L1540-L1548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1540-L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1540-L1548) · [Before (L1483-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1483-L1487)

```diff
-           const dm = new Pm.d;
-           for (const Am of Um) {
-             const mm = dm.get(Am.chunkX, Am.chunkY, Am.chunkZ);
-             if (!(0, xm.L)(mm)) throw new Error(`Duplicate chunk at ${Am.chunkX}, ${Am.chunkY}, ${Am.chunkZ}`);
-             dm.set(Am.chunkX, Am.chunkY, Am.chunkZ, Am.rle)
+           return ((mm >> Qm & 1023) << 10 | xm >> Qm & 1023) << 12 >> 12
+         }
+ 
+         function Ym(mm) {
+           return mm << 12 >> 12 === mm && (0 !== mm || 1 / mm > 0)
+         }
+         class cm {
+           constructor(mm, xm, Qm, am) {
+             this.x = mm, this.y = xm, this.z = Qm, this.val = am, Km.add(this)
```

#### 97. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1495-L1544` → after: `L1551-L1716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1551-L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1551-L1716) · [Before (L1495-L1544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1495-L1544)

```diff
-         const Rm = {
-           ruinSnowLarge1: km("ruinSnowLarge1", {
-             x: 37,
-             y: 40,
-             z: 38
-           }, [{
-             chunkX: 0,
-             chunkY: 0,
-             chunkZ: 0,
-             rle: (0, Lm.d)("UgADIhwABSIbAAUiGwABIgH6CQEiAfoJASI7AAEiAQABIgEAASIaAAciGAAJIhYACyIVAAsiFQAKIhYACiIXAAMiAQABIgEAAyIXAAMiAwADIhYABCIDAAMiEwAIIgEAByIQABEiDwARIg8ABd0MByIF3QwVAAUiGwAFIhoAByIZAAgiFgANIg8AEyINABMiDQAB3QwRIgHdDA4AAd0MECIQAAHdDA8iEQAB3QwNIgHdDBYAAyIHAAPdDBIA … [truncated]
-           }, {
-             chunkX: 0,
-             chunkY: 0,
-             chunkZ: 1,
-             rle: (0, Lm.d)("gBAAAd0M/wcAAR0B3QweAAEdHwAB+gm/BwABHAEdAd0MHQABHAEdHgABHQHdDB4AAR0fAAHdDP8GAAIcAdUMAd0MHAACHAEdHQAB1QwBHQHdDB0AAh0eAALdDP4GAAMcAR0cAAIcAh0cAAIcAR0B3QwcAAEcAR0B3QwdAAHVDAEdHgABHQHdDB4AAd0M/wQAASIfAAEiHwABIh8AASIfAAEiHwABIh8ABBwBHRsABBwB3QwbAAMcAR0cAAIc … [truncated]
-           }, {
- ... (34 more removed lines; see GitHub link above)
+         const Km = new WeakSet;
+ 
+         function ym(mm) {
+           return "object" === typeof mm && null !== mm && Km.has(mm)
+         }
+ 
+         function em(mm) {
+           return mm.keys()
+         }
+ 
+         function Fm(mm) {
+           return Array.from(mm.keys()).sort(((mm, xm) => mm - xm))
+         }
+         class bm extends Error {
+           constructor() {
+             super(`${am.name} has been mutated during iteration`)
+ ... (150 more added lines; see GitHub link above)
```

#### 98. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1549-L1554` → after: `L1721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1721) · [Before (L1549-L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1549-L1554)

```diff
-             rle: (0, Lm.d)("AgAFHBsABRwbAAUcGwABHQMcAdUMGwAB1QwDHAEdGwAB3QwDHAHdDBwAAxwdAAMcHQADHB0AAxwdAAMcHQABHQEcAR0dAAEdARwBHR0AAd0MAdUMAd0MHgABHR8AAd0MnAQABxwDAAH6CQYcAR0OAAccBAABHAEdBBwB1QwOAAccBAABHQHVDAQcAd0MDgABHQUcAR0EAAHVDAHdDAHVDAIcAR0PAAEdBRwBHQQAAd0MAQABHQIcAR0PAAHd … [truncated]
-           }, {
-             chunkX: 0,
-             chunkY: 0,
-             chunkZ: 1,
-             rle: (0, Lm.d)("gEgAARwfAAHVDB8AAR0fAAHdDJ8HAAIcHgACHB4AARwfAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BQACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwABHB8AARwfAAEcHwABHB8AAR0fAAEdHwAB+gm/BAACHB4AAhweAAIcHgACHB4AAhweAAIcHgACHB4AARwBHR4AARwBHR4AARwB3QweAAEcHwAB … [truncated]
+             rle: (0, cm.b)("8BsAAtMBHgAB0wG/BwAB0wEeAAXTARsABdMBoAYAAeAPHwAB4A8fAAHgDx8AAeAPGwAB0wEDAAHgDxsABtMBGQAH0wEZAAbTAdsCAAPTAR0ABNMBGwAF0wGcBAAH0wEYAArTARcAAdMBAwAE0wH4AQAB4A8fAAHgDx8AAeAPAtMBHAAF0wEaAAjTARkAB9MBHQAC0wE6AAEYoQMABNMBAgAB0wEYAAnTARYACtMBFwAC0wEEAALTAbYBAAHg … [truncated]
```

#### 99. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1559-L1560` → after: `L1726-L1732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1726-L1732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1726-L1732) · [Before (L1559-L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1559-L1560)

```diff
-             rle: (0, Lm.d)("hBAAAR0fAAHVDB8AAd0MvgcAAR0BHAEdHQAB+gkBHAEdHgABHQHdDB4AAR0fAAH6Cf8GAAHdDIQwAAYiAd0MGQAC3QwEIhwABN0MtwcABiIDAAEiAt0MFAAC3QwHIgHdDBgAAt0MBSIbAAXdDJYHAAMiCQAC3QwSAAUiGwAB3QwKIhYAAt0MCCIYAAjdDPMGAAQiCwACIg8AAd0MBCIKAALdDBAACCIYAALdDAoiFgAC3QwIIhgACN0M0gYA … [truncated]
-           }, {
+             rle: (0, cm.b)("gIACAA==")
+           }]),
+           treeJungleLarge2: Km("treeJungleLarge2", {
+             x: 28,
+             y: 35,
+             z: 26
+           }, [{
```

#### 100. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1569-L1574` → after: `L1736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1736) · [Before (L1569-L1574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1569-L1574)

```diff
-             rle: (0, Lm.d)("BQABHQccAd0MAfoJAQALHAHdDAkAAd0MBxwDAAHVDAkcAR0LAAccAwABHQkcAdUMCwAHHAMAAd0MCRwB3QwLAAccBAAJHAwABxwEAAgcAR0MAAccBAAIHAHVDAwABxwEAAgcAd0MDAAHHAQAAR0HHA0ABxwEAAHVDAccDQAB1QwGHAQAAd0MBxwNAAEdBRwBHQUABxwNAAHdDAUcAR0FAAccDgAFHAHdDAUABhwBHQ4ABRwGAAHVDAUcAdUM … [truncated]
-           }, {
-             chunkX: 1,
-             chunkY: 0,
-             chunkZ: 1,
-             rle: (0, Lm.d)("gIACAA==")
+             rle: (0, cm.b)("lAQAAdMBHAAB0wEBAAPTARoABtMB2QIAA9MBHQAG0wGTAwAB0wEeAALTAR4AAtMBKAAB4A8bAAHTAQMAAeAPBQAB0wEVAAXTAQQAAtMBFQAC0wEBAAbTARoABtMB2QIABNMBGwAI0wEaAALTAQIAAdMB0QIAAtMBHQAG0wEaAAbTARsABNMBYwAE0wEFAALTARUACtMBFgAK0wEWAAnTAbcCAArTARYACtMBFwAH0wHQAgAB0wEDAAHTARoA … [truncated]
```

#### 101. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1576` → after: `L1738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1738) · [Before (L1576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1576)

```diff
-             chunkX: 1,
+             chunkX: 0,
```

#### 102. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1579-L1584` → after: `L1741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1741) · [Before (L1579-L1584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1579-L1584)

```diff
-             rle: (0, Lm.d)("iQgAAd0MAR0fAAEdHwAB3Qy19wEA")
-           }, {
-             chunkX: 1,
-             chunkY: 1,
-             chunkZ: 1,
-             rle: (0, Lm.d)("gIACAA==")
+             rle: (0, cm.b)("gIACAA==")
```

#### 103. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1586-L1589` → after: `L1743-L1746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1743-L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1743-L1746) · [Before (L1586-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1586-L1589)

```diff
-           ruinSnowMedium1: km("ruinSnowMedium1", {
-             x: 13,
-             y: 19,
-             z: 29
+           treeMapleLarge1: Km("treeMapleLarge1", {
+             x: 24,
+             y: 27,
+             z: 24
```

#### 104. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1594` → after: `L1751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1751) · [Before (L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1594)

```diff
-             rle: (0, Lm.d)("AQAB3QwGHQHdDAEdAdUMAx0B3QwBAAXdDAMdBd0MBQAB3QwEHQHdDAEAAd0MAtUMAR0B3QwHAAHdDAEdAd0MCwAB3QwBHQHVDAH6CQMAAR0B+gkB3QwJAAHdDA0AAfoJAd0MBAAB+gmWBwAB3QwBHQHVDAEdBRwBHQHVDAQdAdUMBB0FHAHdDAH6CQHdDAUAAh0C1QwFHQHVDAMdA9UMCB0IAAHVDAEdAdUMAh0B1QwKHQPdDAHVDAIdAdUM … [truncated]
+             rle: (0, cm.b)("7wMAAdIBGAAB0gEBAAHSAQQAAtIBFQAB0gECAAHSAQMAAdIBAQAB0gEBAAHSARoAAdIBuwYAAdIBHgAC0gEdAAHSAQEAAtIBHQAC0gEFAAHSAQEAAtIBGwAB0gEBAATSARQAAdIBHgAB0gECAAHSAQIAAeMPAwAC0gEVAAHSAQYAAtIBHAAB0gEBAAHSAQIAAdIB1wUAAtIBGwAC0gEhAALSAR0AAtIBBAAC0gEB4w8EAAHSAQ8ABdIBAwAB … [truncated]
```

#### 105. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1596-L1599` → after: `L1753-L1756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1753-L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1753-L1756) · [Before (L1596-L1599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1596-L1599)

```diff
-           ruinSnowMedium2: km("ruinSnowMedium2", {
-             x: 34,
-             y: 21,
-             z: 17
+           treeMapleLarge2: Km("treeMapleLarge2", {
+             x: 32,
+             y: 34,
+             z: 32
```

#### 106. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1604` → after: `L1761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1761) · [Before (L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1604)

```diff
-             rle: (0, Lm.d)("CwABHB8AASMfAAEdHwABGh8AARoZAAEaBQABGhkAAYEBBQABgQG8AQABgQEfAAGBAdkEAAHdDAMAARwBIgUcAd0MHAABHQEaAR0eAAEaAYEBGwADgQEBGgGBARoAAdUMAd4MAh0BGgGBARYAAoEBBxoCgQEVAAKBAQHgDAWBAQHgDAKBARYAAoEBAgABgQECAAKBARgAAoEBAQABgQEBAAKBAQHdDBkABYEBHAADgQEeAAGBAR8AAYEB+QQA … [truncated]
+             rle: (0, cm.b)("iB4AAdIBAgAB0gEdAAHSAQEAAdIBHAAB0gGeBwAB0gEeAATSAQIAAdIBGQAB4w8BAALSAQIAAdIBGQAG0gEeAAHSAeoFAAHSAQIAAeMPAQAC0gEaAAHSAQIAAdIBAQAB0gEZAAHSARkAAdIBBAAB4w8B0gEZAAHSAQQAAdIBEQAB0gEDAAHSARwABdIBGQAB0gEBAAXSARoACNIBGQAB0gEBAAHSAQEAAtIBHAAB0gEBAAHSAY0FAALSAR0A … [truncated]
```

#### 107. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1617` → after: `L1764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1764) · [Before (L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1617)

```diff
-             chunkY: 0,
+             chunkY: 1,
```

#### 108. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1619` → after: `L1766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1766) · [Before (L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1619)

```diff
-             rle: (0, Lm.d)("gQgAASIBhgEGAAEiGAAB3gzeBwABjAUBIgEABd0MAQABIgGMBRUAASMJAAEjFQABgQEJAAGBAR8AAYYBHwAB3gz2BgABIgXdDAECAd0MGgAF3QwdAAHfDLsHAAPdDAECAd0MAwIB3QwYAALdDAGMBQHdDAGMBQLdDBwAAdAFugcAAd0MAgIBzgEC3QwEAgHdDBYAAt0MAYwFAt0MAowFAt0MGgABzwUBjAUBzQUBAAHfDBwAAdEFmgcAAd0M … [truncated]
+             rle: (0, cm.b)("gIACAA==")
```

#### 109. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1621-L1624` → after: `L1768-L1771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1768-L1771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1768-L1771) · [Before (L1621-L1624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1621-L1624)

```diff
-           ruinSnowSmall2: km("ruinSnowSmall2", {
-             x: 14,
-             y: 19,
-             z: 14
+           treePalmLarge1: Km("treePalmLarge1", {
+             x: 11,
+             y: 14,
+             z: 11
```

#### 110. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1629` → after: `L1776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1776) · [Before (L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1629)

```diff
-             rle: (0, Lm.d)("gQgABd0MAx0F3QwYAAHdDAHVDAH6CR4AAd0MuQcAAt0MAx0FHAPdDBUACB0CAAHfDBUAAfoJAt0MAdUMAx0B1QwbAAEdA90MAR0bAAGIAQEAAdEMAd8MAYEBGwABgQEDAAGIARsAAYEBAwABiAEbAAGIAQMAAYEBGwABiAEDAAGBARsAAoEBAQACgQEcAAKIAQGBAbcFAAHdDAEdCRwC3QwUAAHdDAMdBBwCHRcAAx0C1QwEHRcAA90MAR0C … [truncated]
+             rle: (0, cm.b)("xQoAAeYP/gcAA/ADnQgAA/AD2wcAAfADBQAB8AMaAAHwAwEAAfADAQAB8AOdBQAB9wMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMbAAHmDwHwAwIAAfYDAgAB8AMB5g8ZAAXwAx0AAfADvAcAAfADBQAB8AMaAAHwAwEAAfADAQAB8AP8BwAD8APdBwAD8AP+BwAB5g+6tQEA")
```

#### 111. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1631` → after: `L1778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1778) · [Before (L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1631)

```diff
-           ruinSnowSmall3: km("ruinSnowSmall3", {
+           treePalmLarge2: Km("treePalmLarge2", {
```

#### 112. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1633-L1634` → after: `L1780-L1781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1780-L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1780-L1781) · [Before (L1633-L1634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1633-L1634)

```diff
-             y: 14,
-             z: 12
+             y: 16,
+             z: 13
```

#### 113. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1639` → after: `L1786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1786) · [Before (L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1639)

```diff
-             rle: (0, Lm.d)("BAAC3Qz7BwAD3QwB1QwDHQLVDBoAAfoJBd0M1gcAAt0MAdUMBR0C1QwBHQHdDBYAAh0B1QwBHQXdDBcAAfoJA90MugcAAt0MAdUMAR0DAgHVDAEdAdUMAh0WAAEdAdUMAwIDHQLdDBYAAt0MAR0BLgHVDAHdDAH6CQHdDBsAAYEBHwABiAEfAAGBAR8AAYYBHgABgQECiAEeAAGIAfoFAAHdDAHVDAMCAdUMAwIB1QwBHQHVDBUAAd0MAwIB … [truncated]
+             rle: (0, cm.b)("hgsAAeYP/gcAA/ADnQgAA/AD/QcAA/AD2gcAAfADBwAB8AMYAALwAwEAAfADAQAC8APcBAAB9wMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDHwAB9gMfAAH2Ax8AAfYDGgAB5g8B8AMDAAH2AwMAAfADAeYPFwAH8AMcAAHwA7sHAAHwAwcAAfADGAAC8AMBAAHwAwEAAvAD+wcAA/AD/QcAA/AD3QcAA/AD/gcA … [truncated]
```

#### 114. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1641-L1644` → after: `L1788-L1791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1788-L1791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1788-L1791) · [Before (L1641-L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1641-L1644)

```diff
-           ruinSnowSmall4: km("ruinSnowSmall4", {
-             x: 11,
-             y: 9,
-             z: 12
+           treePineLarge1: Km("treePineLarge1", {
+             x: 30,
+             y: 40,
+             z: 30
```

#### 115. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1649` → after: `L1796-L1801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1796-L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1796-L1801) · [Before (L1649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1649)

```diff
-             rle: (0, Lm.d)("AwAH3Qz5BwABHAPdDAEdARwC3QwYAAEcAwAB3QwBHRoAARwEAAEdGgABHAQAAd0MGgABHP4GAAUdAxwBHQHdDBYAASID3QwCHQHVDAIdFwABIgMAAd0MAx0B3QwXAAEiBAAD3QwYAAEiBgABHfcGAAEiAdUMBB0CHAEdARwB3QwVAAEiAtUMBx0WAAEiBd0MAR0B1QwB3QwBHRYAASICAAHQBQIAAt0MAQIB3QwdAAEdAYwFAdUMHwAB0wXV … [truncated]
+             rle: (0, cm.b)("jAIABNABHQAC0AEB5A8B0AHbBwAB5A8F0AEBqA0ZAAHQAQHkDwPQAQHkDwHQARsAAtABnwcAAtABGgABqA0I0AEXAAXQAQEAA9ABEgAC0AEFAALQAQYAAdABAeQPAdABtQEAA9ABHgAB0AG9BQAC0AEB5A8E0AEXAATQAQLkDwHQAQHkDwPQARIAAtABAeQPBNABAwAF0AEPAAXQAQoAAeQPAtABAeQPAdABDQAC0AEOAALQAZQBAAHQAQHk … [truncated]
+           }, {
+             chunkX: 0,
+             chunkY: 1,
+             chunkZ: 0,
+             rle: (0, cm.b)("zUgAA9AB/AcAAdABAagNBNABGwAD0AGdBwAB0AEgAALQARsAAeQPBtABGgAD0AEBCgHQAR0AAtABHgAC0AEfAAHkD7wGAALQAQIKHQAB0AECCgHQARsAAtABAgoC0AEBqA0ZAAHQAQMKAtABGwAC0AEBCgHQAR0AAdABAQoB0AEdAAPQAR4AAeQPnQYAAdABAgoB0AEbAAHQAQHkDwIKAtABGQAD0AECCgPQARkAAtABAwoB0AEcAAPQAR4A … [truncated]
```

#### 116. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1651-L1654` → after: `L1803-L1806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1803-L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1803-L1806) · [Before (L1651-L1654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1651-L1654)

```diff
-           ruinStoneLarge1: km("ruinStoneLarge1", {
-             x: 26,
-             y: 33,
-             z: 26
+           treePineLarge2: Km("treePineLarge2", {
+             x: 30,
+             y: 40,
+             z: 30
```

#### 117. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1659` → after: `L1811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1811) · [Before (L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1659)

```diff
-             rle: (0, Lm.d)("gQgAAQIWAAECCAABCgFkAWYBAAEKAWQBZgFkAQoBVAQAAVQBCgFkAWYBZAQAAQroBwABZKkDAAEcHgABiAGhBAABHBQAAWYSAAFkAwABZhsAAt4BHwAB3gEfAAHeAR8AAd4B9QEAARwfAAEcAYgBHQABiAEBVB0AAYgBHwABgQGoAQABMx4AAVQBMwFUHQABVAEzAVQdAAFUATMBVBsAAYEBAQABVAEzAVQbAAGBAQEAAVQBMwFUGwAFExsA … [truncated]
+             rle: (0, cm.b)("qwIAAdABAagNAtABHAAE0AG7BwAD0AEB5A8B0AEB5A8aAAHkDwbQARkABdABuwcABtABFgAL0AEUAAHQAQHkDwPQAQkAAdABsgcABtABAeQPBNABFAAM0AEB5A8C0AEPAAPQAQHkDwLQAQQAAtABAgAF0AEOAAHQAQIAAdABCwAC0AGVAQAC0AEB5A8eAAHQAbwFAAHQAQGoDQTQAQGoDRYAAagNC9ABEwAQ0AEOAAHQAQEKBtABAgAB5A8B … [truncated]
```

#### 118. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1664` → after: `L1816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1816) · [Before (L1664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1664)

```diff
-             rle: (0, Lm.d)("gIACAA==")
+             rle: (0, cm.b)("y1AAA9ABvAcAAtABAagNPAABqA0F0AEbAAHkDwLQAZwHAAPQAQHkDx4AAtABGwAG0AEbAAHQAQHkDwHQAQEKAdABHAAD0AH7BgAD0AECCh0AAdABAgoB0AEaAAHkDwLQAQIKAtABGgAB0AEDCgLQARoAAtABAgoB0AEcAAPQAR4AAdABHwAB0AGcBgAB0AEB5A8B0AECCgHQAQGoDRsAAdABAgoB0AEaAAPQAQIKA9ABGQAC0AEDCgHQARoA … [truncated]
```

#### 119. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1666-L1669` → after: `L1818-L1821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1818-L1821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1818-L1821) · [Before (L1666-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1666-L1669)

```diff
-           ruinStoneLarge2: km("ruinStoneLarge2", {
-             x: 38,
-             y: 31,
-             z: 38
+           treeSpectralLarge1: Km("treeSpectralLarge1", {
+             x: 37,
+             y: 40,
+             z: 37
```

#### 120. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1674` → after: `L1826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1826) · [Before (L1674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1674)

```diff
-             rle: (0, Lm.d)("lwgAAQIBAAQCGgABIwWzBwEjGQABIwGzBwEcAR0CswcBIxkAASMBhwEBswcBhwEBHQEcASMZAAEjAR0BhwEB5AcCHQEjGQABIwGBAQEdAeQHAbMHAYcBASMZAAEjAYEBAbMHAYEBAhwBIxkAASMCgQEBhwEBHAGHAQEjGQABIwKBAQGzBwGHAQEcASMZAAEjA4EBAYcBARwBIxkAASMDgQEChwEBIxkAASMBgQEBiAECgQEBhwEBIxkAASMB … [truncated]
+             rle: (0, cm.b)("1AQAAv8MHwAB/wz3AQAC/wwdAAH/DALgDAMAAf8MGQAB/wwCAAH/DAIAAf8MHwAB/wwfAAH/DOMDAAH/DB8AAf8MHwAB/wweAAL/DB4AAeAMAf8MHAAD/wwB3QwcAAH/DALdDHYAAf8MHwAB/wwfAAH/DB8AAuAMHwAB4AweAAH/DAHgDAkAAf8MFQAB/wwJAAL/DBoAAf8MAwAB/wz6AwAB/wwfAAH/DB8AAv8MAQAB4AwCAAH/DBkAAv8M … [truncated]
```

#### 121. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1679` → after: `L1831-L1841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1831-L1841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1831-L1841) · [Before (L1679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1679)

```diff
-             rle: (0, Lm.d)("gJUBAAGBAR8AAR0fAAEjHwABiAGfAgACAh4AA7MHAYEBHAABHQGzBwGHAR0AAh0BswcdAAGBAQEdAYcBHQABhwEBHR4AAocBHgABhwEBgQEeAAKBAR4AAoEBHgACgQEeAAKIAR4AAYgBHwABgQEfAAGHAR8AAYEBHwABIx8AAYgBHwABhwEBAAJkHAABgQEBAAJkHAADgQEBZBwAA4EBHgACIx8AAYEBnQIAAQIBAAICHAABgQEBswcBgQEB … [truncated]
+             rle: (0, cm.b)("w18AAf8M3wcAAf8MPAAB/wzBBgAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DB8AAf8MHQAB4AwBAAH/DL0HAAH/DAHgDAEAAf8MHQAD4AwB/wwbAAX/DPsFAAH/DB8AAf8MYAAB/ww/AAPgDAH/DBsABeAMHAAD4AycBwAB/wwfAALgDAP/DBsABOAMHAAC4AwD/wybBgAB/wwfAAH/DCIAAf8MHAAB/wwB4AwBAAH/DBwAAf8MAQAC/wwcAAHg … [truncated]
+           }, {
+             chunkX: 0,
+             chunkY: 1,
+             chunkZ: 0,
+             rle: (0, cm.b)("EgAB/wwfAAH/DN8HAALgDAH/DB0AAeAMAd0M3QcAAf8MA+AMAf8MHAAB/wwB4AwC3QwcAAH/DAHgDB4AAd0MngcAAf8MA+AMAf8MGwAC/wwB4AwB/wwcAAH/DALgDAL/DBsAAf8MnQcAAeAMAQAE4AwB/wwEAAL/DBQAAv8MAuAMBQAB4AwXAAH/DAHgDAL/DAUAAd0MAf8MFQAD/wwB3QwdAAH/DP0GAAH/DAPgDAH/DAMAAf8MAeAMAf8M … [truncated]
+           }, {
+             chunkX: 0,
+             chunkY: 1,
+             chunkZ: 1,
+             rle: (0, cm.b)("oDgAAf8MHwAB/wwfAAHgDB8AAv8M3gcAAeAMAf8MHgAB4AwB3QyfBwAB/wwfAAH/DB4AAeAMAf8MHgAB/wwB4Ay+BwAB4AwfAAHgDAH/DJ4PAAH/DP8HAAH/DAIAAv8MHAAB/wwB3QzdBwAC/wwBAAH/DAHgDBwAAd0MAeAMAd0M3AcAA+AMAv8MGwAB3QwB/wwB3QwC/wzbBwAE/wwB4AwbAAHdDAL/DAHgDNwHAAL/DAHgDAH/DBwAAf8M … [truncated]
```

#### 122. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1684` → after: `L1846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1846) · [Before (L1684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1684)

```diff
-             rle: (0, Lm.d)("CAACAgIABQIIAAMCCwABZAGzBwEjA7MHAoEBASMBHQYAAWQDgQEBswcMAAEdASMDswcCgQEBIwGzBwYAAWQDgQEBswcMAAEcASMBHQGzBwKIAQGBAQEjCAABiAEEgQELAAHdAQEjAYcBAYgBARwCgQEBIwcAAogBA4EBAYgBCwAB3QEBIwGBAQMcAYEBASMHAAGHAQWBAQsAAd0BASMCgQEBHAGIAQGHAQEjBgABHAaBAQsAAd0BASMCgQEB … [truncated]
+             rle: (0, cm.b)("zgQAAf8MHwAB/wwfAAH/DB8AAeAMHQAC/wwB4AwFAAH/DBcAAv8MAQAB/wwEAAH/DBcAA/8MAgAE/wwYAALgDAEABf8MGQAH/wwBAALgDAEAAf8MAgAC/wwRAAb/DALgDAEAAf8MAeAMFgAB3QwE/wwBAAHgDB0AAd0MAeAMAf8MAeAM9QUAA/8MHQAC4AwB/wwdAAT/DBsAAf8MAeAMAQAB4AwcAAT/DAEAA/8MGQAB4AwB3QwB/wwBAAP/ … [truncated]
```

#### 123. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1689-L1695` → after: `L1851-L1867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1851-L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1851-L1867) · [Before (L1689-L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1689-L1695)

```diff
-             rle: (0, Lm.d)("gIACAA==")
-           }]),
-           ruinStoneLarge3: km("ruinStoneLarge3", {
-             x: 38,
-             y: 39,
-             z: 38
-           }, [{
+             rle: (0, cm.b)("gIACAA==")
+           }, {
+             chunkX: 1,
+             chunkY: 1,
+             chunkZ: 0,
+             rle: (0, cm.b)("gIACAA==")
+           }, {
+             chunkX: 1,
+             chunkY: 1,
+             chunkZ: 1,
+             rle: (0, cm.b)("gIACAA==")
+           }]),
+           treeSpectralLarge2: Km("treeSpectralLarge2", {
+             x: 34,
+             y: 40,
+             z: 37
+ ... (1 more added lines; see GitHub link above)
```

#### 124. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1699` → after: `L1871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1871) · [Before (L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1699)

```diff
-             rle: (0, Lm.d)("kBAAAgIBAAECAgABAhkAAYcBAbMHAQABHAEAAbMHARwBswcBhwEXAAGHAR8AAbMHHwABhwEfAAGHAR8AAYcBHwABgQEfAAGBAR8AAYEBHwABgQEFAAHeAQHdAQGIARcAAYEBBQAC3gEBiAEXAAGIAQQAA94BAYgBFwABgQEBFAMAAt4BARQBgQEXAAGBAQFYARoBAAHeAQHdAQEUAVgBgQEXAAEjARoBUAEaAQABFAFQARQBIxkAARoBWAEa … [truncated]
+             rle: (0, cm.b)("rgUAAv8MHgAD/wwdAAL/DAHgDJkBAAH/DB8AAf8MHAAC/wwBAAH/DBwAAuAMBP8MwQQAAf8MHwAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DAHgDAH/DB0AAuAMAf8MHQAB4AwC/wwdAAH/DKABAAH/DBcAAf8MAeAMAf8MAgAB4AwCAAH/DMoFAAH/DBIAA/8MCgAB/wwTAAHgDAH/DAoAAf8MEgAB/wwB4AwB/wwKAAH/DBIAAf8MDAAB/wwN … [truncated]
```

#### 125. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1704` → after: `L1876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1876) · [Before (L1704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1704)

```diff
-             rle: (0, Lm.d)("gFEAARwfAAEcHwABhwEfAAGHAR8AAYcBHwABhwEfAAGHAb8NAAECHwABhwF/AAHbAR8AAdsBHwAB2wGhBgABAh0AAYcBArMHXQAB2wEfAAHbAR8AAdsBHwAB2wGgBgACAh0AAoEBAhwfAAEcngEAAYgBHwABHB8AARwfAAEcHwABiAEfAAGIAR8AAYgBHwABiAEfAAGIAR8AASP9AwABAgIAAQIcAAOHAQEcHQABHAKHAR0AA4cBHgABhwEf … [truncated]
+             rle: (0, cm.b)("4EcAAf8MwR4AAf8MHwAB/wwfAAH/DB8AAf8MHQAB/wwBAAH/DP0GAAL/DB4AAv8MHgAC/wweAALgDAH/DB0AAf8MHwAB4AwBAAH/DB0AAf8MAQAB/wyABgAB/wwcAAL/DAEAAf8MHAAE/wwcAAT/DBwABP8MHAAC/wwB4AwB/wwcAAPgDAH/DBwAA/8MHQAC/wyeBgAC/wweAAP/DB0AA/8MHQAD/wwdAAL/DB4AAeAMAv8MHQAB/wwCAAH/ … [truncated]
```

#### 126. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1709` → after: `L1881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1881) · [Before (L1709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1709)

```diff
-             rle: (0, Lm.d)("nXgAAuQHART8BwAB5AcDFB0AARQBAAEUHQAB5Ae+BwAB5AcBFAGzBx8AARoBswceAAEUARoeAAHkB50HAAEUARofAAEaAbMHHwABGgHWAx8AARQfAAHkBx8AAeQH3AYAAeQHARoBswcfAAEaAbMHHgACGh4AAeQHnQcAAeQHAxodAAEaAQABFB0AAeQHvwcAAuQHARTgVwA=")
+             rle: (0, cm.b)("BwAE/wwC4AwBAAH/DBsAAf8MAQAC/wwdAAL/DB8AAf8MAeAMAQAB/wwcAAHdDAH/DAHdDPkGAAP/DAPgDAL/DBoAA+AMAQAC/wwbAAP/DAHgDAH/DBsAAf8MAQAC/wwdAAHdDPsGAAH/DAEAAf8MBOAMHAAB/wwC4AwB/wwcAAHgDAP/DBwABP8MHAAB3QwBAAH/DAHdDPkGAAL/DAEAAf8MA+AMGwAB/wwBAAH/DAHgDB0AAuAMAv8MHAAB … [truncated]
```

#### 127. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1714` → after: `L1886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1886) · [Before (L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1714)

```diff
-             rle: (0, Lm.d)("gHgAAuQH/gcAAhQB5AceAAEUHwAB5Ae+BwABswcBFAHkBx0AARQfAAEUHwAB5AegBwACFB0AAbMHARQeAAEavwcAAbMHARQB5AcdAAEaHwABFB8AAeQHnwcAAhQB5AceAAEUHwAB5Ae+BwAC5Af+VwA=")
+             rle: (0, cm.b)("gEAAAf8MHwAB/wwfAAH/DB8AAf8MHwAB/wwfAAH/DL8HAAHgDB8AAeAMHwAB4AwfAAH/DP8GAAHgDB8AAuAMHgAB4AwfAAL/DB4AAf8M4AYAAf8MHwAB/wweAAHgDAH/DB4AAv8MHgAB/wwB3QzeBwAB/wwfAAH/DN8WAAL/DP4HAAHdDAH/DP4HAAH/DP93AA==")
```

#### 128. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1719` → after: `L1891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1891) · [Before (L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1719)

```diff
-             rle: (0, Lm.d)("EgAFAgEAAQIWAAGzBwEcARMBGQUTAYcBAbMHAWQUAAGzBwEcAS8BAAQQAc4BARwXAAGzBwGSCAEABZIIAbMHFwABgQEHAAGHARcAAYEBBwABhwEXAAGHAQcAAYcBFwABgQEHAAGHARcAAYEBBwABgQEXAAGBAQcAAYEBFwABgQEHAAGBARcAAYYBBwABhgEXAAGBAQcAAYEBHwABgQEeAAEUAYEBHQACGgGzBxwAAhodAAGBAQEaHgABswcf … [truncated]
+             rle: (0, cm.b)("7wMAAf8MHwAB/wwfAAH/DB8AAf8MHAAB4AwCAAH/DBsAAf8MAuAMAv8MHAAB/wwC4AwcAAT/DAHgDBsABP8MHQAD3QydBgAB/wwfAAH/DB8AAf8MHwAB/wwgAAH/DEAAAf8MHQAD/wzx8QEA")
```

#### 129. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1724` → after: `L1896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1896) · [Before (L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1724)

```diff
-             rle: (0, Lm.d)("gIACAA==")
+             rle: (0, cm.b)("gIACAA==")
```

#### 130. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1729` → after: `L1901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1901) · [Before (L1729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1729)

```diff
-             rle: (0, Lm.d)("gIACAA==")
+             rle: (0, cm.b)("gIACAA==")
```

#### 131. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1734-L1739` → after: `L1906-L1927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1906-L1927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1906-L1927) · [Before (L1734-L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1734-L1739)

```diff
-             rle: (0, Lm.d)("gIACAA==")
-           }]),
-           ruinStoneMedium1: km("ruinStoneMedium1", {
-             x: 11,
-             y: 16,
-             z: 17
+             rle: (0, cm.b)("gIACAA==")
+           }])
+         };
+ 
+         function em(mm, xm, Qm) {
+           const am = new Ym.b;
+           for (const Om of Qm) {
+             const mm = am.get(Om.chunkX, Om.chunkY, Om.chunkZ);
+             if (!(0, Xm.F)(mm)) throw new Error(`Duplicate chunk at ${Om.chunkX}, ${Om.chunkY}, ${Om.chunkZ}`);
+             am.set(Om.chunkX, Om.chunkY, Om.chunkZ, Om.rle)
+           }
+           return new gm.e(mm, {
+             x: 0,
+             y: 0,
+             z: 0
+           }, xm, am)
+ ... (6 more added lines; see GitHub link above)
```

#### 132. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1744` → after: `L1932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1932) · [Before (L1744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1744)

```diff
-             rle: (0, Lm.d)("BAABAgEAAgIBAAECAgABAhcAA7MHAYgBAQACswcBiAECswcBAAGHARUAArMHAYgBAwABiAEBHQGzBwEAAYcBFwABiAEDAAGBAQEAAR0BAAGIARcAAYEBAwABiAEDAAGHARcAAYcBAwABgQEDAAGBARcAAYEBBwABiAEXAAGHAQcAAYgBFwABhwH7BQAFAgEAAQICAAMCFAABiAEEIgGzBwUiArMHEwABhwEBHAMiAbMHAR0BswcDIgGzBxQA … [truncated]
+             rle: (0, cm.b)("xgEAAWcDAAFnGwAFZwwAAWcDAAFnCwADZwMAAWcDAAFnBQAFZwcAAWcDAAFnBQAFZwYAA2cIAAVnBgADZxMAA2fhBgABZxcAAWcDAAFnAQAFZw4AAWcGAAVnAQAFZwQAAWcHAAVnBQADZwEAAWcBAANnAQABZwEABWcFAAVnBwAJZwEABWcGAANnCAAIZwMAA2cTAANnLAAD7QPNBAAXHAkABRwBAhEcCQABAgQcAQIPHAICCQACAgEcAgIB … [truncated]
```

#### 133. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1746-L1749` → after: `L1934-L1937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1934-L1937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1934-L1937) · [Before (L1746-L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1746-L1749)

```diff
-           ruinStoneMedium10: km("ruinStoneMedium10", {
-             x: 13,
-             y: 30,
-             z: 28
+           rockJungleLarge2: em("rockJungleLarge2", {
+             x: 29,
+             y: 19,
+             z: 29
```

#### 134. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1754` → after: `L1942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1942) · [Before (L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1754)

```diff
-             rle: (0, Lm.d)("SwAE3gEcAAHeAQEAAd4BHQAD3gEdAAPeAR0AA94BHQAC3gEeAALeAR4AAt4BHgAC3gEeAALeAR4AAd4B+QQAAgICAAMCAQABAgIAAQICAAICDgAC3gEBHAizBwEcAbMHAhwDswcBHAwAA94BARwBiAEBgQEBHAGzBwGBAQGIAQKzBwGBAQEcArMHAogBArMHDQAB3gEBAAEcAwABiAEB7QcBeAHtBwGBAQIAAeoHAYgBARwBgQEBHAGIAQ8A … [truncated]
+             rle: (0, cm.b)("zwEAAWcDAAFnGwAFZxwAA2f3BQABow8HAgGjDxgAB6MPdAABZwMAAWcbAAVnBgABZxUAA2cFAAVnFwABZwMABWcXAAhnGQADZ7kFAAGjDwMCBhwCAgGjDxQAAaMPCQIBow8WAAKjDwYCAaMPGQAGow8aAAGWAQEAAZYBAgABDhYAAWcIAAEOFAAFZwUAAWcBDgFnEwAFZwQABWcTAANnAwABZwEABWcXAAhnGAAFZxwAA2eXBQABow8CAgsc … [truncated]
```

#### 135. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1756-L1759` → after: `L1944-L1947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1944-L1947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1944-L1947) · [Before (L1756-L1759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1756-L1759)

```diff
-           ruinStoneMedium11: km("ruinStoneMedium11", {
-             x: 11,
-             y: 20,
-             z: 31
+           rockJungleLarge3: em("rockJungleLarge3", {
+             x: 29,
+             y: 22,
+             z: 29
```

#### 136. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1764` → after: `L1952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1952) · [Before (L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1764)

```diff
-             rle: (0, Lm.d)("KQAB3gECAAHeAQMAAd4BATAXAALeAQEAAd4BAwAC3gEBAAHeARQAA94BAQAC3gECAALeAQEAAd4BFAAD3gEBAALeAQIAAt4BAQAB3gEUAAPeAQIAAd4BBQAB3gEVAALeAQIAAd4BBQAB3gGzBgABAgIAAQIBAAECAQABAgEAAwIBAAICAgABAgEAAgIFAAKBAQIcAQABHAEdAhwDHQIcAR0CHAEdARwCHQIcAR0BAAIdBgABgQECAAEdARwB … [truncated]
+             rle: (0, cm.b)("iwkAAWcdAAVnAgABZxMAAWcDAAtnEQAFZwEAA2cBAAVnEgADZwcAA2f5BQAIAhgAAaMPAQIBow8DAgKjDxgAAQ4Bow8BAAOjDxoAAQ4EAAEOGQABZwEOAWcDAAEOGAAFZwEAAWcBDgFnAQABZwMAAWcOAAFnAgAPZwwABWcBAANnAQAFZwEAA2cNAAVnAQAIZxMAA2cDAANn2AUADRwCAhEABwIFHAICAaMPEQANAgGjDxIAB6MPBQIBow8T … [truncated]
```

#### 137. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1766-L1769` → after: `L1954-L1957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1954-L1957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1954-L1957) · [Before (L1766-L1769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1766-L1769)

```diff
-           ruinStoneMedium2: km("ruinStoneMedium2", {
-             x: 19,
-             y: 15,
-             z: 19
+           rockJungleLarge4: em("rockJungleLarge4", {
+             x: 29,
+             y: 24,
+             z: 29
```

#### 138. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1774` → after: `L1962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1962) · [Before (L1774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1774)

```diff
-             rle: (0, Lm.d)("JgABiAEFAAGIARkAAYgBBQABiAEZAAGGAQUAAYYBGQABhwEFAAGBARkAAYcBBQABiAEZAAKHAQOBAQKIARkAAYcBAQABgQEBAAGBAQEAAYEBmgYABRwbAAMdAbMHAR0bAAKzBwEAAbMHASIbAAGzBwEiAQABIgGzBxsAAiIBAAGzBwEiGwACIgEAAiIZAAKHAQIiAhwBIgKBARcAAYcBBwABgQGXBgAJHBcAAYgBAbMHAuYHASMC5gcBHQGI … [truncated]
+             rle: (0, cm.b)("jAkAAWcDAAFnFQABZwMAAWcBAAVnAQABZxMABWcCAAhnEgADZwYABWccAANn+wUABgIaAAGjDwUCGwAFow8dAAEOGwABZwMAAQ4VAAFnAwAGZwEOAWcSAAVnAQAJZxEABWcCAAhnEgADZwcAA2chAAPtA80FAAQCBQAIAg8AAaMPAwIFAAGjDwcCEAADow8FAAEOB6MPEQABlgEBDgUAAQ4DAAGWARUAAQ4EAAFnAQ4BZxcAAWcBDgFnAgAF … [truncated]
```

#### 139. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1776-L1779` → after: `L1964-L1967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1964-L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1964-L1967) · [Before (L1776-L1779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1776-L1779)

```diff
-           ruinStoneMedium3: km("ruinStoneMedium3", {
-             x: 16,
-             y: 18,
-             z: 29
+           rockJungleLarge5: em("rockJungleLarge5", {
+             x: 32,
+             y: 25,
+             z: 33
```

#### 140. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1784-L1790` → after: `L1972-L1973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1972-L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1972-L1973) · [Before (L1784-L1790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1784-L1790)

```diff
-             rle: (0, Lm.d)("JwABZPsHAALeAQMAAmQNAALeAQEAAmQHAAHeAQcAAd4BCwAB3gELAAHeAQcAAd4BHwABZB8AAWQfAAFktwYAAS4BAgMAAgIBAAECBwACAgIAAwIJAAGIAQGzBwEcAbMHAYgBAbMHARwBswcBiAEHAAGIAQGzBwEcAbMHAYgBAbMHARwBswcBiAEBZAUAAd0BAYgBAd4BAgABgQEB3gECZAGIAQcAAYgBAwABiAEB3gEBAAFkAYgBBgAB3QEB … [truncated]
-           }]),
-           ruinStoneMedium4: km("ruinStoneMedium4", {
-             x: 20,
-             y: 15,
-             z: 23
-           }, [{
+             rle: (0, cm.b)("9AkAAWcDAAFnGwAFZxwAA2exBwABZwMAAWcIAAFnEgAFZwYABWcRAANnBwAFZxwAA2eyBQABow8GAgEAAQIFHAECEgABow8EAgMAAQIDHAECFAADow8EAAICARwCAhUAAZYBBQABow8DAgGjDxwAAaMPAQIBow8dAAGWAQGjDwEOHwABDhQAAWcJAAFnAQ4BZxEABWcGAAVnEAAFZwYABWcRAANnCAADZ7EFAAICBRwBAggcAQIPAAGjDwEC … [truncated]
+           }, {
```

#### 141. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1793-L1794` → after: `L1976-L1977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1976-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1976-L1977) · [Before (L1793-L1794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1793-L1794)

```diff
-             chunkZ: 0,
-             rle: (0, Lm.d)("NQABZAsAAd4BHwAB3gEfAAHeAQMAAWQbAAHeAQIAAWQcAAHeAQIAAWQcAAHeAZ8GAAECAQACAgEvAwADAgEAAwIBAAICDQAB3QEBiAEBswcBHAGzBwGIAQMAAYgBAbMHARwBswcBiAEBswcBHAGzBwGIAQEdARwBHQGIAQFkCQAB3QEBiAEDAAGBAQMAAYEBAwABiAEDAAGBAQMAAYgBCgAB3QEBgQEDAAGBAQMAAYEBAwABiAEDAAGIAQMA … [truncated]
+             chunkZ: 1,
+             rle: (0, cm.b)("gIACAA==")
```

#### 142. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1796-L1799` → after: `L1979-L1982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1979-L1982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1979-L1982) · [Before (L1796-L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1796-L1799)

```diff
-           ruinStoneMedium5: km("ruinStoneMedium5", {
-             x: 16,
-             y: 24,
-             z: 18
+           rockJungleLarge6: em("rockJungleLarge6", {
+             x: 30,
+             y: 28,
+             z: 32
```

#### 143. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1804` → after: `L1987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1987) · [Before (L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1804)

```diff
-             rle: (0, Lm.d)("JAABZAoAAWQVAAFkHwACZB4AAWT+BgABAgMcAQICHBkABLMHCAACZBIAAR0CswcdAAOzBx0AAWQBHAEiAWQcAAFkARzdBgAGHAECAQACHAEAAQIVAASzBwYAAbMHAgABZBIAAR0DswccAAEcA7MHAwACZBcAAhwCIgFkAQABZAIAAmQYAAEiAhwfAAIctwYAChwBAgEcFQAGswcFAAKzBwFkEQABHAazBwUAAh0BZBEAAhwBswcBHAKzBwEd … [truncated]
+             rle: (0, cm.b)("zhIAAWcDAAFnGwAFZxwAA2ciAAFnAwABZxsABWccAANnkgQAAQIFHAECAQABAgUcAQIRAAGjDwECAxwCAgEAAgIDHAICEgABAgMcAQIDAAECAxwBAhMAAaMPAwIBow8DAAGjDwMCAaMPDgABZwMAAWcBAAMCBQADAgGWAQ4ABWcBAAOjDwUAA6MPEAADZwQAAZYBBQABlgF7AAFnHQAFZxsABWccAANnBAABZxIAAWcDAAFnBgAFZxAABmcD … [truncated]
```

#### 144. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1806-L1809` → after: `L1989-L1992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1989-L1992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1989-L1992) · [Before (L1806-L1809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1806-L1809)

```diff
-           ruinStoneMedium6: km("ruinStoneMedium6", {
-             x: 21,
-             y: 15,
-             z: 26
+           rockSnowLarge1: em("rockSnowLarge1", {
+             x: 36,
+             y: 40,
+             z: 36
```

#### 145. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1814-L1820` → after: `L1997-L1998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R1997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L1997-L1998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1997-L1998) · [Before (L1814-L1820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1814-L1820)

```diff
-             rle: (0, Lm.d)("BwABHIAIAAEcLQABZAsAAWQfAAGWAZ8HAAMCAwACHAMAAQIBAAICAQAFAgsAAYgBAR0BHAEdAYgBA94BAYgBAR0BHAEdAYgBAR0BHAEdAYgBAR0BHAEdAYgBAWQKAAGIAQFkAt4BAYcBA94BAYEBAQAC3gEBiAEB3gECAAGBAQFkAt4BAYgBAZYBCgABgQED3gEBhwED3gEBgQEBAALeAQGIAQHeAQQAAt4BDAABgQED3gEBgQED3gEBhwEB … [truncated]
-           }]),
-           ruinStoneMedium7: km("ruinStoneMedium7", {
-             x: 16,
-             y: 23,
-             z: 17
-           }, [{
+             rle: (0, cm.b)("BgAB3QwBHQHVDAUcAR0YAAIdBBwBHQHdDBgAAt0MBBwBHRsAAxwBHQHdDBsABB0cAAHVDAIdAd0MHAAD3Qy4BgAB3QwCHQkcAd0MBgAC3QwMAAHdDAEdCRwWAAHdDAHVDAccAR0XAAIdBhwB1QwXAAHdDAHVDAUcAdUMAd0MGAAB3QwEHAIdGgABHQIcAh0B3QwaAAHVDAIcAR0B3QwbAAHdDAIcAd0MHQACHB4AAhweAAIdHgACHR4AAt0M … [truncated]
+           }, {
```

#### 146. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1824-L1830` → after: `L2007-L2008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R2007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L2007-L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L2007-L2008) · [Before (L1824-L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1824-L1830)

```diff
-             rle: (0, Lm.d)("JAABZEAAAmSeBwADHAECAhwZAASzBxwAA7MHHQADswcdAAIcASIdAAGBAQEcHgACgQEeAAEcAYEBHgACHP0FAAYcAQIBAAIcFgAFswcGAAGzBxQAAR0EswcbAAEdARwDswccAAEdARwCIgFkAQABZAMAAWQYAAEiARwBHR8AARwBHVkAAoEB3AUAChwBAgEcAgITAAazBwUAArMHEgABHQazBwUAArMHAWQRAAEdARwBswcBAAOzBwUAArMH … [truncated]
-           }]),
-           ruinStoneMedium8: km("ruinStoneMedium8", {
-             x: 14,
-             y: 18,
-             z: 8
-           }, [{
+             rle: (0, cm.b)("jigAAd0M/AcAAd0MAR0B1QwB3QwdAAEdAd0MHgAB3Qy8BwAB1QwBHAEdAhwBHRoAAd0MBB0B3QwbAAEdAd0MAh0cAAHdDAEAAt0MmgcAAR0FHAHdDBkAAh0BHAEdAdUMAR0aAAHdDAEdAdUMAx0bAAHdDAHVDAPdDBwAAd0M/AYAAR0B1QwFHAHdDBgAAd0MAh0DHAEdGgAB3QwBHQMcAR0bAAHdDAIcAR0B3QwcAAEcAh0dAAHVDAEdAd0M … [truncated]
+           }, {
```

#### 147. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1834-L1841` → after: `L2017-L2019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R2017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L2017-L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L2017-L2019) · [Before (L1834-L1841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1834-L1841)

```diff
-             rle: (0, Lm.d)("JAACZN4HAAMCHQABIgGBAQEiHwABgQG7BwABAgEAAwIaAAGBAQUiAYEBHAABIgEEASIeAAGWAZsHAAQCAQABAhkAAWQHIhkAAYgBASIBBAEiAgQBgQEbAAGWAQHRDF0AAbMHHwABswcBAAIcHAABswcBAAIcHAABswcBAAKzBxwAAbMHAQACHRwAAbMHAQACHR4AAh38BAACAgEAAwIZAAGHAQUiAYcBGgABBAIiAQQBIhsAAZYBAQAB3gEB … [truncated]
-           }]),
-           ruinStoneMedium9: km("ruinStoneMedium9", {
-             x: 14,
-             y: 11,
-             z: 13
-           }, [{
-             chunkX: 0,
+             rle: (0, cm.b)("AQAB3QwBHQUcAgAB3QwBHQYcAwALHAIAAd0MBRwDAAEdBhwDAAscAwAFHAMAAd0MAR0FHAMAAdUMChwDAAUcBAABHQUcAwABHQocAwAFHAQAAd0MBRwDAAHdDAocAwAFHAUABBwBHQQAChwDAAUcBQAEHAEdBAAKHAMABBwBHQUABBwB3QwEAAEdAhwBHQYcAwAEHAEdBQAEHAUAAh0BHAHVDAYcAwAEHAHdDAUAAR0DHAUAAd0MAR0B1QwB … [truncated]
+           }, {
+             chunkX: 1,
```

#### 148. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1844` → after: `L2027-L2032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R2027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L2027-L2032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L2027-L2032) · [Before (L1844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1844)

```diff
-             rle: (0, Lm.d)("AgACAh4AA7MHHQABswcBHQGBAR0AARwB4gceAAEdHwACgQEeAAGIAQGBAQGIAR0AAoEBAYgBHQABgQEB4gf+BQACAh0AAbMHARkBEwEAAYEBGwABgQEDAAEcGwABHAMAAYgBGwABiAEDAAGBARsAAR0DAAGBARsAAYEBAhMBAAGBARsAAYEBAcwBHgABiAH/BQACAh0AAbMHARkCEwEAARMBswcZAAGzBwG9BwQAARwZAAGIAQUAAR0ZAAGB … [truncated]
+             rle: (0, cm.b)("gIACAA==")
+           }, {
+             chunkX: 1,
+             chunkY: 1,
+             chunkZ: 1,
+             rle: (0, cm.b)("gIACAA==")
```

#### 149. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1846-L1849` → after: `L2034-L2037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R2034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L2034-L2037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L2034-L2037) · [Before (L1846-L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1846-L1849)

```diff
-           ruinStoneSmall1: km("ruinStoneSmall1", {
-             x: 11,
-             y: 9,
-             z: 11
+           rockSnowLarge2: em("rockSnowLarge2", {
+             x: 36,
+             y: 40,
+             z: 38
```

#### 150. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1854-L1860` → after: `L2042-L2043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R2042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L2042-L2043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L2042-L2043) · [Before (L1854-L1860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1854-L1860)

```diff
-             rle: (0, Lm.d)("ghAAAQICAAGzBwEuAR0aAAGHAQMAAYgBHwABiAEfAAGBAR8AAYYBHgAChwEBgQEeAAGHAbsGAAICAbMHAYEBARwCHRkAAocBBQABiAEZAAGHAQUAAYcBHwABhwEfAAGGAR4AAYEBAYgBHwABgQG5BgABswcBzAED6AcBHAGzBxoAAYcB3QcAAR0BHAXoBwEdAQIXAAFkBwABgQF3AAGBAQcAAYcB2AYAARwF6AcBswcBAhYAAWQBiAEDAAHR … [truncated]
-           }]),
-           ruinStoneSmall2: km("ruinStoneSmall2", {
-             x: 11,
-             y: 8,
-             z: 12
-           }, [{
+             rle: (0, cm.b)("BgACHAHVDAHdDBwAAR0BHAEdHQABHQHVDAHdDB0AAd0MAR0fAAH6Cf4GAAUcAR0GAATdDAcAAR0CHAYABRwB3QwRAAHdDAIcBgAFHBMAAhwGAAUcEwACHAYAAR0EHBMAAdUMARwGAAIdAhwBHRMAAdUMARwGAAHdDAHVDAIcAR0TAAHdDAEdBwAB3QwBHQEcAd0MFAAB1QwIAAHVDAEcFQAB3QwIAAHdDAEdHwAB1QwfAAHdDJwFAAEdBRwE … [truncated]
+           }, {
```

#### 151. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1864-L1870` → after: `L2052-L2053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R2052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L2052-L2053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L2052-L2053) · [Before (L1864-L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1864-L1870)

```diff
-             rle: (0, Lm.d)("AgACAgGzBwEdAgACAhcAAYgBAbMHAR0DAAGzBwEdAYgBAbMHFgABiAECIgMAARwBIgGIAQGzBxYAAocBBQABIgGBARcAAYYBBwABhgEfAAGBAdYGAAECBgABHQIAAbMHAS4UAAGzBwEcCQABhwEUAAEiAcwBCQABhwEUAAEiCgABgQGUBwABAgEAAR0IAAECFAABHQGzBwkAAYcBFAABswe/BwABswcEAAEd/gcAAbMHAQACHfsHAAMCAc8B … [truncated]
-           }]),
-           ruinStoneSmall3: km("ruinStoneSmall3", {
-             x: 12,
-             y: 9,
-             z: 13
-           }, [{
+             rle: (0, cm.b)("kYABAAHeDAHdDAH6CfsHAAHdDAIcAR0B3QwBHRsAAR0BHAEdAQAB3QwbAAEdARwB3QwBAAHeDBsAAfoJAR0CAAHeDBwAAR0CAAHeDBwAAd0MHwAB3gy9BgABHQEcAfoJARwB1QwBHRoAAd0MARwBLQEcAt0MGwAB1QwBLQEdHQABHQEtAR0dAAHdDAEtAd0MHgABLR8AAR0fAAHdDJ0GAAHdDAIcAdUMAd0MHAAB1QwBHAH6CQHeDBwAAR0B … [truncated]
+           }, {
```

#### 152. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1874` → after: `L2072-L2077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R2072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L2072-L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L2072-L2077) · [Before (L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1874)

```diff
-             rle: (0, Lm.d)("BgADAh0AArMHAYgBHQABIgEAAYEBuAcAAQIBAAECAQABAgEdAQABswcYAAGHAQEAArMHAYcBAc0BGgABgQEBAAIiAYgBHQABIgEAAYEBnAcAAQICAAEdAbMHAR0aAAGHAQEcHgABiAEfAAGBAR8AAYYB/wYAAQIBswcCAAGzBxoAAWQBswcfAAEiwAcAAgIEAAECFgACZAKzBwEcBAABhwEBiAEXAAGzBwEiBQABhwG6BwABAgEdAwACAhcA … [truncated]
+             rle: (0, cm.b)("gIACAA==")
+           }, {
+             chunkX: 1,
+             chunkY: 1,
+             chunkZ: 1,
+             rle: (0, cm.b)("gIACAA==")
```

#### 153. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1876-L1879` → after: `L2079-L2082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R2079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L2079-L2082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L2079-L2082) · [Before (L1876-L1879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1876-L1879)

```diff
-           ruinStoneSmall4: km("ruinStoneSmall4", {
-             x: 9,
-             y: 10,
-             z: 8
+           rockSnowLarge3: em("rockSnowLarge3", {
+             x: 38,
+             y: 40,
+             z: 33
```

#### 154. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1884-L1890` → after: `L2087-L2088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R2087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L2087-L2088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L2087-L2088) · [Before (L1884-L1890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1884-L1890)

```diff
-             rle: (0, Lm.d)("AgACAh4AASIBHR4AArMHHgABIp4HAAECHwABHQEcHgABIgHRDB4AASKeBwABAgHMAR4AARwBHR8AAbMHRAABZB4AAWQeAAJkuwYAAQIfAAGIAQMAAYgBGwABiAEDAAGIARsAAYEBAwABiAEBZBoAAYEBAwABgQEBZBoAAYYBAYcBAQABgQEBhgEbAAOHAQGBAQGIAR0AAmSgBgABAh8AAR0CZB0AAR0BZB4AASI8AAFkHwACZOAGAAEcAbMH … [truncated]
-           }]),
-           ruinStoneSmall5: km("ruinStoneSmall5", {
-             x: 13,
-             y: 11,
-             z: 13
-           }, [{
+             rle: (0, cm.b)("AQAB1QwBHQgcFgAB3QwB1QwDHQHVDAQcFwAB3QwCHQHVDAEdBBwYAATdDAQcHAAEHBwABBwcAAQcHAAEHBwABBwcAAQcHAAEHBwABBwcAAQcHAAEHBwAAxwBHRwAAR0CHAEdHAABHQIcAd0MHAAB3QwCHB4AAhweAAIcHgACHB4AAhweAAIcHgABHQEcHgABHQEcHgAB3QwB1QwfAAHVDB8AAd0MlwEAAh0JHBUAAd0MAx0B1QwGHBYAAd0M … [truncated]
+           }, {
```

#### 155. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1894-L1900` → after: `L2097-L2098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R2097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L2097-L2098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L2097-L2098) · [Before (L1894-L1900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1894-L1900)

```diff
-             rle: (0, Lm.d)("JwABZBsAAd4BAwABlgEbAAHeAQYAAWQfAAFkIAABZNcGAAUCAQADAhUAAbMHAYEBAbMHAYEBA7MHAR0DswcVAAGBAQEdAoEBBB0BgQECHBUAAR0BgQEBHQGBAQEdAoEBA4gBARwBZBMAAd0BAYEBAYgBAQADgQEBiAECgQEBiAEBHRQAAd0BAYgBAwABiAEGgQEaAASBAQKIARoAAogBA4EBAYgBGwABgQEBAAGBAQEAAYEB9QUAAgIBAAMC … [truncated]
-           }]),
-           ruinStoneSmall6: km("ruinStoneSmall6", {
-             x: 11,
-             y: 9,
-             z: 11
-           }, [{
+             rle: (0, cm.b)("mngAAd0M/gcAAh0B3QwdAAHdDAEdHwAB3Qy/BwAB1QwfAAHdDMo3AAMcAd0MHAABHQEcAR0dAAHVDAIdHQAB3QwBHQHdDB4AAd0M/QYAAR0DHAEdGwABHQMcAR0bAAHdDAMcAd0MHAABHQEcAR0dAAIdAdUMHQAB3QwBHQHdDB4AAd0MvQYAAR0EHBsAAd0MAxwBHRwAAxwBHRwAAxwB3QwcAAHVDAEcAR0dAAMdHQAB3QwBHQHdDB4AAd0M … [truncated]
+           }, {
```

#### 156. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1904` → after: `L2117-L2122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R2117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L2117-L2122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L2117-L2122) · [Before (L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1904)

```diff
-             rle: (0, Lm.d)("JQAB3gEfAAHeAb4HAAECAQABAhwAAWQBswcBhwEBHRwAAZYBAYEBAYgBAYEBHQABgQEB4gcBiAEdAAGBAQHiBwGBAR4AAYgBAYEBHgABgQG9BgABAgMAAQIZAAHdAQGHAQGBAQEAAhQCswceAAGBAQEdHgABgQEBhgEeAAKBARwAARIBGAGBAQGIAR4AAYEBvQYAAgIBAAECGQABgQEBAAEUAhoBFAGBARgAAd4BBgABhwEYAAHeAQYAAYEB … [truncated]
+             rle: (0, cm.b)("gIACAA==")
+           }, {
+             chunkX: 1,
+             chunkY: 1,
+             chunkZ: 1,
+             rle: (0, cm.b)("gIACAA==")
```

#### 157. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1910` → after: `L2127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R2127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L2127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L2127) · [Before (L1910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1910)

```diff
-           const dm = new Pm.d;
+           const am = new Ym.b;
```

#### 158. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1913` → after: `L2130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R2130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L2130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L2130) · [Before (L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1913)

```diff
-             if (!(0, xm.L)(mm)) throw new Error(`Duplicate chunk at ${Am.chunkX}, ${Am.chunkY}, ${Am.chunkZ}`);
+             if (!(0, Xm.F)(mm)) throw new Error(`Duplicate chunk at ${Om.chunkX}, ${Om.chunkY}, ${Om.chunkZ}`);
```

#### 159. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1916` → after: `L2133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R2133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L2133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L2133) · [Before (L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1916)

```diff
-           return new Bm.b(mm, {
+           return new gm.e(mm, {
```

#### 160. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L1923-L7576` → after: `L2140-L5464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R2140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L2140-L5464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L2140-L5464) · [Before (L1923-L7576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L1923-L7576)

```diff
-             dungeonDraugrLarge1: Im("dungeonDraugrLarge1", {
-               x: 21,
-               y: 14,
-               z: 40
-             }, [{
-               chunkX: 0,
-               chunkY: 0,
-               chunkZ: 0,
-               rle: (0, Lm.d)("JAAcHAEAGBwDHQ0cAh0HHAMdBRwDHQIcAR0GAAIdAsICBQACwgIDHQMAAh0BAAUdAcICBAADHQLCAgIdAgABHQIAAsICAx0CAAkdBAACHQMABR0CAAYdAgADHQEAAR0CwgIBHQQAAR0FAAMdAgAGHQLCAgQdAgABHQLCAoYGABocAgAMHAyBARQcDIEBFBwMHwYcBAABHQEfB38BHwx/AR8DfwHNAQF/BAABHQGBAQd/AYEBDH8BgQEFfw … [truncated]
-             }, {
-               chunkX: 0,
-               chunkY: 0,
-               chunkZ: 1,
-               rle: (0, Lm.d)("IAAEHBwABxwZAAEdBxwbAAEdHgACHRwAAR0BAAIdHAAEHZwGAAIcHgAGHBoACBwYAAgcGAACfwEfAR0cAAJ/AYEBAR0cAAJ/AYEBAR0cAAJ/AR8dAAMf/QUABRwbAAccGQAIHBgAAxwBHQQcGAADfwEdHAADfwEdHAADfx0AA38dAAIcAR/9BQAGHBoABxwZAAgcGAADHAEdBBwYAAN/AR0cAAN/AR0cAAN/AR0cAAN/HQACHAEf/QUABh … [truncated]
-             }]),
-             dungeonDraugrMedium1: Im("dungeonDraugrMedium1", {
- ... (5638 more removed lines; see GitHub link above)
+           ruinSnowLarge1: bm("ruinSnowLarge1", {
+             x: 37,
+             y: 40,
+             z: 38
+           }, [{
+             chunkX: 0,
+             chunkY: 0,
+             chunkZ: 0,
+             rle: (0, cm.b)("UgADIhwABSIbAAUiGwABIgH6CQEiAfoJASI7AAEiAQABIgEAASIaAAciGAAJIhYACyIVAAsiFQAKIhYACiIXAAMiAQABIgEAAyIXAAMiAwADIhYABCIDAAMiEwAIIgEAByIQABEiDwARIg8ABd0MByIF3QwVAAUiGwAFIhoAByIZAAgiFgANIg8AEyINABMiDQAB3QwRIgHdDA4AAd0MECIQAAHdDA8iEQAB3QwNIgHdDBYAAyIHAAPdDBIA … [truncated]
+           }, {
+             chunkX: 0,
+             chunkY: 0,
+             chunkZ: 1,
+             rle: (0, cm.b)("gBAAAd0M/wcAAR0B3QweAAEdHwAB+gm/BwABHAEdAd0MHQABHAEdHgABHQHdDB4AAR0fAAHdDP8GAAIcAdUMAd0MHAACHAEdHQAB1QwBHQHdDB0AAh0eAALdDP4GAAMcAR0cAAIcAh0cAAIcAR0B3QwcAAEcAR0B3QwdAAHVDAEdHgABHQHdDB4AAd0M/wQAASIfAAEiHwABIh8AASIfAAEiHwABIh8ABBwBHRsABBwB3QwbAAMcAR0cAAIc … [truncated]
+           }, {
+             chunkX: 0,
+ ... (3309 more added lines; see GitHub link above)
```

#### 161. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7578-L7588` → after: `L5466-L5545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5466-L5545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5466-L5545) · [Before (L7578-L7588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7578-L7588)

```diff
-               Dm = jm[Hm];
-             for (let Pm = 0; Pm < Dm; Pm++) {
-               var Bm;
-               if (0 === xm.length) {
-                 console.warn("Ran out of enchantments to choose from");
-                 break
-               }
-               const {
-                 enchantments: Hm
-               } = Am, Um = xm[Math.floor(mm.next() * xm.length)];
-               Hm[Um] = (null !== (Bm = Hm[Um]) && void 0 !== Bm ? Bm : 0) + 1, Hm[Um] >= Zm && xm.splice(xm.indexOf(Um), 1)
+               yOffset: -4,
+               transformationsEnabled: !0,
+               chestLocations: [{
+                 localX: 6,
+                 localY: 6,
+                 localZ: 32,
+                 qualityDistribution: new Dm.f([{
+                   value: Xm.c.UNCOMMON,
+                   weight: 1
+                 }, {
+                   value: Xm.c.RARE,
+                   weight: 1
+                 }])
+               }, {
+                 localX: 33,
+                 localY: 6,
+ ... (64 more added lines; see GitHub link above)
```

#### 162. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7590-L7615` → after: `L5547-L5684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5547-L5684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5547-L5684) · [Before (L7590-L7615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7590-L7615)

```diff
-             return Am
-           }
-         }
-         const tm = {
-             Sword: ["Damage", "Attack Speed", "Critical Damage"],
-             Spear: ["Damage", "Attack Speed", "Critical Damage"],
-             Dagger: ["Damage", "Attack Speed", "Critical Damage"],
-             Mace: ["Damage", "Attack Speed", "Critical Damage"],
-             Whip: ["Damage", "Attack Speed", "Critical Damage"],
-             Helmet: ["Protection", "Health", "Health Regen"],
-             Chestplate: ["Protection", "Health", "Health Regen"],
-             Leggings: ["Protection", "Health", "Health Regen"],
-             Boots: ["Protection", "Health", "Health Regen"],
-             Gauntlets: ["Protection", "Health", "Health Regen"],
-             Bow: ["Arrow Speed", "Arrow Damage", "Quick Charge"],
-             Crossbow: ["Arrow Speed", "Arrow Damage", "Quick Charge"],
- ... (10 more removed lines; see GitHub link above)
+           },
+           Jm = [{
+             Dx: "ruinStoneSmall1",
+             frequency: .15
+           }, {
+             Dx: "ruinStoneSmall2",
+             frequency: .15
+           }, {
+             Dx: "ruinStoneSmall3",
+             frequency: .15
+           }, {
+             Dx: "ruinStoneSmall4",
+             frequency: .15
+           }, {
+             Dx: "ruinStoneMedium1",
+             frequency: .15
+ ... (122 more added lines; see GitHub link above)
```

#### 163. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7618-L7622` → after: `L5687-L5694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5687-L5694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5687-L5694) · [Before (L7618-L7622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7618-L7622)

```diff
-             "Tier 1": 1,
-             "Tier 2": 2,
-             "Tier 3": 3,
-             "Tier 4": 4,
-             "Tier 5": 5
+             ruins: Zm.ruins,
+             trees: [{
+               Dx: "treePineLarge1",
+               frequency: 5
+             }, {
+               Dx: "treePineLarge2",
+               frequency: 5
+             }]
```

#### 164. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7624-L7638` → after: `L5696-L5714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5696-L5714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5696-L5714) · [Before (L7624-L7638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7624-L7638)

```diff
-           Zm = 3;
-         const Cm = [0, 90, 180, 270],
-           nm = /^(meta\|rot\d)\|([lrud]+)$/,
-           om = "nesw",
-           zm = /^meta\|([nesw]*)\|?(Stacked)?$/,
-           Jm = ["nx", "px", "ny", "py", "nz", "pz"],
-           um = [
-             [-1, 0, 0],
-             [1, 0, 0],
-             [0, -1, 0],
-             [0, 1, 0],
-             [0, 0, -1],
-             [0, 0, 1]
-           ],
-           Tm = /^meta\|conn\|([a-z_]+)$/;
+           om = [{
+             Dx: "dungeonDraugrSmall1",
+             frequency: 45
+           }, {
+             Dx: "dungeonDraugrMedium1",
+             frequency: 10
+           }, {
+             Dx: "dungeonDraugrLarge1",
+             frequency: 10
+           }, {
+             Dx: "dungeonMagmaLarge1",
+             frequency: 25
+           }],
+           Sm = Jm.map((mm => {
+             let {
+               Dx: xm
+ ... (3 more added lines; see GitHub link above)
```

#### 165. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7640-L7648` → after: `L5716-L5727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5716-L5727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5716-L5727) · [Before (L7640-L7648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7640-L7648)

```diff
-         function em(mm, Hm, Um) {
-           const dm = new Set(mm.split("_").map((mm => {
-             const [dm, xm, Am] = um[Jm.indexOf(mm)];
-             let [Dm, Bm] = [dm, Am];
-             Um && ([Dm, Bm] = [Bm, Dm]);
-             for (let Um = 0; Um < Hm; Um++)[Dm, Bm] = [-Bm, Dm];
-             return um.findIndex((mm => mm[0] === Dm && mm[1] === xm && mm[2] === Bm))
-           })));
-           return Jm.filter(((mm, Hm) => dm.has(Hm))).join("_")
+         function Tm(mm) {
+           for (var xm = arguments.length, Qm = new Array(xm > 1 ? xm - 1 : 0), am = 1; am < xm; am++) Qm[am - 1] = arguments[am];
+           return rm(mm, Qm.flat().map((mm => {
+             let {
+               Dx: xm,
+               frequency: Qm
+             } = mm;
+             return {
+               prefab: xm,
+               frequency: Qm
+             }
+           })))
```

#### 166. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7660-L7662` → after: `L5730-L5740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5730-L5740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5730-L5740) · [Before (L7660-L7662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7660-L7662)

```diff
-         function Wm(mm) {
-           const Hm = mm.split("_").filter((mm => !mm.endsWith("y")));
-           return 2 !== Hm.length ? void 0 : Hm[0][0] === Hm[1][0] ? "z" : "x"
+         function rm(mm, xm) {
+           let Qm = 0;
+           for (const am of xm) Qm += am.frequency;
+           if (Qm > 100) throw new Error(`Total frequency of prefabs exceeds 100: ${Qm}`);
+           return {
+             density: mm,
+             frequencyParams: {
+               noPrefabFrequency: 100 - Qm,
+               prefabFrequencies: xm
+             }
+           }
```

#### 167. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7664-L7668` → after: `L5742-L5893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5742-L5893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5742-L5893) · [Before (L7664-L7668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7664-L7668)

```diff
-         const Om = function(mm) {
-           const Hm = new WeakMap;
-           return (Um, dm) => {
-             let xm = Hm.get(Um);
-             return void 0 === xm && (xm = mm(Um, dm), Hm.set(Um, xm)), xm
+         class dm {
+           constructor(mm, xm, Qm, am, Xm) {
+             let {
+               oreGenerator: Om
+             } = Xm, gm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
+             this.minDistanceFromOrigin = 0, this.offsettedHeight = -5, this.topsoilBlockType = void 0, this.lowsoilBlockType = void 0, this.topwaterBlockType = void 0, this.blockMetadata = void 0, this.vy = void 0, this.treeMinDist = 5, this.hasScatteredLakes = !1, this._heightma … [truncated]
+             const Ym = Math.ceil(Qm.prefabSize / 2),
+               cm = {
+                 [nm.k.SURFACE]: gm,
+                 [nm.k.UNDERGROUND]: Tm(nm.i.MEDIUM, om)
+               };
+             this.prefabDataPerType = Object.fromEntries(Object.values(nm.k).filter((mm => Number.isInteger(mm))).map((mm => Number(mm))).map((mm => {
+               const xm = cm[mm];
+               if (!xm || 0 === xm.frequencyParams.prefabFrequencies.length) return [mm, null];
+               const {
+                 density: am,
+ ... (136 more added lines; see GitHub link above)
```

#### 168. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7670-L7675` → after: `L5895-L5896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5895-L5896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5895-L5896) · [Before (L7670-L7675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7670-L7675)

```diff
-         }((mm => new fm(mm)));
-         class fm {
-           constructor(mm) {
-             this.blockMetadata = mm, this.blockIdMappings = new Map, this.maxBlockId = void 0;
-             const Hm = new Set(Object.keys(mm).map((Hm => mm[Hm].id)));
-             Hm.add(0), this.maxBlockId = Math.max(...Hm)
+           getStrataBlock(mm, xm, Qm, am) {
+             return 0
```

#### 169. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7677-L7679` → after: `L5898-L5899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5898-L5899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5898-L5899) · [Before (L7677-L7679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7677-L7679)

```diff
-           static
-           for (mm) {
-             return Om(mm)
+           wastelandTables() {
+             return null
```

#### 170. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7681-L7684` → after: `L5901-L5902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5901-L5902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5901-L5902) · [Before (L7681-L7684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7681-L7684)

```diff
-           getBlockIdMapping(mm, Hm) {
-             const Um = this.getBlockIdMappingKey(mm, Hm);
-             let dm = this.blockIdMappings.get(Um);
-             return void 0 === dm && Cm.includes(mm) && (dm = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, mm, Hm), this.blockIdMappings.set(Um, dm)), dm
+           getDryBedBlock(mm, xm, Qm) {
+             return this.getTopsoilBlock(mm, xm, Qm)
```

#### 171. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7686-L7687` → after: `L5904-L5905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5904-L5905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5904-L5905) · [Before (L7686-L7687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7686-L7687)

```diff
-           turnBlockId(mm, Hm, Um) {
-             return this.mapBlockId(this.blockMetadata[mm], Hm, this.getRotationMapping(Hm, Um), Um)
+           getTotalTreeChance() {
+             return this.totalTreeChance
```

#### 172. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7689-L7690` → after: `L5907-L5909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5907-L5909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5907-L5909) · [Before (L7689-L7690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7689-L7690)

```diff
-           getBlockIdMappingKey(mm, Hm) {
-             return `r${mm}|m${Number(Hm)}`
+           hasPrefabs(mm, xm) {
+             const Qm = this.prefabDataPerType[mm];
+             return null !== Qm && Qm.density === xm
```

#### 173. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7692-L7699` → after: `L5911-L5912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5911-L5912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5911-L5912) · [Before (L7692-L7699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7692-L7699)

```diff
-           createBlockIdMapping(mm, Hm, Um, dm) {
-             const xm = new Uint16Array(Hm + 1),
-               Am = this.getRotationMapping(Um, dm);
-             for (const Dm in mm) {
-               const Hm = mm[Dm];
-               xm[Hm.id] = this.mapBlockId(Hm, Um, Am, dm)
-             }
-             return xm
+           canPlaceSurfacePrefab(mm, xm) {
+             return !0
```

#### 174. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7701-L7709` → after: `L5914-L5915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5914-L5915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5914-L5915) · [Before (L7701-L7709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7701-L7709)

```diff
-           getRotationMapping(mm, Hm) {
-             const Um = Math.round(mm / 90),
-               dm = new Uint8Array(4);
-             for (let xm = 0; xm < 4; xm++) dm[xm] = (4 + xm - Um) % 4;
-             if (Hm) {
-               let mm = dm[0];
-               dm[0] = dm[1], dm[1] = mm, mm = dm[2], dm[2] = dm[3], dm[3] = mm
-             }
-             return dm
+           allowsPrefab(mm, xm, Qm, am, Xm) {
+             return !0
```

#### 175. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7711-L7770` → after: `L5917-L5919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5917-L5919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5917-L5919) · [Before (L7711-L7770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7711-L7770)

```diff
-           mapBlockId(mm, Hm, Um, dm) {
-             var xm, Am, Dm, Bm;
-             const {
-               blockMetadata: Pm
-             } = this, Lm = Math.round(Hm / 90), {
-               id: Fm,
-               meta: hm
-             } = mm, {
-               rot: bm,
-               rootName: am,
-               metaStr: km
-             } = hm;
-             let Rm;
-             const [, lm, Im] = null !== (xm = zm.exec(km)) && void 0 !== xm ? xm : [], Nm = !0 === (null === (Am = Pm[am]) || void 0 === Am ? void 0 : Am.connectedTexture) ? null === (Dm = Tm.exec(km)) || void 0 === Dm ? void 0 : Dm[1] : void 0, sm = !0 === (null === (Bm = Pm[am] … [truncated]
-             if (null !== sm) {
-               var pm, Mm, Km;
- ... (44 more removed lines; see GitHub link above)
+           getRandomPrefab(mm, xm, Qm) {
+             const am = this.prefabDataPerType[xm];
+             return null === am || am.density !== Qm ? null : am.distribution.sample(mm)
```

#### 176. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7773-L7808` → after: `L5922-L5931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5922-L5931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5922-L5931) · [Before (L7773-L7808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7773-L7808)

```diff
-         var Gm = Um(66792),
-           wm = Um.n(Gm);
-         let Ym = (mm, Hm, Um) => {
-             let dm = (2 << Math.log(mm.length - 1) / Math.LN2) - 1,
-               xm = -~(1.6 * dm * Hm / mm.length);
-             return function() {
-               let Am = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Hm,
-                 Dm = "";
-               for (;;) {
-                 let Hm = Um(xm),
-                   Bm = 0 | xm;
-                 for (; Bm--;)
-                   if (Dm += mm[Hm[Bm] & dm] || "", Dm.length === Am) return Dm
-               }
-             }
-           },
- ... (20 more removed lines; see GitHub link above)
+         class sm extends dm {
+           constructor(mm, xm, Qm, Xm, Om) {
+             super(mm, xm, Qm, `${Xm}Desert`, Om, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null), this.key = "desert", this.grassChance = 0, this.tallGrassChance = 0, this.cactusChance = 6e-4, this.flowerPatchDistApart = 200, this.chiliPepperChance = 30, th … [truncated]
+               amplitude: 2,
+               frequency: 1 / 70
+             }, {
+               amplitude: 1,
+               frequency: 1 / 30
+             }], `${Xm}DesertBiomeHeightMap`)
+           }
```

#### 177. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7810-L7831` → after: `L5933-L5936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5933-L5936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5933-L5936) · [Before (L7810-L7831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7810-L7831)

```diff
- 
-         function FH(mm, Hm, Um) {
-           const dm = [];
-           return Um.qH && dm.push({
-             offset: dH,
-             XP: mm[Hm].id
-           }), Um.cH && dm.push({
-             offset: AH,
-             XP: mm[`${Hm}|meta|rot2|side`].id
-           }, {
-             offset: DH,
-             XP: mm[`${Hm}|meta|rot4|side`].id
-           }, {
-             offset: BH,
-             XP: mm[`${Hm}|meta|rot1|side`].id
-           }, {
- ... (6 more removed lines; see GitHub link above)
+         class Gm extends sm {
+           constructor() {
+             super(...arguments), this.key = "manyCactusDesert", this.cactusChance = .05
+           }
```

#### 178. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7833-L7849` → after: `L5938-L5942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5938-L5942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5938-L5942) · [Before (L7833-L7849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7833-L7849)

```diff
- 
-         function hH(mm, Hm) {
-           return null === Hm ? function(mm) {
-             return [{
-               seedPrefix: "crystal",
-               anchorOptions: FH(mm, "Crystal", {
-                 qH: !0,
-                 cH: !0,
-                 vH: !0
-               }),
-               clusterBoxSize: 4,
-               tH: .8,
-               jH: 0,
-               XH: .12,
-               nH: .25,
-               shallowClusterY: -20,
- ... (1 more removed lines; see GitHub link above)
+         class fm extends sm {
+           constructor(mm, xm, Qm, Om, gm) {
+             super(mm, xm, Qm, Om, gm, Tm(nm.i.VERY_HIGH, [{
+               Dx: "treePalmLarge1",
+               frequency: 45
```

#### 179. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7851-L7887` → after: `L5944-L5955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5944-L5955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5944-L5955) · [Before (L7851-L7887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7851-L7887)

```diff
-               seedPrefix: "mushroom",
-               anchorOptions: FH(mm, "Glowing Mushroom", {
-                 qH: !0,
-                 cH: !0,
-                 vH: !1
-               }),
-               clusterBoxSize: 4,
-               tH: .7,
-               jH: 2,
-               XH: .58
-             }]
-           }(mm) : Hm.map((Hm => function(mm, Hm) {
-             const Um = Hm.ZH;
-             return {
-               seedPrefix: Hm.blockName,
-               anchorOptions: FH(mm, Hm.blockName, {
- ... (21 more removed lines; see GitHub link above)
+               Dx: "treePalmLarge2",
+               frequency: 45
+             }])), this.key = "oasis", this.hasScatteredLakes = !0, this.maxPrefabDistFromLakeEdge = 18, this.tags.push(Xm.b.OASIS), this._heightmapSimplex = new am.g([{
+               amplitude: 1,
+               frequency: 1 / 90
+             }, {
+               amplitude: .5,
+               frequency: 1 / 35
+             }], `${Om}OasisBiomeHeightMap`)
+           }
+           canPlaceSurfacePrefab(mm, xm) {
+             return !(this.worldGenerator.getDistToLakeEdge(mm, xm, this.maxPrefabDistFromLakeEdge) > this.maxPrefabDistFromLakeEdge)
```

#### 180. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7890-L7893` → after: `L5958-L5961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5958-L5961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5958-L5961) · [Before (L7890-L7893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7890-L7893)

```diff
- 
-         function aH(mm, Hm, Um, dm) {
-           const xm = [];
-           return bH(mm, Hm, Um, dm, xm), xm
+         class hm extends sm {
+           constructor(mm, xm, Qm, am, Xm) {
+             super(mm, xm, Qm, `${am}RedDesert`, Xm), this.key = "redDesert", this.chiliPepperChance = 30, this.lavaChiliPepperChance = 30, this.topsoilBlockType = xm["Red Sand"].id, this.lowsoilBlockType = xm["Red Sand"].id
+           }
```

#### 181. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7895-L7901` → after: `L5963-L5971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5963-L5971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5963-L5971) · [Before (L7895-L7901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7895-L7901)

```diff
- 
-         function kH(mm, Hm, Um) {
-           let dm = 0;
-           for (; dm < mm.length;) {
-             const xm = mm[dm];
-             if (Hm > xm.ceilingY) break;
-             Um < xm.floorY ? dm++ : (Hm = Math.min(xm.floorY, Hm), Um = Math.max(xm.ceilingY, Um), mm.splice(dm, 1))
+         class Um extends dm {
+           constructor(mm, xm, Qm, Om, gm) {
+             super(mm, xm, Qm, `${Om}Plains`, gm, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Tm(nm.i.MEDIUM, Jm, Am)), this.key = "plains", this.grassChance = .162, this.tallGrassChance = .016, this.flowerPatchDistApart = 20, this.forgetMeNotChance = 100, thi … [truncated]
+               amplitude: 4,
+               frequency: 1 / 70
+             }, {
+               amplitude: 2,
+               frequency: 1 / 30
+             }], `${Om}PlainsBiomeHeightMap`)
```

#### 182. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7908-L7910` → after: `L5974-L5976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5974-L5976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5974-L5976) · [Before (L7908-L7910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7908-L7910)

```diff
-         class RH {
-           constructor(mm) {
-             this.caveHeightmapVals = mm
+         class Nm extends Um {
+           constructor() {
+             super(...arguments), this.key = "tallGrassPlains", this.grassChance = .06, this.tallGrassChance = .12
```

#### 183. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7912-L7913` → after: `L5978-L5987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5978-L5987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5978-L5987) · [Before (L7912-L7913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7912-L7913)

```diff
-           generate(mm, Hm) {
-             return aH(mm, Hm, this.caveHeightmapVals, !1)
+         }
+         class wm extends Um {
+           constructor(mm, xm, Qm, am, Xm) {
+             super(mm, xm, Qm, am, Xm, Tm(nm.i.MEDIUM, [{
+               Dx: "treeMapleLarge1",
+               frequency: 6
+             }, {
+               Dx: "treeMapleLarge2",
+               frequency: 9
+             }])), this.key = "meadowPlains", this.grassChance = .12, this.tallGrassChance = .24, this.cornChance = 25e-5, this.flowerPatchDistApart = 5
```

#### 184. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7916-L7918` → after: `L5990-L5992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5990-L5992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5990-L5992) · [Before (L7916-L7918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7916-L7918)

```diff
-         class lH {
-           constructor(mm, Hm, Um, dm) {
-             this.caveHeightmapVals = mm, this.heightmapVals = Hm, this.surfaceMargin = Um, this.minCaveHeight = dm
+         class Im extends Um {
+           constructor(mm, xm, Qm, am, Xm) {
+             super(mm, xm, Qm, am, Xm, Tm(nm.i.MEDIUM, Am)), this.key = "snowyPlains", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 9e-4, this.tallGrassChance = 1e-4, this.forgetMeNotChance = 0, this.whiteTulipChance = 0, this.orangeTuli … [truncated]
```

#### 185. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7920-L7935` → after: `L5994-L6003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R5994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L5994-L6003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L5994-L6003) · [Before (L7920-L7935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7920-L7935)

```diff
-           generate(mm, Hm) {
-             const Um = aH(mm, Hm, this.caveHeightmapVals, !0);
-             if (0 === Um.length) return Um;
-             const dm = this.heightmapVals.getOrGenerate(mm, Hm, Am.e.GroundHeight) - this.surfaceMargin,
-               {
-                 minCaveHeight: xm
-               } = this,
-               Dm = [];
-             for (const Am of Um) {
-               const mm = Math.min(Am.ceilingY, dm);
-               mm - Am.floorY + 1 < xm || Dm.push(mm === Am.ceilingY ? Am : {
-                 floorY: Am.floorY,
-                 ceilingY: mm
-               })
-             }
-             return Dm
+         }
+         class Em extends dm {
+           constructor(mm, xm, Qm, Xm, Om) {
+             super(mm, xm, Qm, `${Xm}Forest`, Om, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Tm(nm.i.MEDIUM, Zm.ruins, Zm.trees)), this.key = "forest", this.mapleTreeChance = 15, this.aspenTreeChance = 1, this.flowerPatchDistApart = 28, this.redMushroomChance … [truncated]
+               amplitude: 4,
+               frequency: 1 / 70
+             }, {
+               amplitude: 2,
+               frequency: 1 / 30
+             }], `${Xm}ForestBiomeHeightMap`)
```

#### 186. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7938-L7940` → after: `L6006-L6008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6006-L6008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6006-L6008) · [Before (L7938-L7940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7938-L7940)

```diff
-         class IH {
-           constructor(mm, Hm, Um, xm) {
-             this.heightmapVals = mm, this.allCavesCache = void 0, this.decoratableCavesCache = void 0, this.allCavesCache = new dm.o(new RH(Hm)), this.decoratableCavesCache = new dm.o(new lH(Hm, mm, Um, xm))
+         class Bm extends Em {
+           constructor() {
+             super(...arguments), this.key = "plumForest", this.pumpkinChance = 30, this.melonChance = 0, this.aspenTreeChance = 0, this.plumTreeChance = 1
```

#### 187. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7942-L7943` → after: `L6010-L6013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6010-L6013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6010-L6013) · [Before (L7942-L7943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7942-L7943)

```diff
-           getAllCaves(mm, Hm) {
-             return this.allCavesCache.getOrGenerate(mm, Hm)
+         }
+         class pm extends Em {
+           constructor() {
+             super(...arguments), this.key = "pearForest", this.melonChance = 30, this.aspenTreeChance = 0, this.pearTreeChance = 1
```

#### 188. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7945-L7946` → after: `L6015-L6018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6015-L6018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6015-L6018) · [Before (L7945-L7946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7945-L7946)

```diff
-           getGroundHeight(mm, Hm) {
-             return this.heightmapVals.getOrGenerate(mm, Hm, Am.e.GroundHeight)
+         }
+         class lm extends Em {
+           constructor(mm, xm, Qm, am, Om) {
+             super(mm, xm, Qm, am, Om, Tm(nm.i.MEDIUM, Zm.ruins)), this.key = "autumnForest", this.flowerPatchDistApart = 13, this.fallenMapleLeavesChance = 800, this.pumpkinChance = 30, this.melonChance = 0, this.autumnFernChance = .01, this.autumnMapleTreeChance = 15, this.autum … [truncated]
```

#### 189. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7948-L7949` → after: `L6020-L6047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6020-L6047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6020-L6047) · [Before (L7948-L7949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7948-L7949)

```diff
-           getDecoratableCaves(mm, Hm) {
-             return this.decoratableCavesCache.getOrGenerate(mm, Hm)
+         }
+         class Mm extends Em {
+           constructor(mm, xm, Qm, am, Xm) {
+             super(mm, xm, Qm, am, Xm, Tm(nm.i.HIGH, [{
+               Dx: "treeJungleLarge1",
+               frequency: 20
+             }, {
+               Dx: "treeJungleLarge2",
+               frequency: 20
+             }, {
+               Dx: "rockJungleLarge1",
+               frequency: 8
+             }, {
+               Dx: "rockJungleLarge2",
+               frequency: 8
+             }, {
+ ... (12 more added lines; see GitHub link above)
```

#### 190. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7952-L7958` → after: `L6050-L6053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6050-L6053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6050-L6053) · [Before (L7952-L7958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7952-L7958)

```diff
- 
-         function NH(mm, Hm, Um, dm) {
-           if (Hm > dm.getGroundHeight(mm, Um)) return !1;
-           const xm = dm.getAllCaves(mm, Um);
-           for (const Am of xm)
-             if (Hm >= Am.floorY && Hm <= Am.ceilingY) return !1;
-           return !0
+         class im extends Em {
+           constructor(mm, xm, Qm, am, Xm) {
+             super(mm, xm, Qm, am, Xm, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Tm(nm.i.MEDIUM, km.ruins, km.trees)), this.key = "pineForest", this.minDistanceFromOrigin = 200, this.grassChance = 0, this.tallGrassChance = 0, this.pineGrassChance = .02, this … [truncated]
+           }
```

#### 191. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7960-L7965` → after: `L6055-L6057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6055-L6057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6055-L6057) · [Before (L7960-L7965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7960-L7965)

```diff
- 
-         function sH(mm, Hm, Um, dm, xm, Am) {
-           let Dm = null;
-           const Bm = [];
-           for (const Pm of dm) {
-             NH(mm + Pm.offset[0], Hm + Pm.offset[1], Um + Pm.offset[2], Am) && (Pm.offset === dH ? Dm = Pm : Bm.push(Pm))
+         class Wm extends im {
+           constructor(mm, xm, Qm, am, Xm) {
+             super(mm, xm, Qm, am, Xm), this.key = "snowyPineForest", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.redMushroomChance = 0, this.brownMushroomChance = 0, this.fatRedMushroomChance = 0, this.fatBrownMushroomChance = 0, this.cranberryChanc … [truncated]
```

#### 192. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7969-L7983` → after: `L6060-L6062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6060-L6062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6060-L6062) · [Before (L7969-L7983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7969-L7983)

```diff
-         class pH {
-           constructor(mm, Hm, Um) {
-             let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-             this.Bb = Hm, this.seed = Um, this.pointsGen = void 0, this.configs = void 0, this.maxHalfBox = void 0;
-             const Am = hH(mm, dm);
-             let Dm = 0,
-               Bm = 0;
-             for (const xm of Am) {
-               var Pm;
-               if (!Number.isInteger(xm.clusterBoxSize) || xm.clusterBoxSize < 2 || xm.clusterBoxSize % 2 !== 0) throw new Error(`Decoration kind "${xm.seedPrefix}" has invalid clusterBoxSize (${xm.clusterBoxSize}); must be an even integer >= 2 (the 2x2x2-cell scatter scheme needs … [truncated]
-               const mm = xm.clusterBoxSize >> 1;
-               mm > Dm && (Dm = mm), Bm += Math.max(xm.XH, null !== (Pm = xm.nH) && void 0 !== Pm ? Pm : xm.XH)
-             }
-             if (Bm > 1) throw new Error(`Cave decoration cluster chances sum to ${Bm} at peak depth; must not exceed 1 (later configs would be silently squeezed).`);
-             this.pointsGen = new xm.c("caveDeco", 10, !1, !0, Um, 4, Hm, null, !0), this.pointsGen.assertReachableFromChunkCentre(Hm, Dm), this.configs = Am, this.maxHalfBox = Dm
+         class jm extends Em {
+           constructor(mm, xm, Qm, am, Xm) {
+             super(mm, xm, Qm, `${am}Blue`, Xm), this.key = "bluebellForest", this.bluebellChance = 10, this.melonChance = 0, this.flowerPatchDistApart = 12, this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.redMushroomChance = 0, this.fatRedMushroomChance … [truncated]
```

#### 193. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7985-L8000` → after: `L6064-L6067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6064-L6067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6064-L6067) · [Before (L7985-L8000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7985-L8000)

```diff
-           getDecorationsForChunkColumn(mm, Hm, Um, dm) {
-             const xm = [],
-               Am = this.Bb,
-               Dm = mm + Am,
-               Bm = Hm + Am,
-               Pm = new IH(Um, dm, 4, 3),
-               Lm = mm + (Am >> 1),
-               Fm = Hm + (Am >> 1),
-               hm = this.pointsGen.getPointsAroundPoint(Lm, Fm),
-               bm = this.maxHalfBox;
-             for (const am of hm) {
-               const Um = am[0],
-                 dm = am[1];
-               Um + bm <= mm || Um - bm >= Dm || dm + bm <= Hm || dm - bm >= Bm || this.collectClusterPlacements(Um, dm, mm, Dm, Hm, Bm, Pm, xm)
-             }
-             return xm
+         }
+         class qm extends Em {
+           constructor(mm, xm, Qm, am, Xm) {
+             super(mm, xm, Qm, am, Xm, Tm(nm.i.MEDIUM, Zm.trees)), this.key = "cherryForest", this.mapleTreeChance = 1, this.aspenTreeChance = 1, this.cherryTreeChance = 15, this.flowerPatchDistApart = 12, this.defaultFlowerInsidePatchSpawnChance = .4, this.defaultFlowerPatchRadiu … [truncated]
```

#### 194. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8002-L8004` → after: `L6069-L6078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6069-L6078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6069-L6078) · [Before (L8002-L8004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8002-L8004)

```diff
-           static addCaveDecorationsToChunk(mm, Hm, Um, dm, xm, Am) {
-             const Dm = Um + xm;
-             for (const Bm of Am) Bm.y >= Um && Bm.y < Dm && mm.set(Bm.x - Hm, Bm.y - Um, Bm.z - dm, Bm.XP)
+         }
+         class zm extends dm {
+           constructor(mm, xm, Qm, Xm, Om) {
+             super(mm, xm, Qm, `${Xm}RollingHills`, Om), this.key = "rollingHills", this.riceChance = 30, this.topsoilBlockType = xm["Grass Block"].id, this.treeMinDist = 25, this.offsettedHeight = 20, this._heightmapSimplex = new am.g([{
+               amplitude: 20,
+               frequency: .005
+             }, {
+               amplitude: 4,
+               frequency: 1 / 70
+             }], `${Xm}RollingHillsBiomeHeightMap`)
```

#### 195. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8006-L8024` → after: `L6080-L6092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6080-L6092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6080-L6092) · [Before (L8006-L8024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8006-L8024)

```diff
-           collectClusterPlacements(mm, Hm, Um, dm, xm, Am, Dm, Bm) {
-             const Pm = Dm.getDecoratableCaves(mm, Hm);
-             if (0 === Pm.length) return;
-             const Fm = new Lm.i(`${this.seed}|${mm}|${Hm}|cluster`),
-               hm = Fm.next(),
-               bm = Fm.next(),
-               am = Fm.next(),
-               km = Pm[Math.floor(hm * Pm.length)],
-               Rm = km.floorY + Math.floor(bm * (km.ceilingY - km.floorY + 1));
-             let lm = 0,
-               Im = null;
-             for (const Lm of this.configs)
-               if (lm += LH(Lm, Rm), am < lm) {
-                 Im = Lm;
-                 break
-               } if (null === Im) return;
- ... (3 more removed lines; see GitHub link above)
+         }
+         class Lm extends dm {
+           constructor(mm, xm, Qm, Xm, Om) {
+             super(mm, xm, Qm, `${Xm}SnowyMountains`, Om), this.key = "snowyMountains", this.poppyChance = 0, this.daisyChance = 0, this.pinkTulipChance = 0, this.grassChance = 0, this.tallGrassChance = 0, this.ridgedNoiseAmplitude = void 0, this.ridgedNoiseOctave1 = void 0, this. … [truncated]
+               amplitude: 80,
+               frequency: .005
+             }], `${Xm}SnowyMountainsBiomeRidgedNoise`), this.ridgedNoiseOctave2 = new am.g([{
+               amplitude: 20,
+               frequency: 1 / 120
+             }], `${Xm}SnowyMountainsBiomeRidgedNoiseOctave2`), this.nonRidgedNoise = new am.g([{
+               amplitude: 8,
+               frequency: 1 / 120
+             }], `${Xm}SnowyMountainsBiomeNonRidgedNoise`), this.ridgedNoiseAmplitude = (0, am.y)(this.ridgedNoiseOctave1) + (0, am.y)(this.ridgedNoiseOctave2)
```

#### 196. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8026-L8051` → after: `L6094-L6102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6094-L6102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6094-L6102) · [Before (L8026-L8051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8026-L8051)

```diff
-           scatterClusterCells(mm, Hm, Um, dm, xm, Am, Dm) {
-             const {
-               clusterBoxSize: Bm,
-               tH: Pm,
-               anchorOptions: Lm
-             } = dm, Fm = Bm >> 1, hm = mm - Fm, bm = Hm - Fm, am = Um - Fm;
-             for (let km = 0; km < Fm; km++)
-               for (let mm = 0; mm < Fm; mm++)
-                 for (let Hm = 0; Hm < Fm; Hm++) {
-                   const Um = Am.next(),
-                     dm = Am.next(),
-                     Bm = Am.next();
-                   if (Um >= Pm) continue;
-                   const Fm = Math.floor(8 * dm),
-                     Rm = hm + 2 * km + (1 & Fm),
-                     lm = bm + 2 * mm + (Fm >> 1 & 1),
- ... (10 more removed lines; see GitHub link above)
+           getHeightmapVal(mm, xm) {
+             const Qm = this.ridgedNoiseAmplitude - Math.abs(this.ridgedNoiseOctave1.getOctaves(mm, xm)) - Math.abs(this.ridgedNoiseOctave2.getOctaves(mm, xm));
+             return this.offsettedHeight + Qm + this.nonRidgedNoise.getOctaves(mm, xm)
+           }
+           getTopsoilBlock(mm, xm, Qm) {
+             return xm > 80 ? this.blockMetadata.Snow.id : xm > 60 ? this.blockMetadata.Stone.id : this.blockMetadata["Grass Block"].id
+           }
+           getLowsoilBlockType(mm, xm, Qm, am) {
+             return xm > 85 && xm >= am - 2 ? this.blockMetadata.Snow.id : xm > 57 ? this.blockMetadata.Stone.id : xm > 53 ? this.blockMetadata["Rocky Dirt"].id : this.blockMetadata.Dirt.id
```

#### 197. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8054-L8059` → after: `L6105-L6153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6105-L6153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6105-L6153) · [Before (L8054-L8059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8054-L8059)

```diff
- 
-         function MH(mm, Hm, Um, dm) {
-           const xm = dm.getDecoratableCaves(mm, Um);
-           for (const Am of xm)
-             if (Hm >= Am.floorY && Hm <= Am.ceilingY) return !0;
-           return !1
+         class Cm extends Um {
+           constructor(mm, xm, Qm, Xm, Om) {
+             super(mm, xm, Qm, Xm, Om, Tm(nm.i.HIGH, [{
+               Dx: "treeSpectralLarge1",
+               frequency: 4
+             }, {
+               Dx: "treeSpectralLarge2",
+               frequency: 4
+             }, {
+               Dx: "rockSnowLarge1",
+               frequency: 18
+             }, {
+               Dx: "rockSnowLarge2",
+               frequency: 18
+             }, {
+               Dx: "rockSnowLarge3",
+ ... (33 more added lines; see GitHub link above)
```

#### 198. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8061-L8112` → after: `L6155-L6213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6155-L6213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6155-L6213) · [Before (L8061-L8112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8061-L8112)

```diff
-         var KH = Um(66901),
-           QH = Um(66824);
-         const qH = [{
-           blockName: "Moonstone Ore",
-           radius: 2,
-           EH: 40,
-           kH: -85,
-           RH: -85,
-           VH: .5
-         }, {
-           blockName: "Diamond Ore",
-           radius: 2,
-           EH: 13,
-           kH: -100,
-           RH: -85,
-           VH: .28
- ... (36 more removed lines; see GitHub link above)
+         class Rm extends Em {
+           constructor(mm, xm, Qm, Xm, Om) {
+             super(mm, xm, Qm, Xm, Om, Tm(nm.i.HIGH, [{
+               Dx: "treeSpectralLarge1",
+               frequency: 8
+             }, {
+               Dx: "treeSpectralLarge2",
+               frequency: 8
+             }, {
+               Dx: "rockSnowLarge1",
+               frequency: 4
+             }, {
+               Dx: "rockSnowLarge2",
+               frequency: 4
+             }, {
+               Dx: "rockSnowLarge3",
+ ... (43 more added lines; see GitHub link above)
```

#### 199. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8114-L8135` → after: `L6215-L6263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6215-L6263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6215-L6263) · [Before (L8114-L8135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8114-L8135)

```diff
-           getOreBlocksForChunk(mm, Hm) {
-             const Um = [],
-               xm = new Lm.i(`${mm}${Hm}${this.seed}oreExists`);
-             for (const Am of this.gH) {
-               const Dm = Am.pointGenerator.getPointsAroundPoint(mm + this.Bb / 2, Hm + this.Bb / 2),
-                 Bm = mm + this.Bb + Am.radius,
-                 Pm = mm - Am.radius - 1,
-                 Fm = Hm + this.Bb + Am.radius,
-                 hm = Hm - Am.radius - 1;
-               for (const bm of Dm) {
-                 if (bm[0] >= Bm || bm[0] <= Pm || bm[1] >= Fm || bm[1] <= hm) continue;
-                 const Dm = new Lm.i(`${bm[0]}${bm[1]}${this.seed}ore`),
-                   am = Math.floor(Dm.next() * (Am.RH + 1 - Am.kH)) + Am.kH,
-                   km = Math.max(mm, bm[0] - Am.radius),
-                   Rm = Math.min(mm + this.Bb - 1, bm[0] + Am.radius),
-                   lm = Math.max(Hm, bm[1] - Am.radius),
- ... (6 more removed lines; see GitHub link above)
+         }
+       },
+       66708: (mm, xm, Qm) => {
+         Qm.d(xm, {
+           d: () => Km,
+           g: () => Vm,
+           k: () => bm,
+           n: () => em
+         });
+         var am = Qm(66655),
+           Xm = Qm(66663),
+           Om = Qm(66600),
+           nm = Qm(447),
+           gm = Qm(66596),
+           Ym = Qm(4808),
+           cm = Qm(66648);
+ ... (33 more added lines; see GitHub link above)
```

#### 200. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8139-L8144` → after: `L6266-L6268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6266-L6268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6266-L6268) · [Before (L8139-L8144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8139-L8144)

```diff
-           addOresToChunk(mm, Hm, Um, dm, xm, Dm, Bm) {
-             const Pm = Um + this.Bb,
-               Lm = Bm.length;
-             for (let Fm = 0; Fm < Lm; Fm += 4) {
-               const Lm = Bm[Fm + 1];
-               if (Lm < Um || Lm >= Pm) continue;
+           generate(mm, xm) {
+             const [Qm, am] = this.getBiomeOffsets(mm, xm), Xm = this.biomePointGen.getKClosestPointsWithWeights(mm + Qm, xm + am, 60), Om = [];
+             for (let nm = 0; nm < Xm.length; nm++) {
```

#### 201. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8146-L8150` → after: `L6270-L6280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6270-L6280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6270-L6280) · [Before (L8146-L8150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8146-L8150)

```diff
-                 bm = Bm[Fm + 2];
-               if (Lm < Dm.get(hm, bm, Am.e.GroundHeight) - xm) {
-                 const xm = Bm[Fm + 3];
-                 mm.set(hm - Hm, Lm - Um, bm - dm, xm)
-               }
+                 {
+                   biome: xm,
+                   biomeId: Qm
+                 } = this.getBiomeForBiomePoint(mm.pt),
+                 am = {
+                   weight: mm.weight,
+                   biome: xm,
+                   biomeId: Qm,
+                   biomeModifiers: null
+                 };
+               0 === nm && (am.biomeModifiers = this.getBiomeModifiersForBiomePoint(mm.pt)), Om.push(am)
```

#### 202. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8153-L8159` → after: `L6284-L6286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6284-L6286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6284-L6286) · [Before (L8153-L8159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8153-L8159)

```diff
-         }
-         class vH {
-           constructor() {
-             this.blocks = [], this.startY = 0
-           }
-           set(mm, Hm, Um, dm) {
-             return this.blocks.push(mm, this.startY + Hm, Um, dm), dm
+           getBiome(mm, xm) {
+             const [Qm, am] = this.getBiomeOffsets(mm, xm), Xm = this.biomePointGen.getClosestPoint(mm + Qm, xm + am);
+             return this.getBiomeForBiomePoint(Xm)
```

#### 203. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8161-L8164` → after: `L6288-L6298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6288-L6298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6288-L6298) · [Before (L8161-L8164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8161-L8164)

```diff
-         }
-         class XH {
-           constructor(mm, Hm, Um, dm) {
-             this.Bb = mm, this.biomeSelector = Hm, this.seed = Um, this.random = new Lm.i(""), this.lilyPadId = void 0, this.lilyPadId = dm["Lily Pad"].id
+           regionMayHaveScatteredLakes(mm, xm) {
+             const Qm = this.biomePointGen.gridSize;
+             if (mm >= this.lastScatteredLakeCellX * Qm + this.biomeOffsetBound && mm < (this.lastScatteredLakeCellX + 1) * Qm - this.biomeOffsetBound && xm >= this.lastScatteredLakeCellZ * Qm + this.biomeOffsetBound && xm < (this.lastScatteredLakeCellZ + 1) * Qm - this.biomeOffse … [truncated]
+             const [am, Xm] = this.getBiomeOffsets(mm, xm), Om = mm + am, nm = xm + Xm, gm = this.biomePointGen.getCellCoordFromGlobalCoord(Om, nm), Ym = gm[0], cm = gm[1];
+             if (Ym === this.lastScatteredLakeCellX && cm === this.lastScatteredLakeCellZ) return this.lastScatteredLakeCellResult;
+             let Km = !1;
+             for (const ym of this.biomePointGen.getPointsAroundPoint(Om, nm))
+               if (this.getBiomeForBiomePoint(ym).biome.hasScatteredLakes) {
+                 Km = !0;
+                 break
+               } return this.lastScatteredLakeCellX = Ym, this.lastScatteredLakeCellZ = cm, this.lastScatteredLakeCellResult = Km, Km
```

#### 204. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8166-L8184` → after: `L6300-L6316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6300-L6316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6300-L6316) · [Before (L8166-L8184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8166-L8184)

```diff
-           getInfoForChunkColumn(mm, Hm, Um, dm, xm, Bm) {
-             const Pm = [],
-               Lm = [],
-               Fm = [],
-               hm = new vH;
-             let bm = 1 / 0,
-               am = -1 / 0,
-               km = !1;
-             for (let Rm = mm; Rm < mm + this.Bb; Rm++)
-               for (let lm = Hm; lm < Hm + this.Bb; lm++) {
-                 const Im = this.biomeSelector.getBiomeFromId(xm.biomeIds.get(Rm, lm)),
-                   sm = Um.getOrGenerate(Rm, lm, Am.e.GroundHeight),
-                   pm = Um.getOrGenerate(Rm, lm, Am.e.WaterHeight);
-                 bm = Math.min(bm, sm), am = Math.max(am, sm);
-                 const Mm = Rm - mm,
-                   Km = lm - Hm;
- ... (3 more removed lines; see GitHub link above)
+           regionMayHaveVeryHighSurfacePrefabs(mm, xm, Qm, am) {
+             const Om = this.biomePointGen.gridSize,
+               nm = Math.floor((mm - this.biomeOffsetBound) / Om),
+               gm = Math.floor((xm - this.biomeOffsetBound) / Om),
+               Ym = Math.floor((Qm + this.biomeOffsetBound) / Om),
+               cm = Math.floor((am + this.biomeOffsetBound) / Om);
+             for (let Km = nm; Km <= Ym; Km++)
+               for (let mm = gm; mm <= cm; mm++) {
+                 const xm = this.biomePointGen.getPointsAroundPoint(Km * Om, mm * Om);
+                 let Qm = this.veryHighSurfacePrefabCells.get(xm);
+                 if (void 0 === Qm) {
+                   Qm = !1;
+                   for (const mm of xm)
+                     if (this.getBiomeForBiomePoint(mm).biome.hasPrefabs(Xm.k.SURFACE, Xm.i.VERY_HIGH)) {
+                       Qm = !0;
+                       break
+ ... (1 more added lines; see GitHub link above)
```

#### 205. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8186-L8188` → after: `L6318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6318) · [Before (L8186-L8188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8186-L8188)

```diff
-                 let Qm = Im.floraGenerator;
-                 if (Im.hasScatteredLakes && this.isBesideLake(Rm, lm, Um) && (this.random.reseed(`${Rm}|${lm}|${this.seed}oasisShore`), this.random.next() < .85 && (Lm.push(Mm, sm, Km), Qm = this.biomeSelector.baseBiome.floraGenerator)), !Nm.isInCave(Rm, sm, lm, dm) && !mH.d.isWi … [truncated]
-                   for (let Um = sm + 1; Um <= sm + Im.maxFloraHeight; Um += this.Bb) hm.startY = Um, Qm.addBiomeFloraToColumn(hm, mm, Hm, Rm, Um, lm, sm)
+                 if (Qm) return !0
```

#### 206. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8208-L8286` → after: `L6322-L6326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6322-L6326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6322-L6326) · [Before (L8208-L8286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8208-L8286)

```diff
-           isInsideWater(mm, Hm, Um) {
-             return Um.getOrGenerate(mm + 1, Hm, Am.e.WaterHeight) !== Dm.s && Um.getOrGenerate(mm - 1, Hm, Am.e.WaterHeight) !== Dm.s && Um.getOrGenerate(mm, Hm + 1, Am.e.WaterHeight) !== Dm.s && Um.getOrGenerate(mm, Hm - 1, Am.e.WaterHeight) !== Dm.s
-           }
-           isBesideLake(mm, Hm, Um) {
-             return this.isLakeWater(mm + 1, Hm, Um) || this.isLakeWater(mm - 1, Hm, Um) || this.isLakeWater(mm, Hm + 1, Um) || this.isLakeWater(mm, Hm - 1, Um)
-           }
-           isLakeWater(mm, Hm, Um) {
-             return Um.getOrGenerate(mm, Hm, Am.e.WaterHeight) !== Dm.s && 1 === Um.getOrGenerate(mm, Hm, Am.e.IsLake)
-           }
-         }
-         const tH = 32,
-           jH = ["getPointsAroundPoint", "_getPointsSurroundingCell", "getCell", "getCellCoordFromGlobalCoord", "generateRandomPointsForCell", "getClosestPoint"];
- 
-         function ZH(mm) {
-           return 65535 & mm
-         }
- ... (63 more removed lines; see GitHub link above)
+           getBiomeOffsets(mm, xm) {
+             if (mm === this.lastBiomeOffsetAtX && xm === this.lastBiomeOffsetAtZ) return this.lastBiomeOffsets;
+             const Qm = Math.floor(this.biomeOffsetSimplex.getOctaves(mm, xm)),
+               am = Math.floor(this.biomeOffsetSimplex.getOctaves(mm + 500, xm + 860));
+             return this.lastBiomeOffsetAtX = mm, this.lastBiomeOffsetAtZ = xm, this.lastBiomeOffsets[0] = Qm, this.lastBiomeOffsets[1] = am, this.lastBiomeOffsets
```

#### 207. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8288-L8332` → after: `L6328-L6375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6328-L6375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6328-L6375) · [Before (L8288-L8332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8288-L8332)

```diff
-         }
- 
-         function uH(mm) {
-           if (!CH(mm, KH.e, ["addBiomeFloraToColumn"])) return null;
-           const Hm = mm,
-             Um = oH([Hm.grassChance, Hm.tallGrassChance, Hm.cornChance, Hm.spectralGrassChance, Hm.pineGrassChance, Hm.pineFernChance, Hm.jungleTallGrassChance, Hm.catnipChance, Hm.autumnFernChance]),
-             dm = oH([Hm.cactusChance, Hm.maxCactusHeight]),
-             Am = function(mm) {
-               const Hm = (0, HH.d)(mm.totalFlowerPatchChance);
-               if (null === Hm) return;
-               if (!mm.doFlowerGen || !(Hm > 0)) return null;
-               const Um = mm.flowerPatchPointGen,
-                 dm = CH(Um, xm.c, jH) ? (0, HH.g)(Um) : null,
-                 Am = (0, HH.d)(mm.maxPatchRadius);
-               if (null === dm || null === Am || !Array.isArray(mm.flowerInfos)) return;
-               const Dm = [];
- ... (29 more removed lines; see GitHub link above)
+           getBiomeForBiomePoint(mm) {
+             if (this.mostRecentlyAccessedBiome && mm[0] === this.mostRecentlyAccessedPtForBiome[0] && mm[1] === this.mostRecentlyAccessedPtForBiome[1]) return this.mostRecentlyAccessedBiome;
+             const xm = (0, cm.e)(mm[0], mm[1]);
+             let Qm = this.biomesByPoint.get(xm);
+             return void 0 === Qm && (Qm = this.pickBiomeForBiomePoint(mm), this.biomesByPoint.size >= 1024 && this.biomesByPoint.clear(), this.biomesByPoint.set(xm, Qm)), this.mostRecentlyAccessedBiome = Qm, this.mostRecentlyAccessedPtForBiome[0] = mm[0], this.mostRecentlyAccesse … [truncated]
+           }
+           pickBiomeForBiomePoint(mm) {
+             const xm = Math.max(Math.abs(mm[0]), Math.abs(mm[1])),
+               Qm = new Ym.h(`${mm[0]}|${mm[1]}|${this.seed}`);
+             let am = Fm(this.biomeFrequencies, this.biomesTotalFrequency, Qm),
+               Xm = this.zx[am].biome;
+             if (xm < Xm.minDistanceFromOrigin) {
+               Xm = this.zx[am].altBiome;
+               for (let mm = 0; mm < this.zx.length; mm++)
+                 if (this.zx[mm].biome === Xm) {
+                   am = mm;
+ ... (32 more added lines; see GitHub link above)
```

#### 208. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8337-L8400` → after: `L6380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6380) · [Before (L8337-L8400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8337-L8400)

```diff
-           const {
-             biomeSelector: Hm,
-             surfaceGenerator: Um,
-             caveDecorationGenerator: dm,
-             chunkFiller: xm
-           } = mm, Am = xm.oreGenerator;
-           if (mm.Bb !== tH || !CH(Hm, UH.b, ["getBiomeFromId"]) || !CH(Um, XH, ["getInfoForChunkColumn", "isInsideWater", "isBesideLake", "isLakeWater"]) || Um.Bb !== tH || Um.biomeSelector !== Hm || "string" !== typeof Um.seed || Am.seed !== Um.seed || dm.seed !== Um.seed) retur … [truncated]
-           const Dm = function(mm) {
-               if (!CH(mm, cH, ["getOreBlocksForChunk"]) || mm.Bb !== tH) return null;
-               const Hm = [];
-               for (const Um of mm.gH) {
-                 const mm = zH(Um.pointGenerator),
-                   dm = oH([Um.radius, Um.kH, Um.RH, Um.VH]);
-                 if (null === mm || null === dm) return null;
-                 const [xm, Am, Dm, Bm] = dm;
-                 Hm.push({
- ... (48 more removed lines; see GitHub link above)
+           let xm = 0;
```

#### 209. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8402-L8416` → after: `L6382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6382) · [Before (L8402-L8416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8402-L8416)

```diff
-           for (const {
-               biome: am
-             }
-             of Hm.JH) {
-             const mm = am.wastelandTables(),
-               Hm = null === mm ? Fm(am.floraGenerator) : (0, QH.j)(mm),
-               Um = (0, HH.d)(am.maxFloraHeight);
-             if (am.oreGenerator !== Am || -1 === Hm || null === Hm || null === Um) return null;
-             bm.push({
-               topwaterBlock: nH(am.topwaterBlockType),
-               hasScatteredLakes: Boolean(am.hasScatteredLakes),
-               maxFloraHeight: Um,
-               flora: Hm
-             })
-           }
+           for (const am of mm) xm += am.frequency, Qm.push(am.frequency);
```

#### 210. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8418-L8424` → after: `L6384-L6386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6384-L6386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6384-L6386) · [Before (L8418-L8424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8418-L8424)

```diff
-             seed: Um.seed,
-             gH: Dm,
-             KH: Bm,
-             floras: Lm,
-             JH: bm,
-             baseFlora: hm,
-             lilyPadId: nH(Um.lilyPadId)
+             Hx: mm,
+             stoneFrequencies: Qm,
+             stonesTotalFrequency: xm
```

#### 211. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8427-L8478` → after: `L6389-L6570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6389-L6570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6389-L6570) · [Before (L8427-L8478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8427-L8478)

```diff
-         var eH = Um(66892);
-         let SH = null;
-         class rH {
-           constructor(mm, Hm, Um, Am, Dm, Bm, Pm, Lm) {
-             this.biomeSelector = mm, this.noWaterHeightmapGenerator = Hm, this.hydrology = Um, this.lakeRadiusNoiseModifier = Am, this.seed = Dm, this.needOutsideWaterDist = Pm, this.distApart = 64, this.minRadius = 14, this.maxRadius = 30, this.minGapFromHydrologyWater = 12, thi … [truncated]
-           }
-           getWaterGenInfo(mm, Hm, Um) {
-             const xm = this.maxRadius + Um,
-               Am = xm * xm;
-             let Dm, Bm = null,
-               Pm = 0,
-               Lm = 0,
-               Fm = 1e4;
-             for (const hm of this.pointGenerator.getPointsAroundPoint(mm, Hm)) {
-               if ((0, dm.Q)(hm, mm, Hm) > Am) continue;
-               const Um = this.getLakeAtOrigin(hm);
- ... (36 more removed lines; see GitHub link above)
+ 
+         function em(mm) {
+           return ym(function(mm) {
+             return [{
+               stoneId: mm.Stone.id,
+               frequency: 100
+             }, {
+               stoneId: mm.Andesite.id,
+               frequency: 4
+             }, {
+               stoneId: mm.Diorite.id,
+               frequency: 2
+             }, {
+               stoneId: mm.Granite.id,
+               frequency: 1
+             }]
+ ... (166 more added lines; see GitHub link above)
```

#### 212. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8480-L8483` → after: `L6572-L6575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6572-L6575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6572-L6575) · [Before (L8480-L8483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8480-L8483)

```diff
-               origin: [mm[0], mm[1]],
-               radius: Pm,
-               waterHeight: Fm,
-               bedHeight: Math.floor(Fm - (4 + .35 * Pm))
+               biome: xm,
+               frequency: mm.frequency,
+               altBiome: null,
+               ...ym(cm)
```

#### 213. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8485` → after: `L6577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6577) · [Before (L8485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8485)

```diff
-           }
+           }))
```

#### 214. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8487-L8489` → after: `L6579-L6601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R6579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L6579-L6601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L6579-L6601) · [Before (L8487-L8489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8487-L8489)

```diff
-         class gH {
-           constructor() {
-             this.hasLake = !1, this.lakeCreationHasBeenAttempted = !1, this.lakeWaterHeight = 0, this.lakeRadius = 0, this.lakeBedHeight = 0
+       },
+       66693: (mm, xm, Qm) => {
+         Qm.d(xm, {
+           c: () => um
+         });
+         var am = Qm(66663),
+           Xm = Qm(66600),
+           Om = Qm(2229),
+           nm = Qm.n(Om),
+           gm = Qm(447),
+           Ym = Qm(66553),
+           cm = Qm.n(Ym),
+           Km = Qm(43708),
+           ym = Qm(66666),
+           em = Qm(66670),
+           Fm = Qm(66677);
+ ... (7 more added lines; see GitHub link above)
```
